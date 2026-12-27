# Deployment

```text
lokal (WSL) → PR nach develop → dev → Release-PR develop → staging → Release-PR staging → prod
```

1. Feature- oder Fix-Branch per PR nach `develop`. Der Merge deployt auf dev.
2. Release-PR `develop` → `staging`. «CI ok» muss grün sein, dann Kommentar `/fast-forward`.
3. Nach dem Test auf staging dasselbe mit `staging` → `prod`.

Release-PRs werden nie mit dem Merge-Button abgeschlossen. `/fast-forward` dürfen nur Personen mit Maintain oder Admin auslösen.
Regeln im Detail: [CONTRIBUTING.md](https://github.com/eMatChef/eMatChef1/blob/develop/CONTRIBUTING.md).

## Workflows

| Teil | dev | staging | prod |
|---|---|---|---|
| Backend | `cd-develop.yml`: Push, stündlich | `cd-staging.yml`: Push, stündlich | `cd-prod.yml`: Push |
| App | `deploy-frontend-develop.yml`: Push mit Änderung am Frontend | `deploy-frontend-staging.yml`: Push | `deploy-frontend-prod.yml`: Push |

Alle lassen sich zusätzlich von Hand starten.

| Seite | Workflow | Auslöser |
|---|---|---|
| `ematchef.ch` | `ftp-deploy-prod.yml` im Hauptrepo | nur von Hand; ein Release auf prod aktualisiert sie nicht |
| `docs.ematchef.ch` | `deploy.yml` in diesem Repository | Merge nach `main`, alle 3 Stunden, von Hand |

## Was ein Backend-Deployment tut

Der Workflow verbindet sich per SSH und startet `deploy/prod-update.sh` (auch auf dev und staging):

1. Code auf den Stand des Branches setzen. Lokale Änderungen an versionierten Dateien gehen verloren.
2. Datenbank sichern ([backups.md](backups.md)). Schlägt das fehl, bricht das Deployment ab.
3. Backend neu starten. Beim Start laufen `composer install` und die Migrationen.
4. Warten, bis das Backend bereit ist, dann den Symfony-Cache neu aufbauen.

`.env` und `docker-compose.override.yml` auf dem Server bleiben unverändert. Verlangt eine Änderung neue Einträge, müssen sie vor
dem Release von Hand ergänzt werden. `GEPLANT`: diese Konfiguration ohne Secrets versionieren.

Zugänge für die Workflows liegen als Secrets in GitHub Actions. Befehle für den Server:
[SERVER-UPDATE.md](https://github.com/eMatChef/eMatChef1/blob/develop/deploy/SERVER-UPDATE.md).
