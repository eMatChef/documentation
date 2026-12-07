---
title: Connexion MiData
description: Configurer, tester et reprendre en production la connexion MiData (OpenID Connect) pour eMatChef.
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Connexion MiData

eMatChef connecte les membres scouts via **MiData** (hitobito du MSdS) avec OpenID Connect. Le code est le même dans tous les environnements ; seule la configuration diffère.

| Environnement | Instance MiData (issuer) | URI de redirection dans l'application MiData |
|---|---|---|
| Local | `https://pbs.puzzle.ch` (instance de test) | `https://app.ematchef.test/api/auth/midata/callback` |
| Development | `https://pbs.puzzle.ch` (instance de test) | `https://dev.ematchef.ch/api/auth/midata/callback` |
| Staging | `https://pbs.puzzle.ch` (instance de test) | `https://staging.ematchef.ch/api/auth/midata/callback` |
| Production | `https://db.scout.ch` | `https://app.ematchef.ch/api/auth/midata/callback` |

## Application OAuth dans MiData

- **Instance de test :** à créer soi-même sous [pbs.puzzle.ch/de/oauth/applications](https://pbs.puzzle.ch/de/oauth/applications) avec le compte admin de test de la [FAQ MiData](https://docu.scout.ch/de/faq).
- **Production :** l'application est créée sur db.scout.ch par un power user du MSdS (demande à midata@pbs.ch).
- **Scopes :** `openid`, `email`, `name`, `with_roles`, `groups`, `people`. eMatChef demande `openid email with_roles groups people` ; s'il en manque un, la connexion échoue.
- **URI de redirection :** exactement comme dans le tableau ci-dessus, avec `https`.

## Configuration dans eMatChef

Superadmin → **Paramètres → Intégrations → Connexion MiData (MSdS)** :

1. Saisir l'URL de l'issuer, l'ID client (UID) et le secret client, puis activer « Activer la connexion MiData ».
2. Enregistrer. Chaque modification doit être confirmée avec le second facteur (application d'authentification), même si elle l'a été peu avant.
3. **Tester la connexion** vérifie l'accessibilité, l'issuer, les endpoints, les scopes, PKCE, l'authentification client et si MiData connaît l'ID client et le secret, et indique ce qui manque. Si l'issuer et l'application ne correspondent pas (p. ex. client de l'instance de test avec l'issuer `db.scout.ch`), cette ligne devient rouge.

Le secret est stocké chiffré dans la base de données (clé dérivée de `APP_SECRET`) et n'est plus jamais affiché. Si `APP_SECRET` change, le secret doit être saisi à nouveau ; la page le signale. Chaque modification figure dans le journal d'audit (sans le secret).

Tant que rien n'y est enregistré, les variables d'environnement `MIDATA_OAUTH_ISSUER`, `MIDATA_OAUTH_CLIENT_ID`, `MIDATA_OAUTH_CLIENT_SECRET` et, en option, `MIDATA_OAUTH_REDIRECT_URI` s'appliquent (vide = `APP_FRONTEND_URL` + `/api/auth/midata/callback`). « Supprimer la configuration enregistrée » revient à ces valeurs.

Le bouton MiData de la page de connexion n'est actif que si MiData est configuré et activé.

## Connexion Google

Dans la même zone (Superadmin → Intégrations → **Connexion Google**), on gère l'ID client, le secret et l'URI de redirection du client OAuth Google, également avec 2FA à chaque modification. Le client se crée dans la Google Cloud Console (API et services → Identifiants → ID client OAuth, type application Web). URI de redirection autorisée : `https://<domaine-app>/api/auth/google/callback`.

L'intégration Gmail des grands événements utilise le même ID client ; l'interrupteur ne concerne que la connexion. Sans valeurs enregistrées, `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET` et `GOOGLE_OAUTH_REDIRECT_URI` s'appliquent. « Tester la connexion » vérifie si Google connaît l'ID client et le secret.

## Dépannage

- Les connexions échouées sont journalisées avec leur motif dans le log backend (`MiData OAuth callback rejected`), sans tokens ni secrets. Motifs typiques : `invalid_client` (ID client ou secret erroné), `invalid_grant` (l'URI de redirection ne correspond pas), scopes manquants.
- En local, eMatChef doit tourner en **https** (`docker-compose.override.https.example.yml`), car MiData n'accepte que des redirections https.
- Si un compte eMatChef a la 2FA activée, eMatChef demande en plus le code eMatChef après la connexion MiData.
