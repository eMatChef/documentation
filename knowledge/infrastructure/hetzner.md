# Server

| Server | Zweck | Status |
|---|---|---|
| `ematchef-api-prod` | Produktion und docs.ematchef.ch | `BELEGT` (Serverausgabe 7.12.2026) |
| `ematchef-api-dev` | dev und staging, getrennt | `BELEGT` (Serverausgabe 6.12.2026) |
| `weblate` | Übersetzungen | `INVENTAR` |

## Software

| Baustein | Stand | Status |
|---|---|---|
| Container | Docker Compose, je Umgebung ein eigenes Projekt | `BELEGT` |
| Reverse Proxy | Caddy auf dem Host, HTTPS | `INVENTAR`, Vorlagen im Hauptrepo |
| Backend | Symfony, Image `php:8.4-cli`, eingebauter PHP-Server (`php -S`) | `BELEGT` (`docker-compose.yml`, `backend/Dockerfile`) |
| Datenbank | PostgreSQL 16 (`postgres:16-alpine`), eine pro Umgebung | `BELEGT` (`docker-compose.yml`) |
| Frontend | Vue, als statische Dateien von Caddy ausgeliefert | `BELEGT` (Workflows) |

Symfony ist je nach Branch verschieden: `develop` nutzt 7.4, `staging` und `prod` 6.4 (Stand 27.12.2026).
Genaue Versionen stehen in `backend/composer.lock`.

`GEPLANT`: `php -S` durch PHP-FPM oder FrankenPHP ersetzen, Basis-Images regelmässig neu bauen.
Ein normales Deployment baut das Backend-Image nicht neu; das geschieht nur mit `EMATCHEF_COMPOSE_BUILD=1`.

## Stand prüfen (nur lesend)

```bash
hostname; cat /etc/os-release; uname -r
free -h; df -h; lsblk
docker --version; docker compose version
docker compose ls; docker ps -a; docker volume ls; docker network ls
caddy version; ss -tulpn
ls -la /opt/ematchef/ /var/www/
```

Die Ausgabe enthält Adressen und offene Ports. Sie gehört nicht in dieses Repository.

## Offen

Servertypen, CPU, RAM, Disk und der Softwarestand seit der Prüfung vom 24. Oktober 2026.
