import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitepress'

// Seitenhilfe: von der App erzeugt (eMatChef: scripts/gen-help-docs.mjs), nicht von Hand ändern.
const helpSidebar = JSON.parse(readFileSync(new URL('./help-sidebar.json', import.meta.url), 'utf8'))

export default defineConfig({
  title: 'eMatChef Hilfe',
  description:
    'Öffentliche Hilfe zu eMatChef: Materialverwaltung für Vereine und Vermietungen.',
  cleanUrls: true,
  lastUpdated: true,
  srcExclude: ['README.md'],
  sitemap: {
    hostname: 'https://docs.ematchef.ch',
    // Testumgebung enthält öffentliche Testdaten (Demo-Konten): nicht in der Sitemap, Seite selbst ist noindex.
    transformItems: (items) =>
      items.filter((item) => !/\/entwicklung\//.test(item.url)),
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
        siteTitle: 'eMatChef Hilfe',
        nav: [
          {
            text: 'Anleitung',
            items: [
              { text: 'Hilfe', link: '/de/hilfe/aktivitaet-anlegen' },
              { text: 'Entwicklung', items: [{ text: 'Testumgebung', link: '/de/entwicklung/testumgebung' }, { text: 'Demo-Seed', link: '/de/entwicklung/demo-seed' }, { text: 'Grossanlass: Materialverfügbarkeit', link: '/de/entwicklung/grossanlass-materialfluss' }, { text: 'Grossanlass: Ersteinrichtung', link: '/de/entwicklung/grossanlass-einrichtung' }] },
            ],
          },
          { text: 'App', link: 'https://app.ematchef.ch' },
          { text: 'Website', link: 'https://ematchef.ch' },
        ],
        sidebar: [
          {
            text: 'Erste Schritte',
            items: [
              { text: 'Was ist eMatChef?', link: '/de/' },
              { text: 'Touren und Hilfe', link: '/de/hilfe/tours-und-hilfe' },
              { text: 'So funktioniert die Hilfe', link: '/de/hilfe/so-funktioniert-die-hilfe' },
            ],
          },
          {
            text: 'Anleitungen',
            items: [
              { text: 'Aktivität anlegen', link: '/de/hilfe/aktivitaet-anlegen' },
              { text: 'Externe Ausleihe', link: '/de/hilfe/externe-ausleihe' },
            ],
          },
          ...helpSidebar,
          {
            text: 'Entwicklung',
            items: [{ text: 'Testumgebung', link: '/de/entwicklung/testumgebung' }, { text: 'Demo-Seed', link: '/de/entwicklung/demo-seed' }, { text: 'Grossanlass: Materialverfügbarkeit', link: '/de/entwicklung/grossanlass-materialfluss' }, { text: 'Grossanlass: Ersteinrichtung', link: '/de/entwicklung/grossanlass-einrichtung' }, { text: 'Grossanlass: Beschaffung', link: '/de/entwicklung/grossanlass-beschaffung' }, { text: 'eMatHelp erweitern', link: '/de/entwicklung/ematchelp-erweitern' }],
          },
        ],
        outline: { label: 'Auf dieser Seite' },
        docFooter: { prev: 'Zurück', next: 'Weiter' },
        returnToTopLabel: 'Nach oben',
        sidebarMenuLabel: 'Menü',
        darkModeSwitchLabel: 'Darstellung',
        footer: {
          message: 'Touren bleiben in der App. Diese Seiten sind die öffentliche Hilfe.',
        },
      },
    },
  },
})
