# Staging

Release-Kandidat vor der Produktion. Läuft auf `ematchef-api-dev` neben [develop](develop.md), Branch `staging`.

| Was | Wert | Status |
|---|---|---|
| Code | `/opt/ematchef/staging` | `INVENTAR`, stimmt mit `cd-staging.yml` überein |
| Compose-Projekt | `ematchef-staging` | `BELEGT` (Serverausgabe 6.12.2026) |
| Container | `ematchef-staging-backend-1` | `INVENTAR` |
| Backend-Port | `127.0.0.1:8082` → Container `8081` | `INVENTAR`, stimmt mit der Vorlage überein |
| App-Dateien | `/var/www/ematchef-app-staging` | `BELEGT` als Vorlage |

- Konfiguration: `.env` und `docker-compose.override.yml` nur auf dem Server
  ([Vorlage](https://github.com/eMatChef/eMatChef1/blob/develop/deploy/docker-compose.override.staging.example.yml)).
- E-Mail: eigene Mailtrap-Sandbox vorgesehen, getrennt von develop. Umsetzung `OFFEN`.
- Löschende Demo-Befehle sind auf staging gesperrt.
