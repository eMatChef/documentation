---
title: Demo seed
description: Demo scenarios for development and testing with app:demo:sync, verify, status, adopt, reset and legacy-rename.
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Demo seed

Demo scenarios fill development, staging and local machines with traceable test data. They are driven by the Symfony console commands `app:demo:*`. Accounts and password: [Test environment](/en/development/test-environment).

::: danger TEST DATA
For test environments only. All demo commands are blocked in **production**. Do not use real personal or club data.
:::

## Scenarios

| `--scenario` | Content |
|---|---|
| `materialverwaltung` | Demo material administration with organisation structure and roles |
| `grossanlass-event` | Large event as an event |
| `grossanlass-camp` | Large event as a camp |
| `grossanlass-setup` | Large event with open initial setup (not released, no material or process data) |

## Running the commands

```bash
docker compose exec backend php bin/console app:demo:status
docker compose exec backend php bin/console help app:demo:sync
```

## Overview

| Command | Effect | Writes? | Environment |
|---|---|---|---|
| `app:demo:status` | Scenarios, department, demo time, ledger entries, reset capability | no | local, develop, staging |
| `app:demo:verify` | Checks identity, ownership and invariants | no | local, develop, staging |
| `app:demo:sync` | Adds to scenarios, additively and idempotently | yes (add only) | local, develop, staging |
| `app:demo:adopt` | Explicitly assigns an existing demo department to a scenario | yes (assignment) | local, develop, staging |
| `app:demo:reset` | Resets a scenario | **deletes** | local; develop: `EMATCHEF_DEMO_DESTRUCTIVE=1` |
| `app:demo:legacy-rename` | Marks old demo structures with «old-» (names only) | yes (names only) | **local** |

## Options

| Option | Effect |
|---|---|
| `app:demo:sync --scenario=<key>` / `--all` | One scenario or all scenarios (exactly one of the two) |
| `app:demo:sync --dry-run` | Compute what would be created, write nothing |
| `app:demo:verify --scenario=<key>` / `--all` | Read-only check; exit code ≠ 0 on violations |
| `app:demo:adopt --scenario=<key> --department=<id>` | Assign by ID only; the department must have demo_mode |
| `app:demo:reset --scenario=<key> --confirm=<key>` | Reset (destructive); `--confirm` must equal the scenario key. Currently no scenario supports reset, the command refuses and deletes nothing |
| `app:demo:legacy-rename [--execute --confirm=<code>]` | Dry run by default; `--execute` needs the code shown by the dry run. Renames display names only, deletes nothing |

```bash
docker compose exec backend php bin/console app:demo:sync --all --dry-run
docker compose exec backend php bin/console app:demo:sync --all
docker compose exec backend php bin/console app:demo:verify --all
docker compose exec backend php bin/console app:demo:adopt --scenario=grossanlass-camp --department=<department-id>
docker compose exec backend php bin/console app:demo:legacy-rename
docker compose exec backend php bin/console app:demo:legacy-rename --execute --confirm=<code>
```

::: danger DELETES DATA
`reset` is destructive. Only run it where the data is disposable; always blocked on staging and production.

```bash
docker compose exec backend php bin/console app:demo:reset --scenario=materialverwaltung --confirm=materialverwaltung
```
:::

## Sync behaviour

Idempotent: `sync` can run repeatedly. Ownership ledger `demo_seed_record` records what a scenario created. Manual changes are never overwritten (reported as deviation); records without a ledger entry are adopted only with proof of ownership, otherwise reported as conflict. Departments without a scenario key are never touched. One lock per scenario prevents parallel runs.

## Safety limits

The environment is named by `EMATCHEF_ENV_NAME` (`local`, `develop`, `staging`, `production`); a missing or unknown name on a production kernel aborts. Dev tools must be enabled.

| Environment | Additive | Destructive | legacy-rename |
|---|---|---|---|
| local | ✔ | ✔ | ✔ |
| develop | ✔ | `EMATCHEF_DEMO_DESTRUCTIVE=1` | ✘ |
| staging | ✔ | ✘ | ✘ |
| production | ✘ | ✘ | ✘ |
