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
 * win q6–q9 6 800 ms (fondu intégré 5 300 → 6 800 ms) et q11–q14 7 800 ms (fondu 6 300 → 7 800 ms) :
 * les fichiers s’arrêtent à la fin de leur fondu, et la transition (« Question N pour X € ») part
 * dès la fin du jingle ; OUTCOME_MAX_* ne servent plus que de filet de sécurité (durée + 1 s).
 * win q15 22,9 s (écran Millionnaire) ; lose 3,9–5,5 s (q15 8,3 s).
 * Let’s Play ~11,0 s, attaque dès 0 ms (entendu LETSPLAY_AFTER_OVERLAY_MS après l’écran), relayé à
 * 6 300 ms par sa nappe en boucle jusqu’au clic « Question suivante » (voir sounds.js).
 */
export const OUTCOME_MIN_MS = 6000;
export const OUTCOME_MAX_MS = 7800;
/** Q11–Q14 : leur jingle gagné retombe plus lentement et s'éteint 1 s plus tard. */
export const OUTCOME_MAX_LAST_TIER_MS = 8800;
/** Délai avant d’afficher « Débuter la partie » sur l’overlay « Pour 200 € » (VO d’accroche). */
export const INTRO_START_BUTTON_MS = 4200;
export const LETSPLAY_MIN_MS = 2500;
export const LETSPLAY_MAX_MS = 3500;
export const SILENCE_BETWEEN_MS = 50;
/** Délai entre l'apparition de « Question N pour X € » et le remplacement de la question (overlay opaque). */
export const TRANSITION_OVERLAY_LEAD_MS = 700;
/** Q6+ : délai entre l'apparition de « Question N pour X € » et le départ du Let's Play. */
export const LETSPLAY_AFTER_OVERLAY_MS = 100;

/** Révélation manuelle à partir de la question 6 */
export const MANUAL_REVEAL_ENABLED = true;
