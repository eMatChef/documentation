# Produktion

Server `ematchef-api-prod`, Branch `prod`.

| Was | Wert | Status |
|---|---|---|
| Code | `/opt/ematchef/prod` | `BELEGT` (Serverausgabe 7.12.2026) |
| Compose-Projekt | `ematchef-prod`, läuft mit `db` und `backend` | `BELEGT` (Serverausgabe 7.12.2026) |
| Container | `ematchef-prod-backend-1`, `ematchef-prod-db-1` | `INVENTAR` |
| Backend-Port | `127.0.0.1:8081`, nur über Caddy erreichbar | `BELEGT` als Vorlage |
| App-Dateien | `/var/www/ematchef-app-prod/` | `INVENTAR` |
| Doku-Dateien | `/var/www/ematchef-docs-prod/` | `INVENTAR` |

## Konfiguration

`.env` und `docker-compose.override.yml` liegen nur auf dem Server. Ein Deployment überschreibt sie nicht,
aktualisiert sie aber auch nicht: Neue Einträge aus der
[Vorlage](https://github.com/eMatChef/eMatChef1/blob/develop/deploy/docker-compose.override.prod.example.yml) müssen von Hand nachgezogen werden.
Uploads liegen unter `backend/var/uploads` im Projektordner.

## E-Mail

Vorgesehen ist Amazon SES über `MAILER_DSN` ([Anleitung](https://github.com/eMatChef/eMatChef1/blob/develop/docs/mail/README.md)). Ob der Server so eingestellt ist,
ist `OFFEN`.

## Cronjobs

`deploy/SERVER-UPDATE.md` beschreibt Einträge für Medien-Aufbewahrung, Infoscreen-Erinnerungen, Sicherheitsprotokoll und
Mailprotokoll. Welche davon eingerichtet sind, ist `OFFEN`.
