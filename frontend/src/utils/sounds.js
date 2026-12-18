// Gestionnaire audio : beds q_tier1 / q6..q15, finaux final-answer-q*-* (une piste par question Q6–15),
// jingles win-q* / lose-q*, Let's Play (Q6–15) pour l’overlay de transition,
// beds quitter1 (départ volontaire Q1–10) / quitter2 (Q11–15).
// Q6+ : vers 6,3 s, le let’s play passe la main à sa nappe en boucle (nappe de l’intro transposée),
// qui tient jusqu’au clic. Au clic « question suivante », le bed de la question suivante démarre tout
// de suite et les one-shots encore actifs (let’s play, nappe) s’effacent en 300 ms par-dessus.
// Win / lose : lecture jusqu’à la fin du fichier (pas de plafond temporel).

import bed_tier1 from '../asset/sounds/q_tier1.mp3';
import bed_q6 from '../asset/sounds/q6.mp3';
import bed_q7 from '../asset/sounds/q7.mp3';
import bed_q8 from '../asset/sounds/q8.mp3';
import bed_q9 from '../asset/sounds/q9.mp3';
import bed_q10 from '../asset/sounds/q10.mp3';
import bed_q11 from '../asset/sounds/q11.mp3';
import bed_q12 from '../asset/sounds/q12.mp3';
import bed_q13 from '../asset/sounds/q13.mp3';
import bed_q14 from '../asset/sounds/q14.mp3';
import bed_q15 from '../asset/sounds/q15.mp3';

import final_answer_q6_11 from '../asset/sounds/final-answer-q6-11.mp3';
import final_answer_q7_12 from '../asset/sounds/final-answer-q7-12.mp3';
import final_answer_q8_13 from '../asset/sounds/final-answer-q8-13.mp3';
import final_answer_q9_14 from '../asset/sounds/final-answer-q9-14.mp3';
import final_answer_q10_15 from '../asset/sounds/final-answer-q10-15.mp3';

import win_q1_5 from '../asset/sounds/win-q1-5.mp3';
import win_q5 from '../asset/sounds/win-q5.mp3';
import win_q6 from '../asset/sounds/win-q6.mp3';
import win_q7 from '../asset/sounds/win-q7.mp3';
import win_q8 from '../asset/sounds/win-q8.mp3';
import win_q9 from '../asset/sounds/win-q9.mp3';
import win_q10 from '../asset/sounds/win-q10.mp3';
import win_q11 from '../asset/sounds/win-q11.mp3';
import win_q12 from '../asset/sounds/win-q12.mp3';
import win_q13 from '../asset/sounds/win-q13.mp3';
import win_q14 from '../asset/sounds/win-q14.mp3';
import win_q15 from '../asset/sounds/win-q15.mp3';

import lose_q1_5 from '../asset/sounds/lose-q1-5.mp3';
import lose_q6 from '../asset/sounds/lose-q6.mp3';
import lose_q7 from '../asset/sounds/lose-q7.mp3';
import lose_q8 from '../asset/sounds/lose-q8.mp3';
import lose_q9 from '../asset/sounds/lose-q9.mp3';
import lose_q10 from '../asset/sounds/lose-q10.mp3';
import lose_q11 from '../asset/sounds/lose-q11.mp3';
import lose_q12 from '../asset/sounds/lose-q12.mp3';
import lose_q13 from '../asset/sounds/lose-q13.mp3';
import lose_q14 from '../asset/sounds/lose-q14.mp3';
import lose_q15 from '../asset/sounds/lose-q15.mp3';

import fifty_fifty_sfx from '../asset/sounds/fifty_fifty.mp3';
import phone_friend_sfx from '../asset/sounds/phone_friend.mp3';
import ask_audience_sfx from '../asset/sounds/ask_audience.mp3';
import time_up from '../asset/sounds/time_up.mp3';
import goodbye from '../asset/sounds/goodbye.mp3';
import quitter_bed_q1_10 from '../asset/sounds/quitter1.mp3';
import quitter_bed_q11_15 from '../asset/sounds/quitter2.mp3';
import start_game from '../asset/sounds/start-game.mp3';

import lets_play_q6 from "../asset/sounds/13 Let's Play €3,000.mp3";
import lets_play_q7 from "../asset/sounds/18 Let's Play €6,000.mp3";
import lets_play_q8 from "../asset/sounds/23 Let's Play €12,000.mp3";
import lets_play_q9 from "../asset/sounds/28 Let's Play €24,000.mp3";
import lets_play_q10 from "../asset/sounds/33 Let's Play €48,000.mp3";
import lets_play_q11 from "../asset/sounds/38 Let's Play €72,000.mp3";
import lets_play_q12 from "../asset/sounds/43 Let's Play €100,000.mp3";
import lets_play_q13 from "../asset/sounds/48 Let's Play €150,000.mp3";
import lets_play_q14 from "../asset/sounds/53 Let's Play €300,000.mp3";
import lets_play_q15 from "../asset/sounds/58 Let's Play €1,000,000.mp3";

import lets_play_pad_c from '../asset/sounds/lets-play-pad-c.mp3';
import lets_play_pad_csharp from '../asset/sounds/lets-play-pad-csharp.mp3';
import lets_play_pad_d from '../asset/sounds/lets-play-pad-d.mp3';
import lets_play_pad_dsharp from '../asset/sounds/lets-play-pad-dsharp.mp3';

/**
 * Final answer Q6–15 : une piste par « début de fenêtre » (6→q6-11 … 10→q10-15).
 * Q11–15 réutilisent les 5 mêmes fichiers dans l’ordre (q6-11 … q10-15), pas q10-15 partout
 * (éviter le max(start) sur les fenêtres qui se chevauchent).
 */
const FINAL_ANSWER_CLIP_BY_START = {
  6: final_answer_q6_11,
  7: final_answer_q7_12,
  8: final_answer_q8_13,
  9: final_answer_q9_14,
  10: final_answer_q10_15,
};

const FINAL_ANSWER_BY_LEVEL = (() => {
  const map = {};
  for (let level = 6; level <= 15; level += 1) {
    const startKey = level <= 10 ? level : level - 5;
    map[level] = FINAL_ANSWER_CLIP_BY_START[startKey];
  }
  return map;
})();

const LEVEL_SOUNDS = {
  1: { letsPlay: null, bed: bed_tier1, final: null, win: win_q1_5, lose: lose_q1_5 },
  2: { letsPlay: null, bed: bed_tier1, final: null, win: win_q1_5, lose: lose_q1_5 },
  3: { letsPlay: null, bed: bed_tier1, final: null, win: win_q1_5, lose: lose_q1_5 },
  4: { letsPlay: null, bed: bed_tier1, final: null, win: win_q1_5, lose: lose_q1_5 },
  5: { letsPlay: null, bed: bed_tier1, final: null, win: win_q5, lose: lose_q1_5 },
  6: { letsPlay: lets_play_q6, bed: bed_q6, final: FINAL_ANSWER_BY_LEVEL[6], win: win_q6, lose: lose_q6 },
  7: { letsPlay: lets_play_q7, bed: bed_q7, final: FINAL_ANSWER_BY_LEVEL[7], win: win_q7, lose: lose_q7 },
  8: { letsPlay: lets_play_q8, bed: bed_q8, final: FINAL_ANSWER_BY_LEVEL[8], win: win_q8, lose: lose_q8 },
  9: { letsPlay: lets_play_q9, bed: bed_q9, final: FINAL_ANSWER_BY_LEVEL[9], win: win_q9, lose: lose_q9 },
  10: { letsPlay: lets_play_q10, bed: bed_q10, final: FINAL_ANSWER_BY_LEVEL[10], win: win_q10, lose: lose_q10 },
  11: { letsPlay: lets_play_q11, bed: bed_q11, final: FINAL_ANSWER_BY_LEVEL[11], win: win_q11, lose: lose_q11 },
  12: { letsPlay: lets_play_q12, bed: bed_q12, final: FINAL_ANSWER_BY_LEVEL[12], win: win_q12, lose: lose_q12 },
  13: { letsPlay: lets_play_q13, bed: bed_q13, final: FINAL_ANSWER_BY_LEVEL[13], win: win_q13, lose: lose_q13 },
  14: { letsPlay: lets_play_q14, bed: bed_q14, final: FINAL_ANSWER_BY_LEVEL[14], win: win_q14, lose: lose_q14 },
  15: { letsPlay: lets_play_q15, bed: bed_q15, final: FINAL_ANSWER_BY_LEVEL[15], win: win_q15, lose: lose_q15 },
};

/**
 * Q6+ : nappe en boucle qui relaie le Let's Play jusqu'au clic « Question suivante ». C'est la nappe
 * de l'intro (start-game), transposée dans la tonalité mesurée sur chaque Let's Play :
 * Do Q6/Q7/Q11/Q12, Do# Q8/Q13, Ré Q9/Q14, Ré# Q10/Q15.
 */
const LETS_PLAY_PAD_BY_LEVEL = {
  6: lets_play_pad_c,
  7: lets_play_pad_c,
  8: lets_play_pad_csharp,
  9: lets_play_pad_d,
  10: lets_play_pad_dsharp,
  11: lets_play_pad_c,
  12: lets_play_pad_c,
  13: lets_play_pad_csharp,
  14: lets_play_pad_d,
  15: lets_play_pad_dsharp,
};

const SFX = {
  fiftyFifty: fifty_fifty_sfx,
  phoneFriend: phone_friend_sfx,
  askAudience: ask_audience_sfx,
  timeUp: time_up,
  goodbye,
  startGame: start_game,
};

/** Bed de départ volontaire : Q1–10 → quitter1, Q11–15 → quitter2. */
const WALK_AWAY_BED = {
  q1_10: quitter_bed_q1_10,
  q11_15: quitter_bed_q11_15,
};

function walkAwayBedSrcForLevel(level) {
  if (!Number.isFinite(level) || level < 11) return WALK_AWAY_BED.q1_10;
  return WALK_AWAY_BED.q11_15;
}

/** Q6+ : durée du fondu de la musique de question quand la piste « dernier mot » démarre. */
const BED_TO_FINAL_FADE_MS = 800;
/** Q6+ : durée du fondu du Let's Play au clic « question suivante », pendant que le bed démarre. */
const LETS_PLAY_FADE_MS = 300;
/** Q6+ : durée du fondu de la piste « dernier mot » sous le jingle du verdict. */
const VERDICT_FADE_MS = 300;
/** Q6+ : instant (depuis le départ du Let's Play) où il passe la main à sa nappe en boucle. */
const LETS_PLAY_PAD_AT_MS = 6300;
/** Q6+ : durée du fondu enchaîné Let's Play → nappe ; il finit avant que le Let's Play ne s'éteigne. */
const LETS_PLAY_PAD_CROSSFADE_MS = 2000;
/** Pas de mise à jour du volume pendant un fondu. */
const FADE_TICK_MS = 25;

let volumeControlSupported = null;

/**
 * iOS / iPadOS ignorent `audio.volume` (toujours 1) : les fondus y redeviennent des coupures nettes.
 * Testé une seule fois, à la première demande.
 */
function supportsVolumeControl() {
  if (volumeControlSupported === null) {
    try {
      const probe = new Audio();
      probe.volume = 0.5;
      volumeControlSupported = Math.abs(probe.volume - 0.5) < 0.01;
    } catch (_) {
      volumeControlSupported = false;
    }
  }
  return volumeControlSupported;
}

class SoundManager {
  constructor() {
    this.bed = null;
    this.bedSrc = null;
    this.oneshots = new Set();
    this.oneShotCache = new Map();
    /** Gain principal 0–1 (0 = silence, équivalent ancien « muet »). */
    this.volume = 0.7;
    /** Dernière valeur > 0 avant passage à 0 (mute ou curseur à zéro), pour toggle mute. */
    this._volumeBeforeMute = 0.7;
    this.bedVolume = 0.35;
    /** Départ volontaire (quitter1/2) : même échelle que les SFX, plus fort que les beds de question. */
    this.walkAwayBedVolume = 1;
    this.initialized = false;
    /** Fondus en cours : élément audio → { complete, cancel } (terminer net / abandonner). */
    this._fades = new Map();
    /** Minuteur du relais Let's Play → nappe, et Let's Play en train de s'effacer sous la nappe. */
    this._padTimer = null;
    this._handedOffLetsPlay = null;
  }

  /** @returns {boolean} */
  get isMuted() {
    return this.volume <= 0;
  }

  /**
   * @param {number} v — gain 0–1
   * @returns {number} valeur réellement appliquée
   */
  setVolume(v) {
    const clamped = Math.min(1, Math.max(0, Number(v)));
    if (!Number.isFinite(clamped)) return this.volume;
    const prev = this.volume;
    if (clamped === 0 && prev > 0) {
      this._volumeBeforeMute = prev;
    }
    this.volume = clamped;
    /** Ne pas arrêter le bed : le laisser tourner à gain 0 pour éviter un redémarrage au remontage du volume. */
    this._applyVolumeToActiveOutputs();
    return this.volume;
  }

  _bedVolumeScaleForCurrentBed() {
    const src = this.bedSrc;
    if (src === WALK_AWAY_BED.q1_10 || src === WALK_AWAY_BED.q11_15) {
      return this.walkAwayBedVolume;
    }
    return this.bedVolume;
  }

  _applyVolumeToActiveOutputs() {
    if (this.bed) {
      try {
        this.bed.volume = this.volume * this._bedVolumeScaleForCurrentBed();
      } catch (_) { /* ignore */ }
    }
    this.oneshots.forEach((audio) => {
      this._cancelFade(audio); // une nappe en fondu d'entrée prend directement le nouveau volume
      try {
        audio.volume = this.volume;
      } catch (_) { /* ignore */ }
    });
  }

  init() {
    if (this.initialized) return;
    this.initialized = true;
    this.preloadCore();
  }

  /**
   * Q1–Q5 partagent les mêmes assets (q_tier1, win/lose q1-5), plus win_q5 pour le jingle palier.
   * On précharge aussi tous les SFX globaux (50:50, ami, public, time-up, goodbye, start-game) —
   * leur poids cumulé est faible et ils peuvent se déclencher dès la Q1.
   */
  preloadCore() {
    const sources = new Set();
    Object.values(SFX).forEach((src) => { if (src) sources.add(src); });
    Object.values(WALK_AWAY_BED).forEach((src) => { if (src) sources.add(src); });
    for (let level = 1; level <= 5; level += 1) {
      this._collectLevelSources(level, sources);
    }
    this._preloadSources(sources);
  }

  /**
   * Précharge les sons du `level` courant + des `lookahead` niveaux suivants.
   * Idempotent : les pistes déjà en cache sont ignorées.
   */
  preloadForLevel(level, lookahead = 1) {
    if (!Number.isFinite(level)) return;
    const sources = new Set();
    const min = Math.max(1, Math.floor(level));
    const max = Math.min(15, min + Math.max(0, Math.floor(lookahead)));
    for (let l = min; l <= max; l += 1) {
      this._collectLevelSources(l, sources);
    }
    this._preloadSources(sources);
  }

  _collectLevelSources(level, sink) {
    const conf = LEVEL_SOUNDS[level];
    if (!conf) return;
    if (conf.letsPlay) sink.add(conf.letsPlay);
    if (conf.bed) sink.add(conf.bed);
    if (conf.final) sink.add(conf.final);
    if (conf.win) sink.add(conf.win);
    if (conf.lose) sink.add(conf.lose);
    if (LETS_PLAY_PAD_BY_LEVEL[level]) sink.add(LETS_PLAY_PAD_BY_LEVEL[level]);
  }

  _preloadSources(sources) {
    sources.forEach((src) => {
      if (!src || this.oneShotCache.has(src)) return;
      try {
        const audio = new Audio(src);
        audio.preload = 'auto';
        audio.load();
        this.oneShotCache.set(src, audio);
      } catch (_) { /* ignore */ }
    });
  }

  _stopAllOneshots() {
    this._cancelPadHandoff();
    const handedOff = this._takeHandedOffLetsPlay();
    if (handedOff) this._fadeOutAndStop(handedOff, 0);
    this.oneshots.forEach((a) => {
      try {
        a.pause();
        a.currentTime = 0;
      } catch (_) { /* ignore */ }
    });
    this.oneshots.clear();
  }

  /**
   * Baisse le volume de `audio` jusqu'à 0 en `durationMs`, puis le met en pause et le rembobine.
   * Arrêt immédiat si la durée est nulle, si l'élément ne joue pas ou si le volume n'est pas réglable (iOS).
   * L'élément doit déjà être détaché du bed / des one-shots : le curseur de volume ne le touche plus.
   * @returns {Promise<void>} résolue une fois l'élément arrêté
   */
  _fadeOutAndStop(audio, durationMs) {
    if (!audio) return Promise.resolve();
    // Repart du volume courant si un autre fondu était en cours (pas de saut de volume).
    this._cancelFade(audio);
    const stop = () => {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (_) { /* ignore */ }
    };
    if (durationMs <= 0 || audio.paused || !supportsVolumeControl()) {
      stop();
      return Promise.resolve();
    }
    return this._rampVolume(audio, 0, durationMs, stop);
  }

  /**
   * Fait glisser le volume de `audio` jusqu'à `to` en `durationMs`, puis appelle `onComplete`.
   * Le fondu peut être terminé net (`_finishFade` : volume final + onComplete) ou abandonné
   * (`_cancelFade` : le volume reste où il en est).
   * @returns {Promise<void>} résolue quand le fondu est terminé ou abandonné
   */
  _rampVolume(audio, to, durationMs, onComplete = null) {
    this._cancelFade(audio);
    return new Promise((resolve) => {
      const from = audio.volume;
      const startedAt = Date.now();
      let intervalId = null;
      const end = () => {
        clearInterval(intervalId);
        this._fades.delete(audio);
        resolve();
      };
      const complete = () => {
        end();
        try {
          audio.volume = to;
        } catch (_) { /* ignore */ }
        if (onComplete) onComplete();
      };
      intervalId = window.setInterval(() => {
        const progress = Math.min(1, (Date.now() - startedAt) / durationMs);
        try {
          audio.volume = from + (to - from) * progress;
        } catch (_) { /* ignore */ }
        if (progress >= 1) complete();
      }, FADE_TICK_MS);
      this._fades.set(audio, { complete, cancel: end });
    });
  }

  /** Termine net le fondu en cours sur `audio` (volume final atteint d'un coup), s'il y en a un. */
  _finishFade(audio) {
    this._fades.get(audio)?.complete();
  }

  /** Abandonne le fondu en cours sur `audio` : le volume reste où il en est. */
  _cancelFade(audio) {
    this._fades.get(audio)?.cancel();
  }

  _finishAllFades() {
    Array.from(this._fades.values()).forEach((fade) => fade.complete());
  }

  /**
   * Fondu de sortie de tous les one-shots en cours (détachés tout de suite du jeu actif).
   * @returns {Promise<void>} résolue quand ils sont tous arrêtés
   */
  _fadeOutOneShots(durationMs) {
    this._cancelPadHandoff();
    const active = Array.from(this.oneshots);
    // Clic pendant le relais : le Let's Play encore audible s'efface aussi vite que la nappe.
    const handedOff = this._takeHandedOffLetsPlay();
    if (handedOff) active.push(handedOff);
    this.oneshots.clear();
    return Promise.all(active.map((audio) => this._fadeOutAndStop(audio, durationMs))).then(() => {});
  }

  /** Arrête les one-shots actifs et remet à zéro toutes les pistes du cache (même hors lecture). */
  _hushAllOneShotPlayers() {
    this._finishAllFades();
    this._stopAllOneshots();
    this.oneShotCache.forEach((audio) => {
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch (_) { /* ignore */ }
    });
  }

  /**
   * One-shot : promesse résolue à la fin du fichier ou sur erreur.
   * outcomeCapSec : optionnel, coupe la lecture après N s si la piste est plus longue.
   * onBlocked : optionnel, appelé si le navigateur refuse la lecture faute de clic préalable.
   */
  _playOnce(src, { volume, stopOthers = false, outcomeCapSec = null, onBlocked = null } = {}) {
    return new Promise((resolve) => {
      if (!src || this.volume <= 0) return resolve();
      try {
        if (stopOthers) this._stopAllOneshots();
        let audio = this.oneShotCache.get(src);
        if (!audio) {
          audio = new Audio(src);
          audio.preload = 'auto';
          this.oneShotCache.set(src, audio);
        }
        this._finishFade(audio);
        audio.currentTime = 0;
        audio.volume = typeof volume === 'number' ? volume : this.volume;

        let settled = false;
        let capTimer = null;

        const cleanup = () => {
          if (settled) return;
          settled = true;
          if (capTimer != null) {
            clearTimeout(capTimer);
            capTimer = null;
          }
          this.oneshots.delete(audio);
          resolve();
        };

        const armCapIfNeeded = () => {
          if (outcomeCapSec == null) return;
          const d = audio.duration;
          if (!Number.isFinite(d) || d <= outcomeCapSec) return;
          capTimer = window.setTimeout(() => {
            try {
              audio.pause();
              audio.currentTime = 0;
            } catch (_) { /* ignore */ }
            cleanup();
          }, outcomeCapSec * 1000);
        };

        audio.addEventListener('loadedmetadata', armCapIfNeeded, { once: true });
        audio.addEventListener('ended', cleanup, { once: true });
        audio.addEventListener('error', cleanup, { once: true });
        this.oneshots.add(audio);
        audio.play()
          .then(() => { armCapIfNeeded(); })
          .catch((err) => {
            if (err?.name === 'NotAllowedError' && typeof onBlocked === 'function') onBlocked();
            cleanup();
          });
      } catch (_) {
        resolve();
      }
    });
  }

  playBed(level) {
    if (this.volume <= 0) return;
    const conf = LEVEL_SOUNDS[level];
    if (!conf?.bed) return;
    if (this.bed && this.bedSrc === conf.bed && !this.bed.paused) return;
    this.stopBed();
    try {
      const audio = new Audio(conf.bed);
      audio.loop = true;
      audio.volume = this.volume * this.bedVolume;
      audio.play().catch(() => {});
      this.bed = audio;
      this.bedSrc = conf.bed;
    } catch (_) { /* ignore */ }
  }

  /**
   * @param {{ fadeMs?: number }} [options] fadeMs > 0 : fondu de sortie au lieu d'une coupure nette
   * @returns {Promise<void>} résolue une fois le bed arrêté
   */
  stopBed({ fadeMs = 0 } = {}) {
    const bed = this.bed;
    this.bed = null;
    this.bedSrc = null;
    return this._fadeOutAndStop(bed, fadeMs);
  }

  /**
   * Départ volontaire : bed quitter1 (Q1–10) ou quitter2 (Q11–15), sans boucle.
   * Coupe le bed de question et les stingers en cours.
   */
  playWalkAwayBed(level) {
    if (this.volume <= 0) return;
    const src = walkAwayBedSrcForLevel(level);
    if (!src) return;
    this.stopBed();
    this._stopAllOneshots();
    try {
      const audio = new Audio(src);
      audio.loop = false;
      audio.volume = this.volume * this.walkAwayBedVolume;
      audio.play().catch(() => {});
      this.bed = audio;
      this.bedSrc = src;
    } catch (_) { /* ignore */ }
  }

  /** Coupe les one-shots en cours (ex. jingle / « bed » de bonne réponse) sans toucher au bed de question. */
  stopActiveStingers() {
    this._stopAllOneshots();
  }

  /**
   * Q6+ : clic « question suivante » — le bed de la question cible démarre tout de suite, et le
   * let’s play (comme tout stinger encore en lecture) s’efface en LETS_PLAY_FADE_MS par-dessus.
   * Sur iOS, sans fondu, le let’s play est coupé net.
   */
  startQuestionBedAfterTransition(level) {
    this._fadeOutOneShots(LETS_PLAY_FADE_MS);
    this.playBed(level);
  }

  _cancelPadHandoff() {
    if (this._padTimer != null) {
      clearTimeout(this._padTimer);
      this._padTimer = null;
    }
  }

  /** Rend (et oublie) le Let's Play qui s'efface sous sa nappe, s'il y en a un. */
  _takeHandedOffLetsPlay() {
    const audio = this._handedOffLetsPlay;
    this._handedOffLetsPlay = null;
    return audio;
  }

  /**
   * Programme le relais du Let's Play par sa nappe en boucle : à LETS_PLAY_PAD_AT_MS, s'il joue encore
   * (pas de clic entre-temps), fondu enchaîné de LETS_PLAY_PAD_CROSSFADE_MS. Sur iOS : bascule nette.
   */
  _schedulePadHandoff(letsPlay, padSrc) {
    this._cancelPadHandoff();
    if (!letsPlay || !padSrc) return;
    this._padTimer = window.setTimeout(() => {
      this._padTimer = null;
      if (!this.oneshots.has(letsPlay) || this.volume <= 0) return;
      this.oneshots.delete(letsPlay);
      this._handedOffLetsPlay = letsPlay;
      this._fadeOutAndStop(letsPlay, LETS_PLAY_PAD_CROSSFADE_MS).then(() => {
        if (this._handedOffLetsPlay === letsPlay) this._handedOffLetsPlay = null;
      });
      this._startLoop(padSrc, LETS_PLAY_PAD_CROSSFADE_MS);
    }, LETS_PLAY_PAD_AT_MS);
  }

  /**
   * Lance `src` en boucle parmi les one-shots (donc coupé ou effacé comme eux), avec un fondu d'entrée.
   * @returns {HTMLAudioElement|null}
   */
  _startLoop(src, fadeInMs) {
    try {
      let audio = this.oneShotCache.get(src);
      if (!audio) {
        audio = new Audio(src);
        audio.preload = 'auto';
        this.oneShotCache.set(src, audio);
      }
      this._cancelFade(audio);
      audio.loop = true;
      audio.currentTime = 0;
      const fadeIn = fadeInMs > 0 && supportsVolumeControl();
      audio.volume = fadeIn ? 0 : this.volume;
      this.oneshots.add(audio);
      audio.play().catch(() => this.oneshots.delete(audio));
      if (fadeIn) this._rampVolume(audio, this.volume, fadeInMs);
      return audio;
    } catch (_) {
      return null;
    }
  }

  playLetsPlay(level) {
    if (level >= 6) this.stopBed();
    const conf = LEVEL_SOUNDS[level];
    const done = this._playOnce(conf?.letsPlay);
    // Q6+ : la nappe en boucle prend le relais et tient jusqu'au clic « Question suivante ».
    this._schedulePadHandoff(this.oneShotCache.get(conf?.letsPlay), LETS_PLAY_PAD_BY_LEVEL[level]);
    return done;
  }

  playFinalAnswer(level) {
    // Q6+ : la musique de la question s'efface pendant que la piste « dernier mot » démarre.
    if (level >= 6) this.stopBed({ fadeMs: BED_TO_FINAL_FADE_MS });
    const conf = LEVEL_SOUNDS[level];
    return this._playOnce(conf?.final, { stopOthers: true });
  }

  /**
   * Jingle du verdict. Q6–Q15 : la piste « dernier mot » s’efface en VERDICT_FADE_MS sous le jingle,
   * qui part tout de suite. Q1–Q5 (pas de piste « dernier mot ») : coupure nette, comme avant.
   */
  _playVerdict(level, src) {
    if (level < 6) return this._playOnce(src, { stopOthers: true });
    this._fadeOutOneShots(VERDICT_FADE_MS);
    return this._playOnce(src);
  }

  playCorrect(level) {
    // Q5 (1er palier) : couper q_tier1 avant le jingle milestone ; Q6+ idem pour le bed de question.
    if (level >= 5) this.stopBed();
    return this._playVerdict(level, LEVEL_SOUNDS[level]?.win);
  }

  playWrong(level) {
    this.stopBed();
    return this._playVerdict(level, LEVEL_SOUNDS[level]?.lose);
  }

  /**
   * Intro « pour 200 € » (VO start-game). Coupe aussi le bed encore actif : la musique de départ
   * volontaire (quitter1/2) continuait sous l’intro après « Rejouer ».
   * @param {{ onBlocked?: () => void }} [options] onBlocked : lecture refusée par le navigateur
   *   (page rechargée, aucun clic encore) — l’intro doit être relancée depuis un clic.
   */
  playStartGame({ onBlocked = null } = {}) {
    this.stopBed();
    return this._playOnce(SFX.startGame, { stopOthers: true, onBlocked });
  }

  playFiftyFifty()   { return this._playOnce(SFX.fiftyFifty); }
  playPhoneFriend()  { return this._playOnce(SFX.phoneFriend); }
  stopPhoneFriend()  { this._hushAllOneShotPlayers(); }
  playAskAudience()  { return this._playOnce(SFX.askAudience); }
  stopAskAudience()  { this._hushAllOneShotPlayers(); }
  playTimeUp()       { this.stopBed(); return this._playOnce(SFX.timeUp, { stopOthers: true }); }
  playGoodbye()      { return this._playOnce(SFX.goodbye); }

  /** Coupe VO / stingers (y compris cache), puis bed du niveau (`playBed` arrête déjà l’ancien bed). */
  silenceAllVoThenPlayBed(level) {
    this._hushAllOneShotPlayers();
    this.playBed(level);
  }

  setMuted(muted) {
    if (muted) {
      if (this.volume > 0) this._volumeBeforeMute = this.volume;
      this.setVolume(0);
    } else {
      const restore = this._volumeBeforeMute > 0 ? this._volumeBeforeMute : 0.7;
      this.setVolume(restore);
    }
  }

  toggleMute() {
    if (this.volume > 0) {
      this._volumeBeforeMute = this.volume;
      this.setVolume(0);
    } else {
      const restore = this._volumeBeforeMute > 0 ? this._volumeBeforeMute : 0.7;
      this.setVolume(restore);
    }
    return this.volume <= 0;
  }
}

export const soundManager = new SoundManager();
