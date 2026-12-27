# Develop

Server `ematchef-api-dev`, Branch `develop`. Auf demselben Server läuft [staging](staging.md), mit eigenem Ordner,
eigenem Compose-Projekt und eigener Datenbank.

| Was | Wert | Status |
|---|---|---|
| Code | `/opt/ematchef/develop` | `BELEGT` (Serverausgabe 6.12.2026) |
| Compose-Projekt | `ematchef-develop` | `BELEGT` (Serverausgabe 6.12.2026) |
| Container | `ematchef-develop-backend-1` | `INVENTAR` |
| Backend-Port | `127.0.0.1:8081` → Container `8081` | `INVENTAR`, stimmt mit der Vorlage überein |
| App-Dateien | `/var/www/ematchef-app-develop` | `BELEGT` als Vorlage |

- Konfiguration: `.env` und `docker-compose.override.yml` nur auf dem Server
  ([Vorlage](https://github.com/eMatChef/eMatChef1/blob/develop/deploy/docker-compose.override.develop.example.yml)).
- E-Mail: eigene Mailtrap-Sandbox vorgesehen, damit nichts an echte Empfänger geht. Umsetzung `OFFEN`.
- Demo-Daten: `deploy/demo-develop.sh` spielt sie ein und richtet den Cronjob für die Demo-Zeit ein. Ob er aktiv ist, ist `OFFEN`.
