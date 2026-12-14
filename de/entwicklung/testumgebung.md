---
title: "Testumgebung"
description: "Umgebungen, Demo-Konten, Test-TOTP und Test-Mails für Entwicklung und Staging von eMatChef."
head:
  - - meta
    - name: robots
      content: noindex, nofollow
---

# Testumgebung

::::::: v-pre
::: danger TESTDATEN
**TESTDATEN.** Diese Seite beschreibt ausschließlich Development und Staging. Die Konten und Secrets hier existieren nur dort, nie in Production. Verwende in Testumgebungen keine echten Personen- oder Vereinsdaten.
:::

## Umgebungen


| Umgebung    | URL                                                | Zweck                                                  | Mail                                       |
| ----------- | -------------------------------------------------- | ------------------------------------------------------ | ------------------------------------------ |
| Production  | [app.ematchef.ch](https://app.ematchef.ch)         | Echte Daten, echter Betrieb. Keine Demo-Konten.        | Amazon SES                                 |
| Staging     | [staging.ematchef.ch](https://staging.ematchef.ch) | Release-Abnahme vor Production, eigene Datenbank.      | Mailtrap (Staging-Sandbox)                 |
| Development | [dev.ematchef.ch](https://dev.ematchef.ch)         | Entwicklung und Tests der aktuellen `develop`-Version. | Mailtrap (Dev-Sandbox)                     |
| Lokal       | `docker compose up`                                | Eigener Rechner.                                       | Mailtrap oder `null://null` (kein Versand) |


API: `api.<umgebung>.ematchef.ch`. Development und Staging zeigen einen gelben Hinweisbalken in der App.

## Demo-Konten

:::::::

<DemoKonten lang="de" />

::::::: v-pre

Rollen: `sa` Superadmin, `org` Organisationschef, `sub` Suborgchef, `mw` Materialchef, `cmw` Co-Materialchef, `dc` Departmentchef, `l1`–`l3` Leader, `u` User, `komm` Kommunikation, `spon` Sponsoring, `hv` Helferverantwortlicher, `subhv` Co-Verantwortlicher Helferpool, `b` GA-Benutzer, `archiveviewer` Archiv-Leser (nur lesen), `lw`/`clw` Logistikwart, `bl` Bereichsleitung.

In der Datenbank tragen die Mitgliedschaften qualifizierte Rollen: im normalen Department `dep-mw`, `dep-dc`, `dep-l1`–`dep-l3`, `dep-u`, im Grossanlass `ga-mw`, `ga-cmw`, `ga-dc`, `ga-komm`, `ga-spon`, `ga-lw`, `ga-clw`, `ga-bl`, `ga-hv`, `ga-subhv`, `ga-u`, `ga-b` (GA-Benutzer), `ga-h` (Helfer). Die obigen Kürzel sind die Kurzform, wie sie die Oberfläche und die Konto-Adressen verwenden. `sa`, `org` und `sub` sind Adminrollen am Profil (höchstens eine je Profil; der Superadmin ersetzt `org`/`sub`).

**Globale Rollen und Kontexte:** `sa`, `org` und `sub` sind globale Rollen, keine Department-Rollen: Sie erhalten nie automatisch eine Materialchef-Rolle. Im Benutzermenü stehen sie unter «Verwaltung» (Superadmin: globale Administration; Orgchef/Suborgchef: je eine Organisation oder ein Department, das ihnen ausdrücklich zugewiesen wurde, samt Unterstruktur). Ohne Zuweisung haben Orgchef und Suborgchef keine Verwaltungsrechte. Darunter stehen die normalen Mitgliedschaften mit ihrer tatsächlichen Rolle (z. B. `superadmin`: `u` in der Materialverwaltung, `lw` im Grossanlass Event). In den Demo-Daten verwaltet `orgchef` den *Demo Kantonalverband* und die Organisation *Grossanlass Camp*, `suborgchef` die *Demo Abteilung Süd* und die Organisation *Grossanlass Event*.

**Primäres Department:** Jedes Konto hat höchstens ein primäres Department (Stern im Benutzermenü). Der Superadmin hat keines und startet im globalen Kontext. Ändern oder entfernen: Einstellungen → Mein Department → «Als Primär setzen» bzw. «Primärstatus entfernen». Ersetzt die Änderung ein bestehendes Primär, fragt eMatChef mit dem bisherigen und dem neuen Department nach. Mitgliedschaften und Verwaltungskontexte bleiben unverändert; ein normaler Kontextwechsel im Benutzermenü braucht keine Bestätigung.

## Grossanlass: Ersteinrichtung testen

Das Demo-Szenario `grossanlass-setup` legt den **noch nicht freigegebenen** Grossanlass «Demo Grossanlass Einrichtung» an (ohne Ressorts, ohne Material- oder Prozessdaten). Er verwendet die vorhandenen Konten `ga-*` aus der Tabelle oben; Event und Camp sind unverändert freigegeben und tragen ihren GA-Typ (Event bzw. Camp). Anlegen: `docker compose exec backend php bin/console app:demo:sync --scenario=grossanlass-setup` (siehe [Demo-Seed](/de/entwicklung/demo-seed)).


| Konto                              | Rolle                                 | Erwartung vor der Freigabe                                       |
| ---------------------------------- | ------------------------------------- | ---------------------------------------------------------------- |
| `ga-mw`                            | Materialchef                          | richtet ein **und gibt frei**                                    |
| `ga-ok`                            | OK-Leitung (Departmentchef)           | richtet ein **und gibt frei**                                    |
| `ga-cmw`                           | Co-Materialchef                       | richtet ein, sieht **keinen** Freigabe-Knopf                     |
| `ga-bereich`, `ga-lw`, `ga-helfer` | Bereichsleitung, Logistikwart, Helfer | nur Dashboard mit Hinweis, kein Zugang zu Grossanlass-Funktionen |


**Rollen- und Szenario-Matrix:** Dieselben `ga-*`-Konten sind in allen drei Grossanlässen Mitglied, jeweils mit ihrer Rolle (keine Konto-Neuanlage). Das Department wählst du im Benutzermenü; welches beim Login zuerst erscheint, hängt vom zuletzt benutzten Department ab (der Primär-Stern liegt bei den Konten auf dem umbenannten Altbestand «old-Demo Grossanlass»).


| Konto                | Rolle                         | Event (freigegeben, Typ Event) | Camp (freigegeben, Typ Camp)     | Einrichtung (nicht freigegeben) |
| -------------------- | ----------------------------- | ------------------------------ | -------------------------------- | ------------------------------- |
| `ga-mw`              | Materialchef                  | volle Verwaltung               | volle Verwaltung                 | einrichten und **freigeben**    |
| `ga-cmw`             | Co-Materialchef               | Verwaltung                     | Verwaltung                       | einrichten, **nicht** freigeben |
| `ga-ok`              | OK-Leitung                    | Übersicht, Freigaben           | Übersicht, Freigaben             | einrichten und **freigeben**    |
| `ga-bereich`         | Bereichsleitung               | eigenes Ressort                | Ressort «Lagergruppen» (Leitung) | **gesperrt**                    |
| `ga-komm`, `ga-spon` | Kommunikation, Sponsoring     | Postfach-Funktionen            | Postfach-Funktionen              | **gesperrt**                    |
| `ga-lw`, `ga-clw`    | Logistikwart, Co-Logistikwart | Logistik                       | Logistik                         | **gesperrt**                    |
| `ga-helfer`          | Helfer                        | eigene Einsätze                | Gruppe A (Mitglied)              | **gesperrt**                    |


Im Camp gibt es zusätzlich die eigenen Konten `camp-*` (Materialchef, Logistikwart, Bereichsleitung, Helfer). Die Rechte der einzelnen Rollen folgen unverändert der bestehenden Grossanlass-Rollenmatrix; neu ist nur die Mitgliedschaft in allen drei Anlässen.

**Klickfolge (als `ga-mw`):**

1. Anmelden, im Benutzermenü das Department «Demo Grossanlass Einrichtung» wählen (die `ga-*`-Konten sind dort nicht primär).
2. Das Dashboard zeigt die drei Pflichtbereiche, die Tour «Grossanlass einrichten» startet einmal von selbst. Erster Schritt: «Grossanlass verwalten».
3. **Stammdaten:** Ort eintragen und den GA-Typ (Lager oder Event) wählen, speichern.
4. **Ressorts:** ein Ressort anlegen und eine Leitung bestimmen.
5. **Mitglieder:** Einstellungen → Benutzer; MW (`ga-mw`) und OK-Leitung (`ga-ok`) sind bereits Mitglieder.
6. Zurück zum Dashboard: «Einrichtung freigeben» ist erst jetzt aktiv. Nach der Freigabe erscheint die normale, rollenabhängige Navigation.

**Prüfen:** Mit `ga-cmw` fehlt der Freigabe-Knopf (die API antwortet 403). Mit `ga-lw` oder `ga-bereich` führt jede Seite ausser dem Dashboard zurück dorthin, und die Grossanlass-API antwortet 403 mit `grossanlass_setup_pending`. Die Tour lässt sich über Hilfe → Touren neu starten; ihr Fortschritt ist vom Freigabestatus unabhängig. Details: [Grossanlass: Ersteinrichtung](/de/entwicklung/grossanlass-einrichtung). Wird das Szenario von Hand freigegeben, setzt ein erneuter Sync es nicht zurück, sondern meldet eine Abweichung.

## Demo-Szenarien, Fachzeit und Zeitleiste

Es gibt vier feste Szenarien, alle in der gemeinsamen Organisation «Demo Organisation». Alle Zeiten sind feste Daten im Jahr 2027 (lokale Wandzeit), nie aus dem heutigen Datum berechnet.


| Szenario            | Department                   | Uhr beginnt                      | Anlasszeitraum                                                                                |
| ------------------- | ---------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------- |
| Materialverwaltung  | normales Department          | 1.3.2027 09:00                   | – (44 Beispiel-Aktivitäten, siehe unten)                                                      |
| `grossanlass-event` | Demo Grossanlass Event       | 4.4.2027 16:00                   | 19.5.2027 13:00 bis 23.6.2027 12:00 (Aufbau bis 4.6., Durchführung bis 6.6., Abbau bis 23.6.) |
| `grossanlass-camp`  | Demo Grossanlass Camp        | 12.5.2027 09:00                  | 12.7.2027 08:00 bis 2.8.2027 17:00 (Aufbau bis 17.7., Lagerbetrieb bis 31.7., Abbau bis 2.8.) |
| `grossanlass-setup` | Demo Grossanlass Einrichtung | Anlassbeginn minus 5 Tage, 09:00 | relativ zum Seed-Tag (noch nicht freigegeben)                                                 |


**Fachzeit im Kopfbereich:** In den Demo-Departments steht neben dem Benutzermenü die Fachzeit (DEMO). Die Uhr läuft ab der eingestellten Zeit weiter. Mit der **Schnellwahl** (5 und 2 Monate vorher, Aufbau, während des Anlasses, Abbau, 2 Monate danach), Datum und Uhrzeit oder ±1 Stunde/±1 Tag springst du an einen Zeitpunkt. Du siehst dann nur, was bis dahin geschehen ist: Der Seed ist eine **Zeitleiste** von Schritten, die über die echten Dienste laufen.

**Beispiel Event:** Im Januar 2027 entstehen die Bauaufträge und Orte, Mitte Januar die Materialwünsche, im Februar Aufgaben, Fahrzeugbedarfe und Beschaffungspositionen, im März die Helfer im Pool samt Verfügbarkeit, Personalbedarf und Zuteilungen, die Anfragen an Firmen mit ihren Offerten und die Annahme der Wünsche, am 1.4. die Bestellung Holz. Disposition, geplante Abholung und Aufbau folgen im Mai.

**Rückwärts springen:** Liegt der Zeitpunkt vor bereits gespielten Schritten, erscheint eine **Warnung**: Die Demo wird auf den Seed zurückgesetzt und bis zum gewählten Zeitpunkt neu aufgebaut; eigene Änderungen im Demo-Department gehen verloren. Erst nach der Bestätigung wird zurückgesetzt. Beim Event und beim Camp geschieht das über einen Reset, der nur Seed-Inhalt dieses Demo-Departments löscht; liegen in einer nicht eingeordneten Tabelle Daten dieses Departments, bricht der Reset ab, ohne etwas zu löschen. Auf Staging und Production ist das Löschen gesperrt.

**Normales Department:** Es hat keine Zeitleiste. Stattdessen zeigt es für jeden Typ (`activity`, `external`, `camp`, `event`) und jeden Status, den der Typ kennt, **ein festes Beispiel** (44 Aktivitäten: je 10 für Aktivität und Extern, je 12 für Lager und Anlass, die zusätzlich die Transportstufen kennen). Name und QR-Code sind fest («Beispiel Lager: Am Anlass»).

**Hinweis zu den Konten:** `ga-hv`, `ga-subhv`, `ga-b` und `ga-archiv` sind im Camp und in der Einrichtung Mitglied. `orgchef` hat Admin-Kontext im Camp, in der Einrichtung und im Kantonalverband, `suborgchef` im Event samt Gast-Abteilung und in der Abteilung Süd.

## Befehle für die Seeds

Aufruf im Backend-Container (`docker compose exec backend php bin/console …`), `--scenario=<Schlüssel>` oder `--all`:


| Befehl             | Wirkung                                                                                                     |
| ------------------ | ----------------------------------------------------------------------------------------------------------- |
| `app:demo:sync`    | legt fehlende Demo-Daten additiv an, überschreibt weder Zustände noch die Uhr                               |
| `app:demo:verify`  | prüft nur lesend, ob der Seed zum Stand der Uhr passt                                                       |
| `app:demo:status`  | zeigt Stand und Uhr der Szenarien                                                                           |
| `app:demo:reset`   | setzt ein Szenario zurück (nur lokal bzw. mit Freigabe; Details siehe [Demo-Seed](./demo-seed))             |
| `app:demo:advance` | spielt erreichte Zeitleisten-Schritte ab, wenn die Uhr von selbst weiterläuft (Cron, nur Develop und lokal) |


Nach einem Neuaufbau der Datenbank: Migrationen ausführen, `app:demo:sync --all`, `app:demo:verify --all` und `app:integrity:check`.

## Angemeldete E2E-Läufe

Playwright-Läufe, die angemeldet sein müssen, laufen mit den Demo-Konten der Seeds gegen eine **isolierte Umgebung**, nie gegen die Entwicklungs- oder Produktionsdatenbank:

1. **Datenbank:** eigene Datenbank (Name `val_…` oder `…_test`) im Postgres anlegen, Migrationen ausführen, `app:demo:sync --all`, `app:demo:advance --all`, `app:demo:verify --all`.
2. **Backend:** zweiter Backend-Container desselben Images auf Port 8083 mit `DATABASE_URL` auf diese Datenbank, `AUTH_COOKIE_SECURE=0`, `APP_FRONTEND_URL=http://app.ematchef.test:5199`, `APP_DISPLAY_URL=http://display.ematchef.test:5199` und **eigenem Uploads-Verzeichnis** (`APP_UPLOADS_DIR`), damit parallele Läufe sich nicht stören.
3. **Frontend:** Vite auf Port 5199 mit `VITE_API_PROXY_TARGET=http://127.0.0.1:8083` (Entwicklungsserver vom Host, nicht der Compose-Container).
4. **Konten ohne MFA:** `ga-mw` (Grossanlass, Verwaltung), `matwart` (normales Department), `camp-mw`; Passwort siehe oben. Die globalen Admin-Konten verlangen TOTP.
5. **Umgebungsvariablen der Specs:**


| Variable                                                                  | Wert                                                                                                                                 |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `E2E_BASE_URL`                                                            | `http://app.ematchef.test:5199`                                                                                                      |
| `E2E_DISPLAY_URL`                                                         | `http://display.ematchef.test:5199` (Anzeige-Host für Kopplung und Kiosk-Ansicht; `ga-build-demo` und `display-layout` brauchen ihn) |
| `E2E_HOST_RESOLVER`                                                       | `MAP *.ematchef.test 127.0.0.1, MAP ematchef.test 127.0.0.1`                                                                         |
| `E2E_USER_EMAIL`, `E2E_USER_PASSWORD`                                     | `ga-mw@demo.ematchef.ch` und das Demo-Passwort                                                                                       |
| `E2E_GA_DEPT`, `E2E_DEPARTMENT_ID`                                        | ID des Departments «Demo Grossanlass Event» in der isolierten Datenbank                                                              |
| `E2E_NORMAL_DEPT`, `E2E_FOREIGN_DEPT`                                     | ID von «Demo Materialverwaltung» bzw. eines Departments ohne Mitgliedschaft des Kontos                                               |
| `E2E_DISPLAY_STUDIO`, `E2E_DISPLAY_LAYOUT`, `E2E_GA_DEMO`, `E2E_GA_BUILD` | je `1` schaltet die Specs `display-studio`, `display-layout`, `ga-event-demo`, `ga-build-demo` frei                                  |


6. **Fachzeit:** Zeitabhängige Specs springen über die Schnellwahl der Uhr. Ein Sprung hinter bereits gespielte Schritte fragt in der Oberfläche nach («Zurücksetzen und springen»); die Specs bestätigen diese Rückfrage. Vor dem 1. Februar 2027 gibt es im Event noch keine Aufgaben.

Stand (2026-10-30): Die vier Specs laufen mit diesem Aufbau durch. Weitere angemeldete Specs folgen demselben Muster.

## Zwei-Faktor-Login (TOTP) der Admin-Demo-Konten

Für die globalen Adminrollen ist TOTP verpflichtend. Die Demo-Konten haben feste **Test-Secrets**, damit nach jedem Neuaufbau dieselben QR-Codes funktionieren. Scanne den QR-Code mit einer Authenticator-App (Google Authenticator, Microsoft Authenticator, 2FAS, Bitwarden …) oder gib den Setup-Key manuell ein (zeitbasiert, 6 Stellen, 30 Sekunden). Normale Konten erhalten bei der Einrichtung in der App ein zufälliges Secret.

:::::::

<DemoTotp lang="de" />

::::::: v-pre

## Test-E-Mails

Development und Staging versenden **keine** Mails an echte Empfänger. Alle Nachrichten werden in der jeweiligen [Mailtrap](https://mailtrap.io) Email Sandbox abgefangen (Dev und Staging getrennt): E-Mail-Verifizierung, Passwort-Reset, Einladungen, Department- und Grossanlass-Nachrichten und künftig Sicherheitsbenachrichtigungen.

Den Zugang zur Sandbox bekommst du vom Team (interner Entwickler-Zugang, nicht öffentlich). Zugangsdaten stehen nie im Repository oder hier; sie liegen nur als `MAILER_DSN` in der Umgebung des jeweiligen Servers.

Production verwendet unverändert den bestehenden Amazon-SES-Versand.

## Weiterführend

Die technische Projektdokumentation (Architektur, Domänenmodell, Entwicklung, Deploy) liegt im Repository und wird dort gepflegt: [docs/ auf GitHub](https://github.com/eMatChef/eMatChef1/tree/develop/docs). Lokale Einrichtung: [README](https://github.com/eMatChef/eMatChef1#readme).
:::::::

---

[Diese Seite bearbeiten](https://app.ematchef.ch/hilfe-bearbeiten/seiten/dev-testumgebung) (Anmeldung mit dem eMatChef-Konto und dem Recht «Hilfe bearbeiten»)
