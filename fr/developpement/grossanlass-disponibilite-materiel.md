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

## Matériel du département invité

Un département invité met du matériel à disposition d'un grand événement, avec quantité et période.

- Au plus la quantité **libre** dans la période est proposée : stock moins activités propres et prêts acceptés pour d'autres grands événements. Les offres ouvertes comptent aussi, pour ne pas proposer deux fois le même matériel.
- Seule l'**acceptation** par le grand événement bloque la quantité dans le département invité (les activités et l'affichage de disponibilité la voient comme réservée). L'acceptation revérifie le stock.
- Le département invité peut modifier sa propre mise à disposition (après acceptation, seulement la quantité) ou la retirer. Après acceptation, le retrait n'est possible que tant que le grand événement n'a pas utilisé le lot ; sinon le retour y est enregistré et libère la quantité.
- Dans le grand événement, le lot reste identifiable comme prêt avec propriétaire (département invité) et obligation de retour. Le grand événement ne peut pas augmenter sa quantité au-delà de la mise à disposition.
- Si le stock manque, l'API répond HTTP 409 avec `conflict.kind` = `guest_stock` (`available`, `requested`) ou `in_use`.

## Pas encore réalisé

- Les écritures simultanées entre une nouvelle activité du département invité et l'acceptation d'un prêt ne sont pas verrouillées entre elles (les mises à disposition des invités entre elles le sont).
- Retour partiel : une affectation reprise libère toujours toute la quantité.

## Pour aller plus loin

Les détails techniques figurent dans la documentation développeur du dépôt principal (`docs/grossanlass/materialfluss.md`). Données de démo : [Seed de démo](/fr/developpement/seed-demo).
