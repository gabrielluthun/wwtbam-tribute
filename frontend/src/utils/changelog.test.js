import { CHANGELOG, CURRENT_VERSION, formatReleaseDate, splitBold } from './changelog';

const toNumbers = (version) => version.replace(/^v/, '').split('.').map(Number);

const compareVersions = (a, b) => {
  const [x, y] = [toNumbers(a), toNumbers(b)];
  for (let i = 0; i < 3; i += 1) {
    if (x[i] !== y[i]) return x[i] - y[i];
  }
  return 0;
};

describe('changelog', () => {
  test('liste les 12 versions, de la plus récente à la plus ancienne', () => {
    expect(CHANGELOG).toHaveLength(12);
    const versions = CHANGELOG.map((entry) => entry.version);
    expect(new Set(versions).size).toBe(versions.length);
    for (let i = 1; i < versions.length; i += 1) {
      expect(compareVersions(versions[i - 1], versions[i])).toBeGreaterThan(0);
    }
    expect(versions[versions.length - 1]).toBe('v0.1.0');
  });

  test('la version actuelle est la plus récente', () => {
    expect(CURRENT_VERSION).toBe('v2.2.0');
    expect(CHANGELOG[0].version).toBe(CURRENT_VERSION);
  });

  test('chaque version a un titre, une date, un résumé et au moins une section remplie', () => {
    CHANGELOG.forEach((entry) => {
      expect(entry.title).toBeTruthy();
      expect(entry.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(entry.summary).toBeTruthy();
      expect(entry.sections.length).toBeGreaterThan(0);
      entry.sections.forEach((section) => {
        expect(section.title).toBeTruthy();
        expect(section.items.length).toBeGreaterThan(0);
      });
    });
  });

  test('seul le prototype est marqué comme jamais mis en ligne', () => {
    const neverReleased = CHANGELOG.filter((entry) => entry.neverReleased).map((entry) => entry.version);
    expect(neverReleased).toEqual(['v0.1.0']);
  });

  test('formatReleaseDate écrit la date en français abrégé', () => {
    expect(formatReleaseDate('2026-12-18')).toBe('18 déc. 2026');
    expect(formatReleaseDate('2026-05-03')).toBe('3 mai 2026');
    expect(formatReleaseDate('2026-04-20')).toBe('20 avr. 2026');
  });

  test('splitBold découpe le texte autour des **passages en gras**', () => {
    expect(splitBold('a **b** c')).toEqual([
      { text: 'a ', bold: false },
      { text: 'b', bold: true },
      { text: ' c', bold: false },
    ]);
    expect(splitBold('sans gras')).toEqual([{ text: 'sans gras', bold: false }]);
  });
});
