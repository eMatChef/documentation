import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'

// Sprachumschalter: eigene useLangs-Implementierung (lokalisierte Slugs), siehe .vitepress/theme-overrides/langs.ts
// Alle Seiten, Sidebar und Seitentitel erzeugt die App (eMatChef1: scripts/gen-help-docs.mjs) aus help/<lang>.json.
// Bearbeitet werden sie in der App unter «Hilfe bearbeiten»; hier nichts von Hand ändern.
const docsNav = JSON.parse(readFileSync(new URL('./docs-nav.json', import.meta.url), 'utf8'))
const langsOverride = fileURLToPath(new URL('./theme-overrides/langs.ts', import.meta.url))

export default defineConfig({
  title: 'eMatChef Hilfe',
  description:
    'Öffentliche Hilfe zu eMatChef: Materialverwaltung für Vereine und Vermietungen.',
  cleanUrls: true,
  vite: {
    resolve: {
      alias: [{ find: /^\.{1,2}\/composables\/langs(\.js)?$/, replacement: langsOverride }],
    },
  },
  lastUpdated: true,
  // knowledge/ ist interne Betriebsdoku auf GitHub, keine Seite der Website
  srcExclude: ['README.md', 'knowledge/**'],
  sitemap: {
    hostname: 'https://docs.ematchef.ch',
    // Testumgebung enthält öffentliche Testdaten (Demo-Konten): nicht in der Sitemap, Seite selbst ist noindex.
    transformItems: (items) =>
      items.filter((item) => !/\/(entwicklung|development|developpement|sviluppo)\//.test(item.url)),
  },
  head: [['meta', { name: 'robots', content: 'index, follow' }]],
  themeConfig: {
    search: { provider: 'local' },
    socialLinks: [],
  },
  locales: {
    de: {
      label: 'Deutsch',
      lang: 'de-CH',
      link: '/de/',
      title: 'eMatChef Hilfe',
      description:
        'Öffentliche Hilfe zu eMatChef: Materialverwaltung für Vereine und Vermietungen.',
      themeConfig: {
        siteTitle: docsNav.de.siteTitle,
        nav: [
          { text: 'App', link: 'https://app.ematchef.ch' },
          { text: 'Website', link: 'https://ematchef.ch' },
        ],
        sidebar: docsNav.de.sidebar,
        outline: { label: 'Auf dieser Seite' },
        docFooter: { prev: 'Zurück', next: 'Weiter' },
        returnToTopLabel: 'Nach oben',
        sidebarMenuLabel: 'Menü',
        darkModeSwitchLabel: 'Darstellung',
        footer: {
          message: 'Touren bleiben in der App. Diese Seiten sind die öffentliche Hilfe.',
          copyright:
            'Inhalte: <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.de">CC BY-SA 4.0</a> · Code: <a href="https://github.com/eMatChef/eMatChef1">AGPL-3.0-or-later</a>',
        },
      },
    },
    en: {
      label: 'English',
      lang: 'en',
      link: '/en/',
      title: 'eMatChef Help',
      description: 'Public help for eMatChef: inventory for clubs and rental teams.',
      themeConfig: {
        siteTitle: docsNav.en.siteTitle,
        nav: [
          { text: 'App', link: 'https://app.ematchef.ch' },
          { text: 'Website', link: 'https://ematchef.ch' },
        ],
        sidebar: docsNav.en.sidebar,
        outline: { label: 'On this page' },
        footer: {
          message: 'In-app tours stay in the app. These pages are the public help.',
          copyright:
            'Content: <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Code: <a href="https://github.com/eMatChef/eMatChef1">AGPL-3.0-or-later</a>',
        },
      },
    },
    fr: {
      label: 'Français',
      lang: 'fr',
      link: '/fr/',
      title: 'Aide eMatChef',
      description:
        'Aide publique pour eMatChef : matériel pour associations et locations.',
      themeConfig: {
        siteTitle: docsNav.fr.siteTitle,
        nav: [
          { text: 'App', link: 'https://app.ematchef.ch' },
          { text: 'Site', link: 'https://ematchef.ch' },
        ],
        sidebar: docsNav.fr.sidebar,
        outline: { label: 'Sur cette page' },
        docFooter: { prev: 'Précédent', next: 'Suivant' },
        returnToTopLabel: 'Haut de page',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Apparence',
        footer: {
          message: 'Les visites guidées restent dans l’app. Ces pages sont l’aide publique.',
          copyright:
            'Contenu: <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.fr">CC BY-SA 4.0</a> · Code: <a href="https://github.com/eMatChef/eMatChef1">AGPL-3.0-or-later</a>',
        },
      },
    },
    it: {
      label: 'Italiano',
      lang: 'it',
      link: '/it/',
      title: 'Guida eMatChef',
      description:
        'Guida pubblica a eMatChef: materiale per associazioni e noleggi.',
      themeConfig: {
        siteTitle: docsNav.it.siteTitle,
        nav: [
          { text: 'App', link: 'https://app.ematchef.ch' },
          { text: 'Sito', link: 'https://ematchef.ch' },
        ],
        sidebar: docsNav.it.sidebar,
        outline: { label: 'In questa pagina' },
        docFooter: { prev: 'Indietro', next: 'Avanti' },
        returnToTopLabel: 'Torna su',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Aspetto',
        footer: {
          message: 'I tour restano nell’app. Queste pagine sono la guida pubblica.',
          copyright:
            'Contenuti: <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.it">CC BY-SA 4.0</a> · Codice: <a href="https://github.com/eMatChef/eMatChef1">AGPL-3.0-or-later</a>',
        },
      },
    },
  },
})
