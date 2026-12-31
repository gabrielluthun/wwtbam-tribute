import {
  TOTAL_LEVELS,
  formatErrorCount,
  canOfferContinue,
  isSeriesSummary,
  getContinueConfirmCopy,
  getSeriesScore,
} from './continueAfterError';

describe('continueAfterError', () => {
  test('la série compte 15 questions', () => {
    expect(TOTAL_LEVELS).toBe(15);
  });

  test('formatErrorCount accorde « erreur »', () => {
    expect(formatErrorCount(0)).toBe('0 erreur');
    expect(formatErrorCount(1)).toBe('1 erreur');
    expect(formatErrorCount(3)).toBe('3 erreurs');
  });

  test('canOfferContinue : solo uniquement, jamais sur la Q15', () => {
    expect(canOfferContinue({ gameMode: 'solo', level: 7 })).toBe(true);
    expect(canOfferContinue({ gameMode: 'solo', level: 14 })).toBe(true);
    expect(canOfferContinue({ gameMode: 'solo', level: 15 })).toBe(false);
    expect(canOfferContinue({ gameMode: 'multi', level: 7 })).toBe(false);
  });

  test('isSeriesSummary : bilan en fin de série continuée', () => {
    expect(isSeriesSummary({ isContinueMode: true, gameState: 'million', level: 15 })).toBe(true);
    expect(isSeriesSummary({ isContinueMode: false, gameState: 'million', level: 15 })).toBe(false);
    expect(isSeriesSummary({ isContinueMode: true, gameState: 'lost', level: 15 })).toBe(true);
    expect(isSeriesSummary({ isContinueMode: true, gameState: 'timeout', level: 15 })).toBe(true);
    expect(isSeriesSummary({ isContinueMode: false, gameState: 'lost', level: 15 })).toBe(false);
    expect(isSeriesSummary({ isContinueMode: true, gameState: 'lost', level: 9 })).toBe(false);
    expect(isSeriesSummary({ isContinueMode: true, gameState: 'won', level: 9 })).toBe(false);
  });

  test('getContinueConfirmCopy : 1re erreur', () => {
    expect(
      getContinueConfirmCopy({ isContinueMode: false, frozenGainDisplay: '1 500 €', errorCount: 1 }),
    ).toEqual({
      title: 'Continuer ?',
      description: 'Vous repartez avec 1 500 € : ce gain est définitif. \n  Chaque nouvelle erreur sera comptée.',
      confirmLabel: 'Oui, continuer',
    });
  });

  test('getContinueConfirmCopy : erreurs suivantes', () => {
    expect(
      getContinueConfirmCopy({ isContinueMode: true, frozenGainDisplay: '1 500 €', errorCount: 3 }),
    ).toEqual({
      title: 'Continuer ?',
      description: 'Votre gain est figé à 1 500 €. Cette erreur est comptée (3 au total).',
      confirmLabel: 'Oui, continuer',
    });
  });

  test('getSeriesScore : bonnes réponses sur 15', () => {
    expect(getSeriesScore(3)).toEqual({ correctCount: 12, errorCount: 3 });
    expect(getSeriesScore(0)).toEqual({ correctCount: 15, errorCount: 0 });
  });
});
