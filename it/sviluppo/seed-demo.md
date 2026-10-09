---
title: Seed demo
description: Scenari demo per sviluppo e test con app:demo:sync, verify, status, adopt, reset e legacy-rename.
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Seed demo

Gli scenari demo riempiono sviluppo, staging e ambiente locale con dati di test tracciabili. Sono gestiti dai comandi console Symfony `app:demo:*`. Account e password: [Ambiente di test](/it/sviluppo/ambiente-di-test).

::: danger DATI DI TEST
Solo per ambienti di test. Tutti i comandi demo sono bloccati in **production**. Non usare dati reali.
:::

## Scenari

| `--scenario` | Contenuto |
|---|---|
| `materialverwaltung` | Gestione materiale demo con struttura dell'organizzazione e ruoli |
| `grossanlass-event` | Grande evento (event) |
| `grossanlass-camp` | Grande evento (camp) |
| `grossanlass-setup` | Grande evento con configurazione iniziale aperta (non rilasciato, senza dati di materiale e processo) |

## Eseguire i comandi

```bash
docker compose exec backend php bin/console app:demo:status
docker compose exec backend php bin/console help app:demo:sync
```

## Panoramica

| Comando | Effetto | Scrive? | Ambiente |
|---|---|---|---|
| `app:demo:status` | Scenari, reparto, ora demo, voci del registro, reset possibile | no | local, develop, staging |
| `app:demo:verify` | Verifica identità, appartenenza e invarianti | no | local, develop, staging |
| `app:demo:sync` | Completa gli scenari, in modo additivo e idempotente | sì (solo aggiunta) | local, develop, staging |
| `app:demo:adopt` | Assegna esplicitamente un reparto demo esistente a uno scenario | sì (assegnazione) | local, develop, staging |
| `app:demo:reset` | Reimposta uno scenario | **cancella** | local; develop: `EMATCHEF_DEMO_DESTRUCTIVE=1` |
| `app:demo:legacy-rename` | Contrassegna le vecchie strutture demo con «old-» (solo nomi) | sì (solo nomi) | **local** |

## Opzioni

| Option | Effetto |
|---|---|
| `app:demo:sync --scenario=<key>` / `--all` | Uno scenario o tutti (esattamente uno dei due) |
| `app:demo:sync --dry-run` | Calcola cosa verrebbe creato, non scrive nulla |
| `app:demo:verify --scenario=<key>` / `--all` | Sola lettura; codice di uscita ≠ 0 in caso di violazioni |
| `app:demo:adopt --scenario=<key> --department=<id>` | Solo tramite ID; il reparto deve avere demo_mode |
| `app:demo:reset --scenario=<key> --confirm=<key>` | Reimpostazione (distruttiva); `--confirm` deve coincidere con la chiave dello scenario. Al momento nessuno scenario la supporta: il comando rifiuta e non cancella nulla |
| `app:demo:legacy-rename [--execute --confirm=<code>]` | Simulazione di default; `--execute` richiede il codice mostrato dalla simulazione. Rinomina solo i nomi visualizzati |

```bash
docker compose exec backend php bin/console app:demo:sync --all --dry-run
docker compose exec backend php bin/console app:demo:sync --all
docker compose exec backend php bin/console app:demo:verify --all
docker compose exec backend php bin/console app:demo:adopt --scenario=grossanlass-camp --department=<department-id>
docker compose exec backend php bin/console app:demo:legacy-rename
docker compose exec backend php bin/console app:demo:legacy-rename --execute --confirm=<code>
```

::: danger CANCELLA DATI
`reset` è distruttivo. Eseguirlo solo su dati eliminabili; sempre bloccato su staging e production.

```bash
docker compose exec backend php bin/console app:demo:reset --scenario=materialverwaltung --confirm=materialverwaltung
```
:::

## Comportamento della sincronizzazione

Idempotente: `sync` può essere ripetuto. Il registro di proprietà `demo_seed_record` annota cosa ha creato uno scenario. Le modifiche manuali non vengono mai sovrascritte (segnalate come scostamento); un record senza voce di registro viene ripreso solo con prova, altrimenti segnalato come conflitto. I reparti senza chiave di scenario non vengono toccati. Un lock per scenario impedisce esecuzioni parallele.

## Limiti di sicurezza

L'ambiente è indicato da `EMATCHEF_ENV_NAME` (`local`, `develop`, `staging`, `production`); un nome mancante o sconosciuto su un kernel di produzione interrompe. Gli strumenti di sviluppo devono essere attivi.

| Ambiente | Additivo | Distruttivo | legacy-rename |
|---|---|---|---|
| local | ✔ | ✔ | ✔ |
| develop | ✔ | `EMATCHEF_DEMO_DESTRUCTIVE=1` | ✘ |
| staging | ✔ | ✘ | ✘ |
| production | ✘ | ✘ | ✘ |
