---
title: "MiData login"
description: "Set up, test and promote the MiData login (OpenID Connect) for eMatChef to production."
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# MiData login

::::::: v-pre
eMatChef signs in scout members via **MiData** (the PBS hitobito instance) using OpenID Connect. The code is the same in every environment; only the configuration differs.


| Environment | MiData instance (issuer)                | Redirect URI in the MiData application                 |
| ----------- | --------------------------------------- | ------------------------------------------------------ |
| Local       | `https://pbs.puzzle.ch` (test instance) | `https://app.ematchef.test/api/auth/midata/callback`   |
| Development | `https://pbs.puzzle.ch` (test instance) | `https://dev.ematchef.ch/api/auth/midata/callback`     |
| Staging     | `https://pbs.puzzle.ch` (test instance) | `https://staging.ematchef.ch/api/auth/midata/callback` |
| Production  | `https://db.scout.ch`                   | `https://app.ematchef.ch/api/auth/midata/callback`     |


## OAuth application in MiData

- **Test instance:** Create it yourself at [pbs.puzzle.ch/de/oauth/applications](https://pbs.puzzle.ch/de/oauth/applications) with the admin test account from the [MiData FAQ](https://docu.scout.ch/de/faq).
- **Production:** A PBS power user creates the application on db.scout.ch (request to [midata@pbs.ch](mailto:midata@pbs.ch)).
- **Scopes:** `openid`, `email`, `name`, `with_roles`, `groups`, `people`. eMatChef requests `openid email with_roles groups people`; if one is missing, the login fails.
- **Redirect URI:** exactly as in the table above, with `https`.

## Configuration in eMatChef

Superadmin → **Settings → Integrations → MiData login (PBS)**:

1. Enter issuer URL, client ID (UID) and client secret, and turn on «Enable MiData login».
2. Save. Every change must be confirmed with the second factor (authenticator app), even if it was confirmed shortly before.
3. **Test connection** checks reachability, issuer, endpoints, scopes, PKCE, client authentication and whether MiData knows the client ID and secret, and shows what is missing. If issuer and application do not match (e.g. a test-instance client with issuer `db.scout.ch`), that line turns red.

The secret is stored encrypted in the database (key derived from `APP_SECRET`) and never shown again. If `APP_SECRET` changes, the secret must be entered again; the page points this out. Every change is recorded in the audit log (without the secret).

As long as nothing is stored there, the environment variables `MIDATA_OAUTH_ISSUER`, `MIDATA_OAUTH_CLIENT_ID`, `MIDATA_OAUTH_CLIENT_SECRET` and optionally `MIDATA_OAUTH_REDIRECT_URI` apply (empty = `APP_FRONTEND_URL` + `/api/auth/midata/callback`). «Delete stored configuration» switches back to them.

The MiData button on the login page is only active when MiData is configured and enabled.

## Google login

In the same area (Superadmin → Integrations → **Google login**) you can maintain client ID, secret and redirect URI of the Google OAuth client, also with 2FA for every change. The client is created in the Google Cloud Console (APIs &amp; Services → Credentials → OAuth client ID, type web application). Authorised redirect URI: `https://<app-domain>/api/auth/google/callback`.

The Gmail integration of large events uses the same client ID; the on/off switch only affects the login. Without stored values, `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET` and `GOOGLE_OAUTH_REDIRECT_URI` apply. «Test connection» checks whether Google knows the client ID and secret.

## Troubleshooting

- Failed logins are logged with a reason in the backend log (`MiData OAuth callback rejected`), without tokens or secrets. Typical reasons: `invalid_client` (client ID or secret wrong), `invalid_grant` (redirect URI does not match), missing scopes.
- Locally, eMatChef must run over **https** (`docker-compose.override.https.example.yml`), because MiData only accepts https redirects.
- If an eMatChef account has 2FA enabled, eMatChef additionally asks for the eMatChef code after the MiData login.
:::::::

---

[Edit this page](https://app.ematchef.ch/hilfe-bearbeiten/seiten/dev-midataLogin) (Sign in with your eMatChef account and the “Edit help” permission)
