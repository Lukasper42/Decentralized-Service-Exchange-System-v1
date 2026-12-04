# SkillX – Zentrale Projektdokumentation (Ist-Stand)

| | |
|---|---|
| **Gegenstand** | SkillX / „Decentralized Service Exchange System" (Repository `Lukasper42/Decentralized-Service-Exchange-System-v1`) |
| **Untersuchungsstand** | GitHub, Vercel und Supabase wurden am **2026-11-29** abgefragt; Ergänzungen (Kap. 11, Standorte) am **2026-11-30/2026-12-01**; Dokument geschrieben am 2026-11-30 |
| **Code-Basis** | `master` @ [`ed61367`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/commit/ed61367ac17d53e9de56d582c1cfe631661aa4b3) (2026-11-09) sowie die vier nicht gemergten Branches (Kap. 5) |
| **Zweite Prüfung** | Fristen, Geld/Escrow, Schlüssel, Infrastruktur, Betrieb/Recht und Vollständigkeit stehen in [`ZWEITE-PRUEFUNG.md`](ZWEITE-PRUEFUNG.md) (Stand 2026-12-01, Nachtrag 2026-12-04). **Dort ergänzt:** die Berufungsfrist von Deal `…ab` (14-Tage-Ledger) endete am 2026-12-02 um 14:26:32 MEZ; im Kapitel 5.3 und in Kap. 7 war diese Frist nicht ausgewiesen. Offene Escrows: 200 Credits im 14-Tage-Ledger, 100 im Runtime-Ledger. |
| **Art des Dokuments** | Bestandsaufnahme. Es beschreibt, was nachweisbar vorhanden ist – nicht, was geplant oder gewünscht ist. |
| **Methode** | Nur lesender Zugriff. Keine Datenbank-Schreibzugriffe, keine Migrationen, keine Deployments, keine Änderungen an Umgebungsvariablen, keine Transaktionen. Supabase wurde ausschließlich mit `SELECT`-Abfragen und Metadaten-Listen abgefragt. Geheimnisse (Schlüssel, Passwörter, Variablenwerte) wurden weder übernommen noch hier wiedergegeben; von Umgebungsvariablen stehen nur Namen und Gültigkeitsbereiche im Dokument. |

## Lesehilfe

**Evidenzlabels.** Jede wesentliche Aussage trägt ein Label:

- **BELEGT** – direkt durch eine genannte Quelle nachprüfbar (Datei, Commit, CI-Lauf, Deployment, Datenbankabfrage).
- **TEILWEISE BELEGT** – ein Teil ist belegt, ein anderer nicht; der fehlende Teil wird genannt.
- **UNGEKLÄRT** – aus den zugänglichen Quellen nicht entscheidbar. Das ist ausdrücklich keine negative Aussage.
- **WIDERSPRÜCHLICH** – zwei Quellen sagen Verschiedenes. Der Widerspruch wird dokumentiert, nicht aufgelöst.

**Fakt, Schluss, Annahme.** Aussagen ohne besonderen Hinweis sind Fakten mit Quelle `[Q..]` (Verzeichnis in Anhang A). Eigene Schlussfolgerungen sind mit „*Schluss:*" eingeleitet, Annahmen mit „*Annahme:*".

**Zwei Zielgruppen.** Die Kapitel 1, 2, 7, 8 und 10 sind auch ohne Programmierkenntnisse lesbar. Die Kapitel 3 bis 6 enthalten die Dateien, Tabellen und Schnittstellen für Entwickler. Kapitel 11 listet, **wo** Schlüssel, Genesis-Dateien, Datenbanken und Variablen liegen. Eine Entscheidungshilfe für Anfänger zu allen offenen Punkten steht in [`NOCH-OFFEN.md`](NOCH-OFFEN.md).

---

## 1. Was ist SkillX?

**Kurz gesagt (Beleg-Stand: Projekt-README, Protokollspezifikation, Code).** SkillX soll ein Marktplatz sein, auf dem Menschen Fähigkeiten und Dienstleistungen gegen eine **interne Währung** (kein Euro, keine Kryptowährung an einer Börse) tauschen. Konten sind kryptografische Schlüsselpaare (Ed25519), keine Nutzernamen mit Passwort; Benutzernamen sind laut Spezifikation nur lokale Bezeichnungen [Q02]. Eine Zahlung wird bei Vertragsschluss in einem **Treuhandkonto (Escrow)** gesperrt und erst nach Lieferung und Bestätigung freigegeben. Bei Streit entscheidet eine zufällig und nachvollziehbar gezogene **Jury** [Q03]. **BELEGT** (als Zielbeschreibung und als Spezifikation).

**Was SkillX heute nachweislich ist.**

1. **Ein spezifiziertes und in TypeScript implementiertes Protokoll** („Core Schema v1", 27 Ereignistypen, eingefroren) mit Referenzimplementierung von Prüflogik, Zustandsmaschine, Buchhaltung, Jury-Ziehung, Reputation, Schlüsselverwaltung und einem **Relay** (einem Server, der alle Ereignisse in eine feste Reihenfolge bringt und mit Quittungen signiert) [Q02, Q03, Q11]. **BELEGT.**
2. **Eine Browser-Oberfläche (`skillx-web`)** für Kontoerstellung, Deal-Anlage, Escrow, Lieferung, Annahme/Ablehnung, Streitfall-Eröffnung und Jury-Abstimmung, sowie ein **verschlüsselter Nachrichtendienst (`skillx-mailbox`)** [Q12, Q14, Q15, Q16]. **BELEGT** (Code vorhanden). Hinweis: Das Projekt-README sagt weiterhin „no user interface" – **WIDERSPRÜCHLICH** zum Code, siehe Kap. 7, Nr. 11.
3. **Zwei Test-Ledger in Supabase** mit je einigen hundert Ereignissen (457 und 479), erzeugt durch Skripte/Tests mit **sechs Testkonten** – kein Beleg für echte Nutzer oder echtes Guthaben [Q32]. **BELEGT.**

**Was SkillX heute nachweislich nicht ist.**

- Kein betriebenes Produkt: Das einzige Production-Deployment (`master`) ist fehlgeschlagen [Q29]; alle laufenden Deployments sind Previews von Feature-Branches [Q30, Q31]. **BELEGT.**
- Kein geprüftes Produkt: Das Projekt selbst schreibt: *„It has no user interface [veraltet, s.o.], no external security review and no load testing. Do not use it to hold real balances or resolve disputes."* [Q02]. **BELEGT.**
- Kein Marktplatz im Sinne von Angebot, Suche und Entdeckung: Im Code wurde kein Katalog, keine Suche und keine Angebotsliste gefunden (Volltextsuche nach entsprechenden Modulen und Begriffen). **TEILWEISE BELEGT** (Abwesenheit im Code ist belegbar, ob es außerhalb des Repos Pläne gibt, nicht).

---

## 2. Wie funktioniert SkillX?

Dieses Kapitel beschreibt den **vorgesehenen und im Code implementierten Ablauf** aus Nutzersicht. Ob ein Schritt auch real durchgeführt wurde, steht in Kap. 4 und 6. Maßgeblich ist die Spezifikation [Q03] (Abschnitt 8: Zustandstabelle, Abschnitt 6/7: Jury, Abschnitt 17: Buchhaltung) und `packages/domain/src/deal-machine.ts`.

### 2.1 Die Bausteine in einfachen Worten

| Begriff | Bedeutung |
|---|---|
| **Konto** | Ein Schlüsselpaar. Der öffentliche Schlüssel ist die „Kontonummer", der private Schlüssel bleibt beim Nutzer (im Browser in einem verschlüsselten Tresor, `vault.ts`). Geht er verloren, gibt es einen Wiederherstellungsschlüssel. |
| **Ereignis (Event)** | Eine signierte Aktion („Ich lege einen Deal an", „Ich akzeptiere"). Es gibt 27 Typen [Q11]. |
| **Relay** | Der eine Server (MVP), der Ereignisse prüft, fortlaufend nummeriert und mit einer **Quittung** signiert. Clients können Ereignisse und Quittungen selbst nachprüfen. |
| **Ledger** | Die lückenlose, nur anfügbare Liste aller Ereignisse. Aus ihr werden Salden und Zustände *berechnet*. |
| **Escrow** | Treuhand: Der Kaufbetrag ist gesperrt, bis der Deal abgeschlossen ist. |
| **Beacon** | Ein Zufallswert aus einer *späteren* Relay-Quittung (10 Quittungen nach dem Auslöser), aus dem die Jury gezogen wird, damit niemand die Ziehung vorab steuern kann. |

### 2.2 Der Ablauf eines Deals (Normalfall)

1. **Registrierung / Identität.** Ein Konto entsteht per `AccountCreated` (öffentlicher Schlüssel + Hash des Wiederherstellungsschlüssels + optional Einladungsreferenz). Konten sind entweder in der **Genesis-Datei** (Startzustand der Kette) festgelegt oder per `AccountInvited` eingeladen [Q03].
2. **Guthaben.** Es gibt keine Einzahlung von Euro. Guthaben entsteht durch `CurrencyIssued` (Ausgabe), die eine 2-von-3-Mehrfachfreigabe (Multisig) der in der Policy genannten Schlüssel braucht [Q03, Q11].
3. **Deal anlegen.** Der Käufer sendet `DealCreated` (Verkäufer, Betrag, Hash der Leistungsbeschreibung, Frist). Die Beschreibung selbst steht *nicht* im Ledger – nur ihr Hash; Inhalte bleiben bei den Beteiligten [Q02, Q04]. Kleinster Betrag: 2 Einheiten [Q11].
4. **Zustimmung.** Der Verkäufer bestätigt mit `DealConsented` (eigene Signatur).
5. **Escrow.** Der Käufer sperrt den Betrag mit `EscrowFunded`.
6. **Lieferung.** Der Verkäufer meldet `DeliverableSubmitted` (Hash des Ergebnisses). Optional bewertet ein zugelassener Prüfdienst automatisch (`PrecheckCompleted`) – ein nicht in der Policy gelisteter Prüfdienst bleibt wirkungslos, damit er die Abrechnung nicht verändern kann [Q07, Zeile „Unlisted checker"].
7. **Bestätigung.** Der Käufer akzeptiert (`DealAccepted`). Daraufhin: `EscrowReleased` (Betrag an den Verkäufer) und `FeeBurned` (**1 % Gebühr, aufgerundet, wird vernichtet** – sie geht an niemanden) sowie `ReputationEvent` für beide Seiten [Q03].
8. **Fristen.** Reagiert der Käufer nicht, gilt der Deal nach 7 Tagen als angenommen (`DealAutoAccepted`); ein abgelaufener Deal wird `DealExpired` [Q03].

### 2.3 Ablehnung, Streit, Jury, Berufung

1. **Ablehnung.** Der Käufer kann `DealRejected` senden (mit Begründungs-Hash). Das Projekt hat als *Annahme* festgelegt: Ohne Streitfall ist die Ablehnung nach 7 Tagen endgültig und der Käufer erhält den Betrag zurück, damit Geld nicht unbegrenzt gesperrt bleibt [Q07, Zeile „Rejection without dispute"].
2. **Streitfall.** `DisputeOpened` innerhalb von 7 Tagen.
3. **Jury-Auswahl.** `JuryAssigned`: 3 Juroren, bei Berufung 5. Die Ziehung ist deterministisch aus dem Beacon und dem Pool geeigneter Konten berechenbar. Reicht der Pool nicht, senkt eine veröffentlichte Policy schrittweise die Anforderungen; wenn keine Stufe reicht, schlägt die Ziehung mit Fehler `POLICY` fehl [Q07].
4. **Abstimmung.** Jeder Juror sendet `JuryVoted` (Käufer oder Verkäufer). Fenster: 3 Tage laut Spezifikation [Q07]; im 14-Tage-Test per Policy auf 14 Tage gesetzt [Q23]. Fehlende Juroren werden durch `JurorReplaced` ersetzt.
5. **Urteil.** `DisputeResolved` (Mehrheit) → Escrow wird entsprechend freigegeben oder erstattet.
6. **Berufung.** Einmal möglich: `AppealOpened` mit Gebühr (10 %), neue Jury aus 5; die Gebühr wird nach dem Ausgang zurückgegeben oder vernichtet (`AppealFeeSettled`) [Q03].
7. **Beweismittel.** Zuvor nur als Hash hinterlegte Inhalte werden bei Bedarf per `EvidenceRevealed` offengelegt [Q03].

### 2.4 Weitere Funktionen im Protokoll

- **Schlüsselrotation** (`KeyRotated`): alter Schlüssel sofort eingefroren, neuer wird nach 3 Tagen aktiv; im Streit gewinnt der Wiederherstellungsschlüssel [Q07].
- **Policy-Änderungen** (`PolicyUpdated`, 2-von-3-Multisig), **Relay-Schlüsselwechsel** (`RelayKeyRotated`), **Treasury-Ausgaben** (`TreasurySpend`) [Q11].

### 2.5 Wer redet mit wem?

Browser (`skillx-web`) ⇄ Relay (HTTP-API) ⇄ Speicher (Datei, Postgres oder Supabase). Zwischen zwei Nutzern läuft der private Austausch (Lieferdateien, Absprachen) über den **Mailbox-Dienst** mit Ende-zu-Ende-Verschlüsselung; das Ledger enthält nur Hashes. Details in Kap. 3.

---

## 3. Technische Architektur

### 3.1 Überblick

```mermaid
flowchart LR
  subgraph Client["Browser (skillx-web)"]
    UI[UI + Actions] --> V[Vault: PBKDF2 + AES-GCM]
    UI --> VER[Client-Verifier: Signaturen, Ketten, Quittungen]
  end
  UI -- "/api/relay/*" --> R
  UI -- "/api/mailbox/*" --> M
  subgraph Relay["Relay (Ledger-Server)"]
    R[HTTP-API] --> P[Projektion: Zustandsmaschine, Buchhaltung, Jury, Policy, Reputation]
    P --> S[(Store)]
  end
  subgraph Mail["skillx-mailbox"]
    M[Ende-zu-Ende-verschlüsselte Postfächer] --> MS[(Datei oder Supabase)]
  end
  S -.-> F[(FileStore NDJSON)]
  S -.-> PG[(PostgresStore)]
  S -.-> SB[(Supabase RPC: Serverless)]
```

*Schluss (aus dem Code):* Der Relay ist in drei Betriebsarten vorhanden: (a) Prozess mit Speicher/Postgres auf `master` (`RELAY_MODE=memory|postgres`, [Q10]); (b) zusätzlich FileStore im Branch `feat/c8-file-relay-mode` [Q21]; (c) **serverlos** als Vercel-Funktionen mit Supabase im Branch `feat/c8-14d-serverless-test` [Q22, Q26]. Nur (c) läuft tatsächlich in der Cloud (Kap. 5).

### 3.2 Module (Verzeichnis `skill-exchange-ledger/packages`)

| Modul | Aufgabe | Beleg |
|---|---|---|
| `domain` | Wire-Typen (27 Events), Betragsarithmetik, **Deal-Zustandsmaschine** (`deal-machine.ts`), Jury, Reputation, Ports | [Q11], [Q04] |
| `crypto` | Kanonisches JSON, Ed25519 (RFC 8032 strikt), SHA-256, Quittungs-/Commitment-Hashes | [Q04] |
| `validation` | **L1**: reine Struktur-/Formprüfung, ohne Zustand und ohne Uhr | [Q04] |
| `chain-verifier` | **L2**: pro-Signer-Ketten (`prevHash`), lückenlose signierte Quittungskette, Relay-Schlüsselbereiche, Equivocation-Erkennung | [Q04] |
| `relay` | HTTP (`http.ts`), Pipeline (`relay.ts`), **L3-Projektion** (`projection.ts`: Zustand, Buchhaltung, Policy), Stores (`memory-`, `file-`, `postgres-store.ts`), Ratenbegrenzung, Report-Receiver | [Q08], [Q09] |
| `client` | Verifizierender Client (`ledger-client.ts`), HTTP-Transport | Verzeichnis |
| `keystore` | Verschlüsselter Schlüsselspeicher, BIP39 + SLIP-0010-Wiederherstellung | [Q04] |
| `content` | Content-Store (nur Hashes global) | [Q04] |
| `listener` | Nur lesender Beobachter für „Kreishandel" (Circular Trading) | [Q04] |
| `apps/relay` | Betriebs-Einstieg (`main.ts`), `admin-cli.ts` | [Q10] |

Prüfstufen: **L1** Struktur → **L2** Ketten/Signaturen/Quittungen → **L3** Zustand, Buchhaltung, Policy [Q04].

Weitere Pakete: `skillx-web` (Browser-UI, `src/*.ts`, `src/views/`), `skillx-mailbox` (Mailbox-Server, X25519-Verschlüsselung), `ops/` (Docker-Compose, Caddy, Postgres, Backup-Skripte), `tools/` (`smoke/`, `load/`, `manual/`). Umfang auf `master`: rund 17.200 Zeilen TypeScript ohne Tests, 58 Testdateien (gezählt per `git ls-files`, Klon von 2026-11-29). **BELEGT.**

### 3.3 Frontend (`skillx-web`)

Statische Single-Page-App, ausgeliefert z. B. über `serve.mjs`/Caddy oder Vercel [Q12, Q17, Q25]. Die Aktionen sind in `src/actions.ts` exportiert: `createAccount`, `createDeal`, `consentDeal`, `fundEscrow`, `submitDeliverable`, `acceptDeal`, `rejectDeal`, `openDispute`, `castVote` [Q15]. Der private Schlüssel liegt im **Vault** (`vault.ts`, PBKDF2 + AES-GCM) im Browser; die Web-App nutzt dafür **nicht** das Paket `keystore` (geprüft per Import-Suche) – es gibt also zwei Schlüsselverwaltungs-Implementierungen. **BELEGT.**

Nicht in der UI (laut [Q14]): Schritte nach einem Streitfall brauchen Operator/Skripte (z. B. Jury-Abschluss `tools/manual/jury-test.mjs`); der Wiederherstellungsschlüssel ist im Tester-Setup gleich dem Kontoschlüssel. **BELEGT.**

### 3.4 Backend / API

- **Relay** (`packages/relay/src/http.ts`): Routen, CORS, Ratenbegrenzung [Q09]. Auf `master` startet er als eigener Node-Prozess [Q10].
- **Serverlos (nur Branches)**: `skillx-web/api/relay/[...path].ts` und `api/mailbox/[...path].ts`; Umleitung über `vercel.json` (`/api/relay|mailbox → Router`), Sicherheits-Header und CSP [Q25, Q26]. Pro Anfrage wird das **gesamte Ledger aus Supabase geladen** (RPC `skillx_*_ledger_load`) und danach angehängt (`…_ledger_append`) [Q24, Q26]. Profile: `default` → Schema `skillx_c8_runtime`; `c8-14d-test` → `skillx_c8_14d_test` (Limits 3000/IP, 500/Signer) [Q26].
- **Umgebungsvariablen (Namen aus dem Code [Q26] und aus Vercel [Q31])**: `SKILLX_ALLOWED_ORIGIN` (HTTPS verpflichtend), `SKILLX_GENESIS_JSON`, `SKILLX_GENESIS_SHA256` (Pin), `SKILLX_RELAY_PRIVATE_KEY`, `SKILLX_RELAY_RPC_PROFILE`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY`, optional `SKILLX_POLICY_DOCUMENTS_JSON`.

### 3.5 Datenbank (Supabase-Projekt „SkillX")

Siehe Kap. 5.3 (vollständiges Schema, Funktionen, Trigger, Rechte).

### 3.6 Authentifizierung und Rollen

- **Nutzeridentität** = Ed25519-Schlüssel; es gibt kein Passwort-Login, kein Supabase Auth (`auth.users` = 0 Zeilen), kein Supabase Storage (`storage.buckets` = 0) [Q32]. **BELEGT.**
- **Rollen** sind im Protokoll Konten mit Funktion im Deal (Käufer, Verkäufer, Juror), plus **Policy-/Treasury-Schlüssel** (2-von-3-Multisig) und der **Relay-Schlüssel**. Ein klassisches Rollen-/Rechtesystem (Admin, Moderator) existiert im Code nicht; Moderation ist nur als Optionspapier beschrieben [Q36: `docs/moderation-options.md`]. **BELEGT.**
- **API-Zugriff**: Der Relay prüft Signaturen und Ketten, nicht Personen. Missbrauchsschutz: Ratenbegrenzung pro IP und pro Signer (in Supabase-Tabelle `rate_buckets`), 4096 Byte maximale Ereignisgröße [Q26]. **BELEGT.**
- **Datenbankzugriff**: nur über die RPC-Funktionen mit `service_role`; `anon`/`authenticated` haben keinen Schema-Zugriff auf die `skillx_*`-Laufzeit-Schemas (Kap. 5.3). **BELEGT** (Stand 2026-11-29).

### 3.7 Relay-Signaturen und Quittungen

Jedes Ereignis trägt die Signatur des Absenders, einen Hash und den Hash des vorigen Ereignisses desselben Absenders. Der Relay vergibt die globale Sequenznummer und signiert eine Quittung samt Zeit; Clients prüfen, ob die Quittungskette lückenlos und der Relay-Schlüssel zum Genesis-Pin passt. Zeitstempel dürfen höchstens 5 Minuten von der Quittungszeit abweichen [Q03, Q11]. **BELEGT** (Spezifikation + Code); die *Wirksamkeit gegen Angriffe* wurde nicht extern geprüft.

### 3.8 Externe Dienste

GitHub (Code, CI), Vercel (Hosting der Funktionen), Supabase (Postgres), optional Docker/Caddy auf einem eigenen Server (`ops/`, ungetestet [Q17]). Notion diente als Wissensbasis und wurde nach Supabase archiviert (Schema `skillx`, Kap. 5.3). Kein E-Mail-, Zahlungs- oder Identitätsdienst im Code gefunden. **TEILWEISE BELEGT.**

---

## 4. Tatsächlicher Implementierungsstand

**Statusregel (eigene Festlegung, damit die Tabelle nachvollziehbar ist).**

- *Implementiert und getestet*: Code vorhanden **und** automatisierte Tests dafür sind grün (CI oder eigene Reproduktion). Bei zusammengesetzten Abläufen zusätzlich mindestens ein Nachweis, dass der Ablauf Ende-zu-Ende lief (z. B. Ledger-Daten).
- *Implementiert, aber nicht ausreichend getestet*: Code vorhanden; es fehlen Tests oder Ende-zu-Ende-Belege, oder Belege sind nur einzelne Fälle.
- *Teilweise implementiert*: Funktion besteht nur zum Teil oder nur außerhalb von `master` / ohne Anbindung.
- *Nur geplant*: nur in Dokumenten beschrieben.
- *Unklar / nicht nachweisbar*: Quellenlage reicht nicht.

„Grüne Tests" heißt nur: die vorhandenen Tests laufen. Es heißt nicht, dass die Funktion im Betrieb bewiesen ist. Die genauen Ergebnisse stehen in Kap. 6.

| Funktion | Status | Beleg | Anmerkungen |
|---|---|---|---|
| Kanonisches JSON, Ed25519 (strikt), SHA-256, Hashes | Implementiert und getestet | `packages/crypto`; CI-Lauf [Q19]; Testvektor-Plan `docs/test-vector-plan.md` | Keine unabhängige Sicherheitsprüfung [Q02]. |
| L1-Strukturvalidierung aller 27 Events | Implementiert und getestet | `packages/validation`; [Q19] | Rein funktional, daher Unit-Tests ausreichend. |
| L2-Kettenprüfung (Signer-Ketten, Quittungen, Equivocation) | Implementiert und getestet | `packages/chain-verifier`; [Q19] | Account-Prüfungen nur mit injiziertem `SignerResolver`. |
| Deal-Zustandsmaschine (Normalpfad: Anlegen → Zustimmung → Escrow → Lieferung → Annahme → Auszahlung/Gebühr) | Implementiert und getestet | `deal-machine.ts`; Tests [Q19]; Ledger enthält 48 abgeschlossene Deals in beiden Test-Ledgern (`EscrowReleased` 48, `FeeBurned` 48) [Q32] | Vollständige Ledger-Verifikation mit dem Projekt-Verifier auf den DB-Daten wurde **nicht** durchgeführt (nur Prüfsummen). |
| Buchhaltung / Escrow / Erhaltungsgleichung (spendable + escrow + appeal-escrow = ausgegebene Menge) | Implementiert und getestet | `projection.ts`, `accounting`-Tests [Q08]; 48 Abrechnungen [Q32] | Gebühr = `ceil(E·100/10000)`, Mindestbetrag 2 [Q11]. Nachrechnen der Salden aus den DB-Daten nicht erfolgt. |
| Kontoerstellung (`AccountCreated`) inkl. UI | Implementiert und getestet | `createAccount` [Q15]; 6 `AccountCreated` je Test-Ledger [Q32] | 6 Testkonten; echte Nutzer nicht nachweisbar. |
| Einladungen (`AccountInvited`) | Implementiert, aber nicht ausreichend getestet | Code in 6, Tests in 3 Dateien (Grep); kein Eintrag in den Test-Ledgern [Q32] | Kein Beleg aus laufender Umgebung. |
| Währungsausgabe `CurrencyIssued` (2-von-3) | Implementiert, aber nicht ausreichend getestet | Tests in 6 Dateien (Grep); **nicht** in den Test-Ledgern gefunden [Q32] | Woher das Test-Guthaben stammt, ist aus den Ereignistypen nicht ersichtlich (vermutlich Genesis; *Annahme*). Die Projektverantwortlichen geben an, das Guthaben stamme aus der Genesis-Konfiguration [Q37]; nicht gegen die Genesis-Datei geprüft. **UNGEKLÄRT.** |
| Streitfall → Jury-Ziehung → Abstimmung → Urteil (eine Runde) | Implementiert, aber nicht ausreichend getestet | Unit-Tests [Q19]; im 14d-Ledger je 1× `JuryAssigned`/`DisputeResolved`, 3× `JuryVoted` [Q32] | Nur ein aufgelöster Fall, 6 Konten. Zweiter `DisputeOpened` ohne Jury-Zuweisung sichtbar. Fairness/Sybil-Verhalten ungetestet. |
| Jury-Ersatz (`JurorReplaced`), Fristen (`DealAutoAccepted`, `DealExpired`) | Implementiert, aber nicht ausreichend getestet | Tests in 3/2/3 Dateien (Grep); keine Ledger-Belege [Q32] | Zeitbasierte Pfade nie in laufender Umgebung beobachtet. |
| Berufung (`AppealOpened`, `AppealFeeSettled`) | Implementiert, aber nicht ausreichend getestet | Unit-Tests (`deal-machine.test.ts` u. a.); keine Ledger-Belege [Q32] | |
| Beweis-Offenlegung (`EvidenceRevealed`), Vorabprüfung (`PrecheckCompleted`) | Implementiert, aber nicht ausreichend getestet | je 2 Testdateien (Grep); keine Ledger-Belege | Konsequenz fehlender Beweise ist bewusst offen („Jury discretion", [Q07]). |
| Reputation (`ReputationEvent`) | Implementiert und getestet | `reputation.ts`; 96 Ereignisse je Ledger [Q32] | Formel und Missbrauchsresistenz nicht geprüft. |
| Schlüsselrotation (`KeyRotated`) | Implementiert, aber nicht ausreichend getestet | Tests: `projection.test.ts` (10 Treffer), `replay.test.ts`, `pipeline.test.ts` | Kommentar in `projection.ts` (~Z. 165) behauptet, `KeyRotated` werde abgelehnt, der Code (~Z. 204–215) verarbeitet es: **WIDERSPRÜCHLICH** (Kommentar veraltet, *Schluss*). Keine UI. |
| Policy-Updates, Relay-Schlüsselwechsel, Treasury (Multisig) | Implementiert, aber nicht ausreichend getestet | Tests in 4/4/(Treasury viele) Dateien; keine Ledger-Belege | Policy-Dokumente als Hash-adressierte Datei `POLICY_DOCUMENTS.md` [Q23]. |
| Verifizierender Client | Implementiert und getestet | `packages/client`; [Q19] | |
| Schlüsselspeicher mit BIP39/SLIP-0010 | Implementiert und getestet | `packages/keystore` (5 Testdateien) | Nicht in der Web-UI verwendet. |
| Browser-Vault (PBKDF2 + AES-GCM) | Implementiert und getestet | `skillx-web/src/vault.ts`; 230 Tests [Q19] | Nicht extern geprüft; Wiederherstellung in der UI nur eingeschränkt [Q14]. |
| Web-UI: Konto, Deal, Escrow, Lieferung, Annahme/Ablehnung, Streit, Abstimmung | Implementiert, aber nicht ausreichend getestet | Unit-Tests [Q19]; `SMOKETEST.md` (Operator-Aussage 2026-10-29, nicht aus CI) [Q13]; Smoke-Workflow hat **keine** Läufe [Q34] | Kein automatisierter UI-/Browser-Test; kein belegter Durchlauf mit echten Fremdnutzern. |
| Mailbox (E2E-verschlüsselt, Datei oder Supabase) | Implementiert und getestet (Server/Store) | 22 Tests auf `master` [Q19]; 29 auf Branch (eigener Lauf) | Supabase-Store nur im Branch. Zustellung zwischen echten Nutzern nicht belegt; DB enthält 2 Schlüssel, 2 Nachrichten [Q32]. |
| Relay-HTTP, MemoryStore | Implementiert und getestet | `http.test.ts`, `pipeline.test.ts` [Q19] | |
| PostgresStore (Advisory-Lock, Append-only-Trigger) | Implementiert und getestet | 7 Integrationstests laufen in CI mit Postgres (375/376 grün) [Q19] | Lokal übersprungen ohne `TEST_DATABASE_URL`. |
| FileStore (NDJSON mit Prüfsumme) | Teilweise implementiert | nur Branch `feat/c8-file-relay-mode`, offener Draft-PR #18 [Q21] | Nicht in `master`. |
| Serverloser Relay (Vercel + Supabase) | Teilweise implementiert | nur Branches/Drafts #17/#19; Preview-Deployments READY [Q30] | Nicht in `master`; Production-Deployment fehlgeschlagen [Q29]. Alle Aussagen zu „läuft" beziehen sich auf Previews. |
| Supabase-Migrationen reproduzierbar im Repo | Teilweise implementiert | 8 Dateien im Branch [Q27]; DB hat 8 Migrationen [Q32] | Versionsnummer der letzten weicht ab (Kap. 7, Nr. 9). Nicht in `master`. |
| Betriebspaket `ops/` (Docker, Caddy, Backup/Restore) | Implementiert, aber nicht ausreichend getestet | `ops/` [Q17] | Dokument sagt selbst: *„produced without running Docker"*. |
| Last-/Integritätstest `tools/load` | Implementiert, aber nicht ausreichend getestet | `tools/load/README.md` [Q35] | Keine Ergebnisse im Repo; README: kein Lasttest durchgeführt [Q02]. |
| Gossip / Checkpoint-Austausch zwischen Clients | Nur geplant | Suche nach „gossip" ohne Treffer im Code; Konzept in Dokumenten | Spezifikation und Relay-Doku erwähnen Checkpoints; Austausch nicht implementiert (*Schluss* aus Suche). |
| Katalog / Suche / Angebotsverwaltung | Nur geplant | Keine Module im Code gefunden | |
| Moderation / Betrugsabwehr (Red-Team) | Nur geplant | `docs/moderation-options.md`, [Q04] „Remaining: … moderation operations, red-team suite" | |
| Benachrichtigungen (E-Mail/Push) | Unklar / nicht nachweisbar | Kein Code gefunden | Möglicherweise bewusst nicht vorgesehen. |
| Skalierung (Snapshots, Teilladen des Ledgers) | Nur geplant | [Q04] „load and scale work (snapshots)" offen; serverloser Relay lädt je Anfrage das ganze Ledger [Q24] | |
| Externes Sicherheits-Review | Nur geplant | [Q02] „no external security review" | |
| Kreishandel-Listener (nur lesend) + Report-Receiver | Implementiert und getestet (Logik) | `packages/listener`, `report-receiver.ts`; Tests [Q19] | Zweck/Nutzung im Produktivbetrieb **UNGEKLÄRT**. |

---

## 5. Infrastruktur und Betriebszustand

### 5.1 GitHub (Stand 2026-11-29)

- Repository **öffentlich**, Standardbranch `master` (HEAD `ed61367`, 2026-11-09), Tag `v0.1.1-beta`. **BELEGT.**
- **18 Branches**, davon vier relevant für die Cloud-Laufzeit: `maintenance/complete-runtime` (`7e52d5a`), `feat/c8-file-relay-mode` (`002181c`), `feat/serverless-supabase-runtime` (`d25119b`), `feat/c8-14d-serverless-test` (`d07c355`). **BELEGT.**
- **Pull Requests**: 19 insgesamt. **Offene Drafts** #17 „Restore reproducible SkillX Supabase migrations and tests", #18 „[C8] Add durable FileStore relay mode", #19 „C8: isolate 14-day serverless partner-test runtime" (alle 2026-11-22). Gemergt: #4–#11, #13–#16. Offen und älter: #1, #3, #12 (Oktober/November). #2 geschlossen ohne Merge. Für `feat/serverless-supabase-runtime` wurde **kein PR** gefunden. **BELEGT** [Q20–Q22].
- Umfang der Drafts gegenüber `master` (`git diff --stat`, flacher Klon): #17: 47 Dateien (+4694/−290), #18: 50 (+4726/−296), #19: 51 (+5687/−290), `feat/serverless-supabase-runtime`: 28 (+3145/−36). **BELEGT.**
- **Branch-Beziehungen** (`git merge-base`, `git rev-list`; **BELEGT**): `feat/serverless-supabase-runtime` (77 Commits vor `master`) ist in `maintenance/complete-runtime` (#17, 98) enthalten, und #17 ist in `feat/c8-14d-serverless-test` (#19, 110) enthalten. `feat/c8-file-relay-mode` (#18, 101) baut ebenfalls auf #17 auf, ist aber **nicht** in #19 enthalten. Ein Merge von #19 brächte also #17 und die ältere Serverless-Basis mit, nicht aber den FileStore aus #18. Alle vier gehen von `master` @ `ed61367` aus.
- **Issues**: keine gefunden. **BELEGT.** Repository-Sicherheitseinstellungen (Abfrage 2026-11-30): **Secret Scanning, Push Protection und Dependabot-Sicherheitsupdates sind deaktiviert**; `master` hat **keinen Branch-Schutz** und es gibt keine Rulesets **BELEGT** [Q39]. Code-Scanning-Ergebnisse sowie Actions-Secrets, Collaborator-Liste und Webhooks waren über die API nicht lesbar (403 / Proxy gesperrt) → **UNGEKLÄRT**.
- **Workflows** (5): `CI`, `Smoke`, `SkillX Security Baseline`, `SkillX feature branch tests`, `C8 Supabase migration smoke test` [Q18, Q28, Q34]. Der Security-Baseline-Workflow ruft Trivy mit `exit-code 0` auf (bricht den Build also nicht ab) und CodeQL mit `security-extended` [Q28]. **BELEGT.**
- **Commit-Historie**: Der Klon ist flach (20 sichtbare Commits, ältester 2026-11-01, einziger Autor „Lukas"). Die PRs beginnen am 2026-10-24. Vollständige Historie nicht ausgewertet. **TEILWEISE BELEGT.**
- **TODO/FIXME-Marker**: keine in `.ts`/`.md` der `master`. Offene Punkte stehen stattdessen in `docs/open-questions.md` und `docs/code-follow-up.md` [Q07, Q36]. **BELEGT.**

### 5.2 Vercel (Team `lukaspsenner12-1356`, Projekt `skillx-web`, abgefragt 2026-11-29)

| Befund | Wert | Quelle |
|---|---|---|
| Plan | Hobby (aus Plan-Dokument und Fehlermeldung der Log-Abfrage: Log-Aufbewahrung 1 h) | [Q24], [Q31] |
| Node / Region | Node 24.x; Funktionsregion `iad1` (Washington D. C.) | [Q31], [Q29] |
| Deployments | 81 gelistet (2026-11-14 bis 2026-11-27): **1 Production = ERROR**, 66 Preview = READY, 14 Preview = CANCELED | [Q30], [Q31] |
| Production-Deployment | `master` @ `ed61367`, Fehler `STATIC_BUILD_NO_OUT_DIR`: *„No Output Directory named "public" found after the Build completed."* Der Deployment-Vorgang endet nach ca. 12 s im Zustand ERROR | [Q29] |
| Neuestes Preview | `feat/c8-14d-serverless-test` @ `d07c355`, READY, 2026-11-27 | [Q30] |
| Zuordnung Branch → Deployments | `feat/serverless-supabase-runtime`: 30 READY + 11 CANCELED; `maintenance/complete-runtime`: 20 + 2; `feat/c8-14d-serverless-test`: 14 + 0; `feat/c8-file-relay-mode`: 2 + 1 | [Q31] |
| Domains | Projekt-Domain `skillx-web-six.vercel.app` (verifiziert); aus dem Projektobjekt zusätzlich die Aliasse `skillx-web-lukaspsenner12-1356.vercel.app` und `skillx-web-git-master-…`. Keine eigene Domain. Die beiden Listen stimmen nicht überein → **WIDERSPRÜCHLICH** (nicht aufgelöst) | [Q31] |
| Schutz | Passwortschutz und SSO-Schutz am Projekt **aus**; das 14-Tage-Runbook bestätigt: Preview ist nicht passwortgeschützt | [Q31], [Q23] |
| Laufzeitfehler | In den letzten 7 Tagen **keine** gemeldet. Mit Hobby-Aufbewahrung von 1 h und geringem Verkehr ist das **kein** Beleg für Fehlerfreiheit. Laufzeit-Logs wurden nicht gelesen (Abfrage lieferte 400) | [Q31] |
| Umgebungsvariablen (nur Namen, alle nur Scope „preview") | 11 Einträge: `SKILLX_ALLOWED_ORIGIN` (3×), `SKILLX_GENESIS_JSON` (2×), `SKILLX_GENESIS_SHA256` (2×), `SKILLX_RELAY_RPC_PROFILE`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY` (sensibel), `SKILLX_RELAY_PRIVATE_KEY` (sensibel). Teilweise an Branches gebunden (`feat/c8-14d-serverless-test`, `maintenance/complete-runtime`, `feat/serverless-supabase-runtime`); `SKILLX_GENESIS_JSON`, `SKILLX_GENESIS_SHA256`, `SUPABASE_URL`, `SUPABASE_SECRET_KEY` und `SKILLX_RELAY_PRIVATE_KEY` gibt es **je einmal ohne Branchbindung** (gelten für jeden Preview-Branch); `SKILLX_GENESIS_JSON`/`_SHA256` zusätzlich einmal an `feat/c8-14d-serverless-test` gebunden. Die Variable `SKILLX_POLICY_DOCUMENTS_JSON` aus dem Code ist **nicht** gesetzt. **Keine** Production-Variablen. Einzelheiten und Standorte: Kap. 11 | [Q31], [Q40] |

*Schluss:* Es gibt keine produktive Umgebung. Der gesamte Cloud-Betrieb besteht aus Preview-Deployments von nicht gemergtem Code; die Production-Konfiguration (Output-Verzeichnis, Variablen) fehlt. Der Fehler zeigt, dass `master` kein Vercel-fähiges Build-Ziel hat – das serverlose Backend ist nicht in `master`.

*Nicht geprüft:* Ob die aktuell laufende Preview-URL tatsächlich antwortet (`/api/relay/v1/health` wurde nicht aufgerufen); ob zwischen Code und laufender Preview im Detail Gleichheit besteht (nur Commit-Metadaten verglichen: Preview-Commit `d07c355` = Branch-HEAD von #19). **TEILWEISE BELEGT.**

### 5.3 Supabase (Projekt „SkillX", Ref `ppfimytabiidxlklfcah`, abgefragt 2026-11-29)

**Projekt.** Region `eu-central-1`, Postgres 17.11, Status `ACTIVE_HEALTHY`, angelegt 2026-11-13. Keine Branches, keine Edge Functions. Erweiterung `pgcrypto` installiert (Liste nur teilweise gelesen). In derselben Organisation liegen zwei weitere Projekte („Agentensystem", „takt-cloud"), die **nicht** untersucht wurden. **BELEGT.**

**Schemas und Tabellen.**

| Schema | Inhalt | Zeilen (2026-11-29) |
|---|---|---|
| `skillx_runtime` | `ledger_entries`, `rate_buckets`, `write_guard`, Mailbox: `mailbox_keys`, `mailbox_messages`, `mailbox_idempotency`, `mailbox_counters`, `mailbox_post_log` | Ledger 1; Mailbox-Schlüssel 2, Nachrichten 2, Idempotenz 0 |
| `skillx_c8_runtime` | `ledger_entries`, `rate_buckets`, `write_guard` | Ledger **457** (Sequenz 1–457, 457 verschiedene Hashes) |
| `skillx_c8_14d_test` | `ledger_entries`, `rate_buckets`, `write_guard` | Ledger **479** (Sequenz 1–479, 479 verschiedene Hashes) |
| `skillx` (Notion-Archiv) | `documents` 47, `tasks` 12, `knowledge_base` 23, `incidents` 4, `attachment_manifest` | siehe links |
| `public` | `notion_pages`, `notion_database_rows`, `notion_import_manifest` sowie 15 RPC-Funktionen `skillx_*` | |

**Struktur des Ledgers** (je Schema identisch): `ledger_entries(sequence PK, event_hash UNIQUE, signer, prev_hash, checksum, entry_json)`; zusätzliche eindeutige Indizes `(signer)` WHERE `prev_hash IS NULL` und `(signer, prev_hash)` WHERE `prev_hash IS NOT NULL` – sie erzwingen pro Konto eine einzige lineare Kette. `rate_buckets(bucket_key, window_start_ms)` PK für die Ratenbegrenzung. **BELEGT.**

**Funktionen.** 15 Funktionen in `public`, alle **nicht** `SECURITY DEFINER`, Ausführungsrecht nur `postgres` und `service_role`: je Schema `*_ledger_load`, `*_ledger_append`, `*_rate_limit` sowie sechs Mailbox-Funktionen (`add_message`, `add_message_idempotent`, `delete_message`, `get_key`, `list_messages`, `put_key`; Mailbox-Tabellen `mailbox_counters`/`mailbox_post_log` ohne Zeilenzahl-Prüfung). **BELEGT.**

**Trigger.** `ledger_immutable_trigger` (BEFORE UPDATE/DELETE → `reject_ledger_mutation()`) auf allen drei `ledger_entries`: Das Ledger ist auf Datenbankebene nur anfügbar. **BELEGT.** (`TRUNCATE` ist damit nicht ausdrücklich ausgeschlossen – nicht geprüft.)

**Row Level Security (RLS) und Rechte.** RLS ist auf den geprüften Tabellen **aktiviert, es gibt keine Policies** (`pg_policies` leer). Der Sicherheits-Advisor meldet dazu 22× `rls_enabled_no_policy` (Stufe INFO) [Q32]. Wirkung: Zugriff über `anon`/`authenticated` ist gesperrt; nur `service_role` (umgeht RLS) kommt heran. In den `skillx_*`-Schemas haben `anon`/`authenticated` keine Nutzungsrechte, `service_role` auf `ledger_entries` nur `INSERT, SELECT`. **Auffällig:** Auf den `public.notion_*`-Tabellen haben `anon` und `authenticated` **volle** Tabellenrechte (Supabase-Standardvergabe) – geschützt allein durch RLS ohne Policy. **BELEGT**; Bewertung in Kap. 7.

**Auth / Storage.** `auth.users`: 0; `storage.buckets`: 0. Beides ungenutzt. **BELEGT.**

**Migrationen** (DB-Liste): `20261113151720` Notion-Schema, `20261113153017` Notion-Archiv v1, `20261114145249` `skillx_runtime_initial`, `20261114150735` Seed-Import entfernt, `20261114163452` Mailbox-Idempotenz, `20261114164234` Idempotenz-RPC-Name, `20261115110201` `skillx_c8_runtime_init`, `20261122165307` `skillx_c8_14d_test_runtime`. Die Repo-Datei zur letzten heißt `20261122165042_…` (Branch `d07c355`) → andere Versionsnummer. **WIDERSPRÜCHLICH** [Q27, Q32].

**Test-, Entwicklungs- und Produktionsumgebung.** Es gibt **ein** Supabase-Projekt für alles; „Umgebungen" sind nur getrennte Schemas bzw. Funktions-Profile (`default` → `skillx_c8_runtime`, `c8-14d-test` → `skillx_c8_14d_test`) [Q26]. Eine eigene Produktionsdatenbank existiert nicht. **BELEGT.** Zusätzlich liegt dort das archivierte Projektwissen (Notion-Export) neben den Ledgern.

**Datenstände.** Ereignisse je Typ (aus `entry_json`):

| Typ | `skillx_c8_runtime` (457) | `skillx_c8_14d_test` (479) |
|---|---|---|
| `ReputationEvent` | 96 | 96 |
| `DealCreated` | 61 | 74 |
| `DealConsented` / `EscrowFunded` / `DeliverableSubmitted` | 49 / 49 / 49 | 50 / 50 / 50 |
| `DealAccepted` / `EscrowReleased` / `FeeBurned` | 48 / 48 / 48 | 48 / 48 / 48 |
| `AccountCreated` | 6 | 6 |
| `DealRejected` | 1 | 2 |
| `DisputeOpened` | 1 | 2 |
| `JuryAssigned` | 1 | 1 |
| `JuryVoted` | 0 | 3 |
| `DisputeResolved` | 0 | 1 |

Die Summen stimmen (457 bzw. 479). **Prüfsummen** (SHA-256 über `entry_json` gegen `checksum`): 0 Abweichungen in allen drei Ledgern; **die vollständige Prüfung** (Signaturen, Ketten, Quittungen mit dem Projekt-Verifier) wurde **nicht** durchgeführt. **TEILWEISE BELEGT.**

**WIDERSPRÜCHLICH:** Das Runbook des 14-Tage-Tests erwartet nach dem Setup Sequenz 457, nach der ersten Stimme 458 und nach dem Abschluss 461 [Q23]. Tatsächlich stehen 479 Einträge, 74 angelegte Deals (Runbook: 48 Trainings-Deals plus Streitfall) und 2 eröffnete Streitfälle in der DB. Ob die 18 zusätzlichen Einträge aus mehreren Läufen, Korrekturversuchen oder anderem stammen, ist aus den Daten allein **UNGEKLÄRT**. (Das Runbook stellt ausdrücklich fest, das C8-Ledger mit 457 Einträgen sei vom 14-Tage-Schema getrennt.)

*Hinweis zur Herkunft der Daten:* Wer die Ereignisse erzeugt hat (Skripte, Tester, Partner) ist aus der DB nicht ersichtlich. Die 14-Tage-Doku beschreibt einen Partnertest mit Skript und einem Juror im eigenen Browser [Q23]. Ob er stattgefunden hat und mit wem, ist **UNGEKLÄRT**. **Zeitliche Verteilung der Einträge im 14-Tage-Ledger (BELEGT, Quittungszeit `acceptedAt`, UTC):** Sequenz 1–3 am 2026-11-26 um 17 Uhr (erster Eintrag 17:53; die Stunde für 4–439 wurde nicht einzeln abgefragt); 440–462 am 2026-11-26 um 18 Uhr (u. a. `DealRejected`, `DisputeOpened`); 463–475 am 2026-11-27 um 14 Uhr (`DealCreated`, `JuryAssigned`); 476 am 2026-11-27 um 15 Uhr (`JuryVoted`); 477–479 am 2026-11-29 um 13 Uhr (`JuryVoted`, `DisputeResolved`; letzter Eintrag 13:26:32). Das Ledger `skillx_c8_runtime` wurde dagegen am 2026-11-15 zwischen 09:38 und 09:39 vollständig geschrieben. Es gab also mindestens drei getrennte Schreibphasen im 14-Tage-Ledger. Das Runbook nennt dafür drei Schritte (Aufbau, Stimme von Juror 1, Abschluss) [Q23]; die Datenlage ist damit **vereinbar**, erklärt aber die Zahl 479 statt 461 und die 74 Deals nicht. Die Projektverantwortlichen geben an [Q37]: Erzeugt über die Testumgebung mit Testschlüsseln, keine Person zuordenbar, die Einträge 457–479 gehörten zum dokumentierten C8-Jurytest, ein vollständiger 14-Tage-Partnertest sei nicht nachgewiesen. Diese Angabe stützt die Lesart, dass der Partnertest nicht belegt ist; die Abweichung 479 gegenüber 461 erklärt sie nicht.

### 5.4 Unterschiede Code ⇄ Deployment ⇄ Datenbank

| Ebene | Was dort ist | Gleichstand? |
|---|---|---|
| `master` (GitHub) | Relay als Node-Prozess, UI, Mailbox, **kein** `api/`-Verzeichnis, kein `vercel.json`, keine Supabase-Migrationen | Basis |
| Production (Vercel) | Build von `master` **fehlgeschlagen** | Es läuft nichts |
| Previews (Vercel) | Branches #17/#19/… mit Serverless-API | Nur Branch-Code |
| Supabase | Schemas/Funktionen des Branches `feat/c8-14d-serverless-test` und älterer Branches | Passt zu den Branches; Migrationsversion weicht ab |

---

## 6. Tests und bisherige Nachweise

### 6.1 Reale Ergebnisse (ausgeführt)

| Nachweis | Ergebnis | Quelle |
|---|---|---|
| CI-Lauf auf `master` @ `ed61367` (2026-11-09), alle vier Jobs `lint`, `web`, `mailbox`, `ledger` erfolgreich | Ledger **376 Tests: 375 bestanden, 0 fehlgeschlagen, 1 übersprungen** (mit Postgres-Service); zweiter Lauf ohne Postgres: **368 bestanden, 8 übersprungen**. Web **230/230**, Mailbox **22/22** | [Q19] |
| Zeilen-/Zweig-/Funktionsabdeckung `ledger` (ohne Postgres-Tests) | **92,71 % / 87,18 % / 94,54 %** (Zeile „all files") | [Q19] |
| Eigene Reproduktion (2026-11-29) auf `master`, kompiliertes TypeScript | Ledger 376 / 368 bestanden / 0 fehlgeschlagen / 8 übersprungen; Web 230/230; Mailbox 22/22 – deckt sich mit CI | [Q33] |
| Eigene Reproduktion auf Branch `feat/c8-14d-serverless-test` (nicht CI) | Ledger 381 / 373 bestanden / 0 fehlgeschlagen / 8 übersprungen; Web 234/234; Mailbox 29/29 | [Q33] |
| GitHub-Läufe für `maintenance/complete-runtime`: „SkillX Security Baseline" (mehrere), „SkillX Supabase migration smoke tests", „C8 Supabase migration smoke test"; für `feat/serverless-supabase-runtime`: „SkillX feature branch tests" | jeweils `success` | Workflow-Liste (REST) |

*Einschränkungen der Reproduktion:* `typecheck` und `lint` konnten lokal nicht reproduziert werden (keine Typdefinitionen für Node ohne Netzwerk; Kompilierung mit `--noCheck`). Für `master` belegt der CI-Job `lint` Erfolg [Q19]; für die Branches nicht einzeln geprüft. Die 8 übersprungenen Tests sind 7 Postgres-Integrationstests (`TEST_DATABASE_URL` fehlt) und 1 Wortlisten-Test.

### 6.2 Nur vorhandene Skripte oder Behauptungen (kein Ergebnis belegt)

| Was | Warum kein Ergebnisnachweis |
|---|---|
| `tools/smoke/*`, Workflow `Smoke` | Der Workflow `smoke.yml` hat in GitHub **keine Läufe** [Q34]; keine Ergebnisdateien im Repo |
| `tools/load/load.mjs` | Skript vorhanden; keine Ergebnisse; README des Ledgers: kein Lasttest [Q02, Q35] |
| `SMOKETEST.md` (Web) | Operator-Aussage über Prüfung am 2026-10-29, nicht reproduzierbar belegt [Q13] |
| `tools/manual/deal-test.mjs`, `jury-test.mjs` | Manuelle Skripte; Ausführung nur indirekt durch Ledger-Daten sichtbar (Kap. 5.3) |
| `ops/` (Docker/Caddy/Backup/Restore) | Dokument: „produced without running Docker" [Q17]; keine Restore-Probe belegt |
| Notion-Snapshot vom 2026-11-07: „377 Tests, 368 bestanden, 9 übersprungen" | Weicht vom CI-Lauf (376/368/8) ab; bei zwischenzeitlichen Commits plausibel, nicht geklärt → **WIDERSPRÜCHLICH** (geringfügig) |
| 14-Tage-Partnertest (Runbook) | Planungsdokument [Q23]; Durchführung und Ergebnis nicht dokumentiert (Daten siehe 5.3) |

### 6.3 Nicht geprüft / nicht nachweisbar

- Externe Sicherheitsprüfung, Penetrationstest, Red-Team: nicht vorhanden [Q02, Q04].
- Lasttests, Skalierung über wenige hundert Ereignisse: nicht belegt.
- Browser-Ende-zu-Ende-Test der UI: nicht vorhanden.
- Wiederherstellung aus Backup, Supabase-Backup/PITR-Einstellungen: nicht geprüft (Dashboard-Einstellungen nicht abgefragt).
- Laufende Preview-URL, Funktionslogs: nicht abgerufen (Kap. 5.2).
- Vollständige Verifikation der DB-Ledger mit dem Projekt-Verifier: nicht durchgeführt.
- GitHub Code-/Secret-Scanning-Ergebnisse: nicht lesbar.

---

## 7. Bekannte Probleme und Risiken

Kritikalität bezogen auf das Ziel „nutzbares Produkt mit echten Nutzern": **Kritisch** = verhindert den Start oder gefährdet Guthaben/Daten; **Hoch** = erhebliches Risiko, vor Pilotbetrieb zu beheben; **Mittel** = vor breiterem Betrieb; **Niedrig** = Hygiene.

| Nr. | Problem / Risiko | Kritikalität | Begründung und Beleg |
|---|---|---|---|
| 1 | **Kein lauffähiger Produktionsstand.** `master`-Deployment fehlgeschlagen; Cloud-Laufzeit nur in drei offenen Draft-PRs | Kritisch | [Q29], [Q20–Q22]. Ohne Merge-Entscheidung gibt es keine eindeutige Code-Basis. |
| 2 | **Keine externe Sicherheitsprüfung**, kein Red-Team; Projekt warnt selbst vor Echtguthaben | Kritisch | [Q02]. Krypto-Eigenbau (Vault, Mailbox, Protokoll) ist nur intern getestet. |
| 3 | **Schlüsselverwaltung der Nutzer**: Browser-Vault; zwei getrennte Implementierungen (`vault.ts` vs. `keystore`); Wiederherstellungsschlüssel im Tester-Setup gleich Kontoschlüssel; Schlüsselrotation ohne UI | Hoch | [Q14], Kap. 3.3. Schlüsselverlust = Kontoverlust; Kompromittierung = Guthabenverlust. |
| 4 | **Ein einziger Relay** als Vertrauens- und Ausfallpunkt; Relay-Privatschlüssel liegt als Vercel-Variable; Beacon-Manipulation/Zurückhalten durch den Relay bleibt möglich | Hoch | [Q07] („relay collusion/withholding remains"), [Q31]. Gossip/Checkpoint-Austausch fehlt. |
| 5 | **Skalierung**: Serverloser Relay lädt je Anfrage das gesamte Ledger; Vercel-Funktionen in `iad1`, Datenbank in `eu-central-1` | Hoch | [Q24], [Q31], [Q32]. *Schluss:* Latenz und Laufzeitlimit wachsen mit der Ledger-Größe (aktuell 457–479 Einträge); Snapshots fehlen [Q04]. |
| 6 | **Öffentliche Previews ohne Zugriffsschutz** mit Relay und Schreib-Endpunkten; Schutz nur per Signaturprüfung und Ratenbegrenzung | Hoch | [Q31], [Q23]. Spam/Last und Test-Ledger-Verschmutzung (vgl. 479 vs. 461) möglich. |
| 7 | **Ein Supabase-Projekt für Ledger, Mailbox und Notion-Archiv**; `public.notion_*` mit vollen Rechten für `anon`/`authenticated`, nur durch RLS ohne Policy geschützt | Hoch | Kap. 5.3. Eine spätere Policy-Änderung würde interne Projektdaten freilegen. Kein Hinweis auf aktuelle Ausnutzung. |
| 8 | **Keine Backup-/Restore-Nachweise**; `ops`-Paket ungetestet; Supabase-Backups nicht geprüft | Hoch | [Q17]. Ein Ledger ohne verifizierte Sicherung ist bei Datenverlust nicht wiederherstellbar; der Relay-Schlüssel ist Identität der Kette. |
| 9 | **Migrationen nicht reproduzierbar belegt**: DB-Version `…165307` vs. Repo-Datei `…165042`; PR #17 heißt „Restore reproducible … migrations" | Mittel | [Q27], [Q32], [Q20]. *Schluss:* Es wurde (zumindest zeitweise) direkt an der Datenbank gearbeitet; eine frische Umgebung ist nicht garantiert identisch. |
| 10 | **Datenstand des 14-Tage-Tests widerspricht dem Runbook** (479/74/2 vs. 461/48/1) | Mittel | Kap. 5.3. Unklare Herkunft erschwert jeden Nachweis; Verlust der Nachvollziehbarkeit des Tests. |
| 11 | **Widersprüchliche Dokumentation**: Projekt-README „no user interface"; `relay-spec.md` (§2 Schritt 5, §6) veraltet; Kommentar zu `KeyRotated` in `projection.ts`; Teststände unterschiedlich | Mittel | Kap. 4, 6.2. Entwickler und Partner können falsche Annahmen treffen. |
| 12 | **Jury-/Anreizdesign ungeprüft**: nur 6 Konten, ein aufgelöster Fall; Poolgröße, Sybil-Angriffe, Kollusion, Reputationsformel nicht getestet; Verbraucher-Annahmen als „ANNAHME" markiert | Mittel | [Q07], Kap. 4. |
| 13 | **Offene Fragen des Protokolls** als Annahmen eingefroren (z. B. Erstattung ohne Gebühr, Ablehnung ohne Streit, Beweis-Folgen) | Mittel | [Q07]. Änderungen nach Frozen v1 sind teuer. |
| 14 | **Kein Produktumfeld**: Katalog/Suche, Onboarding, Einladungen, Benachrichtigungen, Moderation, rechtliche Rahmenbedingungen (Währung, AGB, Datenschutz) fehlen | Mittel | Kap. 4, 8. |
| 15 | **Veraltete offene PRs** (#1, #3, #12) und fünf Workflows mit teils fehlenden Läufen (`Smoke`: keine) | Niedrig | Kap. 5.1, [Q34]. |
| 16 | **Supply-Chain/Security-Scans nicht verbindlich**: Trivy mit `exit-code 0`; Dependabot aus; Scan-Ergebnisse nicht einsehbar | Niedrig bis Mittel | [Q28]. |
| 17 | **Lokale Reproduzierbarkeit**: Typecheck/Lint nicht lokal belegt; Abhängigkeiten über Netz | Niedrig | Kap. 6.1. |
| 18 | **Repository ohne Schutz**: Öffentliches Repo, `master` ungeschützt, Secret Scanning und Push Protection aus, kein Review-Zwang; Pushes lösen automatisch Vercel-Previews aus | Hoch | Kap. 11 C1, [Q39]. Eine versehentlich eingecheckte Datei wird nicht erkannt; jede Person mit Schreibrecht kann `master` ändern. Die Historie ist nach der Suche (179 Commits) frei von Schlüsselfunden. |
| 19 | **Relay- und Datenbankschlüssel für jeden Preview-Branch**: `SKILLX_RELAY_PRIVATE_KEY` und `SUPABASE_SECRET_KEY` sind ohne Branchbindung für alle Preview-Deployments gesetzt | Hoch | Kap. 11 A1/A14, [Q40]. *Schluss:* Code in einem beliebigen Branch (auch einem neuen) kann in seinem Preview-Build auf diese Werte zugreifen. Wer Branches pushen darf, kommt damit an den Relay-Schlüssel. Zugriffskreis laut Vercel: 1 Mitglied; GitHub-Schreibrechte nicht prüfbar. |
| 20 | **Schlüssel nur lokal oder in Vercel, kein Backup-Konzept belegt**: `relay.key`, `multisig-keys.json`, `extra-keys.json`, Vaults; Vercel-Werte sind nicht auslesbar; Supabase Free-Plan | Hoch | Kap. 11 A2/A6/A11/E1. Verlust des Relay-Schlüssels bedeutet eine neue Kette; verlorene Multisig-Schlüssel blockieren Freigaben. |

---

## 8. Was fehlt bis zu einem nutzbaren Produkt (priorisiert)

**P0 – Grundlage klären**
1. Eine verbindliche Code-Basis: Entscheidung und Merge der Cloud-Laufzeit (#17/#18/#19 bzw. Nachfolger) nach Review; Vercel-Production mit gültigem Build-Ziel und eigener Konfiguration.
2. Reproduzierbare Datenbank: Migrationen im Repo = Migrationen in der DB; getrennte Projekte/Umgebungen (Entwicklung, Test, Produktion).
3. Dokumentation bereinigen (README, `relay-spec.md`, Kommentare) und diese Übersicht als Referenz pflegen.

**P1 – Vertrauen herstellen**
4. Vollständige Verifikation der vorhandenen Ledger mit dem Projekt-Verifier (Signaturen, Ketten, Quittungen, Buchhaltungsgleichung); Ergebnis dokumentieren.
5. Ende-zu-Ende-Tests in CI gegen Postgres/Supabase-Schema; Browser-Test der UI-Hauptpfade; Smoke-Workflow tatsächlich laufen lassen.
6. Externes Sicherheits-Review (Protokoll, Vault/Mailbox-Krypto, Relay, Datenbankrechte).
7. Backup/Restore praktisch erproben (Supabase und Relay-Schlüssel); Schlüsselverwaltung des Relays festlegen.

**P2 – Nutzbarkeit**
8. Schlüssel-Lebenszyklus in der UI (Wiederherstellung, Rotation), eine einzige Schlüsselverwaltung.
9. Vollständige Streitpfade in der UI statt Operator-Skripten (Jury-Abschluss, Berufung, Fristen).
10. Onboarding/Einladung, Guthabenausgabe-Prozess (wer gibt wie Währung aus), Benachrichtigungen.
11. Katalog/Suche, damit Angebote auffindbar sind.

**P3 – Betrieb und Wachstum**
12. Skalierung: Snapshots, Teilladen statt Volllast je Anfrage; Lasttest mit Ergebnissen.
13. Moderation/Betrugsabwehr, Red-Team; Ratenlimits und Zugriffsschutz für öffentliche Endpunkte.
14. Rechtlicher und organisatorischer Rahmen (**UNGEKLÄRT**, Kap. 10).

---

## 9. Konkreter Entwicklungsplan

Reihenfolge nach Abhängigkeit. Keine Termine und keine Aufwandsschätzungen, weil die Quellen dafür keine Grundlage liefern.

**Phase 0 – Konsolidierung** (Voraussetzung für alles)
- 0.1 Zielarchitektur entscheiden: serverlos (Vercel + Supabase) oder eigener Server (`ops/`)? *Abhängig von Antwort auf Kap. 10, Frage 1.*
- 0.2 Drafts #17/#18/#19 prüfen, zusammenführen, `master` deploybar machen (Output-Verzeichnis/`vercel.json`), Production-Variablen getrennt setzen.
- 0.3 Migrationshistorie angleichen; Test-/Prod-Projekt trennen; Notion-Archiv aus dem Ledger-Projekt herauslösen oder absichern.
- 0.4 Dokumente korrigieren (Widersprüche aus Kap. 7, Nr. 11).

**Phase 1 – Nachweisbarkeit** (nach 0.2/0.3)
- 1.1 Verifier-Lauf auf den DB-Ledgern; Datenstand 479/74/2 klären.
- 1.2 CI erweitern: Postgres-Tests verpflichtend, Smoke-Workflow, UI-Ende-zu-Ende.
- 1.3 Backup-/Restore-Probe, Relay-Schlüssel-Verwahrung.

**Phase 2 – Sicherheit** (parallel zu 1, vor Pilot zwingend)
- 2.1 Externes Review; Befunde nachziehen.
- 2.2 Zugriffsschutz für Previews/öffentliche Endpunkte; RLS-/Rechtekonzept für `public`.
- 2.3 Entscheidung zu Mehrfach-Relay/Checkpoints (Gossip) oder bewusst akzeptiertem Single-Relay-Risiko.

**Phase 3 – Produktfunktionen** (nach 1; teils parallel)
- 3.1 Schlüssel-Lebenszyklus (Rotation, Wiederherstellung) in der UI, Vereinheitlichung der Schlüsselverwaltung.
- 3.2 Streit-/Jury-Pfade vollständig in der UI; Fristen-Mechanik (Auto-Accept, Expiry) beobachtbar machen.
- 3.3 Onboarding/Einladung, Ausgabeprozess, Benachrichtigungen, Katalog/Suche.

**Phase 4 – Skalierung** (nach 1; vor größerer Nutzerzahl)
- 4.1 Snapshots/Teilladen; 4.2 Lasttest mit dokumentierten Ergebnissen.

**Phase 5 – Begrenzter Pilot** (nach 2 und 3.1–3.2)
- Wenige bekannte Nutzer, ausschließlich Testwährung, Beobachtung und Auswertung; erst danach Entscheidung über echte Nutzung.

---

## 10. Offene Fragen an die Projektverantwortlichen

Diese Fragen sind aus den Quellen nicht beantwortbar. Zu den Fragen 1 bis 5, 7 bis 9, 11 und 13 haben die Projektverantwortlichen am 2026-11-30 Angaben gemacht [Q37]. Diese Angaben sind **nicht unabhängig geprüft** und stehen unter „Angabe“. Was sie nicht beantworten, bleibt als offener Rest stehen.

1. **Zielarchitektur:** Soll SkillX serverlos (Vercel + Supabase) oder auf einem eigenen Server (`ops/`) laufen? Welcher der vier Branches gilt als Referenz?
   - **Angabe [Q37]:** Vercel plus Supabase.
   - **Offener Rest:** Welcher Branch bzw. PR (#17, #18, #19) als Referenz zusammengeführt wird. **UNGEKLÄRT.**
2. **Zweck und Teilnehmer der Tests:** Wer hat die Einträge in `skillx_c8_runtime` (457) und `skillx_c8_14d_test` (479) erzeugt? Hat der 14-Tage-Partnertest stattgefunden, mit wem, mit welchem Ergebnis? Warum 479/74/2 statt 461/48/1?
   - **Angabe [Q37]:** Die Einträge wurden über die SkillX-Testumgebung und deren Relay mit Testschlüsseln erzeugt; für keinen der 479 Einträge lässt sich aus den Daten eine einzelne Person als Urheber zuordnen. Die Einträge 457–479 gehören zum dokumentierten C8-Jurytest. Belegt sei nur der gezielte C8-Streitfall- und Jurytest, **nicht** ein vollständiger 14-tägiger Testlauf mit dem Partner.
   - **Offener Rest:** Das Runbook sieht für den Jurytest nur 4 Einträge über 457 hinaus vor (Ziel 461) [Q23]; vorhanden sind 22 (479). Auch 74 angelegte Deals und 2 Streitfälle sind damit nicht erklärt. **UNGEKLÄRT.**
3. **Herkunft des Test-Guthabens:** Wie kam die Währung auf die sechs Testkonten (Genesis, `CurrencyIssued`)? Wer hält die Policy-/Treasury-Schlüssel (2-von-3)?
   - **Angabe [Q37]:** Das Test-Guthaben stammt aus der Genesis-Konfiguration der Testumgebung; vorgesehen sind 100.000 Treasury-Credits und 1.000 Credits je Testkonto; es handelt sich nicht um echtes Geld. Wer die 2-von-3-Schlüssel besitzt, ist bisher nicht belegt; die Projektverantwortlichen vermuten, dass ihre drei Multisig-Dateien die Schlüssel sein könnten.
   - **Offener Rest:** Die Beträge wurden hier nicht gegen die aktive `genesis.json` oder die Ledger-Daten abgeglichen. Die Zuordnung der Schlüssel lässt sich prüfen, indem die Public Keys der drei Dateien mit `multisigMembers` in der aktiven `genesis.json` verglichen werden. **UNGEKLÄRT**, bis dieser Abgleich erfolgt ist. In den Test-Ledgern wurde kein `CurrencyIssued`-Ereignis gefunden (Kap. 4), was zu einer Ausgabe über die Genesis passt, sie aber nicht beweist. Die drei öffentlichen Multisig-Schlüssel der aktiven Genesis stehen jetzt in Kap. 11 (A5) als Fingerabdrücke; mit ihnen kann der Abgleich der drei Dateien erfolgen. Die Werte `treasury` und `grants` der Genesis waren in der Vercel-Antwort gekürzt und wurden nicht gesehen.
4. **Relay-Schlüssel:** Wo und wie ist er gesichert? Gibt es ein Verfahren bei Verlust/Kompromittierung?
   - **Angabe [Q37]:** Der Schlüssel ist als geheime Umgebungsvariable `SKILLX_RELAY_PRIVATE_KEY` im Vercel-Projekt `skillx-web` hinterlegt und gilt nur für Preview-Deployments, nicht für Production. Das deckt sich mit der Vercel-Abfrage (Variable vorhanden, sensibel, Scope „preview“, [Q31]).
   - **Offener Rest:** Ob es eine Sicherung außerhalb von Vercel gibt und wie bei Verlust oder Kompromittierung verfahren wird, ist nicht beantwortet. **UNGEKLÄRT.**
5. **Datenbank:** Warum weicht die Migrationsversion `…165307` (DB) von `…165042` (Repo) ab? Wurde direkt in der DB gearbeitet? Sind Supabase-Backups/PITR aktiv?
   - **Angabe [Q37]:** Das Projekt läuft auf dem Free-Plan, der keine zugesicherten automatischen täglichen Backups enthält. Ob derzeit einzelne Snapshots existieren, sei nicht geprüft.
   - **Offener Rest:** Der Plan wurde hier nicht abgefragt. Die Frage nach der Migrationsversion und danach, ob direkt in der DB gearbeitet wurde, ist unbeantwortet. **UNGEKLÄRT.**
6. **Notion-Archiv:** Soll das interne Archiv (`skillx`, `public.notion_*`) im selben Projekt bleiben? Wer darf es sehen?
7. **Produktivbetrieb:** Gibt es einen Plan für Production-Variablen, Domain und Zugriffsschutz? Welcher Vercel-Plan ist vorgesehen (Hobby-Limits)?
   - **Angabe [Q37]:** Vercel-Plan Hobby; der Rest ist noch nicht festgelegt.
   - **Offener Rest:** Production-Variablen, Domain und Zugriffsschutz. **UNGEKLÄRT.** Entscheidungshilfe: `NOCH-OFFEN.md`.
8. **Recht und Währung:** Ist die interne Währung rechtlich eingeordnet (kein Zahlungsmittel, kein E-Geld)? Wer ist Betreiber und Verantwortlicher (Datenschutz, AGB, Moderation)?
   - **Angabe [Q37]:** Rechtlich ist das noch nicht vollständig geregelt.
   - **Offener Rest:** Was geregelt ist und was fehlt, wurde nicht genannt. **UNGEKLÄRT.**
9. **Zielgruppe und Einstieg:** Wer sind die ersten Nutzer, wie kommen sie ins System (Einladung/Genesis), und wer gibt Währung aus?
   - **Angabe [Q37]:** Noch nicht festgelegt. Entscheidungshilfe: `NOCH-OFFEN.md`.
10. **Schlüsselverwaltung:** Soll das Paket `keystore` in die Web-UI integriert oder der Browser-Vault beibehalten werden? Ist ein getrennter Wiederherstellungsschlüssel für Tester vorgesehen?
11. **Kreishandel-Listener und Report-Receiver:** Wofür werden sie eingesetzt, wer betreibt sie?
   - **Angabe [Q37]:** „Weiß ich nicht."
   - **Aus dem Repository [Q42]:** `skill-exchange-ledger/CONTRIBUTORS.md` nennt einen Partner „supreme" (GitHub `vasanthshettihallirajesh-netizen`) als Autor des Listeners und des Report-Receivers (PR #4, gemergt am 2026-10-31). Der Listener erkennt zirkuläre Transfers; der Receiver nimmt Berichte außerhalb des Ledgers entgegen. Ob und von wem beides betrieben wird: **UNGEKLÄRT.**
12. **Offene Protokollentscheidungen** (Kap. 7, Nr. 13): Welche Annahmen sind endgültig, welche sollen vor einer Freigabe überprüft werden?
13. **Zusätzliche Mitwirkende:** `CONTRIBUTORS.md` und „partner contributor acknowledgements" (letzter `master`-Commit) – Wer sind die Partner, und wie sind Rechte/Verantwortung geregelt?
   - **Angabe [Q37]:** Es gibt einen Partner; er steht in `CONTRIBUTORS.md`.
   - **Aus dem Repository [Q42]:** Der Partner ist „supreme". Die Datei sagt selbst, dass die Nennung keine Urheber- oder Nutzungsrechte regelt und keine separate Vereinbarung ersetzt. Ob es eine Vereinbarung gibt: **UNGEKLÄRT** (gehört zur rechtlichen Klärung, Frage 8). Der Datei zufolge stand der separate Zwei-Parteien-Partnertest laut „Project Hub" am 2026-11-09 noch aus.
14. **Veraltete PRs** (#1, #3, #12) und Branches: schließen oder weiterführen?

---

## 11. Standorte, Schlüssel und Sicherheitsstatus (Ergänzung vom 2026-11-30)

Dieses Kapitel beantwortet: **Wo liegt was, wer kommt heran, und ist der Ort angemessen?** Es enthält ausdrücklich **keine** privaten Schlüssel, Passwörter, Tokens oder Secret-Werte. Von öffentlichen Schlüsseln stehen nur die ersten 12 Zeichen des Schlüsselkörpers (nach dem festen Präfix `MCowBQYDK2VwAyEA`) als **Fingerabdruck**; damit lassen sich Dateien und Genesis vergleichen, ohne den ganzen Schlüssel abzudrucken.

### 11.1 Wie sicher sind die Ortsangaben? (nachgewiesen vs. vermutet)

| Stufe | Bedeutung | Beispiele |
|---|---|---|
| **Nachgewiesen** | Ich habe es in GitHub, Vercel oder Supabase selbst gesehen | Vercel-Variablennamen und -Scopes, Supabase-Tabellen, Skripte im Repository |
| **Im Code/Anleitung vorgesehen** | Ein Skript oder eine Anleitung erwartet die Datei an einem Ort; ob sie dort liegt, ist nicht gesehen | `relay.key`, `multisig-keys.json`, `genesis.json` |
| **Vermutet** | Schluss aus Indizien, keine direkte Sicht | „liegt auf Ihrem Windows-Rechner" (die Anleitung `SMOKETEST.md` nutzt PowerShell-Befehle) |
| **Nicht prüfbar** | Kein Zugriff | Ihr lokaler Rechner (diese Sitzung ist nicht mit ihm verbunden), GitHub-Actions-Secrets (Proxy sperrt den Pfad), Supabase-Dashboard-Einstellungen |

**Wichtig:** Alle Dateien, die nur lokal liegen können, kann ich **nicht** auf Existenz oder Inhalt prüfen. Das steht jeweils so da. Wie Sie selbst nachsehen, steht in 11.4 und in [`NOCH-OFFEN.md`](NOCH-OFFEN.md).

**Was ich im Repository geprüft habe (BELEGT).** Alle 179 Commits aller Branches (vollständige Historie, nach dem Aufheben des flachen Klons) wurden nach den Dateinamen `relay.key`, `b-key.json`, `genesis.json`, `genesis-config.json`, `skillx-vault.json`, `extra-keys.json`, `multisig-keys.json` und `.env` sowie nach Mustern für private Schlüssel (Ed25519-PKCS8, PEM), Supabase-Secret-Keys, JWTs und GitHub-/Vercel-Tokens durchsucht. **Es gab keine Datei- und keine Musterfunde.** Der einzige Treffer ist ein Code-Kommentar (`supabase-rpc.ts`, „Supabase sb_secret_... key"). Das Wurzel-`.gitignore` schließt die genannten Dateinamen aus [Q38]. Grenze: Die Suche erkennt nur die genannten Muster, keine beliebig anders kodierten Geheimnisse.

### 11.2 Bestandteile im Einzelnen

Legende der Spalte **Art**: 🔑 privater Schlüssel, 🔒 Geheimnis/Zugangsdaten, 🔓 öffentlich. **Existiert?**: „ja" = gesehen; „vorgesehen" = nur Code/Anleitung; „unklar" = nicht prüfbar.

#### A. Schlüssel und Genesis

| # | Bestandteil | Name / Pfad | Plattform | Zweck | Art | Zugriff (belegbar) | Angemessen? | Existiert? | Label |
|---|---|---|---|---|---|---|---|---|---|
| A1 | **Relay-Privatschlüssel (Cloud)** | Variable `SKILLX_RELAY_PRIVATE_KEY` (Typ „sensitive", Scope Preview, **nicht** an einen Branch gebunden) | Vercel-Projekt `skillx-web` | Signiert die Quittungen der Preview-Relays | 🔑 | Vercel-Team (1 Mitglied, Rolle OWNER); Build und Laufzeit **jedes** Preview-Deployments aller Branches | **Teilweise.** Wert ist nicht auslesbar (gut). Aber: gilt für jeden Branch-Preview, und es ist die einzige belegte Kopie | ja | **BELEGT** (Name, Typ, Scope); Inhalt nicht geprüft |
| A2 | **Relay-Privatschlüssel (lokal)** | `relay.key` – laut Anleitung erzeugt mit `admin-cli keygen --out relay.key` im Ordner `skill-exchange-ledger`; im Docker-Betrieb `ops/secrets/relay.key` | lokaler Rechner / Server | Quelle des Schlüssels; Verlust = Kette nicht fortsetzbar [Q17] | 🔑 | nicht prüfbar | unklar | **vorgesehen** | **UNGEKLÄRT** (ob Datei existiert und ob sie die Quelle des Vercel-Werts ist) |
| A3 | **Relay-Schlüssel-Identität in den Daten** | `receipt.keyId` in `ledger_entries` | Supabase | Zeigt, welcher Relay-Schlüssel jede Quittung signiert hat | 🔓 | `service_role`, Projektinhaber | ok | ja | **BELEGT**: `skillx_c8_runtime` (457) und `skillx_c8_14d_test` (479) tragen dieselbe Key-ID `63fc5c05…`; `skillx_runtime` (1 Eintrag, 2026-11-07) trägt eine **andere** `c5c636fb…`. Ob `63fc5c05…` zum Fingerabdruck `oGokUzOPTvWn…` gehört, wurde nicht nachgerechnet (**TEILWEISE BELEGT**). Wo der frühere Schlüssel `c5c636fb…` liegt: **UNGEKLÄRT** |
| A4 | **Relay-Öffentlicher Schlüssel** | `relayPublicKey` in der Genesis, im Runbook [Q23] | Vercel, GitHub | Pinnt den Relay für Clients | 🔓 | öffentlich | ok | ja | **BELEGT** – Fingerabdruck `oGokUzOPTvWn…`, in Runbook und Vercel-Genesis identisch |
| A5 | **Multisig 2-von-3, öffentliche Schlüssel** | Feld `multisig.members` in `SKILLX_GENESIS_JSON` (beide Varianten) | Vercel | Prüfen Policy-/Ausgabe-/Treasury-Freigaben | 🔓 | Vercel-Team | ok | ja | **BELEGT** – drei Schlüssel, in **beiden** Genesis identisch: `7L+4bMTdAZ5l…`, `ebsfvQ4RoXiC…`, `350i/xTWRT/H…`; Schwelle 2 |
| A6 | **Multisig, private Schlüssel** | `multisig-keys.json` im Ordner `skill-exchange-ledger` (von `make-tester-genesis.mjs` erzeugt, wenn `--members` fehlt; Skript nennt sie „test secrets, never commit") | lokaler Rechner | Freigabe von Ausgabe/Treasury/Policy | 🔑 | nicht prüfbar | Für Tests vertretbar, für Echtbetrieb **nicht** (Klartext-JSON im Arbeitsordner, drei Schlüssel beieinander) | **vorgesehen**; nicht in GitHub, Vercel, Supabase gefunden (Historiensuche, Variablenliste) | **UNGEKLÄRT**. Sie nennen „drei Multisig-Dateien": Ob deren Public Keys den Fingerabdrücken A5 entsprechen, ist offen. Abgleich in `NOCH-OFFEN.md` |
| A7 | **Genesis, aktiv (14-Tage-Test)** | `SKILLX_GENESIS_JSON` + `SKILLX_GENESIS_SHA256`, nur Branch `feat/c8-14d-serverless-test`; Policy `c8-fresh-20261122-14d`; SHA-256 `6980d098…a4e4`; Vote-Fenster 14 Tage | Vercel (Preview) | Startzustand und Regeln des Test-Ledgers | 🔓 (enthält nur öffentliche Schlüssel) | Vercel-Team | ok | ja | **BELEGT**: Hash in Vercel = Runbook [Q23] = Skript-Pin (`EXPECTED_GENESIS_SHA256`) |
| A8 | **Genesis, aktiv (alle übrigen Previews)** | `SKILLX_GENESIS_JSON` + `SKILLX_GENESIS_SHA256` **ohne** Branchbindung; Policy `c8-fresh-20261115`; SHA-256 `f6f0cc2f…c54e`; Vote-Fenster 3 Tage | Vercel (Preview) | Startzustand des Ledgers `skillx_c8_runtime` (457 Einträge) | 🔓 | Vercel-Team | ok | ja | **TEILWEISE BELEGT**: Zuordnung zum Ledger `skillx_c8_runtime` ist ein Schluss aus Profil (`default`) und Policy-Name. Stimmen JSON und Hash überein? Nicht nachgerechnet (Wert in der API gekürzt) |
| A9 | **Genesis-Dateien lokal** | `genesis.json`, `genesis-config.json` (Ordner `skill-exchange-ledger`), `genesis-14d.json` (Operator-Ordner `SkillX-C8-Fresh-Test`), `ops/secrets/genesis.json` | lokaler Rechner / Server | Identität der Kette; „darf nach Benutzung nie ersetzt werden" [Q17] | 🔓 | nicht prüfbar | ok, wenn gesichert | **vorgesehen** (nicht im Repo, `.gitignore`) | **UNGEKLÄRT**. Die Vercel-Variablen enthalten eine Kopie der öffentlichen Inhalte; sie wären daraus rekonstruierbar (im Vercel-Dashboard, nicht über meine API-Sicht, weil gekürzt) |
| A10 | **Testkonten, öffentliche Schlüssel** | `genesisAccounts` in der Genesis: 6 Konten | Vercel | Startkonten | 🔓 | Vercel-Team | ok | ja | **BELEGT**: Fingerabdrücke `9Qk4cMXjCcm1…`, `Dc6jmB1HYDff…` (zugleich **Inviter** und **Checker**), `WxwJomV+Tq57…`, `e2WUGT/husnT…`, `iQn5OBU/ZfSI…`, `u+QnjNeKiEus…`. Passt zu 6 verschiedenen Signern in beiden Test-Ledgern |
| A11 | **Testkonten, private Schlüssel** | `extra-keys.json` (4 Identitäten, Ordner `skill-exchange-ledger`; SHA-256 im Skript gepinnt), `inviter.key` (Operator-Ordner), `b-key.json` (Smoke-Konto B) | lokaler Rechner | Signieren der Test-Events | 🔑 | nicht prüfbar | wie A6 | **vorgesehen**; Skripte laufen nur, wenn Dateien dort liegen (Prüfsumme) – die Ledger-Einträge vom 2026-11-26/27/29 sprechen dafür, dass sie zu diesen Zeitpunkten vorhanden waren (*Schluss*) | **UNGEKLÄRT** (aktueller Verbleib) |
| A12 | **Juror-/Nutzer-Vaults** | Im Browser: `localStorage` (`skillx-web/src/browser-ports.ts`); Export-Datei `skillx-vault.json` (Download-Ordner des Browsers); Passwort beim Nutzer | Browser / lokaler Rechner | Verschlüsselter Konto-Schlüssel (PBKDF2 + AES-GCM) | 🔑 (verschlüsselt) + 🔒 (Passwort) | nur Browserprofil bzw. Dateibesitzer | ok für Test, kein Backup-Konzept | vorgesehen | **UNGEKLÄRT**. Der Juror-1-Vault liegt laut Runbook auf der Festplatte des Operators [Q23] |
| A13 | **Wiederherstellungsschlüssel** | im Tester-Setup **gleich** dem Kontoschlüssel [Q14] | – | Schlüssel-Wiederherstellung | 🔑 | – | **Nein** (kein getrennter Notfallschlüssel) | – | **BELEGT** (Doku) |
| A14 | **Supabase-Secret-Key (Service-Zugriff)** | Variable `SUPABASE_SECRET_KEY` (sensitive, Preview, ohne Branchbindung) | Vercel | Erlaubt dem Relay den Schreib-/Lesezugriff auf die Ledger-Funktionen | 🔒 | Vercel-Team; alle Preview-Builds | **Teilweise** (wie A1). Er lässt sich im Supabase-Dashboard neu erzeugen | ja | **BELEGT** (Name, Typ, Scope) |

#### B. Konfiguration, Relay- und Ledger-Daten

| # | Bestandteil | Name / Pfad | Plattform | Zweck | Art | Zugriff | Angemessen? | Existiert? | Label |
|---|---|---|---|---|---|---|---|---|---|
| B1 | Relay-Konfiguration (Code) | `skill-exchange-ledger/apps/relay/main.ts`, `.env.example` (Variablen `RELAY_MODE`, `GENESIS_FILE`, `GENESIS_SHA256`, `RELAY_KEY_FILE` …) [Q10] | GitHub | Betrieb als eigener Prozess | 🔓 (nur Vorlage) | öffentlich | ok | ja | **BELEGT** |
| B2 | Relay-Konfiguration (Cloud) | `SKILLX_ALLOWED_ORIGIN` (3×, je an einen Branch gebunden), `SKILLX_RELAY_RPC_PROFILE` (`c8-14d-test`, nur Branch `feat/c8-14d-serverless-test`), `SUPABASE_URL` (Projekt `ppfimytabiidxlklfcah`, ohne Branchbindung) | Vercel | Herkunftsprüfung (CORS), Profil-Wahl, Datenbank-Adresse | 🔓 | Vercel-Team | ok | ja | **BELEGT** |
| B3 | Echte `.env`-Dateien | `.env`, `ops/.env` | lokaler Rechner / Server | Betriebswerte inkl. `POSTGRES_PASSWORD` im Docker-Setup | 🔒 | nicht prüfbar | unklar | vorgesehen (`.gitignore`) | **UNGEKLÄRT** |
| B4 | Ledger `skillx_runtime` | `skillx_runtime.ledger_entries` (1 Eintrag, 2026-11-07), Mailbox-Tabellen | Supabase | Erste serverlose Probe | 🔓/🔒 | `service_role` (INSERT, SELECT), Projektinhaber | RLS an, keine Policies: ok; **keine Backups belegt** | ja | **BELEGT** |
| B5 | Ledger `skillx_c8_runtime` | `skillx_c8_runtime.ledger_entries` (457 Einträge, alle 2026-11-15 zwischen 09:38 und 09:39 UTC geschrieben) | Supabase | Test-Ledger C8 | 🔓 | wie B4 | wie B4 | ja | **BELEGT** |
| B6 | Ledger `skillx_c8_14d_test` | `skillx_c8_14d_test.ledger_entries` (479 Einträge, 2026-11-26 17:53 UTC bis 2026-11-29 13:26 UTC) | Supabase | Test-Ledger Jury | 🔓 | wie B4 | wie B4 | ja | **BELEGT** |
| B7 | Ratenbegrenzung und Schreibschutz | `rate_buckets`, `write_guard` je Schema | Supabase | Missbrauchsschutz, Serialisierung | 🔓 | wie B4 | ok | ja | **BELEGT** (Existenz); Inhalt nicht ausgewertet |
| B8 | Mailbox-Daten | Cloud: `skillx_runtime.mailbox_*`; lokal: `skillx-mailbox/data/` (`.gitignore`) | Supabase / lokal | Verschlüsselte Nachrichten | 🔒 (Ende-zu-Ende verschlüsselt) | wie B4 | ok | Cloud ja (2 Schlüssel, 2 Nachrichten); lokal unklar | **BELEGT** (Cloud) / **UNGEKLÄRT** (lokal) |
| B9 | Notion-Archiv | Schemas `skillx` (47 Dokumente, 12 Aufgaben, 23 Wissenseinträge, 4 Incidents) und `public.notion_*` | Supabase | Wissensarchiv der Projektverantwortlichen | 🔒 (intern) | `service_role`; `anon`/`authenticated` haben Tabellenrechte, aber RLS ohne Policy sperrt sie | **Teilweise** (siehe Kap. 7, Nr. 7) | ja | **BELEGT** |
| B10 | Policy-Dokumente | `SKILLX_POLICY_DOCUMENTS_JSON` (im Code vorgesehen), `skillx-web/POLICY_DOCUMENTS.md` | Vercel / GitHub | Versionierte Regeln, per Hash adressiert | 🔓 | – | ok | Variable **nicht** gefunden (Liste von 11 Einträgen enthält sie nicht) | **BELEGT** (Abwesenheit der Variable); Wirkung ohne sie nicht geprüft |

#### C. Plattformen

| # | Bestandteil | Fundstelle | Zugriff | Angemessen? | Label |
|---|---|---|---|---|---|
| C1 | **GitHub-Repository** | [`Lukasper42/Decentralized-Service-Exchange-System-v1`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1); **öffentlich**; Standardbranch `master` | Lesen: jeder. Schreiben: nicht prüfbar (Collaborator-Liste vom Proxy gesperrt) | **Teilweise**: `master` ist **nicht geschützt** (kein Branch-Protection, keine Rulesets); **Secret Scanning und Push Protection sind deaktiviert**; Dependabot-Sicherheitsupdates aus | **BELEGT** (Einstellungen über die Repository-API [Q39]) |
| C2 | GitHub-Actions-Secrets und -Variablen | Repository-Einstellungen | nicht prüfbar (API-Pfad gesperrt) | – | **UNGEKLÄRT**. Die Workflows auf `master` und im Branch `feat/c8-14d-serverless-test` verwenden **kein** `secrets.*`/`vars.*` (Suche) – die CI braucht offenbar keine Geheimnisse [Q18] |
| C3 | Branches | `master`, 18 weitere; relevant: `maintenance/complete-runtime`, `feat/c8-file-relay-mode`, `feat/serverless-supabase-runtime`, `feat/c8-14d-serverless-test`, `docs/project-overview` | wie C1 | – | **BELEGT** |
| C4 | **Vercel-Team und -Projekt** | Team `lukaspsenner12-1356`, Projekt `skillx-web`; [Umgebungsvariablen](https://vercel.com/lukaspsenner12-1356/skillx-web/settings/environment-variables) (Dashboard-Link, nicht aufgerufen) | **1 Mitglied** (Rolle OWNER, GitHub-Login `Lukasper42`) | ok für ein Ein-Personen-Projekt; keine zweite Person mit Zugang (Ausfallrisiko) | **BELEGT** [Q31, Q40] |
| C5 | Vercel-Deployments | 83 Deployments (2026-11-14 bis 2026-11-30): 1 Production (ERROR), übrige Previews | Vercel-Team; Previews sind **öffentlich erreichbar** (kein Passwort-/SSO-Schutz) | **Nein** für Echtbetrieb | **BELEGT** |
| C6 | **Supabase-Organisation und -Projekt** | Organisation „Lukasper42's Org", **Plan `free`**; Projekt „SkillX", Ref `ppfimytabiidxlklfcah`, `eu-central-1`; [Dashboard](https://supabase.com/dashboard/project/ppfimytabiidxlklfcah) (Link, nicht aufgerufen) | Mitglieder der Organisation: nicht prüfbar (keine Funktion dafür) | **Nein** für Echtbetrieb (Free-Plan) | **BELEGT** (Plan, Projekt) [Q41] |
| C7 | Supabase-Warnungen | 22× „RLS aktiviert, keine Policy" (Info), 1× Tabelle ohne Primärschlüssel (`skillx_runtime.mailbox_post_log`), 1× unbenutzter Index; Kategorien Sicherheit, Leistung, Gesundheit vollständig geprüft | – | – | **BELEGT** [Q41] |

#### D. Tests, Testdaten, Dokumentation

| # | Bestandteil | Fundstelle | Art | Label |
|---|---|---|---|---|
| D1 | Automatische Tests | 58 Dateien `*.test.ts` (z. B. `packages/*/src`, `skillx-web/src/tests`, `skillx-mailbox`) | 🔓 | **BELEGT** |
| D2 | Testschlüssel/Fixtures im Code | `skill-exchange-ledger/packages/testing/src/keystore-fixtures.ts` (Testvektoren, keine produktiven Schlüssel) | 🔓 | **BELEGT** (Existenz); die Fixtures wurden nicht auf Schlüsseleigenschaften geprüft |
| D3 | Manuelle Test- und Betriebsskripte | `tools/manual/make-genesis.mjs`, `make-tester-genesis.mjs`, `deal-test.mjs`, `jury-test.mjs`; `tools/smoke`, `tools/load`; im Branch `feat/c8-14d-serverless-test`: `scripts/c8-fresh-jury-test-14d.mjs` | 🔓 (Skripte); sie **erzeugen/lesen** Geheimnisse lokal | **BELEGT** |
| D4 | Testdaten | Die drei Ledger in Supabase (B4–B6) | 🔓 | **BELEGT** |
| D5 | Dokumentation | `docs/`, `skill-exchange-ledger/docs/`, `README`-Dateien, `CONTRIBUTORS.md`, Runbook [Q23] | 🔓 | **BELEGT** |

#### E. Backups

| # | Bestandteil | Stand | Label |
|---|---|---|---|
| E1 | **Supabase-Datenbank-Backups** | Plan ist `free`; laut Ihrer Angabe ohne zugesicherte Tagesbackups [Q37]. Ob einzelne Snapshots existieren und ob der Dienst Sicherungen vorhält, ist über meine Werkzeuge **nicht abfragbar**. Nachsehen: Supabase-Dashboard → Database → Backups | **UNGEKLÄRT** |
| E2 | Ledger-Sicherung im Datenmodell | Das Ledger ist in der Datenbank nur anfügbar (Trigger), ersetzt aber **kein** Backup (kein Schutz gegen Projektverlust oder `TRUNCATE`) | **BELEGT** (Trigger) / Schluss (Aussage zu Backup) |
| E3 | Backup-Skript `ops/backup.sh` | Sichert PostgreSQL (`pg_dump`), `relay.key` + `genesis.json` (unverschlüsselt, außer `BACKUP_GPG_RECIPIENT` ist gesetzt) und Mailbox-Datei nach `ops/backups/` im Docker-Betrieb. Dieser Betrieb ist **nirgends belegt** | **BELEGT** (Skript); Nutzung **UNGEKLÄRT** |
| E4 | Lokale Sicherungskopien von Schlüsseln und Genesis | Keine Hinweise | **UNGEKLÄRT** |
| E5 | Code | Die öffentliche GitHub-Kopie; Klone bei allen, die das Repository geklont haben (nicht prüfbar) | **BELEGT** (öffentliches Repo) |

### 11.3 Antworten auf die gezielten Prüffragen

| Frage | Antwort | Label |
|---|---|---|
| **Wo liegen die drei 2-von-3-Multisig-Schlüssel tatsächlich?** | **Öffentliche Teile**: in den beiden Genesis-Varianten in Vercel (A5). **Private Teile**: in keiner der drei Plattformen gefunden. Vorgesehener Ort ist die lokale Datei `multisig-keys.json` (A6). Ihre Angabe, drei Dateien zu besitzen, passt dazu, ist aber nicht abgeglichen | **UNGEKLÄRT** (privat) / **BELEGT** (öffentlich) |
| **Wo liegt der private Relay-Schlüssel?** | Belegt: als sensible Variable in Vercel (Preview, alle Branches). Vermutet: zusätzlich als lokale Datei `relay.key`. Einen Vercel-Wert kann man nach dem Anlegen nicht mehr auslesen; sollte die lokale Datei fehlen, gibt es keine belegte zweite Kopie | **BELEGT** (Vercel) / **UNGEKLÄRT** (lokal, Backup) |
| **Welche Schlüssel gehören zu Test-, welche zu anderen Umgebungen?** | Es gibt nur Testumgebungen. **Ein** Relay-Schlüssel (Key-ID `63fc5c05…`) signiert beide Test-Ledger `skillx_c8_runtime` und `skillx_c8_14d_test`; `skillx_runtime` wurde mit einem **anderen** Schlüssel (`c5c636fb…`) signiert. Die Multisig-Mitglieder und die Startkonten sind in beiden Genesis gleich. Echte/Produktionsschlüssel: keine belegt | **BELEGT** |
| **Welche Genesis ist tatsächlich aktiv?** | Für Previews des Branches `feat/c8-14d-serverless-test`: Policy `c8-fresh-20261122-14d`, SHA `6980d098…a4e4` (14-Tage-Test). Für alle anderen Preview-Branches: Policy `c8-fresh-20261115`, SHA `f6f0cc2f…c54e`. Production: keine, weil dort keine Variablen existieren. Weil Schreibzugriffe am 2026-11-29 13:26 UTC im 14-Tage-Ledger erfolgreich waren und der Relay seine Genesis beim Start gegen den SHA-Pin prüft [Q26], ist die Übereinstimmung von Pin und Inhalt wahrscheinlich (*Schluss*, nicht nachgerechnet) | **BELEGT** (Variablen) / **TEILWEISE BELEGT** (Übereinstimmung) |
| **Welche Datenbank ist für welche Umgebung zuständig?** | Alle Previews nutzen dasselbe Supabase-Projekt `ppfimytabiidxlklfcah`. Profil `default` → Schema `skillx_c8_runtime`; Profil `c8-14d-test` (nur Branch `feat/c8-14d-serverless-test`) → Schema `skillx_c8_14d_test`. `skillx_runtime` gehört zu einer früheren Stufe. **Keine Produktionsdatenbank** | **BELEGT** (Profil, Schemas) |
| **Sind Backups aktiv, und was wird gesichert?** | Nicht feststellbar. Free-Plan (belegt); damit laut Ihrer Angabe keine zugesicherten Backups | **UNGEKLÄRT** |
| **Was könnte nur lokal vorhanden und nicht zentral gesichert sein?** | `relay.key`, `multisig-keys.json`, `extra-keys.json`, `inviter.key`, `b-key.json`, Juror-Vaults samt Passwörtern, `genesis.json`/`genesis-14d.json`/`genesis-config.json`, echte `.env`-Dateien (siehe 11.4) | **UNGEKLÄRT** (nur vermutet, nicht geprüft) |

### 11.4 Was nur lokal liegen könnte und wie Sie es prüfen

| Datei (Namensvorgabe im Code) | Vermuteter Ort | Wenn sie fehlt | Prüfung durch Sie |
|---|---|---|---|
| `relay.key` | Ordner `skill-exchange-ledger` auf Ihrem Rechner; **oder** nur im Vercel-Wert | Der Relay-Schlüssel ist nicht wiederherstellbar; neue Schlüssel bedeuten eine **neue Kette** (neue Genesis, neues Ledger) | Datei suchen; ihren **öffentlichen** Teil ableiten (`admin-cli` zeigt `public_key=`) und mit `oGokUzOPTvWn…` vergleichen. Den privaten Inhalt **nie** weitergeben |
| `multisig-keys.json` | `skill-exchange-ledger` | Keine Freigaben für Policy/Ausgabe/Treasury mehr in dieser Genesis | Public Keys der Datei mit A5 vergleichen (nur die ersten 12 Zeichen nach `MCowBQYDK2VwAyEA`) |
| `extra-keys.json`, `inviter.key`, `b-key.json` | `skill-exchange-ledger`, Operator-Ordner `SkillX-C8-Fresh-Test` | Testkonten nicht mehr bedienbar | Dateien suchen; Fingerabdrücke mit A10 vergleichen. Skripte prüfen `extra-keys.json` per SHA-256 |
| `genesis.json`, `genesis-14d.json`, `genesis-config.json` | s. o. | Rekonstruierbar aus der Vercel-Variable `SKILLX_GENESIS_JSON` (Dashboard) | SHA-256 der Datei berechnen und mit `6980d098…a4e4` (14-Tage-Test) bzw. `f6f0cc2f…c54e` vergleichen |
| Vault-Exporte `skillx-vault.json` + Passwörter | Download-Ordner, Passwort-Verwaltung | Konto verloren (kein getrennter Wiederherstellungsschlüssel im Tester-Setup) | Datei suchen; Passwort aus dem Passwort-Manager prüfen |
| `.env`, `ops/.env` | Rechner/Server | Betriebswerte neu setzen | Datei suchen |

### 11.5 Sicherheitsstatus in einem Blick

| Bereich | Status | Kurzbegründung |
|---|---|---|
| Schlüssel im Repository | **Unbedenklich (nach Suche)** | Keine Schlüsseldateien, keine Muster in 179 Commits [11.1] |
| Relay-Schlüssel in Vercel | **Verbesserungsbedürftig** | Sensibel gespeichert, aber für **jeden** Preview-Branch sichtbar für Build/Laufzeit; Preview-Deployments sind öffentlich erreichbar; Repository ohne Secret-Scanning und ohne Branch-Schutz |
| Multisig-/Testschlüssel | **Unklar** | Nur lokal vorgesehen, Klartext-JSON, Verbleib unbestätigt |
| Datenbank-Rechte | **Überwiegend gut, ein Zusatzrisiko** | Ledger nur über `service_role`, RLS an; Notion-Tabellen mit Tabellenrechten für `anon`/`authenticated` (Kap. 7, Nr. 7) |
| Backups | **Nicht belegt** | Free-Plan, keine Sicht auf Snapshots; kein lokales Backup-Konzept belegt |
| Zugriffskreis | **Einzelperson** | Vercel-Team 1 Mitglied; Supabase-Mitglieder und GitHub-Collaborators nicht prüfbar |
| Produktionsreife | **Nein** | Keine Produktionsumgebung, Test-Ledger, öffentliche Previews |


## Anhang A – Quellenverzeichnis

Permalinks beziehen sich auf `master` @ `ed61367ac17d53e9de56d582c1cfe631661aa4b3`, sofern nicht anders angegeben. Basis: `https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1`.

| ID | Quelle |
|---|---|
| Q01 | [`README.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/README.md), `package.json` (Skripte `build`/`test`/`smoke`) |
| Q02 | [`skill-exchange-ledger/README.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/README.md) |
| Q03 | [`skill-exchange-ledger/docs/protocol-v1.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/docs/protocol-v1.md) |
| Q04 | [`skill-exchange-ledger/docs/architecture.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/docs/architecture.md) |
| Q05 | [`skill-exchange-ledger/docs/relay-spec.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/docs/relay-spec.md) |
| Q06 | [`skill-exchange-ledger/docs/threat-model.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/docs/threat-model.md) |
| Q07 | [`skill-exchange-ledger/docs/open-questions.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/docs/open-questions.md) |
| Q08 | [`packages/relay/src/projection.ts`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/packages/relay/src/projection.ts) |
| Q09 | [`packages/relay/src/http.ts`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/packages/relay/src/http.ts) |
| Q10 | [`apps/relay/main.ts`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/apps/relay/main.ts) |
| Q11 | [`packages/domain/src/protocol.ts`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/packages/domain/src/protocol.ts) |
| Q12 | [`skillx-web/README.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skillx-web/README.md) |
| Q13 | [`skillx-web/SMOKETEST.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skillx-web/SMOKETEST.md) |
| Q14 | [`skillx-web/TESTER-GUIDE.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skillx-web/TESTER-GUIDE.md) |
| Q15 | [`skillx-web/src/actions.ts`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skillx-web/src/actions.ts) |
| Q16 | [`skillx-mailbox/README.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skillx-mailbox/README.md) |
| Q17 | [`ops/README.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/ops/README.md) |
| Q18 | [`.github/workflows/ci.yml`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/.github/workflows/ci.yml) |
| Q19 | [CI-Lauf 42662541475](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/actions/runs/42662541475) (push auf `master`, `ed61367`, 2026-11-09, Logs heruntergeladen und ausgewertet) |
| Q20 | [PR #17](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/pull/17) (Draft, `maintenance/complete-runtime` @ `7e52d5a`) |
| Q21 | [PR #18](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/pull/18) (Draft, `feat/c8-file-relay-mode` @ `002181c`) |
| Q22 | [PR #19](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/pull/19) (Draft, `feat/c8-14d-serverless-test` @ `d07c355`) |
| Q23 | [`docs/skillx-c8-14d-cloud-test.md` @ d07c355](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/d07c3553cc2c481ee55ec8b9a435a5fb68797d33/docs/skillx-c8-14d-cloud-test.md); [`skillx-web/POLICY_DOCUMENTS.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/d07c3553cc2c481ee55ec8b9a435a5fb68797d33/skillx-web/POLICY_DOCUMENTS.md) |
| Q24 | [`docs/serverless-runtime-plan.md` @ d07c355](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/d07c3553cc2c481ee55ec8b9a435a5fb68797d33/docs/serverless-runtime-plan.md) |
| Q25 | [`skillx-web/vercel.json` @ d07c355](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/d07c3553cc2c481ee55ec8b9a435a5fb68797d33/skillx-web/vercel.json) |
| Q26 | [`skillx-web/api/relay/[...path].ts` @ d07c355](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/d07c3553cc2c481ee55ec8b9a435a5fb68797d33/skillx-web/api/relay/%5B...path%5D.ts) |
| Q27 | [`supabase/migrations/` @ d07c355](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/tree/d07c3553cc2c481ee55ec8b9a435a5fb68797d33/supabase/migrations) |
| Q28 | [`.github/workflows/security-baseline.yml` @ d07c355](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/d07c3553cc2c481ee55ec8b9a435a5fb68797d33/.github/workflows/security-baseline.yml) |
| Q29 | Vercel-Deployment `dpl_AbT4KgvtxBXJbXo2Y2hKBpWZL47y` (Production, `master`, ERROR): <https://vercel.com/lukaspsenner12-1356/skillx-web/AbT4KgvtxBXJbXo2Y2hKBpWZL47y> (abgefragt 2026-11-29; Build-Ereignisse gelesen) |
| Q30 | Vercel-Deployment `dpl_G8FPHiT3JLRduubFSs8jtB2A98Si` (Preview, `feat/c8-14d-serverless-test` @ `d07c355`, READY): <https://vercel.com/lukaspsenner12-1356/skillx-web/G8FPHiT3JLRduubFSs8jtB2A98Si> |
| Q31 | Vercel-Projekt `skillx-web` (`prj_PNy2eIgfhl8O4PjLDC7BtoHPUve5`): Projektobjekt, Domainliste, Deployment-Liste (81), Laufzeitfehler (7 Tage), Umgebungsvariablen (nur Namen/Scopes), alles abgefragt 2026-11-29 |
| Q32 | Supabase-Projekt `ppfimytabiidxlklfcah`: Projekt-/Migrations-/Tabellen-/Extension-Listen, `SELECT`-Abfragen (`pg_proc`, `pg_trigger`, `pg_policies`, `pg_indexes`, Rechte, Zeilenzahlen, Ereignistypen, Prüfsummen), Sicherheits-Advisor (beobachtet 2026-11-29 18:03 UTC) |
| Q33 | Eigene Testläufe 2026-11-29 (kompiliertes TypeScript, Node-Testrunner) für `master` und Branch `feat/c8-14d-serverless-test`; nicht im Repo abgelegt |
| Q34 | [`.github/workflows/smoke.yml`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/.github/workflows/smoke.yml); GitHub-Actions-Liste: keine Läufe |
| Q35 | [`tools/smoke/README.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/tools/smoke/README.md), [`tools/load/README.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/tools/load/README.md) |
| Q36 | [`docs/code-follow-up.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/docs/code-follow-up.md), [`docs/moderation-options.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/docs/moderation-options.md), [`CHANGELOG.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/CHANGELOG.md) |
| Q37 | Angaben der Projektverantwortlichen im Chat am 2026-11-30 zu den Fragen 1, 2, 3, 4, 5, 7, 8, 9, 11 und 13 (Kap. 10). Schriftliche Auskunft, nicht gegen Daten oder Dateien abgeglichen |
| Q38 | `.gitignore` (Wurzel) und Suche über alle 179 Commits aller Branches (Dateinamen und Schlüsselmuster; nur Treffer-Pfade ausgewertet, keine Werte). `tools/manual/make-genesis.mjs`, `make-tester-genesis.mjs`, `scripts/c8-fresh-jury-test-14d.mjs` (Branch `d07c355`), `skillx-web/src/browser-ports.ts`, `ops/backup.sh`, `ops/docker-compose.yml` |
| Q39 | GitHub-Repository-API, abgefragt 2026-11-30: `visibility`, `security_and_analysis`, Branch-Protection, Rulesets, Deployments |
| Q40 | Vercel (2026-11-30): Variablen-Liste des Projekts `skillx-web` (Namen, Typen, Scopes, Branchbindung; Werte nicht übernommen), Teamliste (1 Mitglied) |
| Q41 | Supabase (2026-11-30): Organisation (Plan `free`), Projektdaten, Issues-Abfrage, SELECT-Abfragen auf `receipt.keyId`, Zeitstempel und Sequenzen der drei Ledger |
| Q42 | [`skill-exchange-ledger/CONTRIBUTORS.md`](https://github.com/Lukasper42/Decentralized-Service-Exchange-System-v1/blob/ed61367ac17d53e9de56d582c1cfe631661aa4b3/skill-exchange-ledger/CONTRIBUTORS.md) |

## Anhang B – Was nicht verifiziert werden konnte

- Ob die Cloud-Previews zum Prüfzeitpunkt antworten und welche Ledger-Spitze sie ausliefern.
- Vollständige kryptografische Verifikation der drei Ledger in Supabase.
- Herkunft und Absender der Testereignisse; ob Dritte teilgenommen haben.
- Supabase-Backup-/PITR-Einstellungen, Auth-/Storage-Konfiguration über Prüfung der Zeilenzahlen hinaus, Performance-Advisor.
- Vollständige Commit-Historie (flacher Klon), GitHub-Code-/Secret-Scanning, Dependabot-Alarme.
- Lokale Typprüfung/Lint (Netzwerk gesperrt); CI-Ergebnisse der Branches wurden nur als `success` aus der Workflow-Liste übernommen.
- Rechtliche, organisatorische und geschäftliche Rahmenbedingungen (nicht Teil der Quellen; laut [Q37] rechtlich noch nicht vollständig geregelt).
- Die Angaben aus [Q37] (Herkunft der Einträge, Guthaben-Beträge, Schlüsselbesitz, Supabase-Plan) wurden nicht gegen `genesis.json`, die Multisig-Dateien oder das Supabase-Dashboard geprüft.
