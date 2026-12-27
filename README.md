# eMatChef Dokumentation (`docs.ematchef.ch`)

Source of Truth der öffentlichen eMatChef-Dokumentation: Benutzeranleitung, Entwickler-Einstieg und Testumgebung.
`docs.ematchef.ch` ist nur die aus diesem Repository gebaute Website (VitePress, statisch).

**Abgrenzung**

| Frage | Ort |
|---|---|
| Wie benutze, entwickle oder teste ich eMatChef? | dieses Repository → `docs.ematchef.ch` |
| Wo läuft eMatChef, wie wird deployt? (Server, Umgebungen, Backups) | [`knowledge/infrastructure/`](knowledge/infrastructure/README.md), nur auf GitHub, nicht auf der Website |
| Wie ist eMatChef intern gebaut? (Architektur, Domain-Modell, Security, Entwicklungsregeln) | Hauptrepo [`eMatChef/eMatChef1` → `docs/`](https://github.com/eMatChef/eMatChef1/tree/develop/docs) |

Technische Details der App gehören nicht hierher, sondern ins Hauptrepo. Die Website beschreibt nur aus Benutzer- bzw. Entwicklersicht.

## Struktur

```text
de/ en/ fr/ it/     Erzeugt beim Build (npm run help:fetch), nicht eingecheckt. Einstieg ist Deutsch (/ leitet nach /de/).
.vitepress/         Konfiguration, Theme (Demo-Bausteine) und Daten-Loader; docs-nav.json (Sidebar) wird mit erzeugt
knowledge/          Infrastruktur-Doku für den Betrieb (vom Website-Build ausgeschlossen)
public/             robots.txt, llms.txt, index.html
scripts/            Hilfe- und Demo-Daten-Import, Integritätsprüfung
demo-source.json    Quelle der Demo-Konten im Hauptrepo (Ref + Pfad)
```

**Alle Seiten kommen aus dem Hauptrepo:** `frontend/src/locales/help/<lang>.json` (Schlüssel `pages`, `groups`, `ui`) plus die
Seitenhilfe der App. `scripts/fetch-help.sh` holt `develop` (oder `HELP_SOURCE_REF`) und ruft dort `scripts/gen-help-docs.mjs` auf.
Bearbeitet wird in der App unter *Hilfe bearbeiten → Doku-Seiten* (Login wie in der App, Link «Bearbeiten» auf jeder Seite),
übersetzt in Weblate (Komponente *Hilfe*). Fehlt eine Übersetzung, erscheint der deutsche Text mit Hinweis.
Alle Sprachen haben dieselben (deutschen) Slugs, nur die Ordner sind lokalisiert (`.vitepress/lang-paths.mjs`).
Dynamische Teile stehen im Text als eigene Zeile `[[demo-konten]]` bzw. `[[demo-totp]]` und werden zu den
Komponenten in `.vitepress/theme/`.

## Lokal

```bash
npm ci
DEMO_ACCOUNTS_FILE=../eMatChef/backend/data/seeds/dev-demo/demo-accounts.json npm run dev   # lokale Seed-Datei
npm run build && npm run check                                                               # wie CI (Quelle: Hauptrepo)
HELP_SOURCE_DIR=../eMatChef npm run dev                                                      # Seiten aus lokalem Hauptrepo
```

`npm run dev|build` rufen zuerst `npm run demo:fetch` auf. `DEMO_ACCOUNTS_FILE` ist nur lokal erlaubt, in CI bricht der Import damit ab.

## Demo-Daten (Testumgebung-Seite)

Die Seite *Anleitung → Entwicklung → Testumgebung* zeigt Demo-Konten, Passwort, Test-TOTP-QR-Codes und Setup-Keys.
**Source of Truth ist das Hauptrepo:** `backend/data/seeds/dev-demo/demo-accounts.json`. Dieselbe Datei legt die Konten per Seed an;
hier gibt es keine Kopie.

- `demo-source.json` nennt Repo, Ref (`develop`, kein fest eingetragener SHA) und Pfad. Der Ref bestimmt, welche Demo-Daten veröffentlicht werden.
- `scripts/fetch-demo-accounts.mjs` löst den Ref per `git ls-remote` auf einen Commit auf, lädt genau diese Dateiversion und
  protokolliert Ref und SHA in `.demo-data/source.json` (nicht eingecheckt, im Deploy-Log sichtbar).
- **Fail-closed:** Schlägt Auflösung, Download oder Validierung fehl, bricht der Build ab. Es gibt keinen Cache und keinen Fallback.
- Validierung (`scripts/demo-accounts-validate.mjs`): Die Datei muss `"publicDocumentation": true` enthalten, Domain exakt `demo.ematchef.ch`,
  alle Adressen `<key>@demo.ematchef.ch`, TOTP-Secrets nur als Base32. Das Hauptrepo entscheidet damit selbst, was öffentlich wird.
- `npm run check` prüft zusätzlich den Build-Output: keine Schlüssel/Tokens/SMTP-Zugangsdaten, nur TOTP-Secrets aus der Demo-Datei, Entwicklungsseiten nicht in der Sitemap.
- Ref abweichend (z. B. zum Test eines Branches): `DEMO_SOURCE_REF=<branch> npm run build`.

Es werden ausschliesslich Konten einer ausdrücklich dafür vorgesehenen Demo-/Testumgebung dokumentiert.
Keine Production-Zugänge, keine realen Personen, keine Mailtrap-Zugangsdaten, keine Secrets.

## CI/CD

| Workflow | Auslöser | Ablauf |
|---|---|---|
| `ci.yml` | Pull Request | `npm ci` → Build (tote interne Links brechen ab) → `npm run check` |
| `deploy.yml` | Merge nach `main`, manuell, `repository_dispatch` (`demo-accounts-changed`), wöchentlich | Production-Build → Prüfung → rsync nach Hetzner |

Der Deploy-Job läuft nur mit Repository-Variable `DEPLOY_ENABLED=true`; ohne sie wird nur gebaut (Probe).
Secrets (Repository-Secrets): `DOCS_SSH_HOST`, `DOCS_SSH_PORT`, `DOCS_SSH_USER`, `DOCS_SSH_KEY`, `DOCS_WEBROOT`. Nie einchecken.

Betrieb: Hetzner-Droplet `ematchef-api-prod`, Webroot `/var/www/ematchef-docs-prod`, Caddy-Block und DNS liegen im Hauptrepo (`deploy/caddy/Caddyfile.prod-docs.example`).

## Crawler

`public/robots.txt`: Suche und AI-Input erlaubt, Training nicht. `llms.txt` listet die öffentlichen Hilfeseiten.

## Mitmachen

Korrekturen, Ergänzungen und neue Anleitungen sind willkommen, als Issue oder Pull Request. Für Beiträge gelten dieselben
Regeln wie im Hauptrepo ([CONTRIBUTING](https://github.com/eMatChef/eMatChef1/blob/develop/CONTRIBUTING.md)), inklusive
DCO (`git commit -s`).

## Lizenz

Copyright © Matthias Ruffieux und die eMatChef-Mitwirkenden.

- **Texte und Bilder** (die Seiten aus `frontend/src/locales/help/` im Hauptrepo, `images/`, `public/`): [CC BY-SA 4.0](LICENSE).
  Du darfst sie teilen und bearbeiten, auch kommerziell, mit Namensnennung «eMatChef-Dokumentation, docs.ematchef.ch»
  und unter derselben Lizenz.
- **Code** (`.vitepress/`, `scripts/`): [AGPL-3.0-or-later](LICENSE-CODE), wie die App.
- **Name und Logo «eMatChef»** sowie Marken Dritter in Screenshots sind von beiden Lizenzen ausgenommen,
  siehe [TRADEMARK.md](https://github.com/eMatChef/eMatChef1/blob/develop/TRADEMARK.md).

Die Dokumentation ist bewusst offen: kein Kopierschutz, keine Verschleierung. `robots.txt` erlaubt Suche und
KI-Abfragen, widerspricht aber dem Training von KI-Modellen (siehe [Crawler](#crawler)).
Sicherheitskritische Angaben (Secrets, Zugangsdaten, IP-Adressen, Patchstände) gehören nie in dieses Repository,
siehe [knowledge/infrastructure/security.md](knowledge/infrastructure/security.md).
