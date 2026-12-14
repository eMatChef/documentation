// Alle Sprachen nutzen dieselben (deutschen) Seiten-Slugs; nur die Ordnernamen sind lokalisiert.
// Muss zu FOLDERS in eMatChef1/scripts/gen-help-docs.mjs passen (scripts/check-build.mjs prüft die Ordner).
export const LANGS = ['de', 'en', 'fr', 'it']

export const FOLDERS = {
  de: ['hilfe', 'entwicklung', 'projekt'],
  en: ['help', 'development', 'project'],
  fr: ['aide', 'developpement', 'projet'],
  it: ['aiuto', 'sviluppo', 'progetto'],
}

/**
 * Ziel-URL der aktuellen Seite in einer anderen Sprache.
 * @param {string} from  aktuelle Sprache
 * @param {string} to    Zielsprache
 * @param {string} relativePath page.relativePath, z. B. "de/entwicklung/testumgebung.md"
 * Unbekannter Ordner: Startseite der Zielsprache (nie eine nicht existierende URL).
 */
export function localizedLink(from, to, relativePath) {
  const path = relativePath.replace(/^[^/]+\//, '').replace(/\.md$/, '').replace(/(^|\/)index$/, '$1')
  if (path === '') return `/${to}/`
  const [folder, ...rest] = path.split('/')
  const i = FOLDERS[from]?.indexOf(folder) ?? -1
  return i < 0 ? `/${to}/` : `/${to}/${[FOLDERS[to][i], ...rest].join('/')}`
}
