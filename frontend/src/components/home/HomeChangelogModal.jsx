import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';
import { CHANGELOG, CURRENT_VERSION, formatReleaseDate, splitBold } from '../../utils/changelog';

const RichText = ({ text }) =>
  splitBold(text).map((part, index) =>
    part.bold ? <strong key={index}>{part.text}</strong> : <span key={index}>{part.text}</span>,
  );

/**
 * Fenêtre « Nouveautés » de l'écran titre : frise des versions, la plus récente en haut.
 * Pastille or = version actuelle, cyan = versions passées, grise = prototype jamais mis en ligne.
 */
export const HomeChangelogModal = ({ isOpen, onClose }) => {
  // Tout est replié à l'ouverture : la frise se lit d'un coup d'œil, le détail se déplie à la demande.
  const [expandedVersions, setExpandedVersions] = useState(() => new Set());

  const toggleVersion = (version) => {
    setExpandedVersions((prev) => {
      const next = new Set(prev);
      if (next.has(version)) next.delete(version);
      else next.add(version);
      return next;
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-testid="home-changelog-modal"
        >
          <motion.div
            className="home-help-modal changelog-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="changelog-title"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="home-help-header">
              <div>
                <h3 id="changelog-title">Les nouveautés du jeu</h3>
                <p className="home-help-intro">
                  Chaque étape du jeu, de la première version à aujourd’hui.
                </p>
              </div>
              <button
                className="home-help-close"
                onClick={onClose}
                aria-label="Fermer les nouveautés"
              >
                <X size={18} />
              </button>
            </div>

            <ol className="changelog-timeline">
              {CHANGELOG.map((release) => {
                const isCurrent = release.version === CURRENT_VERSION;
                const isExpanded = expandedVersions.has(release.version);
                const detailsId = `changelog-details-${release.version}`;
                const entryClass = [
                  'changelog-entry',
                  isCurrent ? 'is-current' : '',
                  release.neverReleased ? 'is-prototype' : '',
                ].join(' ');

                return (
                  <li key={release.version} className={entryClass}>
                    <span className="changelog-marker" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="changelog-meta">
                        <span className="changelog-version">{release.version}</span>
                        <span aria-hidden="true">·</span>
                        <time dateTime={release.date}>{formatReleaseDate(release.date)}</time>
                        {isCurrent && <span className="changelog-pill changelog-pill--current">Version actuelle</span>}
                        {release.neverReleased && (
                          <span className="changelog-pill changelog-pill--prototype">Jamais mise en ligne</span>
                        )}
                      </p>
                      <h4 className="changelog-title">{release.title}</h4>
                      <p className="changelog-summary">{release.summary}</p>
                      <button
                        type="button"
                        className="changelog-toggle"
                        onClick={() => toggleVersion(release.version)}
                        aria-expanded={isExpanded}
                        aria-controls={detailsId}
                      >
                        {isExpanded ? 'Masquer le détail' : 'Voir le détail'}
                        <ChevronDown size={16} className={`home-help-chevron ${isExpanded ? 'is-open' : ''}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            id={detailsId}
                            className="changelog-details"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                          >
                            <div className="changelog-details-inner">
                              {release.sections.map((section) => (
                                <section key={section.title} className="changelog-section">
                                  <h5>
                                    <span aria-hidden="true">{section.emoji}</span>
                                    {section.title}
                                  </h5>
                                  <ul>
                                    {section.items.map((item) => (
                                      <li key={item}>
                                        <RichText text={item} />
                                      </li>
                                    ))}
                                  </ul>
                                </section>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </li>
                );
              })}
            </ol>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
