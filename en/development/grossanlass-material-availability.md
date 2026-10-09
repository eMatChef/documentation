---
title: "Large event: material availability"
description: "How eMatChef reserves and issues material in a large event: overbooking protection, physical availability and the 409 error response."
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Large event: material availability

In a large event, material is assigned from a **charge** (stock with its origin). An **assignment** (Einsatz) reserves a quantity of the charge for a build project and a time window. The server guarantees that a charge is never overbooked and never issued beyond what is physically on hand.

::: danger TEST ENVIRONMENT
The examples apply to development and staging with test data. Do not use real personal or club data.
:::

## Reserving

- An assignment with status **planned**, **pending approval** or **issued** occupies its quantity in the time window. **Pending approval** already blocks the quantity; **returned** assignments release it.
- The highest concurrent quantity is checked, including three or more parallel assignments. Consecutive windows (end = start) do not overlap.
- The limit is the charge quantity. Single items (quantity 1) and vehicles are never assigned twice at the same time.
- The check applies on create, change (charge, quantity, window, status), approval and when lowering the charge quantity. The client field `has_conflict` no longer has any influence.

## Issuing

- At most the **physically available** quantity is issued. Own stock counts as available; everything else only after goods receipt.
- Quantities already issued from the same charge are subtracted once. The rule also applies when a pack is booked as in transit by QR scan.

## Response on conflict

On a conflict the API answers with **HTTP 409** and stores nothing:

```json
{
  "error": "Festbank: im gewählten Zeitraum nicht genug Menge — Bestand 10, mit dieser Buchung 12 gleichzeitig benötigt.",
  "code": "availability_conflict",
  "conflict": {
    "kind": "overbooked",
    "commitment_id": "…",
    "capacity": 10,
    "requested": 4,
    "peak": 12,
    "einsatz_ids": ["…", "…"]
  }
}
```

`conflict.kind`: `overbooked` (Menge), `unique_overlap` (Einzelstück/Fahrzeug), `not_on_hand` (Ausgabe über die vorhandene Menge, mit `on_hand` und `already_issued`), `below_booked` (Chargenmenge unter bestehenden Reservierungen).

The app shows the text from `error` as a message (booking, moving, issuing, pack scan). An order that would lower the charge quantity below existing reservations is rejected the same way.

## Not implemented yet

- Checking against material of the guest department (a guest department release does not check its stock yet).
- Partial return: a returned assignment always releases the whole quantity.

## Further reading

Technical details are in the developer documentation of the main repository (`docs/grossanlass/materialfluss.md`). Demo data: [Demo seed](/en/development/demo-seed).
