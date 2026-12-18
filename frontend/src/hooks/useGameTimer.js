import { useState, useEffect, useRef } from 'react';
import { GAME_STATES } from '../game/gameConstants';

/**
 * Timer de question : décompte jusqu'à l'état TIMEOUT (le son de fin est joué par useGame).
 * `holdTimer` : gèle le décompte (ex. réponses pas encore toutes affichées).
 */
export function useGameTimer({ gameState, setGameState, currentLevel, holdTimer = false }) {
  const [timerEnabled, setTimerEnabled] = useState(false);
  const [timerDuration, setTimerDuration] = useState(30);
  const [timeRemaining, setTimeRemaining] = useState(30);
  const [timerPaused, setTimerPaused] = useState(false);
  const timerRef = useRef(null);

  const isCounting = timerEnabled && gameState === GAME_STATES.PLAYING && !timerPaused && !holdTimer;

  useEffect(() => {
    if (!isCounting) {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          timerRef.current = null;
          setGameState(GAME_STATES.TIMEOUT);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isCounting, currentLevel, setGameState]);

  useEffect(() => {
    if (timerEnabled) {
      setTimeRemaining(timerDuration);
    }
  }, [currentLevel, timerEnabled, timerDuration]);

  return {
    timerEnabled,
    setTimerEnabled,
    timerDuration,
    setTimerDuration,
    timeRemaining,
    setTimeRemaining,
    timerPaused,
    setTimerPaused,
  };
}
