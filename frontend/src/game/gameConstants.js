/** États de la machine de jeu (écran + flux async). */
export const GAME_STATES = {
  INTRO: 'intro',
  PLAYING: 'playing',
  SELECTED: 'selected',
  REVEALING: 'revealing',
  AWAITING_REVEAL: 'awaiting_reveal',
  TRANSITION: 'transition',
  WON: 'won',
  LOST: 'lost',
  MILLION: 'million',
  TIMEOUT: 'timeout',
};

export const DEFAULT_ANSWER_STATES = ['default', 'default', 'default', 'default'];

/**
 * Pauses et durées du flux audio / transitions.
 * Calage mesuré (fichiers du dossier sounds) : win paliers Q5 / Q10 9 456 / 10 083 ms (joués en entier) ;
 * win q6–q9 7 024 ms, fondu intégré de 5 300 à 6 800 ms pour finir avant OUTCOME_MAX_MS ;
 * win q11–q14 8 024 ms, fondu intégré de 6 300 à 7 800 ms pour finir avant OUTCOME_MAX_LAST_TIER_MS ;
 * win q15 22,9 s (écran Millionnaire) ; Let’s Play ~11,2 s ; lose 3,9–5,5 s (q15 8,3 s).
 */
export const OUTCOME_MIN_MS = 6000;
export const OUTCOME_MAX_MS = 7000;
/** Q11–Q14 : leur jingle gagné retombe plus lentement, on le laisse s'éteindre 1 s de plus. */
export const OUTCOME_MAX_LAST_TIER_MS = 8000;
/** Délai avant d’afficher « Débuter la partie » sur l’overlay « Pour 200 € » (VO d’accroche). */
export const INTRO_START_BUTTON_MS = 4200;
export const LETSPLAY_MIN_MS = 2500;
export const LETSPLAY_MAX_MS = 3500;
export const SILENCE_BETWEEN_MS = 50;
export const TRANSITION_OVERLAY_LEAD_MS = 700;

/** Révélation manuelle à partir de la question 6 */
export const MANUAL_REVEAL_ENABLED = true;
