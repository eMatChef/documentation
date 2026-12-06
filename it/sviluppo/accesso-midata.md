---
title: Accesso MiData
description: Configurare, testare e portare in produzione l'accesso MiData (OpenID Connect) per eMatChef.
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Accesso MiData

eMatChef autentica i membri scout tramite **MiData** (hitobito del MSS) con OpenID Connect. Il codice è lo stesso in tutti gli ambienti; cambia solo la configurazione.

| Ambiente | Istanza MiData (issuer) | URI di reindirizzamento nell'applicazione MiData |
|---|---|---|
| Locale | `https://pbs.puzzle.ch` (istanza di test) | `https://app.ematchef.test/api/auth/midata/callback` |
| Development | `https://pbs.puzzle.ch` (istanza di test) | `https://dev.ematchef.ch/api/auth/midata/callback` |
| Staging | `https://pbs.puzzle.ch` (istanza di test) | `https://staging.ematchef.ch/api/auth/midata/callback` |
| Production | `https://db.scout.ch` | `https://app.ematchef.ch/api/auth/midata/callback` |

## Applicazione OAuth in MiData

- **Istanza di test:** da creare personalmente su [pbs.puzzle.ch/de/oauth/applications](https://pbs.puzzle.ch/de/oauth/applications) con l'account admin di test indicato nelle [FAQ MiData](https://docu.scout.ch/de/faq).
- **Produzione:** l'applicazione viene creata su db.scout.ch da un power user del MSS (richiesta a midata@pbs.ch).
- **Scopes:** `openid`, `email`, `name`, `with_roles`, `groups`, `people`. eMatChef richiede `openid email with_roles groups people`; se ne manca uno, l'accesso non riesce.
- **URI di reindirizzamento:** esattamente come nella tabella sopra, con `https`.

## Configurazione in eMatChef

Superadmin → **Impostazioni → Integrazioni → Accesso MiData (MSS)**:

1. Inserire URL dell'issuer, ID client (UID) e secret client, poi attivare «Attiva accesso MiData».
2. Salvare. Ogni modifica deve essere confermata con il secondo fattore (app di autenticazione), anche se confermata poco prima.
3. **Testa connessione** verifica raggiungibilità, issuer, endpoint, scopes, PKCE, autenticazione client e se MiData conosce ID client e secret, e mostra cosa manca. Se issuer e applicazione non corrispondono (ad es. client dell'istanza di test con issuer `db.scout.ch`), questa riga diventa rossa.

Il secret viene salvato cifrato nel database (chiave derivata da `APP_SECRET`) e non viene più mostrato. Se `APP_SECRET` cambia, il secret va reinserito; la pagina lo segnala. Ogni modifica viene registrata nel log di audit (senza secret).

Finché lì non è salvato nulla, valgono le variabili d'ambiente `MIDATA_OAUTH_ISSUER`, `MIDATA_OAUTH_CLIENT_ID`, `MIDATA_OAUTH_CLIENT_SECRET` e, facoltativamente, `MIDATA_OAUTH_REDIRECT_URI` (vuoto = `APP_FRONTEND_URL` + `/api/auth/midata/callback`). «Elimina configurazione salvata» torna a questi valori.

Il pulsante MiData nella pagina di accesso è attivo solo se MiData è configurato e attivato.

## Accesso Google

Nella stessa area (Superadmin → Integrazioni → **Accesso Google**) si gestiscono ID client, secret e URI di reindirizzamento del client OAuth Google, anche qui con 2FA a ogni modifica. Il client si crea nella Google Cloud Console (API e servizi → Credenziali → ID client OAuth, tipo applicazione web). URI di reindirizzamento autorizzato: `https://<dominio-app>/api/auth/google/callback`.

L'integrazione Gmail dei grandi eventi usa lo stesso ID client; l'interruttore riguarda solo l'accesso. Senza valori salvati valgono `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET` e `GOOGLE_OAUTH_REDIRECT_URI`. «Testa connessione» verifica se Google conosce ID client e secret.

## Risoluzione dei problemi

- Gli accessi non riusciti vengono registrati con il motivo nel log del backend (`MiData OAuth callback rejected`), senza token né secret. Motivi tipici: `invalid_client` (ID client o secret errati), `invalid_grant` (l'URI di reindirizzamento non corrisponde), scopes mancanti.
- In locale eMatChef deve girare in **https** (`docker-compose.override.https.example.yml`), perché MiData accetta solo reindirizzamenti https.
- Se un account eMatChef ha la 2FA attiva, dopo l'accesso MiData eMatChef chiede anche il codice eMatChef.
