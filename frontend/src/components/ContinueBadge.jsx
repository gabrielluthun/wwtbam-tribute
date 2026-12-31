import { memo } from 'react';
import { Lock } from 'lucide-react';
import { formatEuro } from '../utils/gameData';
import { formatErrorCount } from '../game/continueAfterError';

/**
 * Mode continuer : plaque en losange (forme des réponses du jeu) qui remplace « Partir avec ».
 * Pastille or = gain figé, pastille rouge = erreurs de la série.
 */
const ContinueBadgeBase = ({ frozenGain, errorCount, compact = false, className = '', testId }) => {
  const gainDisplay = formatEuro(frozenGain ?? 0);
  const errorLabel = formatErrorCount(errorCount).replace(/^\d+\s/, '');

  return (
    <div
      className={`continue-badge ${compact ? 'continue-badge--compact' : ''} ${className}`}
      role="status"
      aria-label={`Gain retenu : ${gainDisplay}, ${formatErrorCount(errorCount)}`}
      data-testid={testId}
    >
      <div className="continue-badge-frame">
        <div className="continue-badge-inner" aria-hidden="true">
          <span className="continue-badge-hex continue-badge-hex--gold">
            <Lock size={compact ? 12 : 14} strokeWidth={2.5} />
          </span>
          <span className="flex flex-col leading-tight text-left">
            <span className="continue-badge-label">Gain retenu</span>
            <span className="continue-badge-amount">{gainDisplay}</span>
          </span>
          <span className="continue-badge-divider" />
          <span className="continue-badge-hex continue-badge-hex--red">{errorCount}</span>
          <span className="continue-badge-label continue-badge-label--errors">{errorLabel}</span>
        </div>
      </div>
    </div>
  );
};

export const ContinueBadge = memo(ContinueBadgeBase);
