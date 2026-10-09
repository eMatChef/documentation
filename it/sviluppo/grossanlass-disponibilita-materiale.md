---
title: "Grande evento: disponibilità del materiale"
description: "Come eMatChef riserva e consegna il materiale in un grande evento: protezione dalla sovraprenotazione, disponibilità fisica e risposta 409."
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Grande evento: disponibilità del materiale

In un grande evento il materiale viene assegnato da un **lotto** (scorta con la sua origine). Un'**assegnazione** (Einsatz) riserva una quantità del lotto per un progetto di costruzione e un periodo. Il server garantisce che un lotto non sia mai sovraprenotato né consegnato oltre quanto è fisicamente presente.

::: danger AMBIENTE DI TEST
Gli esempi valgono per sviluppo e staging con dati di test. Non usare dati reali.
:::

## Riservare

- Un'assegnazione con stato **pianificato**, **in attesa di approvazione** o **consegnato** occupa la sua quantità nel periodo. **In attesa** blocca già la quantità; le assegnazioni **riprese** la liberano.
- Viene verificata la quantità massima simultanea, anche con tre o più assegnazioni parallele. Periodi consecutivi (fine = inizio) non si sovrappongono.
- Il limite è la quantità del lotto. Pezzi unici (quantità 1) e veicoli non vengono mai assegnati due volte contemporaneamente.
- La verifica vale alla creazione, alla modifica (lotto, quantità, periodo, stato), all'approvazione e alla riduzione della quantità del lotto. Il campo client `has_conflict` non ha più alcuna influenza.

## Consegnare

- Si consegna al massimo la quantità **fisicamente disponibile**. La scorta propria vale come disponibile; il resto solo dopo l'accettazione merce.
- Le quantità già consegnate dello stesso lotto vengono detratte una volta. La regola vale anche quando un pack passa in transito con scansione QR.

## Risposta in caso di conflitto

In caso di conflitto l'API risponde **HTTP 409** e non salva nulla:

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

L'app mostra il testo di `error` come messaggio (prenotazione, spostamento, consegna, scansione del pack). Anche un ordine che ridurrebbe la quantità del lotto sotto le prenotazioni esistenti viene rifiutato così.

## Non ancora realizzato

- Verifica rispetto al materiale del reparto ospite (la messa a disposizione di un reparto ospite non verifica ancora la sua scorta).
- Restituzione parziale: un'assegnazione ripresa libera sempre l'intera quantità.

## Approfondimenti

I dettagli tecnici si trovano nella documentazione sviluppatori del repository principale (`docs/grossanlass/materialfluss.md`). Dati demo: [Seed demo](/it/sviluppo/seed-demo).
