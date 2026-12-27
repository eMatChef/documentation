# Backups

| Was | Gesichert? | Status |
|---|---|---|
| Datenbank dev, staging, prod | vor jedem Backend-Deployment, automatisch | `BELEGT` (`deploy/prod-update.sh` auf allen drei Branches) |
| Uploads (`backend/var/uploads`) | nicht im automatischen Backup | `BELEGT` |
| Kopie ausserhalb des Servers | nicht automatisch | `GEPLANT` |
| Tägliches Backup unabhängig vom Deployment | nein | `GEPLANT` |
| Weblate | | `OFFEN` |

## Automatisches Backup

- Ablage: `~/ematchef-backups/<Compose-Projekt>-<UTC-Zeit>-<Commit>.dump` auf dem jeweiligen Server
- Format: `pg_dump -Fc`, danach mit `pg_restore --list` auf Lesbarkeit geprüft
- Aufbewahrung: die letzten 10 pro Umgebung; Dateien mit anderem Namen bleiben liegen
- Der Dump enthält den Stand vor den Migrationen des genannten Commits.

Dumps enthalten Personendaten. Sie gehören nie in ein Repository oder in einen Chat.

## Wiederherstellen

Zuerst in eine Hilfsdatenbank einspielen und prüfen, erst dann die Umgebung überschreiben. Die Befehle stehen in
[SERVER-UPDATE.md](https://github.com/eMatChef/eMatChef1/blob/develop/deploy/SERVER-UPDATE.md), Abschnitt «DB-Backup vor jedem Deployment».
`GEPLANT`: regelmässige Wiederherstellungsprobe.
