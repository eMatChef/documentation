---
title: "Grand événement : disponibilité du matériel"
description: "Comment eMatChef réserve et remet le matériel dans un grand événement : protection contre la surréservation, disponibilité physique et réponse 409."
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Grand événement : disponibilité du matériel

Dans un grand événement, le matériel est attribué à partir d'un **lot** (stock avec son origine). Une **affectation** (Einsatz) réserve une quantité du lot pour un projet de construction et une période. Le serveur garantit qu'un lot n'est jamais surréservé ni remis au-delà de ce qui est physiquement présent.

::: danger ENVIRONNEMENT DE TEST
Les exemples valent pour le développement et le staging avec des données de test. N'utilisez aucune donnée réelle.
:::

## Réserver

- Une affectation au statut **planifié**, **en attente de validation** ou **remis** occupe sa quantité pendant la période. **En attente** bloque déjà la quantité ; les affectations **reprises** la libèrent.
- La quantité simultanée maximale est vérifiée, y compris avec trois affectations parallèles ou plus. Des périodes consécutives (fin = début) ne se chevauchent pas.
- La limite est la quantité du lot. Les pièces uniques (quantité 1) et les véhicules ne sont jamais attribués deux fois en même temps.
- La vérification s'applique à la création, à la modification (lot, quantité, période, statut), à la validation et à la réduction de la quantité du lot. Le champ client `has_conflict` n'a plus d'influence.

## Remettre

- Au plus la quantité **physiquement disponible** est remise. Le stock propre compte comme disponible ; le reste seulement après la réception.
- Les quantités déjà remises du même lot sont déduites une fois. La règle s'applique aussi lorsqu'un pack passe en transit par scan QR.

## Réponse en cas de conflit

En cas de conflit, l'API répond **HTTP 409** et n'enregistre rien :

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

L'application affiche le texte de `error` comme message (réservation, déplacement, remise, scan du pack). Une commande qui ramènerait la quantité du lot sous les réservations existantes est rejetée de la même façon.

## Pas encore réalisé

- Vérification contre le matériel du département invité (la mise à disposition d'un département invité ne vérifie pas encore son stock).
- Retour partiel : une affectation reprise libère toujours toute la quantité.

## Pour aller plus loin

Les détails techniques figurent dans la documentation développeur du dépôt principal (`docs/grossanlass/materialfluss.md`). Données de démo : [Seed de démo](/fr/developpement/seed-demo).
