# Domains, DNS und Caddy

DNS liegt bei Cloudflare, nicht bei Hostpoint. IP-Adressen stehen nur im Hetzner- und im Cloudflare-Dashboard.

| Zweck | dev | staging | prod |
|---|---|---|---|
| App | `dev.ematchef.ch` | `staging.ematchef.ch` | `app.ematchef.ch` |
| API | `api.dev` | `api.staging` | `api` |
| QR-Codes | `qr.dev` | `qr.staging` | `qr` |
| Lager-Geräte | `devices.dev` | `devices.staging` | `devices` |
| Infoscreens | `display.dev` | `display.staging` | `display` |
| Shop | `shop.dev` | `shop.staging` | `shop` |

Kurzformen jeweils mit `.ematchef.ch`. Dazu kommen:

| Domain | Ziel |
|---|---|
| `ematchef.ch` | Marketing-Seite bei Hostpoint |
| `docs.ematchef.ch` | `ematchef-api-prod`, eigener Ordner |
| `translate.ematchef.ch` | Weblate-Server |
| `status.ematchef.ch` | Better Stack, extern |

Die Tabellen folgen den Vorlagen im Hauptrepo. Ob jeder Eintrag in DNS und Caddy aktiv ist, wurde nicht geprüft.

## Caddy

Caddy nimmt HTTPS auf Port 443 an, liefert die App-Dateien direkt aus und leitet die API an das Backend auf `127.0.0.1` weiter:

| Umgebung | Backend | App-Dateien |
|---|---|---|
| dev | `127.0.0.1:8081` | `/var/www/ematchef-app-develop` |
| staging | `127.0.0.1:8082` | `/var/www/ematchef-app-staging` |
| prod | `127.0.0.1:8081` | `/var/www/ematchef-app-prod` |

Die Datenbanken haben keinen Port auf dem Host. Die Vorlagen liegen unter
[deploy/caddy](https://github.com/eMatChef/eMatChef1/tree/develop/deploy/caddy), eine Vorlage für den App-Block auf prod fehlt dort.
Die aktive Konfiguration liegt nur auf den Servern (`/etc/caddy/Caddyfile`).
