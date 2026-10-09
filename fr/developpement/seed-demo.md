---
title: Seed de démo
description: Scénarios de démo pour le développement et les tests avec app:demo:sync, verify, status, adopt, reset et legacy-rename.
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Seed de démo

Les scénarios de démo remplissent développement, staging et poste local avec des données de test traçables. Ils sont pilotés par les commandes console Symfony `app:demo:*`. Comptes et mot de passe : [Environnement de test](/fr/developpement/environnement-de-test).

::: danger DONNÉES DE TEST
Réservé aux environnements de test. Toutes les commandes de démo sont bloquées en **production**. N'utilisez aucune donnée réelle.
:::

## Scénarios

| `--scenario` | Contenu |
|---|---|
| `materialverwaltung` | Gestion du matériel de démo avec structure d'organisation et rôles |
| `grossanlass-event` | Grand événement (event) |
| `grossanlass-camp` | Grand événement (camp) |
| `grossanlass-setup` | Grand événement avec configuration initiale ouverte (non libéré, sans données de matériel ni de processus) |

## Exécuter les commandes

```bash
docker compose exec backend php bin/console app:demo:status
docker compose exec backend php bin/console help app:demo:sync
```

## Aperçu

| Commande | Effet | Écrit ? | Environnement |
|---|---|---|---|
| `app:demo:status` | Scénarios, département, heure de démo, entrées du registre, reset possible | non | local, develop, staging |
| `app:demo:verify` | Vérifie identité, appartenance et invariants | non | local, develop, staging |
| `app:demo:sync` | Complète les scénarios, de façon additive et idempotente | oui (ajout seul) | local, develop, staging |
| `app:demo:adopt` | Rattache explicitement un département de démo existant à un scénario | oui (rattachement) | local, develop, staging |
| `app:demo:reset` | Réinitialise un scénario | **supprime** | local; develop: `EMATCHEF_DEMO_DESTRUCTIVE=1` |
| `app:demo:legacy-rename` | Marque les anciennes structures de démo par «old-» (noms seulement) | oui (noms seulement) | **local** |

## Options

| Option | Effet |
|---|---|
| `app:demo:sync --scenario=<key>` / `--all` | Un scénario ou tous (exactement l'un des deux) |
| `app:demo:sync --dry-run` | Calcule ce qui serait créé, n'écrit rien |
| `app:demo:verify --scenario=<key>` / `--all` | Lecture seule ; code de sortie ≠ 0 en cas de violation |
| `app:demo:adopt --scenario=<key> --department=<id>` | Par ID uniquement ; le département doit avoir demo_mode |
| `app:demo:reset --scenario=<key> --confirm=<key>` | Réinitialisation (destructive) ; `--confirm` doit égaler la clé du scénario. Aucun scénario ne la supporte actuellement : la commande refuse et ne supprime rien |
| `app:demo:legacy-rename [--execute --confirm=<code>]` | Simulation par défaut ; `--execute` exige le code affiché par la simulation. Renomme seulement les noms affichés |

```bash
docker compose exec backend php bin/console app:demo:sync --all --dry-run
docker compose exec backend php bin/console app:demo:sync --all
docker compose exec backend php bin/console app:demo:verify --all
docker compose exec backend php bin/console app:demo:adopt --scenario=grossanlass-camp --department=<department-id>
docker compose exec backend php bin/console app:demo:legacy-rename
docker compose exec backend php bin/console app:demo:legacy-rename --execute --confirm=<code>
```

::: danger SUPPRIME DES DONNÉES
`reset` est destructif. À n'exécuter que sur des données jetables ; toujours bloqué en staging et production.

```bash
docker compose exec backend php bin/console app:demo:reset --scenario=materialverwaltung --confirm=materialverwaltung
```
:::

## Comportement de la synchronisation

Idempotent : `sync` peut être relancé. Le registre de propriété `demo_seed_record` note ce qu'un scénario a créé. Les modifications manuelles ne sont jamais écrasées (signalées comme écart) ; un enregistrement sans entrée de registre n'est repris qu'avec preuve, sinon signalé comme conflit. Les départements sans clé de scénario ne sont jamais touchés. Un verrou par scénario empêche les exécutions parallèles.

## Limites de sécurité

L'environnement est nommé par `EMATCHEF_ENV_NAME` (`local`, `develop`, `staging`, `production`) ; un nom absent ou inconnu sur un noyau de production interrompt. Les outils de développement doivent être actifs.

| Environnement | Additif | Destructif | legacy-rename |
|---|---|---|---|
| local | ✔ | ✔ | ✔ |
| develop | ✔ | `EMATCHEF_DEMO_DESTRUCTIVE=1` | ✘ |
| staging | ✔ | ✘ | ✘ |
| production | ✘ | ✘ | ✘ |
