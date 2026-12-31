import { GAME_STATES } from './gameConstants';

/**
 * « Continuer après une erreur » (mode solo) : la partie reprend à Q+1, le gain est figé à la
 * 1re erreur et chaque erreur est comptée jusqu'au bilan de fin de série.
 */
export const TOTAL_LEVELS = 15;

const CONTINUE_TITLE = 'Continuer ?';
const CONTINUE_CONFIRM_LABEL = 'Oui, continuer';

export function formatErrorCount(n) {
  return `${n} ${n > 1 ? 'erreurs' : 'erreur'}`;
}

/** Continuer n'existe qu'en solo, et pas sur la dernière question (il n'y a pas de Q+1). */
export function canOfferContinue({ gameMode, level }) {
  return gameMode === 'solo' && level < TOTAL_LEVELS;
}

/** Fin d'une série continuée : Q15 réussie, ratée ou temps écoulé. */
export function isSeriesSummary({ isContinueMode, gameState, level }) {
  if (!isContinueMode) return false;
  if (gameState === GAME_STATES.MILLION) return true;
  const isLoss = gameState === GAME_STATES.LOST || gameState === GAME_STATES.TIMEOUT;
  return isLoss && level === TOTAL_LEVELS;
}

/** Textes du pop-up de confirmation ; `errorCount` inclut l'erreur en cours. */
export function getContinueConfirmCopy({ isContinueMode, frozenGainDisplay, errorCount }) {
  const description = isContinueMode
    ? `Votre gain est figé à ${frozenGainDisplay}. Cette erreur est comptée (${errorCount} au total).`
    : `Vous repartez avec ${frozenGainDisplay} : ce gain est définitif. \n  Chaque nouvelle erreur sera comptée.`;
  return { title: CONTINUE_TITLE, description, confirmLabel: CONTINUE_CONFIRM_LABEL };
}

export function getSeriesScore(errorCount) {
  return { correctCount: TOTAL_LEVELS - errorCount, errorCount };
}
