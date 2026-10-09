---
title: Test environment
description: Environments, demo accounts, test TOTP and test emails for eMatChef development and staging.
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

<script setup>
import { data } from '../../.vitepress/demo-accounts.data.ts'
const groups = {"global": "Global", "department": "Department", "grossanlass": "Large event", "supplier": "Supplier"}
const withTotp = data.accounts.filter((a) => a.totp)
</script>

# Test environment

::: danger TEST DATA
**TEST DATA.** This page only covers development and staging. The accounts and secrets here exist only there, never in production. Do not use real personal or club data in test environments.
:::

## Environments

| Environment | URL | Purpose | Mail |
|---|---|---|---|
| Production | [app.ematchef.ch](https://app.ematchef.ch) | Real data, real operation. No demo accounts. | Amazon SES |
| Staging | [staging.ematchef.ch](https://staging.ematchef.ch) | Release acceptance before production, separate database. | Mailtrap (staging sandbox) |
| Development | [dev.ematchef.ch](https://dev.ematchef.ch) | Development and testing of the current `develop` version. | Mailtrap (dev sandbox) |
| Local | `docker compose up` | Your own machine. | Mailtrap or `null://null` (no sending) |

API: `api.<environment>.ematchef.ch`. Development and staging show a yellow notice bar in the app.

## Demo accounts

All demo accounts use the password **<code>{{ data.password }}</code>**. The addresses are synthetic (`<role>@{{ data.domain }}`) and not real mailboxes. They are only created on development and staging with `app:create-role-users` or `app:dev-demo:reset`.

<table>
  <thead>
    <tr><th>Login</th><th>Role</th><th>Group</th><th>2FA</th></tr>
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

Roles: `sa` superadmin, `org` organisation chief, `sub` sub-organisation chief, `mw` material manager, `cmw` co-material manager, `dc` department chief, `l1`–`l3` leaders, `u` user, `komm` communication, `spon` sponsoring, `lw`/`clw` logistics, `bl` area lead.

**Global roles and contexts:** `sa`, `org` and `sub` are global roles, not department roles: they never receive a material-manager role automatically. In the user menu they appear under “Administration” (superadmin: global administration; org/sub chief: one entry per organisation or department explicitly assigned to them, including everything below). Without an assignment, org and sub chiefs have no administrative rights. Below that are the normal memberships with their actual role (for example `superadmin`: `u` in the material administration, `lw` in the Grossanlass event). In the demo data `orgchef` administers *Demo Kantonalverband* and the *Grossanlass Camp* organisation, `suborgchef` administers *Demo Abteilung Süd* and the *Grossanlass Event* organisation.


**Primary department:** Each account has at most one primary department (star in the user menu). The superadmin has none and starts in the global context. Change or remove it under Settings → My department → “Set as primary” or “Remove primary status”. If the change replaces an existing primary, eMatChef asks for confirmation showing the old and the new department. Memberships and administration contexts stay unchanged; a normal context switch in the user menu needs no confirmation.

## Large event: testing the initial setup

The demo scenario `grossanlass-setup` creates the **not yet released** large event “Demo Grossanlass Einrichtung” (no areas, no material or process data). It uses the existing `ga-*` accounts from the table above; event and camp stay released and carry their type (event or camp). Create it with `docker compose exec backend php bin/console app:demo:sync --scenario=grossanlass-setup` (see [Demo seed](/en/development/demo-seed)).

| Account | Role | Expectation before release |
|---|---|---|
| `ga-mw` | Material lead | sets up **and releases** |
| `ga-ok` | OK lead (department chief) | sets up **and releases** |
| `ga-cmw` | Co-material lead | sets up, sees **no** release button |
| `ga-bereich`, `ga-lw`, `ga-helfer` | Area lead, logistics, helper | dashboard with notice only, no access to large event functions |

**Role and scenario matrix:** The same `ga-*` accounts are members of all three large events, each with its role (no new accounts). Choose the department in the user menu; which one appears first at login depends on the last used department (the primary star of these accounts sits on the renamed legacy “old-Demo Grossanlass”).

| Account | Role | Event (released, type event) | Camp (released, type camp) | Setup (not released) |
|---|---|---|---|---|
| `ga-mw` | Material lead | full administration | full administration | set up and **release** |
| `ga-cmw` | Co-material lead | administration | administration | set up, **not** release |
| `ga-ok` | OK lead | overview, approvals | overview, approvals | set up and **release** |
| `ga-bereich` | Area lead | own area | area “Lagergruppen” (lead) | **locked** |
| `ga-komm`, `ga-spon` | Communication, sponsoring | mailbox functions | mailbox functions | **locked** |
| `ga-lw`, `ga-clw` | Logistics, co-logistics | logistics | logistics | **locked** |
| `ga-helfer` | Helper | own assignments | group A (member) | **locked** |

The camp also has its own `camp-*` accounts (material lead, logistics, area lead, helper). The rights of each role follow the existing large event role matrix unchanged; only the membership in all three events is new.

**Click path (as `ga-mw`):**

1. Log in and choose the department “Demo Grossanlass Einrichtung” in the user menu (the `ga-*` accounts are not primary there).
2. The dashboard shows the three mandatory areas, and the tour “Set up the large event” starts once by itself. First step: “Manage large event”.
3. **Master data:** enter the place and choose the type (camp or event), save.
4. **Areas:** create an area and assign a lead.
5. **Members:** Settings → Users; the MW (`ga-mw`) and the OK lead (`ga-ok`) are already members.
6. Back on the dashboard, “Release setup” is only now active. After release the normal role-based navigation appears.

**Check:** With `ga-cmw` the release button is missing (the API answers 403). With `ga-lw` or `ga-bereich` every page except the dashboard leads back there, and the large event API answers 403 with `grossanlass_setup_pending`. The tour can be restarted via Help → Tours; its progress is independent of the release status. Details: [Large event: initial setup](/en/development/grossanlass-setup). If the scenario is released by hand, another sync does not reset it but reports a deviation.

## Two-factor login (TOTP) of the admin demo accounts

TOTP is mandatory for the global admin roles. The demo accounts have fixed **test secrets** so the same QR codes keep working after every rebuild. Scan the QR code with an authenticator app (Google Authenticator, Microsoft Authenticator, 2FAS, Bitwarden …) or enter the setup key manually (time-based, 6 digits, 30 seconds). Normal accounts get a random secret when they set up TOTP in the app.

<div v-for="a in withTotp" :key="a.key" style="display:flex;flex-wrap:wrap;gap:16px;align-items:center;margin:16px 0;padding:12px 16px;border:2px dashed var(--vp-c-danger-1);border-radius:8px">
  <img :src="a.totp.qr" width="192" height="192" :alt="'QR ' + a.email" />
  <div>
    <p style="margin:0 0 4px"><strong style="color:var(--vp-c-danger-1)">TEST DATA</strong></p>
    <p style="margin:0">Login: <code>{{ a.email }}</code></p>
    <p style="margin:0">Role: {{ a.label }} (<code>{{ a.role }}</code>)</p>
    <p style="margin:0">Setup key: <code>{{ a.totp.secretGrouped }}</code></p>
  </div>
</div>

## Test emails

Development and staging send **no** mail to real recipients. All messages are caught in the respective [Mailtrap](https://mailtrap.io) email sandbox (dev and staging are separate): email verification, password reset, invitations, department and large-event messages and, later, security notifications.

Ask the team for sandbox access (internal developer access, not public). Credentials are never in the repository or on this page; they exist only as `MAILER_DSN` in the environment of the respective server.

Production keeps using the existing Amazon SES delivery unchanged.

## Further reading

The technical project documentation (architecture, domain model, development, deploy) lives in the repository: [docs/ on GitHub](https://github.com/eMatChef/eMatChef1/tree/develop/docs). Local setup: [README](https://github.com/eMatChef/eMatChef1#readme).
