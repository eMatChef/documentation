---
title: "Grande evento: configurazione iniziale"
description: "Configurazione iniziale obbligatoria e rilascio di un grande evento: aree richieste, diritti, blocco lato server e tour introduttivo."
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Grande evento: configurazione iniziale

Un grande evento appena creato **non è rilasciato**. Prima MW, co-MW e direzione OK lo configurano, poi MW o direzione OK lo rilasciano. Solo allora è aperto a tutti i ruoli. I grandi eventi esistenti sono stati ripresi come rilasciati all'introduzione e non vengono bloccati.

::: danger AMBIENTE DI TEST
Gli esempi valgono per sviluppo e staging con dati di test. Non usare dati reali.
:::

## Tre indicazioni indipendenti

Il **tipo** (campo o evento), i **reparti partecipanti** e i **reparti che prestano materiale** sono decisioni separate. La partecipazione non richiede né provoca un prestito di materiale, e viceversa.

## Aree obbligatorie

1. **Dati di base:** nome, luogo, tipo (campo o evento) e periodo valido.
2. **Settori e responsabilità:** almeno un settore, ciascuno con una direzione.
3. **Membri e assegnazione OK:** almeno un responsabile materiale (MW) e una direzione OK (ruolo capo reparto).

## Chi può fare cosa

| Ruolo | Configurare | Rilasciare | Prima del rilascio |
|---|---|---|---|
| MW, direzione OK | sì | sì | Dashboard, dati di base, settori, membri |
| Co-MW | sì | no | come MW, senza rilascio |
| Direzione di settore, logistica, comunicazione, sponsoring, aiuto | no | no | nessun accesso alle funzioni del grande evento |

Gli amministratori globali nell'ambito del reparto mantengono i loro diritti.

## Blocco lato server

Fino al rilascio tutti gli endpoint del grande evento rispondono **HTTP 403** con `code: grossanlass_setup_pending`. Solo la configurazione è esclusa per MW, co-MW e direzione OK (`/grossanlass/setup`, dati di base, settori e i loro membri). Anche la navigazione nasconde voci, ma il blocco vale nel backend indipendentemente. Il rilascio (`POST /grossanlass/setup/release`) è possibile solo per MW e direzione OK e risponde **HTTP 422** con i punti aperti per area se mancano dati obbligatori; una seconda chiamata non cambia nulla. L'invito dei reparti ospiti richiede la configurazione rilasciata.

## Tour introduttivo

Alla prima apertura di un grande evento non rilasciato, il tour «Configurare il grande evento» parte una volta per MW, co-MW e direzione OK. Evidenzia gli elementi reali: «Gestire il grande evento», dati di base con tipo, settori, utenti e rilascio. Il progresso del tour appartiene all'utente ed è separato dallo stato di rilascio. Si può riavviare in qualsiasi momento tramite Aiuto → Tour o il pulsante nella dashboard.

## Approfondimenti

Svolgimento del test con account demo: [Ambiente di test](/it/sviluppo/ambiente-di-test). Scenario `grossanlass-setup`: [Seed demo](/it/sviluppo/seed-demo).
