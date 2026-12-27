# Weblate

[translate.ematchef.ch](https://translate.ematchef.ch), eigener Server. Weblate ist eine Python-Anwendung und unabhängig vom
PHP-Stand der App. Übersetzt werden nur App-, Hilfe- und Mailtexte aus dem Hauptrepo.

| Was | Wert | Status |
|---|---|---|
| Hostname | `weblate` | `INVENTAR`; das Hauptrepo nennt ihn `ematchef-translate` |
| Container | `weblate`, `database` (PostgreSQL 18), `cache` (Valkey), `https-portal` (HTTPS) | `BELEGT` als Vorlage ([deploy/weblate](https://github.com/eMatChef/eMatChef1/blob/develop/deploy/weblate/docker-compose.yml)) |
| Konfiguration | `environment` und `docker-compose.override.yml`, nur auf dem Server | `BELEGT` als Vorlage |

HTTPS läuft hier über `https-portal`, nicht über Caddy.

## Weg der Texte

1. Weblate liest neue Texte aus `develop`.
2. Weblate schreibt Übersetzungen auf den Branch `weblate`.
3. Der Workflow «Weblate integrate develop» übernimmt nur die Sprachdateien per PR nach `develop`.

Einstellungen der Komponenten: [TRANSLATION.md](https://github.com/eMatChef/eMatChef1/blob/develop/docs/TRANSLATION.md).

## Offen

- Anbieter: Die Bestandsaufnahme nennt Hetzner, die Kommentare in `deploy/weblate` DigitalOcean.
- Pfad auf dem Server, tatsächliche Versionen, Backup.
