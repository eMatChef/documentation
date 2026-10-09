---
title: "Grand événement : configuration initiale"
description: "Configuration initiale obligatoire et libération d'un grand événement : domaines requis, droits, verrou côté serveur et tour d'introduction."
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Grand événement : configuration initiale

Un grand événement nouvellement créé n'est **pas libéré**. D'abord le MW, le co-MW et la direction OK le configurent, puis le MW ou la direction OK le libère. Ce n'est qu'ensuite qu'il est ouvert à tous les rôles. Les grands événements existants ont été repris comme libérés lors de l'introduction et ne sont pas verrouillés.

::: danger ENVIRONNEMENT DE TEST
Les exemples valent pour le développement et le staging avec des données de test. N'utilisez aucune donnée réelle.
:::

## Trois indications indépendantes

Le **type** (camp ou événement), les **départements participants** et les **départements prêtant du matériel** sont des décisions distinctes. La participation n'exige ni ne déclenche un prêt de matériel, et inversement.

## Domaines obligatoires

1. **Données de base :** nom, lieu, type (camp ou événement) et période valide.
2. **Secteurs et responsabilités :** au moins un secteur, chacun avec une direction.
3. **Membres et attribution OK :** au moins un chef du matériel (MW) et une direction OK (rôle chef de département).

## Qui peut faire quoi

| Rôle | Configurer | Libérer | Avant la libération |
|---|---|---|---|
| MW, direction OK | oui | oui | Tableau de bord, données de base, secteurs, membres |
| Co-MW | oui | non | comme MW, sans libération |
| Direction de secteur, logistique, communication, sponsoring, aide | non | non | aucun accès aux fonctions du grand événement |

Les administrateurs globaux dans le périmètre du département conservent leurs droits.

## Verrou côté serveur

Jusqu'à la libération, tous les points d'accès du grand événement répondent **HTTP 403** avec `code: grossanlass_setup_pending`. Seule la configuration est exceptée pour le MW, le co-MW et la direction OK (`/grossanlass/setup`, données de base, secteurs et leurs membres). La navigation masque aussi des entrées, mais le verrou s'applique dans le backend indépendamment. La libération (`POST /grossanlass/setup/release`) n'est possible que pour le MW et la direction OK et répond **HTTP 422** avec les points ouverts par domaine si des données obligatoires manquent ; un second appel ne change rien. L'invitation des départements invités exige la configuration libérée.

## Tour d'introduction

À la première ouverture d'un grand événement non libéré, le tour « Configurer le grand événement » démarre une fois pour le MW, le co-MW et la direction OK. Il met en évidence les vrais éléments : « Gérer le grand événement », données de base avec type, secteurs, utilisateurs et libération. La progression du tour appartient à l'utilisateur et est indépendante du statut de libération. Il peut être relancé à tout moment via Aide → Tours ou le bouton du tableau de bord.

## Pour aller plus loin

Déroulement du test avec comptes démo : [Environnement de test](/fr/developpement/environnement-de-test). Scénario `grossanlass-setup` : [Seed de démo](/fr/developpement/seed-demo).
