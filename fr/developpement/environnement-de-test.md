---
title: Environnement de test
description: Environnements, comptes démo, TOTP de test et e-mails de test pour le développement et le staging d’eMatChef.
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

<script setup>
import { data } from '../../.vitepress/demo-accounts.data.ts'
const groups = {"global": "Global", "department": "Département", "grossanlass": "Grand événement", "supplier": "Fournisseur"}
const withTotp = data.accounts.filter((a) => a.totp)
</script>

# Environnement de test

::: danger DONNÉES DE TEST
**DONNÉES DE TEST.** Cette page ne concerne que le développement et le staging. Les comptes et secrets n’existent que là, jamais en production. N’utilise pas de données réelles dans les environnements de test.
:::

## Environnements

| Environnement | URL | Usage | Mail |
|---|---|---|---|
| Production | [app.ematchef.ch](https://app.ematchef.ch) | Données réelles. Aucun compte démo. | Amazon SES |
| Staging | [staging.ematchef.ch](https://staging.ematchef.ch) | Validation avant production, base séparée. | Mailtrap (sandbox staging) |
| Development | [dev.ematchef.ch](https://dev.ematchef.ch) | Développement et tests de la version `develop`. | Mailtrap (sandbox dev) |
| Local | `docker compose up` | Ton ordinateur. | Mailtrap ou `null://null` (pas d’envoi) |

API : `api.<environnement>.ematchef.ch`. Dev et staging affichent une barre jaune dans l’app.

## Comptes démo

Tous les comptes démo ont le mot de passe **<code>{{ data.password }}</code>**. Les adresses sont synthétiques (`<rôle>@{{ data.domain }}`), pas de vraies boîtes. Elles ne sont créées que sur dev et staging avec `app:create-role-users` ou `app:dev-demo:reset`.

<table>
  <thead>
    <tr><th>Login</th><th>Rôle</th><th>Groupe</th><th>2FA</th></tr>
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

Rôles : `sa` superadmin, `org` chef d’organisation, `sub` sous-chef, `mw` responsable matériel, `cmw` co-responsable, `dc` chef de département, `l1`–`l3` leaders, `u` utilisateur, `komm` communication, `spon` sponsoring, `lw`/`clw` logistique, `bl` chef de secteur.

**Rôles globaux et contextes :** `sa`, `org` et `sub` sont des rôles globaux, pas des rôles de département : ils ne reçoivent jamais automatiquement un rôle de responsable matériel. Dans le menu utilisateur, ils figurent sous « Administration » (superadmin : administration globale ; chef/sous-chef d’organisation : une entrée par organisation ou département qui leur est explicitement attribué, sous-structure comprise). Sans attribution, ils n’ont aucun droit d’administration. En dessous figurent les appartenances normales avec leur rôle réel.


**Département principal :** chaque compte a au plus un département principal (étoile dans le menu utilisateur). Le superadmin n'en a pas et démarre dans le contexte global. Modifier ou retirer : Paramètres → Mon département → « Définir comme principal » ou « Retirer le statut principal ». Si le changement remplace un département principal existant, eMatChef demande confirmation avec l'ancien et le nouveau département. Les appartenances et les contextes d'administration restent inchangés ; un changement de contexte normal dans le menu utilisateur ne demande pas de confirmation.

## Grand événement : tester la configuration initiale

Le scénario de démo `grossanlass-setup` crée le grand événement **pas encore libéré** « Demo Grossanlass Einrichtung » (sans secteurs, sans données de matériel ni de processus). Il utilise les comptes `ga-*` existants du tableau ci-dessus ; événement et camp restent libérés et portent leur type. Création : `docker compose exec backend php bin/console app:demo:sync --scenario=grossanlass-setup` (voir [Seed de démo](/fr/developpement/seed-demo)).

| Compte | Rôle | Attendu avant la libération |
|---|---|---|
| `ga-mw` | Chef du matériel | configure **et libère** |
| `ga-ok` | Direction OK (chef de département) | configure **et libère** |
| `ga-cmw` | Co-chef du matériel | configure, ne voit **pas** le bouton de libération |
| `ga-bereich`, `ga-lw`, `ga-helfer` | Direction de secteur, logistique, aide | tableau de bord avec avis seulement, aucun accès aux fonctions du grand événement |

**Matrice rôles et scénarios :** Les mêmes comptes `ga-*` sont membres des trois grands événements, chacun avec son rôle (aucun nouveau compte). Choisis le département dans le menu utilisateur ; celui qui apparaît d'abord à la connexion dépend du dernier département utilisé (l'étoile principale de ces comptes se trouve sur l'ancien « old-Demo Grossanlass » renommé).

| Compte | Rôle | Événement (libéré, type événement) | Camp (libéré, type camp) | Configuration (non libérée) |
|---|---|---|---|---|
| `ga-mw` | Chef du matériel | administration complète | administration complète | configurer et **libérer** |
| `ga-cmw` | Co-chef du matériel | administration | administration | configurer, **pas** libérer |
| `ga-ok` | Direction OK | aperçu, validations | aperçu, validations | configurer et **libérer** |
| `ga-bereich` | Direction de secteur | son secteur | secteur « Lagergruppen » (direction) | **verrouillé** |
| `ga-komm`, `ga-spon` | Communication, sponsoring | fonctions de boîte mail | fonctions de boîte mail | **verrouillé** |
| `ga-lw`, `ga-clw` | Logistique, co-logistique | logistique | logistique | **verrouillé** |
| `ga-helfer` | Aide | ses engagements | groupe A (membre) | **verrouillé** |

Le camp a en plus ses propres comptes `camp-*` (chef du matériel, logistique, direction de secteur, aide). Les droits de chaque rôle suivent inchangés la matrice de rôles existante ; seule l'appartenance aux trois événements est nouvelle.

**Déroulement (en tant que `ga-mw`) :**

1. Se connecter et choisir le département « Demo Grossanlass Einrichtung » dans le menu utilisateur (les comptes `ga-*` n'y sont pas principaux).
2. Le tableau de bord montre les trois domaines obligatoires ; le tour « Configurer le grand événement » démarre une fois seul. Première étape : « Gérer le grand événement ».
3. **Données de base :** saisir le lieu, choisir le type (camp ou événement), enregistrer.
4. **Secteurs :** créer un secteur et désigner une direction.
5. **Membres :** Paramètres → Utilisateurs ; le MW (`ga-mw`) et la direction OK (`ga-ok`) sont déjà membres.
6. De retour au tableau de bord, « Libérer la configuration » n'est actif qu'à présent. Après la libération, la navigation normale par rôle apparaît.

**Vérifier :** avec `ga-cmw`, le bouton de libération manque (l'API répond 403). Avec `ga-lw` ou `ga-bereich`, toute page sauf le tableau de bord y ramène, et l'API du grand événement répond 403 avec `grossanlass_setup_pending`. Le tour peut être relancé via Aide → Tours ; sa progression est indépendante du statut de libération. Détails : [Grand événement : configuration initiale](/fr/developpement/grossanlass-configuration). Si le scénario est libéré à la main, une nouvelle synchronisation ne le réinitialise pas mais signale un écart.

## Connexion à deux facteurs (TOTP) des comptes démo admin

Le TOTP est obligatoire pour les rôles admin globaux. Les comptes démo ont des **secrets de test** fixes, pour que les mêmes codes QR fonctionnent après chaque reconstruction. Scanne le code QR avec une application d’authentification (Google Authenticator, Microsoft Authenticator, 2FAS, Bitwarden …) ou saisis la clé manuellement (temporel, 6 chiffres, 30 secondes). Les comptes normaux reçoivent un secret aléatoire lors de la configuration dans l’app.

<div v-for="a in withTotp" :key="a.key" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin:16px 0;padding:12px 16px;border:2px dashed var(--vp-c-danger-1);border-radius:8px">
  <img :src="a.totp.qr" width="192" height="192" :alt="'QR ' + a.email" />
  <div>
    <p style="margin:0 0 4px"><strong style="color:var(--vp-c-danger-1)">DONNÉES DE TEST</strong></p>
    <p style="margin:0">Login: <code>{{ a.email }}</code></p>
    <p style="margin:0">Rôle: {{ a.label }} (<code>{{ a.role }}</code>)</p>
    <p style="margin:0">Clé de configuration: <code>{{ a.totp.secretGrouped }}</code></p>
  </div>
</div>

## E-mails de test

Dev et staging n’envoient **aucun** e-mail à de vrais destinataires. Tous les messages sont interceptés dans la sandbox [Mailtrap](https://mailtrap.io) respective (dev et staging séparés) : vérification d’e-mail, réinitialisation du mot de passe, invitations, messages de département et de grand événement, puis notifications de sécurité.

L’accès à la sandbox s’obtient auprès de l’équipe (accès développeur interne, non public). Les identifiants ne figurent jamais dans le dépôt ni ici ; ils n’existent que comme `MAILER_DSN` dans l’environnement du serveur.

La production continue d’utiliser l’envoi Amazon SES existant, sans changement.

## Pour aller plus loin

La documentation technique (architecture, modèle de domaine, développement, déploiement) se trouve dans le dépôt : [docs/ sur GitHub](https://github.com/eMatChef/eMatChef1/tree/develop/docs). Installation locale : [README](https://github.com/eMatChef/eMatChef1#readme).
