---
title: "Large event: initial setup"
description: "Mandatory initial setup and release of a large event: required areas, rights, server-side lock and introduction tour."
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Large event: initial setup

A newly created large event is **not released**. First the MW, the co-MW and the OK lead set it up, then the MW or the OK lead releases it. Only then is it open to all roles. Existing large events were taken over as released when this was introduced and are not locked.

::: danger TEST ENVIRONMENT
The examples apply to development and staging with test data. Do not use real personal or club data.
:::

## Three independent settings

The **type** (camp or event), the **participating departments** and the **departments lending material** are separate decisions. Participation neither requires nor triggers a material loan, and vice versa.

## Mandatory areas

1. **Master data:** name, place, type (camp or event) and a valid period.
2. **Areas and responsibilities:** at least one area, each with a lead.
3. **Members and OK assignment:** at least one material lead (MW) and one OK lead (department chief role).

## Who may do what

| Role | Set up | Release | Before release |
|---|---|---|---|
| MW, OK lead | yes | yes | Dashboard, master data, areas, members |
| Co-MW | yes | no | like MW, without release |
| Area lead, logistics, communication, sponsoring, helper | no | no | no access to large event functions |

Global administrators within the department's administration scope keep their existing rights.

## Server-side lock

Until release all large event endpoints answer with **HTTP 403** and `code: grossanlass_setup_pending`. Only the setup is exempt for MW, co-MW and OK lead (`/grossanlass/setup`, master data, areas and their members). The navigation also hides entries, but the lock applies in the backend regardless. Release (`POST /grossanlass/setup/release`) is only possible for the MW and the OK lead and answers **HTTP 422** with the open points per area if mandatory data is missing; a second call changes nothing. Inviting guest departments requires the released setup.

## Introduction tour

When a not yet released large event is opened for the first time, the tour “Set up the large event” starts once for the MW, co-MW and OK lead. It highlights the real elements: “Manage large event”, master data with type, areas, users and the release. Tour progress belongs to the user and is separate from the release status. It can be restarted at any time via Help → Tours or the button on the dashboard.

## Further reading

Test procedure with demo accounts: [Test environment](/en/development/test-environment). Scenario `grossanlass-setup`: [Demo seed](/en/development/demo-seed).
