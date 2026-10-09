---
title: Ambiente di test
description: Ambienti, account demo, TOTP di test ed e-mail di test per sviluppo e staging di eMatChef.
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

<script setup>
import { data } from '../../.vitepress/demo-accounts.data.ts'
const groups = {"global": "Globale", "department": "Dipartimento", "grossanlass": "Grande evento", "supplier": "Fornitore"}
const withTotp = data.accounts.filter((a) => a.totp)
</script>

# Ambiente di test

::: danger DATI DI TEST
**DATI DI TEST.** Questa pagina riguarda solo sviluppo e staging. Gli account e i segreti esistono solo lì, mai in produzione. Non usare dati reali negli ambienti di test.
:::

## Ambienti

| Ambiente | URL | Scopo | Mail |
|---|---|---|---|
| Production | [app.ematchef.ch](https://app.ematchef.ch) | Dati reali. Nessun account demo. | Amazon SES |
| Staging | [staging.ematchef.ch](https://staging.ematchef.ch) | Verifica prima della produzione, database separato. | Mailtrap (sandbox staging) |
| Development | [dev.ematchef.ch](https://dev.ematchef.ch) | Sviluppo e test della versione `develop`. | Mailtrap (sandbox dev) |
| Locale | `docker compose up` | Il tuo computer. | Mailtrap o `null://null` (nessun invio) |

API: `api.<ambiente>.ematchef.ch`. Dev e staging mostrano una barra gialla nell’app.

## Account demo

Tutti gli account demo hanno la password **<code>{{ data.password }}</code>**. Gli indirizzi sono sintetici (`<ruolo>@{{ data.domain }}`), non caselle reali. Vengono creati solo su dev e staging con `app:create-role-users` o `app:dev-demo:reset`.

<table>
  <thead>
    <tr><th>Login</th><th>Ruolo</th><th>Gruppo</th><th>2FA</th></tr>
  </thead>
  <tbody>
    <tr v-for="a in data.accounts" :key="a.key">
      <td><code>{{ a.email }}</code></td>
      <td>{{ a.label }} (<code>{{ a.role }}</code>)</td>
      <td>{{ groups[a.group] }}</td>
      <td>{{ a.totp ? 'TOTP' : '–' }}</td>
    </tr>
  </tbody>
</table>

Ruoli: `sa` superadmin, `org` capo organizzazione, `sub` sotto-capo, `mw` responsabile materiale, `cmw` co-responsabile, `dc` capo dipartimento, `l1`–`l3` leader, `u` utente, `komm` comunicazione, `spon` sponsoring, `lw`/`clw` logistica, `bl` capo settore.

**Ruoli globali e contesti:** `sa`, `org` e `sub` sono ruoli globali, non ruoli di reparto: non ricevono mai automaticamente un ruolo di responsabile materiale. Nel menu utente compaiono sotto «Amministrazione» (superadmin: amministrazione globale; capo/sottocapo organizzazione: una voce per organizzazione o reparto assegnato esplicitamente, sottostruttura inclusa). Senza assegnazione non hanno diritti di amministrazione. Sotto compaiono le appartenenze normali con il loro ruolo effettivo.


**Reparto principale:** ogni account ha al massimo un reparto principale (stella nel menu utente). Il superadmin non ne ha e parte nel contesto globale. Modificare o rimuovere: Impostazioni → Il mio reparto → «Imposta come principale» o «Rimuovi stato principale». Se la modifica sostituisce un reparto principale esistente, eMatChef chiede conferma mostrando il reparto precedente e quello nuovo. Le appartenenze e i contesti di amministrazione restano invariati; un normale cambio di contesto nel menu utente non richiede conferma.

## Grande evento: testare la configurazione iniziale

Lo scenario demo `grossanlass-setup` crea il grande evento **non ancora rilasciato** «Demo Grossanlass Einrichtung» (senza settori, senza dati di materiale e processo). Usa gli account `ga-*` esistenti della tabella sopra; evento e campo restano rilasciati e portano il loro tipo. Creazione: `docker compose exec backend php bin/console app:demo:sync --scenario=grossanlass-setup` (vedi [Seed demo](/it/sviluppo/seed-demo)).

| Account | Ruolo | Atteso prima del rilascio |
|---|---|---|
| `ga-mw` | Responsabile materiale | configura **e rilascia** |
| `ga-ok` | Direzione OK (capo reparto) | configura **e rilascia** |
| `ga-cmw` | Co-responsabile materiale | configura, **non** vede il pulsante di rilascio |
| `ga-bereich`, `ga-lw`, `ga-helfer` | Direzione di settore, logistica, aiuto | solo dashboard con avviso, nessun accesso alle funzioni del grande evento |

**Matrice ruoli e scenari:** Gli stessi account `ga-*` sono membri di tutti e tre i grandi eventi, ciascuno con il proprio ruolo (nessun nuovo account). Scegli il reparto nel menu utente; quale compare per primo al login dipende dall'ultimo reparto usato (la stella principale di questi account si trova sul vecchio «old-Demo Grossanlass» rinominato).

| Account | Ruolo | Evento (rilasciato, tipo evento) | Campo (rilasciato, tipo campo) | Configurazione (non rilasciata) |
|---|---|---|---|---|
| `ga-mw` | Responsabile materiale | amministrazione completa | amministrazione completa | configurare e **rilasciare** |
| `ga-cmw` | Co-responsabile materiale | amministrazione | amministrazione | configurare, **non** rilasciare |
| `ga-ok` | Direzione OK | panoramica, approvazioni | panoramica, approvazioni | configurare e **rilasciare** |
| `ga-bereich` | Direzione di settore | proprio settore | settore «Lagergruppen» (direzione) | **bloccato** |
| `ga-komm`, `ga-spon` | Comunicazione, sponsoring | funzioni casella | funzioni casella | **bloccato** |
| `ga-lw`, `ga-clw` | Logistica, co-logistica | logistica | logistica | **bloccato** |
| `ga-helfer` | Aiuto | propri impieghi | gruppo A (membro) | **bloccato** |

Il campo ha inoltre propri account `camp-*` (responsabile materiale, logistica, direzione di settore, aiuto). I diritti di ogni ruolo seguono invariati la matrice dei ruoli esistente; è nuova solo l'appartenenza a tutti e tre gli eventi.

**Sequenza (come `ga-mw`):**

1. Accedere e scegliere il reparto «Demo Grossanlass Einrichtung» nel menu utente (gli account `ga-*` lì non sono principali).
2. La dashboard mostra le tre aree obbligatorie; il tour «Configurare il grande evento» parte una volta da solo. Primo passo: «Gestire il grande evento».
3. **Dati di base:** inserire il luogo, scegliere il tipo (campo o evento), salvare.
4. **Settori:** creare un settore e assegnare una direzione.
5. **Membri:** Impostazioni → Utenti; MW (`ga-mw`) e direzione OK (`ga-ok`) sono già membri.
6. Di nuovo nella dashboard, «Rilascia la configurazione» è attivo solo ora. Dopo il rilascio compare la normale navigazione per ruolo.

**Verificare:** con `ga-cmw` manca il pulsante di rilascio (l'API risponde 403). Con `ga-lw` o `ga-bereich` ogni pagina tranne la dashboard riporta lì, e l'API del grande evento risponde 403 con `grossanlass_setup_pending`. Il tour si può riavviare da Aiuto → Tour; il suo progresso è indipendente dallo stato di rilascio. Dettagli: [Grande evento: configurazione iniziale](/it/sviluppo/grossanlass-configurazione). Se lo scenario viene rilasciato a mano, una nuova sincronizzazione non lo reimposta ma segnala uno scostamento.

## Accesso a due fattori (TOTP) degli account demo admin

Il TOTP è obbligatorio per i ruoli admin globali. Gli account demo hanno **segreti di test** fissi, così gli stessi codici QR funzionano dopo ogni ricostruzione. Scansiona il codice QR con un’app di autenticazione (Google Authenticator, Microsoft Authenticator, 2FAS, Bitwarden …) o inserisci la chiave manualmente (a tempo, 6 cifre, 30 secondi). Gli account normali ricevono un segreto casuale quando configurano il TOTP nell’app.

<div v-for="a in withTotp" :key="a.key" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin:16px 0;padding:12px 16px;border:2px dashed var(--vp-c-danger-1);border-radius:8px">
  <img :src="a.totp.qr" width="192" height="192" :alt="'QR ' + a.email" />
  <div>
    <p style="margin:0 0 4px"><strong style="color:var(--vp-c-danger-1)">DATI DI TEST</strong></p>
    <p style="margin:0">Login: <code>{{ a.email }}</code></p>
    <p style="margin:0">Ruolo: {{ a.label }} (<code>{{ a.role }}</code>)</p>
    <p style="margin:0">Chiave di configurazione: <code>{{ a.totp.secretGrouped }}</code></p>
  </div>
</div>

## E-mail di test

Dev e staging **non** inviano e-mail a destinatari reali. Tutti i messaggi vengono intercettati nella rispettiva sandbox [Mailtrap](https://mailtrap.io) (dev e staging separate): verifica e-mail, reimpostazione password, inviti, messaggi di dipartimento e grande evento e, in futuro, notifiche di sicurezza.

L’accesso alla sandbox si ottiene dal team (accesso interno per sviluppatori, non pubblico). Le credenziali non sono mai nel repository né qui; esistono solo come `MAILER_DSN` nell’ambiente del server.

La produzione continua a usare l’invio Amazon SES esistente, invariato.

## Approfondimenti

La documentazione tecnica (architettura, modello di dominio, sviluppo, deploy) si trova nel repository: [docs/ su GitHub](https://github.com/eMatChef/eMatChef1/tree/develop/docs). Installazione locale: [README](https://github.com/eMatChef/eMatChef1#readme).
