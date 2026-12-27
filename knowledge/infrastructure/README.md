# Infrastruktur

Wo eMatChef läuft und wie Code dorthin kommt. Grundlage ist die Bestandsaufnahme von Matthias vom 6. Dezember 2026
(Serverstand vom 24. Oktober 2026), am 27. Dezember 2026 mit Workflows und Deploy-Skripten im Hauptrepo abgeglichen.
Am 27. Dezember wurde kein Server direkt geprüft.

Diese Dateien sind nur auf GitHub lesbar und werden nicht auf docs.ematchef.ch veröffentlicht. Das Repository ist aber
öffentlich: Was hier nicht stehen darf, steht in [security.md](security.md).

## Status

| Label | Bedeutung |
|---|---|
| `BELEGT` | Im Repository oder in einer Serverausgabe vom Dezember 2026 nachgesehen |
| `INVENTAR` | Steht in der Bestandsaufnahme, seither nicht nachgeprüft |
| `GEPLANT` | Zielbild, noch nicht umgesetzt |
| `OFFEN` | Nicht bekannt oder widersprüchlich |

## Übersicht

| Umgebung | Server | Branch | Einstieg | Datei |
|---|---|---|---|---|
| lokal | WSL, Docker Compose | Arbeitsbranch | `https://app.ematchef.test` | [DEVELOPMENT.md](https://github.com/eMatChef/eMatChef1/blob/develop/docs/DEVELOPMENT.md) im Hauptrepo |
| dev | `ematchef-api-dev` | `develop` | [dev.ematchef.ch](https://dev.ematchef.ch) | [develop.md](develop.md) |
| staging | `ematchef-api-dev` | `staging` | [staging.ematchef.ch](https://staging.ematchef.ch) | [staging.md](staging.md) |
| prod | `ematchef-api-prod` | `prod` | [app.ematchef.ch](https://app.ematchef.ch) | [production.md](production.md) |
| Übersetzungen | `weblate` | `develop` → `weblate` | [translate.ematchef.ch](https://translate.ematchef.ch) | [weblate.md](weblate.md) |

Die Marketing-Seite `ematchef.ch` liegt bei Hostpoint, nicht auf diesen Servern.

## Weitere Themen

- [hetzner.md](hetzner.md): Server, Software, Befehle zum Nachprüfen
- [networking.md](networking.md): Domains, DNS, Caddy, Ports
- [deployment.md](deployment.md): Weg von lokal bis prod, Workflows
- [backups.md](backups.md): was gesichert wird und was nicht
- [security.md](security.md): was in dieses Repository gehört und was nicht

## Offene Punkte

| Punkt | Datei |
|---|---|
| Servertypen, CPU, RAM, Disk | [hetzner.md](hetzner.md) |
| Aktueller Softwarestand der drei Server | [hetzner.md](hetzner.md) |
| Vollständige Caddy-Konfiguration der Server gegen die Vorlagen prüfen | [networking.md](networking.md) |
| Weblate: Anbieter, Pfad, Versionen, Backup | [weblate.md](weblate.md) |
| Mailversand je Umgebung bestätigen | [production.md](production.md), [develop.md](develop.md), [staging.md](staging.md) |
| Eingerichtete Cronjobs | [production.md](production.md), [develop.md](develop.md) |

Ändert sich ein Server, ein Pfad oder ein Workflow, wird die betroffene Datei im selben Schritt nachgeführt.
