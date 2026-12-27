# Was hier nicht stehen darf

Dieses Repository ist öffentlich, auch wenn der Ordner `knowledge/` nicht auf docs.ematchef.ch erscheint.

| Nie eintragen | Wo es liegt |
|---|---|
| Passwörter, Tokens, private Schlüssel, `MAILER_DSN` mit Zugangsdaten | Server-`.env`, GitHub-Secrets, Passwortmanager |
| IP-Adressen der Server | Hetzner- und Cloudflare-Dashboard |
| SSH-Benutzer, Firewall-Regeln, Ausgabe von `ss -tulpn` | auf dem Server |
| Betriebssystem- und Patchstände, bekannte Schwachstellen | nur nicht öffentlich festhalten |
| Inhalte aus Datenbank-Dumps | auf dem Server |

Hier stehen nur Angaben, die im öffentlichen Hauptrepo ohnehin sichtbar sind (Pfade, lokale Ports, Domains, Workflows),
und die Hostnamen der Server.

Sicherheitslücken nicht als Issue melden, sondern nach
[SECURITY.md](https://github.com/eMatChef/eMatChef1/blob/develop/SECURITY.md).

## Grundsätze

- Backend-Ports sind an `127.0.0.1` gebunden, Datenbanken haben keinen Host-Port. Von aussen führt der Weg über Caddy.
- Jede Umgebung hat eigene Secrets und eine eigene Datenbank.
- Jeder Server hat seinen eigenen Deploy-Schlüssel für GitHub.

`GEPLANT`: automatische Sicherheitsupdates und eine Prüfung aller Server.
