// Texte der Demo-Bausteine (die Daten selbst stammen aus der Seed-Datei des Hauptrepos). TESTDATEN.
export const DEMO_TEXT = {
  de: {
    intro: (pw: string, domain: string) => `Alle Demo-Konten haben das Passwort <strong><code>${pw}</code></strong>. Die Adressen sind synthetisch (<code>&lt;rolle&gt; ( a ) ${domain}</code>) und keine echten Postfächer. Sie werden nur auf Development und Staging mit <code>app:create-role-users</code> bzw. <code>app:dev-demo:reset</code> angelegt.`,
    head: ['Login', 'Rolle', 'Gruppe', '2FA'],
    groups: { global: 'Global', department: 'Department', grossanlass: 'Grossanlass', supplier: 'Lieferant' },
    test: 'TESTDATEN', login: 'Login', role: 'Rolle', key: 'Setup-Key',
  },
  en: {
    intro: (pw: string, domain: string) => `All demo accounts use the password <strong><code>${pw}</code></strong>. The addresses are synthetic (<code>&lt;role&gt; ( a ) ${domain}</code>) and not real mailboxes. They are only created on development and staging with <code>app:create-role-users</code> or <code>app:dev-demo:reset</code>.`,
    head: ['Login', 'Role', 'Group', '2FA'],
    groups: { global: 'Global', department: 'Department', grossanlass: 'Large event', supplier: 'Supplier' },
    test: 'TEST DATA', login: 'Login', role: 'Role', key: 'Setup key',
  },
  fr: {
    intro: (pw: string, domain: string) => `Tous les comptes démo ont le mot de passe <strong><code>${pw}</code></strong>. Les adresses sont synthétiques (<code>&lt;rôle&gt; ( a ) ${domain}</code>), pas de vraies boîtes. Elles ne sont créées que sur dev et staging avec <code>app:create-role-users</code> ou <code>app:dev-demo:reset</code>.`,
    head: ['Login', 'Rôle', 'Groupe', '2FA'],
    groups: { global: 'Global', department: 'Département', grossanlass: 'Grand événement', supplier: 'Fournisseur' },
    test: 'DONNÉES DE TEST', login: 'Login', role: 'Rôle', key: 'Clé de configuration',
  },
  it: {
    intro: (pw: string, domain: string) => `Tutti gli account demo hanno la password <strong><code>${pw}</code></strong>. Gli indirizzi sono sintetici (<code>&lt;ruolo&gt; ( a ) ${domain}</code>), non caselle reali. Vengono creati solo su dev e staging con <code>app:create-role-users</code> o <code>app:dev-demo:reset</code>.`,
    head: ['Login', 'Ruolo', 'Gruppo', '2FA'],
    groups: { global: 'Globale', department: 'Dipartimento', grossanlass: 'Grande evento', supplier: 'Fornitore' },
    test: 'DATI DI TEST', login: 'Login', role: 'Ruolo', key: 'Chiave di configurazione',
  },
} as const

export type DemoLang = keyof typeof DEMO_TEXT
export const demoText = (lang: string) => DEMO_TEXT[(lang in DEMO_TEXT ? lang : 'de') as DemoLang]
export const displayEmail = (email: string) => email.replace('@', ' ( a ) ')
