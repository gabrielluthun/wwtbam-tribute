import { useState, useEffect, useCallback, useRef } from 'react';
import {
  MONEY_LEVELS,
  getGuaranteedAmount,
  getPhoneResponse,
  generateAudienceResults,
} from '../utils/gameData';
import { soundManager } from '../utils/sounds';
import {
  GAME_STATES,
  DEFAULT_ANSWER_STATES,
  OUTCOME_MIN_MS,
  OUTCOME_MAX_MS,
  OUTCOME_MAX_LAST_TIER_MS,
  LETSPLAY_MIN_MS,
  LETSPLAY_MAX_MS,
  SILENCE_BETWEEN_MS,
  TRANSITION_OVERLAY_LEAD_MS,
  LETSPLAY_AFTER_OVERLAY_MS,
  MANUAL_REVEAL_ENABLED,
  INTRO_START_BUTTON_MS,
} from '../game/gameConstants';
import { sleep, waitForSound } from '../game/gameAudio';
import { pickTwoWrongAnswersToEliminate } from '../game/jokerUtils';
import { canOfferContinue } from '../game/continueAfterError';
import { useGameTimer } from './useGameTimer';

const GAME_MASTER_VOLUME_KEY = 'gameMasterVolume';
const ANSWER_COUNT = 4;

function readStoredMasterVolume() {
  try {
    const raw = localStorage.getItem(GAME_MASTER_VOLUME_KEY);
    if (raw == null) return 0.7;
    const n = JSON.parse(raw);
    if (typeof n === 'number' && Number.isFinite(n)) return Math.min(1, Math.max(0, n));
  } catch (_) {
    /* ignore */
  }
  return 0.7;
}

function persistMasterVolume(v) {
  try {
    localStorage.setItem(GAME_MASTER_VOLUME_KEY, JSON.stringify(v));
  } catch (_) {
    /* ignore */
  }
}

export function useGame(navigate) {
  const [questions, setQuestions] = useState([]);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [gameState, setGameState] = useState(GAME_STATES.PLAYING);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [answerStates, setAnswerStates] = useState(DEFAULT_ANSWER_STATES);

  const [usedJokers, setUsedJokers] = useState({ fifty: false, phone: false, audience: false });
  const [eliminatedAnswers, setEliminatedAnswers] = useState([]);
  const [phoneResponse, setPhoneResponse] = useState(null);
  const [showPhoneDialog, setShowPhoneDialog] = useState(false);
  const [audienceResults, setAudienceResults] = useState(null);
  const [audienceMessage, setAudienceMessage] = useState('');
  const [showAudienceDialog, setShowAudienceDialog] = useState(false);

  /** Révélation progressive : nombre de réponses (A → D) déjà affichées pour la question courante. */
  const [revealedCount, setRevealedCount] = useState(0);
  const allAnswersRevealed = revealedCount >= ANSWER_COUNT;

  const {
    timerEnabled,
    setTimerEnabled,
    timerDuration,
    setTimerDuration,
    timeRemaining,
    setTimeRemaining,
    timerPaused,
    setTimerPaused,
  } = useGameTimer({ gameState, setGameState, currentLevel, holdTimer: !allAnswersRevealed });

  const isManualRevealActive = MANUAL_REVEAL_ENABLED && currentLevel >= 6;
  const revealResolverRef = useRef(null);
  const nextQuestionResolverRef = useRef(null);
  const introStartButtonTimerRef = useRef(null);
  const phoneResponseTimeoutRef = useRef(null);
  const audienceResponseTimeoutRef = useRef(null);
  const audienceMessageTimeoutsRef = useRef([]);
  const [isAwaitingNextQuestionClick, setIsAwaitingNextQuestionClick] = useState(false);

  const [masterVolume, setMasterVolumeState] = useState(readStoredMasterVolume);
  const [showMoneyTree, setShowMoneyTree] = useState(false);
  const [transitionLevel, setTransitionLevel] = useState(null);

  const [gameMode, setGameMode] = useState('solo');
  const [playerNames, setPlayerNames] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(0);
  const [scores, setScores] = useState([0, 0]);
  const [showIntroStartButton, setShowIntroStartButton] = useState(false);
  /** Le navigateur a refusé l'intro (page rechargée sans clic) : il faut la relancer depuis un clic. */
  const [isIntroSoundBlocked, setIsIntroSoundBlocked] = useState(false);

  /** « Continuer après une erreur » (solo) : actif dès le 1er Continuer confirmé. */
  const [isContinueMode, setIsContinueMode] = useState(false);
  /** Erreurs (mauvaises réponses + temps écoulés) de la série en cours. */
  const [errorCount, setErrorCount] = useState(0);
  /** Gain retenu à la 1re erreur ; null tant qu'aucune erreur. */
  const [frozenGain, setFrozenGain] = useState(null);

  const clearIntroStartButtonTimer = useCallback(() => {
    if (introStartButtonTimerRef.current != null) {
      clearTimeout(introStartButtonTimerRef.current);
      introStartButtonTimerRef.current = null;
    }
  }, []);

  const startIntroSequence = useCallback(() => {
    setShowIntroStartButton(false);
    setIsIntroSoundBlocked(false);
    clearIntroStartButtonTimer();
    void soundManager.playStartGame({
      onBlocked: () => {
        // Seul le bouton « Lancer l'intro » reste proposé : son clic rejoue toute la séquence.
        clearIntroStartButtonTimer();
        setIsIntroSoundBlocked(true);
      },
    });
    introStartButtonTimerRef.current = window.setTimeout(() => {
      setShowIntroStartButton(true);
      introStartButtonTimerRef.current = null;
    }, INTRO_START_BUTTON_MS);
  }, [clearIntroStartButtonTimer]);

  const handleBeginIntroGame = useCallback(() => {
    setShowIntroStartButton(false);
    clearIntroStartButtonTimer();
    soundManager.silenceAllVoThenPlayBed(1);
    setGameState(GAME_STATES.PLAYING);
  }, [clearIntroStartButtonTimer]);

  const resetRoundState = useCallback(() => {
    setSelectedAnswer(null);
    setAnswerStates(DEFAULT_ANSWER_STATES);
    setEliminatedAnswers([]);
    setAudienceResults(null);
    setAudienceMessage('');
    setRevealedCount(0);
  }, []);

  useEffect(() => {
    const storedQuestions = sessionStorage.getItem('gameQuestions');
    const storedMode = sessionStorage.getItem('gameMode');
    const storedNames = sessionStorage.getItem('playerNames');
    const storedTimerEnabled = sessionStorage.getItem('timerEnabled');
    const storedTimerDuration = sessionStorage.getItem('timerDuration');

    if (!storedQuestions) {
      navigate('/setup');
      return;
    }

    setQuestions(JSON.parse(storedQuestions));
    setGameMode(storedMode || 'solo');
    if (storedNames) {
      setPlayerNames(JSON.parse(storedNames));
    }

    if (storedTimerEnabled) {
      const enabled = JSON.parse(storedTimerEnabled);
      setTimerEnabled(enabled);
      if (storedTimerDuration) {
        const duration = JSON.parse(storedTimerDuration);
        setTimerDuration(duration);
        setTimeRemaining(duration);
      }
    }

    soundManager.init();
    soundManager.setVolume(readStoredMasterVolume());
    setGameState(GAME_STATES.INTRO);
    startIntroSequence();

    return () => {
      clearIntroStartButtonTimer();
      if (phoneResponseTimeoutRef.current) {
        clearTimeout(phoneResponseTimeoutRef.current);
        phoneResponseTimeoutRef.current = null;
      }
      if (audienceResponseTimeoutRef.current) {
        clearTimeout(audienceResponseTimeoutRef.current);
        audienceResponseTimeoutRef.current = null;
      }
      audienceMessageTimeoutsRef.current.forEach((timeoutId) => clearTimeout(timeoutId));
      audienceMessageTimeoutsRef.current = [];
      soundManager.stopPhoneFriend();
      soundManager.stopAskAudience();
      soundManager.stopBed();
    };
  }, [navigate, startIntroSequence, clearIntroStartButtonTimer, setTimerEnabled, setTimerDuration, setTimeRemaining]);

  const currentQuestion = questions[currentLevel - 1];
  const currentMoney = MONEY_LEVELS[currentLevel - 1];
  const guaranteedMoney = getGuaranteedAmount(currentLevel);
  const overlayLevel = transitionLevel ?? currentLevel;
  const overlayMoney = MONEY_LEVELS[overlayLevel - 1] ?? MONEY_LEVELS[0];

  // Temps écoulé : jingle de fin de chrono puis « goodbye », comme après une mauvaise réponse.
  // Annulé si la partie repart (« Rejouer ») ou si l'on quitte l'écran avant la fin du jingle.
  useEffect(() => {
    if (gameState !== GAME_STATES.TIMEOUT) return undefined;
    let cancelled = false;
    soundManager.playTimeUp().then(() => {
      if (!cancelled) soundManager.playGoodbye();
    });
    return () => {
      cancelled = true;
    };
  }, [gameState]);

  // Solo : chaque mauvaise réponse ou temps écoulé compte une erreur ; la 1re fige le gain garanti.
  const guaranteedAmount = guaranteedMoney.amount;
  useEffect(() => {
    const isError = gameState === GAME_STATES.LOST || gameState === GAME_STATES.TIMEOUT;
    if (!isError || gameMode !== 'solo') return;
    setErrorCount((n) => n + 1);
    setFrozenGain((gain) => gain ?? guaranteedAmount);
  }, [gameState, gameMode, guaranteedAmount]);

  // Préchargement progressif : à chaque entrée sur un niveau, prépare aussi le suivant.
  // Couvre la progression normale et les sauts via le MoneyTree.
  useEffect(() => {
    soundManager.preloadForLevel(currentLevel, 1);
  }, [currentLevel]);

  const handleRevealNextAnswer = useCallback(() => {
    if (gameState !== GAME_STATES.PLAYING || revealedCount >= ANSWER_COUNT) return;
    setRevealedCount(revealedCount + 1);
  }, [gameState, revealedCount]);

  const handleRevealAllAnswers = useCallback(() => {
    if (gameState !== GAME_STATES.PLAYING || revealedCount >= ANSWER_COUNT) return;
    setRevealedCount(ANSWER_COUNT);
  }, [gameState, revealedCount]);

  const handleSelectAnswer = useCallback(
    (index) => {
      if (gameState !== GAME_STATES.PLAYING || !allAnswersRevealed || eliminatedAnswers.includes(index)) return;

      setSelectedAnswer(index);
      setGameState(GAME_STATES.SELECTED);
      setTimerPaused(true);

      setAnswerStates((prev) => prev.map((s, i) => (i === index ? 'selected' : s)));
    },
    [gameState, allAnswersRevealed, eliminatedAnswers, setTimerPaused],
  );

  /**
   * Passage à la question `nextLevel` : overlay « Question N pour X € », Let's Play, puis
   * « Question suivante » dès Q6. Partagé par la bonne réponse et par « Continuer » après une erreur.
   */
  const runTransitionToLevel = useCallback(async (nextLevel) => {
    soundManager.stopActiveStingers();
    setTransitionLevel(nextLevel);
    setGameState(GAME_STATES.TRANSITION);

    // Q6+ : le Let's Play part LETSPLAY_AFTER_OVERLAY_MS après l'apparition de « Question N pour X € » ;
    // la question suivante ne remplace l'actuelle qu'à TRANSITION_OVERLAY_LEAD_MS, une fois l'overlay opaque.
    let letsPlayDone = null;
    if (nextLevel >= 6) {
      await sleep(LETSPLAY_AFTER_OVERLAY_MS);
      letsPlayDone = waitForSound(soundManager.playLetsPlay(nextLevel), LETSPLAY_MIN_MS, LETSPLAY_MAX_MS);
      await sleep(TRANSITION_OVERLAY_LEAD_MS - LETSPLAY_AFTER_OVERLAY_MS);
    } else {
      await sleep(TRANSITION_OVERLAY_LEAD_MS);
    }
    setCurrentLevel(nextLevel);
    resetRoundState();
    if (gameMode === 'multi') {
      setCurrentPlayer((prev) => (prev + 1) % 2);
    }

    // Q2–Q5 : pas de Let's Play, l'overlay reste LETSPLAY_MIN_MS comme avant.
    await (letsPlayDone ?? waitForSound(soundManager.playLetsPlay(nextLevel), LETSPLAY_MIN_MS, LETSPLAY_MAX_MS));
    await sleep(SILENCE_BETWEEN_MS);

    if (nextLevel >= 6) {
      setIsAwaitingNextQuestionClick(true);
      await new Promise((resolve) => {
        nextQuestionResolverRef.current = resolve;
      });
      nextQuestionResolverRef.current = null;
      setIsAwaitingNextQuestionClick(false);
      // Q6+ : bed de la question suivante tout de suite, puis coupe net win / let’s play encore actifs.
      soundManager.startQuestionBedAfterTransition(nextLevel);
    } else {
      soundManager.playBed(nextLevel);
    }

    setGameState(GAME_STATES.PLAYING);
    setTransitionLevel(null);
    setTimerPaused(false);
  }, [gameMode, resetRoundState, setTimerPaused]);

  const handleConfirmAnswer = useCallback(async () => {
    if (gameState !== GAME_STATES.SELECTED || selectedAnswer === null) return;

    setGameState(GAME_STATES.REVEALING);
    soundManager.playFinalAnswer(currentLevel);

    if (isManualRevealActive) {
      setGameState(GAME_STATES.AWAITING_REVEAL);
      await new Promise((resolve) => {
        revealResolverRef.current = resolve;
      });
      revealResolverRef.current = null;
      setGameState(GAME_STATES.REVEALING);
      await sleep(SILENCE_BETWEEN_MS);
    }

    const isCorrect = selectedAnswer === currentQuestion.correctIndex;

    if (isCorrect) {
      setAnswerStates((prev) => prev.map((s, i) => (i === selectedAnswer ? 'correct' : s)));

      if (currentLevel === 15) {
        void soundManager.playCorrect(currentLevel);
        setGameState(GAME_STATES.MILLION);
        return;
      }

      const winPromise = soundManager.playCorrect(currentLevel);
      const milestoneWinFullLength =
        MONEY_LEVELS[currentLevel - 1]?.checkpoint === true && currentLevel < 15;
      if (milestoneWinFullLength) {
        await Promise.all([winPromise, sleep(OUTCOME_MIN_MS)]);
      } else {
        // Q6–Q9 / Q11–Q14 : la transition part dès la fin du jingle (fondu intégré au fichier) ;
        // le plafond n'est qu'un filet de sécurité, plus long d'1 s pour le jingle de Q11–Q14.
        const outcomeMaxMs = currentLevel >= 11 ? OUTCOME_MAX_LAST_TIER_MS : OUTCOME_MAX_MS;
        await waitForSound(winPromise, OUTCOME_MIN_MS, outcomeMaxMs);
      }
      await sleep(SILENCE_BETWEEN_MS);

      await runTransitionToLevel(currentLevel + 1);
    } else {
      setAnswerStates((prev) =>
        prev.map((s, i) => {
          if (i === selectedAnswer) return 'wrong';
          if (i === currentQuestion.correctIndex) return 'correct';
          return s;
        }),
      );
      const losePromise = soundManager.playWrong(currentLevel);

      if (gameMode === 'multi') {
        setScores((prev) => {
          const newScores = [...prev];
          newScores[currentPlayer] = guaranteedMoney.amount;
          return newScores;
        });
      }

      await Promise.all([Promise.resolve(losePromise), sleep(OUTCOME_MIN_MS)]);
      setGameState(GAME_STATES.LOST);
      soundManager.playGoodbye();
    }
  }, [
    gameState,
    selectedAnswer,
    currentQuestion,
    currentLevel,
    gameMode,
    currentPlayer,
    guaranteedMoney,
    isManualRevealActive,
    runTransitionToLevel,
  ]);

  const handleContinueToNextQuestion = useCallback(() => {
    if (gameState !== GAME_STATES.TRANSITION) return;
    const resolver = nextQuestionResolverRef.current;
    if (resolver) resolver();
  }, [gameState]);

  const handleRevealAnswer = useCallback(() => {
    if (gameState !== GAME_STATES.AWAITING_REVEAL) return;
    const resolver = revealResolverRef.current;
    if (resolver) resolver();
  }, [gameState]);

  const handleCancelSelection = useCallback(() => {
    if (gameState !== GAME_STATES.SELECTED) return;
    setSelectedAnswer(null);
    setGameState(GAME_STATES.PLAYING);
    setTimerPaused(false);
    setAnswerStates(DEFAULT_ANSWER_STATES);
  }, [gameState, setTimerPaused]);

  const handleFiftyFifty = useCallback(() => {
    if (usedJokers.fifty || gameState !== GAME_STATES.PLAYING || !allAnswersRevealed) return;

    soundManager.playFiftyFifty();
    setUsedJokers((prev) => ({ ...prev, fifty: true }));

    const toEliminate = pickTwoWrongAnswersToEliminate(currentQuestion.correctIndex);

    setEliminatedAnswers(toEliminate);
    setAnswerStates((prev) => prev.map((s, i) => (toEliminate.includes(i) ? 'eliminated' : s)));
  }, [usedJokers.fifty, gameState, allAnswersRevealed, currentQuestion]);

  const handlePhoneFriend = useCallback(() => {
    if (usedJokers.phone || gameState !== GAME_STATES.PLAYING || !allAnswersRevealed) return;

    soundManager.stopBed();
    setUsedJokers((prev) => ({ ...prev, phone: true }));
    setTimerPaused(true);
    setShowPhoneDialog(true);
    void soundManager.playPhoneFriend();
    setPhoneResponse({
      message: "L'ami réfléchit...",
      confidence: null,
      isPending: true,
    });


    const thinkingDurationMs = Math.floor(Math.random() * 8000) + 13000;
    phoneResponseTimeoutRef.current = setTimeout(() => {
      const correctAnswer = currentQuestion.answers[currentQuestion.correctIndex];
      const response = getPhoneResponse(correctAnswer, currentQuestion.answers, currentLevel);
      setPhoneResponse({ ...response, isPending: false });
      phoneResponseTimeoutRef.current = null;
    }, thinkingDurationMs);
  }, [usedJokers.phone, gameState, allAnswersRevealed, currentQuestion, currentLevel, setTimerPaused]);

  // Audience Dialog
  const handleAskAudience = useCallback(() => {
    if (usedJokers.audience || gameState !== GAME_STATES.PLAYING || !allAnswersRevealed) return;

    soundManager.stopBed();
    soundManager.playAskAudience();
    setUsedJokers((prev) => ({ ...prev, audience: true }));
    setTimerPaused(true);
    setAudienceResults(null);
    setAudienceMessage('Le public prend connaissance de la question...');
    setShowAudienceDialog(true);
    audienceMessageTimeoutsRef.current.forEach((timeoutId) => clearTimeout(timeoutId));
    audienceMessageTimeoutsRef.current = [
      setTimeout(() => {
        setAudienceMessage('Le public vote...');
      }, 16000),
      setTimeout(() => {
        setAudienceMessage('Vote terminé, envoi des résultats...');
      },29000),
    ];

    audienceResponseTimeoutRef.current = setTimeout(() => {
      const results = generateAudienceResults(
        currentQuestion.correctIndex,
        eliminatedAnswers,
        currentQuestion.question,
      );
      setAudienceResults(results);
      setAudienceMessage('Résultats du public');
      audienceMessageTimeoutsRef.current = [];
      audienceResponseTimeoutRef.current = null;
    }, 32000);
  }, [usedJokers.audience, gameState, allAnswersRevealed, currentQuestion, eliminatedAnswers, setTimerPaused]);

  const closePhoneDialog = useCallback(() => {
    if (phoneResponseTimeoutRef.current) {
      clearTimeout(phoneResponseTimeoutRef.current);
      phoneResponseTimeoutRef.current = null;
    }
    setShowPhoneDialog(false);
    setTimerPaused(false);
    soundManager.stopPhoneFriend();
    soundManager.playBed(currentLevel);
  }, [currentLevel, setTimerPaused]);

  const closeAudienceDialog = useCallback(() => {
    if (audienceResponseTimeoutRef.current) {
      clearTimeout(audienceResponseTimeoutRef.current);
      audienceResponseTimeoutRef.current = null;
    }
    audienceMessageTimeoutsRef.current.forEach((timeoutId) => clearTimeout(timeoutId));
    audienceMessageTimeoutsRef.current = [];
    setShowAudienceDialog(false);
    setAudienceMessage('');
    setTimerPaused(false);
    soundManager.stopAskAudience();
    soundManager.playBed(currentLevel);
  }, [currentLevel, setTimerPaused]);

  const handleSelectMoneyLevel = useCallback(
    (level) => {
      if (gameState !== GAME_STATES.PLAYING) return;
      if (!Number.isInteger(level) || level < 1 || level > questions.length) return;
      if (level === currentLevel) return;

      setCurrentLevel(level);
      setGameState(GAME_STATES.PLAYING);
      setTimerPaused(false);
      resetRoundState();
      soundManager.playBed(level);
      setShowMoneyTree(false);
    },
    [gameState, questions.length, currentLevel, resetRoundState, setTimerPaused],
  );

  const maybeResumeBedAfterUnmute = useCallback((previousVol, nextVol) => {
    if (previousVol > 0 || nextVol <= 0) return;
    const bedOk =
      gameState === GAME_STATES.PLAYING || gameState === GAME_STATES.SELECTED;
    if (!bedOk) return;
    if (showPhoneDialog || showAudienceDialog) return;
    soundManager.playBed(currentLevel);
  }, [gameState, currentLevel, showPhoneDialog, showAudienceDialog]);

  const setMasterVolume = useCallback((v) => {
    const prev = soundManager.volume;
    soundManager.setVolume(v);
    const next = soundManager.volume;
    setMasterVolumeState(next);
    persistMasterVolume(next);
    maybeResumeBedAfterUnmute(prev, next);
  }, [maybeResumeBedAfterUnmute]);

  const toggleMute = useCallback(() => {
    const prev = soundManager.volume;
    soundManager.toggleMute();
    const next = soundManager.volume;
    setMasterVolumeState(next);
    persistMasterVolume(next);
    maybeResumeBedAfterUnmute(prev, next);
  }, [maybeResumeBedAfterUnmute]);

  const handleWalkAway = useCallback(() => {
    soundManager.playWalkAwayBed(currentLevel);
    if (gameMode === 'multi') {
      setScores((prev) => {
        const newScores = [...prev];
        newScores[currentPlayer] = currentLevel > 1 ? MONEY_LEVELS[currentLevel - 2].amount : 0;
        return newScores;
      });
    }
    setGameState(GAME_STATES.WON);
  }, [gameMode, currentPlayer, currentLevel]);

  const canContinue =
    (gameState === GAME_STATES.LOST || gameState === GAME_STATES.TIMEOUT) &&
    canOfferContinue({ gameMode, level: currentLevel });

  // La transition coupe goodbye / jingle de fin de chrono (stopActiveStingers), et quitter TIMEOUT
  // annule le goodbye encore en attente.
  const handleContinueAfterError = useCallback(() => {
    if (!canContinue) return;
    setIsContinueMode(true);
    void runTransitionToLevel(currentLevel + 1);
  }, [canContinue, currentLevel, runTransitionToLevel]);

  const handleRestart = useCallback(() => {
    setIsContinueMode(false);
    setErrorCount(0);
    setFrozenGain(null);
    setCurrentLevel(1);
    setTransitionLevel(null);
    resetRoundState();
    setUsedJokers({ fifty: false, phone: false, audience: false });
    setCurrentPlayer(0);
    setScores([0, 0]);
    setTimeRemaining(timerDuration);
    setTimerPaused(false);
    nextQuestionResolverRef.current = null;
    setIsAwaitingNextQuestionClick(false);
    setGameState(GAME_STATES.INTRO);
    startIntroSequence();
  }, [resetRoundState, timerDuration, startIntroSequence, setTimeRemaining, setTimerPaused]);

  return {
    currentLevel,
    gameState,
    selectedAnswer,
    answerStates,
    usedJokers,
    eliminatedAnswers,
    phoneResponse,
    showPhoneDialog,
    audienceResults,
    audienceMessage,
    showAudienceDialog,
    revealedCount,
    allAnswersRevealed,
    handleRevealNextAnswer,
    handleRevealAllAnswers,
    timerEnabled,
    timeRemaining,
    isAwaitingNextQuestionClick,
    showIntroStartButton,
    handleBeginIntroGame,
    isIntroSoundBlocked,
    handlePlayIntroSound: startIntroSequence,
    masterVolume,
    setMasterVolume,
    isMuted: masterVolume <= 0,
    showMoneyTree,
    setShowMoneyTree,
    transitionLevel,
    gameMode,
    playerNames,
    currentPlayer,
    scores,
    currentQuestion,
    currentMoney,
    guaranteedMoney,
    overlayLevel,
    overlayMoney,
    handleSelectAnswer,
    handleConfirmAnswer,
    handleContinueToNextQuestion,
    handleRevealAnswer,
    handleCancelSelection,
    handleFiftyFifty,
    handlePhoneFriend,
    handleAskAudience,
    closePhoneDialog,
    closeAudienceDialog,
    handleSelectMoneyLevel,
    toggleMute,
    handleWalkAway,
    handleRestart,
    isContinueMode,
    errorCount,
    frozenGain,
    canContinue,
    handleContinueAfterError,
  };
}
