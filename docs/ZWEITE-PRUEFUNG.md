# SkillX – Zweite Prüfung (Fristen, Geld, Schlüssel, Infrastruktur, Betrieb)

| | |
|---|---|
| **Stand der Prüfung** | Hauptprüfung 2026-12-01, 13:20 MEZ (12:20 UTC). **Nachtrag** mit erneuter Ledger-Abfrage am 2026-12-04, 14:07 UTC (siehe Abschnitt 0). Alle Aussagen in den Abschnitten 1–8 beschreiben den Stand vom 2026-12-01, sofern Abschnitt 0 nichts anderes sagt. |
| **Anlass** | Die Frist am 2. Dezember 2026 wurde in der ersten Untersuchung nicht ausgewiesen. Diese zweite Prüfung beginnt mit den zeitkritischen Punkten. |
| **Methode** | Nur lesender Zugriff auf GitHub, Vercel und Supabase (SELECT-Abfragen, Dateilesen). Keine Ereignisse eingereicht, keine Daten, Guthaben, Schlüssel, Variablen oder Deployments verändert. Keine Secret-Werte gelesen oder ausgegeben. |
| **Schlüssel** | Öffentliche Schlüssel nur als 12-Zeichen-Fingerabdruck (wie in `PROJECT-OVERVIEW.md` Kap. 11). |
| **Beleg-Labels** | **BELEGT** = durch genannte Quelle nachprüfbar · **TEILWEISE BELEGT** = Teil belegt, Rest Schluss oder Angabe · **UNGEKLÄRT** = nicht prüfbar oder nicht gefunden · **WIDERSPRÜCHLICH** = Quellen widersprechen sich |

> **Wichtigste Aussage vorab.** Die Frist am 2. Dezember endete am **2026-12-02 um 14:26:32 MEZ** (13:26:32.744 UTC). Zum Zeitpunkt der Hauptprüfung (2026-12-01) war sie noch nicht abgelaufen; beim Nachtrag vom 2026-12-04 war sie **abgelaufen, ohne dass jemand gehandelt hat** (Abschnitt 0). Am Fristende geschieht **nichts automatisch**. Es ging **kein Geld verloren**. Es ist nur das Berufungsrecht des Verlierers erloschen. Die 100 Test-Credits bleiben im Escrow, bis jemand die Auszahlung einreicht.

---

## 0. Nachtrag vom 2026-12-04: Die Frist ist verstrichen

Erneute Abfrage beider Ledger (nur `SELECT`, 2026-12-04 14:07 UTC, Zeit der Datenbank):

| Ledger | Tip | Einträge | letzter Eintrag (`acceptedAt`) | Quelle | Label |
|---|---|---|---|---|---|
| `skillx_c8_14d_test` | **479** | 479 | 2026-11-29 13:26:32.744 UTC (`DisputeResolved`) | Supabase `ppfimytabiidxlklfcah`, Abfrage `max(sequence)` | **BELEGT** |
| `skillx_c8_runtime` | 457 | 457 | 2026-11-15 09:39:20.470 UTC | dieselbe Abfrage | **BELEGT** |

Folgerungen:

1. **Die Berufungsfrist von Deal `…ab` ist am 2026-12-02 um 13:26:32.744 UTC (14:26:32 MEZ) abgelaufen. Es wurde keine Berufung eingereicht** (kein Eintrag nach Sequenz 479). **BELEGT.** Das Berufungsrecht des Verkäufers `u+QnjNeKiEus` ist damit nach `deal-machine.ts` Zeile 246 erloschen (jede spätere `AppealOpened` wird mit `WINDOW` abgelehnt). Ob das Konto berufen wollte, ist **UNGEKLÄRT**.
2. **Die Auszahlung (`EscrowReleased`, 100 Credits zurück an den Käufer `iQn5OBU/ZfSI`) wurde nicht eingereicht** und ist seit 2026-12-02 13:26:32.745 UTC möglich. Die 100 Credits liegen weiter im Escrow. **BELEGT** (Tip 479; Escrow-Summe unverändert). Das bestätigt, dass kein automatischer Auslöser läuft.
3. **Kein Geld ging verloren.** Es gibt keine Verfallsfrist für die Auszahlung (Abschnitt 1.2). Nichts an den Ledgern hat sich seit dem 2026-11-29 verändert. **BELEGT.**
4. Deals `…aa` (beide Ledger) und die nur angelegten Deals sind unverändert. **BELEGT.**
5. Das Supabase-Projekt ist am 2026-12-04 weiter `ACTIVE_HEALTHY`. Eine Pausierung ist bis dahin nicht eingetreten. **BELEGT.** Ob es ohne Zugriffe pausiert würde, bleibt **UNGEKLÄRT** (die Lesezugriffe dieser Prüfung können als Aktivität zählen).
6. Die Abfragen der Prüfung wurden nur lesend ausgeführt. Dass bis zur Frist niemand gehandelt hat, ist ein Befund dieser Prüfung, nicht ihre Folge: die Prüfung hat nichts eingereicht.

Was jetzt offen ist (nur Optionen, nichts ausgeführt):

| Was | Wer | Wie dringend |
|---|---|---|
| Rückerstattung von 100 Credits an den Käufer `iQn5OBU/ZfSI` für Deal `…ab` einreichen (`EscrowReleased`) | beliebiges Konto mit Schlüssel und Skript | nicht fristgebunden; Rückerstattung bleibt sonst offen |
| `JuryAssigned` bzw. Ersatz-Juroren für Deal `…aa` | beliebiges Konto | nicht fristgebunden; Beträge bleiben gesperrt |
| Entscheidungen E4 (Backups), E8 (Umgang mit dem 14-Tage-Ledger), E9 (Schlüssel) in `NOCH-OFFEN.md` | Auftraggeber | hoch |

---

## 1. Zeitkritische Punkte

### 1.1 Frist am 2. Dezember 2026 (Stand 2026-12-01)

| Punkt | Wert | Quelle | Label |
|---|---|---|---|
| Ereignis | `DisputeResolved`, Runde 0, Deal `00000000-0000-4000-8000-0000000000ab`, Ausgang „buyer“ | Supabase-Projekt `ppfimytabiidxlklfcah`, Schema `skillx_c8_14d_test`, Tabelle `ledger_entries`, Sequenz **479** | **BELEGT** |
| Zeitpunkt des Ereignisses | 2026-11-29 13:26:32.744 UTC (14:26:32 MEZ) | Quittung `acceptedAt` von Sequenz 479 | **BELEGT** |
| Abstimmung | 476 Juror `WxwJomV+Tq57` → buyer · 477 Juror `e2WUGT/husnT` → buyer · 478 Juror `9Qk4cMXjCcm1` → seller; Ergebnis 2:1 für den Käufer | Sequenzen 476–478, Feld `vote` | **BELEGT** |
| Berufungsfrist | `appealWindowMs` = 259 200 000 ms = 3 Tage | Code-Standard `defaultBetaParams` (`skill-exchange-ledger/packages/domain/src/policy.ts` Zeile 1164: `3 * DAY_MS`); Angabe des Auftraggebers | **TEILWEISE BELEGT** (der Wert in der **aktiven** Genesis, Vercel-Variable `SKILLX_GENESIS_JSON`, wurde nicht gelesen, weil er ein Secret-Wert ist und gekürzt ausgeliefert wird; der Standard im Code ergibt dieselben 3 Tage) |
| Fristende (UTC / MEZ) | **2026-12-02 13:26:32.744 UTC = 14:26:32 MEZ** | Berechnung 2026-11-29 13:26:32.744 UTC + 259 200 000 ms, nachgerechnet | **BELEGT** (Rechnung); Eingabewert siehe oben |
| Verbleibend zum Prüfzeitpunkt | ca. 25 Stunden 6 Minuten | Systemzeit 2026-12-01 13:20 MEZ | **BELEGT** |
| Berufung möglich | bis **einschließlich** 13:26:32.744 UTC (`t > resolvedAt0 + appealWindowMs` wird abgelehnt) | `packages/domain/src/deal-machine.ts` Zeile 246 | **BELEGT** |
| Auszahlung möglich | erst ab **13:26:32.745 UTC** (`t <= resolvedAt0 + appealWindowMs` wird abgelehnt) | `deal-machine.ts` Zeile 342; Spezifikation `skill-exchange-ledger/docs/protocol-v1.md` §8 | **BELEGT** |
| Wer darf berufen | nur der Verlierer von Runde 0: der **Verkäufer** `u+QnjNeKiEus`; Gebühr `ceil(100·1000/10000)` = **10 Credits** | `deal-machine.ts` Zeilen 241–250; Spezifikation §6 | **BELEGT** |
| Wer darf auszahlen | **jedes Konto** (`EscrowReleased; any account`) | Spezifikation §8, Tabelle Deal-Zustände | **BELEGT** |
| Betrag nach Fristende ohne Berufung | **100 Credits zurück an den Käufer** `iQn5OBU/ZfSI` (Käufer hat gewonnen: Rückerstattung E, keine Gebühr) | `deal-machine.ts` Funktion `release`, Zweig `resolved` → `byOutcome('buyer')` → `refund()`; Spezifikation §8 | **BELEGT** |

### 1.2 Was am Fristende automatisch geschieht – und was nicht

- **Kein automatischer Auslöser gefunden.** In `skillx-web/vercel.json` auf dem Branch `feat/c8-14d-serverless-test` gibt es keinen Eintrag `crons`. In den Pfaden `api`, `skillx-web/api` und `skill-exchange-ledger/apps/relay` (ohne Tests) gibt es keine Treffer für `cron`, `setInterval` oder `setTimeout`. **TEILWEISE BELEGT**: gesucht wurde per Textsuche; ein extern eingerichteter Zeitgeber (z. B. GitHub Actions mit `schedule`, Supabase `pg_cron`) wurde nicht gefunden, aber GitHub-Actions-Details sind nicht vollständig lesbar (siehe Abschnitt 7).
- **Die Auszahlung (`EscrowReleased`) muss als signiertes Ereignis eingereicht werden.** In der Web-App (`skillx-web/src`, ohne Tests) kommt `EscrowReleased` nur in `project.ts` und `types.ts` vor, also beim Anzeigen und Einordnen von Ereignissen. Eine Schaltfläche, die dieses Ereignis erzeugt, wurde dort **nicht** gefunden. **TEILWEISE BELEGT** (Textsuche): Die Auszahlung braucht danach vermutlich ein Skript wie in `tools/manual/` oder `scripts/`.
- **Keine Verfallsfrist für die Auszahlung.** Die Zustandsmaschine kennt für `resolved` nach Ablauf des Berufungsfensters keine Obergrenze. **BELEGT** (`deal-machine.ts`, Funktion `release`).
- **Juror-Auszahlung** (`payoutPerCase` aus der Policy) wird im selben Schritt wie `DisputeResolved` aus der Treasury gebucht (`accounting.ts` Zeile 396 ff.). **TEILWEISE BELEGT**: Ob in der aktiven Genesis `payoutPerCase` größer als 0 ist, wurde nicht gelesen. Das Skript `tools/manual/make-tester-genesis.mjs` setzt 10 je Fall; ob genau dieses Skript die aktive Genesis erzeugt hat, ist **UNGEKLÄRT**.

### 1.3 Weitere Termine aus Ledgern, Genesis und Code

| Datum (UTC) | Was | Quelle | Betroffener Betrag | Aktion nötig? | Label |
|---|---|---|---|---|---|
| **2026-12-02 13:26:32.744** (14:26:32 MEZ) | Ende Berufungsfrist Deal `…ab` (14-Tage-Ledger) | siehe 1.1 | 100 im Escrow | Nein, nur wenn der Verkäufer berufen will; danach Auszahlung einreichen | **BELEGT** / Wert der Genesis **TEILWEISE** |
| 2026-12-11 14:25:24.600 | Abstimmungsfrist laut 14-Tage-Policy für Deal `…ab` (JuryAssigned 2026-11-27 14:25:24.600 + 14 Tage) | Sequenz 475; `docs/skillx-c8-14d-cloud-test.md` (Voting window 14 Tage) | – | Nein, **gegenstandslos**: alle drei Stimmen liegen vor, der Streit ist am 2026-11-29 entschieden | **BELEGT** |
| 2026-11-18 09:39:20 (**bereits abgelaufen**) | Abstimmungsfrist (3 Tage) der Jury von Deal `…aa` im Ledger `skillx_c8_runtime` | Sequenz 457 `JuryAssigned` (2026-11-15 09:39:20.470 UTC) + 3 Tage | 100 im Escrow | Optional: `JurorReplaced` oder Abstimmung; seit dem Ablauf kann jedes Konto Ersatz-Juroren einreichen (Spezifikation §6) | **BELEGT** (Frist), Absicht **UNGEKLÄRT** |
| ohne Datum | Deal `…aa` im 14-Tage-Ledger: Streit seit 2026-11-26 18:43:23 UTC (Sequenz 444), **keine** `JuryAssigned` | Ledger `skillx_c8_14d_test`, Deal `…aa` | 100 im Escrow | Jury-Zuweisung nötig, sonst bleibt der Betrag gesperrt; ob ein Pool möglich ist, ist **UNGEKLÄRT** | **BELEGT** (Zustand) |
| 2026-12-15 09:38:13 bis 09:39:11 | `deadline` der 12 nur angelegten Deals `…01` bis `…0c` im Ledger `skillx_c8_runtime` | `DealCreated`, Feld `deadline` | 0 (kein Escrow) | Nein; `DealExpired` darf nur eine Vertragspartei signieren und wäre rein formal | **BELEGT** |
| 2026-12-26 18:42:41 | `deadline` von `…01` bis `…0c` im 14-Tage-Ledger | `DealCreated` Sequenzen 445–456 | 0 | Nein | **BELEGT** |
| 2026-12-27 14:23:48 bis 14:25:10 | `deadline` von `…0d` bis `…18` im 14-Tage-Ledger | `DealCreated` Sequenzen 463–474 | 0 | Nein | **BELEGT** |
| **ohne feste Frist** | Supabase Free-Plan: Pausierung bei geringer Aktivität über 7 Tage (Wiederherstellung bis 90 Tage nach der Pause) | Supabase-Dokumentation „Project Pausing“; Projektstatus `ACTIVE_HEALTHY` am 2026-12-01 | Gesamtes Ledger nicht erreichbar bei Pause | Aktivität sicherstellen oder Plan prüfen; **Entscheidung E4 in `NOCH-OFFEN.md`** | **TEILWEISE BELEGT** (Regel belegt, ob dieses Projekt betroffen ist, ist **UNGEKLÄRT**) |

Hinweise:
- **Keine weiteren Fristen mit Geldbezug gefunden.** Alle 48 Trainings-Deals pro Ledger sind bis `FeeBurned` abgeschlossen (`DealAccepted` → `EscrowReleased` → `FeeBurned`). **BELEGT** (Ereigniszählung).
- **Nicht vorhanden im Ledger:** Ereignisse `DealAutoAccepted`, `DealExpired`, `AppealOpened`, `AppealFeeSettled`, `JurorReplaced`, `CurrencyIssued`, `TreasurySpend`, `KeyRotated`, `PolicyUpdated`. Diese Pfade sind in keinem Ledger je gelaufen. **BELEGT** (Typenzählung beider Schemas).
- **Die Frist vom 2. Dezember steht in keinem Dokument des Repositorys.** Sie ergibt sich nur aus Ledger plus Genesis-Policy. **BELEGT** (Textsuche nach `12-02` und „2. Dezember“ im Branch `feat/c8-14d-serverless-test` sowie in `docs/PROJECT-OVERVIEW.md` und `docs/NOCH-OFFEN.md` ohne Treffer; die übrigen Branches wurden nicht durchsucht). Sie war in der ersten Untersuchung nicht ausgewiesen; das ist ein Versäumnis dieser Dokumentation und wird in `PROJECT-OVERVIEW.md` und `NOCH-OFFEN.md` ergänzt.

---

## 2. Technischer Gesamtstand

| Bereich | Stand | Quelle | Label |
|---|---|---|---|
| Protokoll und Domänenlogik | implementiert und getestet (27 Ereignistypen, Zustandsmaschine, Buchhaltung) | `packages/domain`, CI-Läufe (siehe `PROJECT-OVERVIEW.md` Kap. 5) | **BELEGT** |
| Zeitbasierte Pfade (Auto-Accept, Expiry, Berufung, Juror-Ersatz) | implementiert, **nie in laufender Umgebung beobachtet** (keine Ledger-Ereignisse) | Typenzählung; Tests in `deal-machine.test.ts` | **BELEGT** |
| Auslösung zeitbasierter Ereignisse | **manuell** durch ein signiertes Ereignis; kein Zeitgeber gefunden | siehe 1.2 | **TEILWEISE BELEGT** |
| Relay (serverlos) | Vercel-Funktion `api/relay/[...path].ts` im Projekt `skillx-web`; lädt bei jeder Anfrage das gesamte Ledger | Repository, Branch `feat/c8-14d-serverless-test` | **BELEGT** |
| Aktiv ausgelieferte Versionen | nur **Preview**-Deployments. Letztes Deployment des Branches `feat/c8-14d-serverless-test`: Commit `d07c355`, Deployment `dpl_G8FPHiT3JLRduubFSs8jtB2A98Si`, erstellt 2026-11-27 17:19 UTC, Status `READY`. Letzte Dokumentations-Deployments des Branches `docs/project-overview`: `dpl_GocHrfh5YR9pp2dKkqoeXgKyhCDk` (2026-12-01 07:15 UTC, Commit `a4c0abe`), Status `READY` | Vercel, Projekt `skillx-web` | **BELEGT** |
| Produktiv (Branch `master`) | Deployment schlug fehl (`STATIC_BUILD_NO_OUT_DIR`) | Vercel (in `PROJECT-OVERVIEW.md` Kap. 6) | **BELEGT** |
| Unterschied lokal / Preview / Produktion | Lokal: Operator-Dateien (`genesis-14d.json`, `inviter.key`, Juror-Vaults …); Preview: Relay-Schlüssel und Genesis als Variablen; Produktion: nicht lauffähig | `PROJECT-OVERVIEW.md` Kap. 11 | **TEILWEISE BELEGT** (lokale Dateien nicht einsehbar) |
| Nicht integrierte Branches / PRs | Offen: #1 und #3 (Contributor-Arbeiten, nicht gemergt), #12 (`fix-load-windows`), Draft #17 (`maintenance/complete-runtime`), Draft #18 (`feat/c8-file-relay-mode`), Draft #19 (`feat/c8-14d-serverless-test`), Draft #20 (dieser Dokumentations-Branch). Gemergt: #4–#11, #13–#16. Geschlossen ohne Merge: #2. Der 14-Tage-Test-Code liegt **nur** im Branch von #19, nicht in `master` | GitHub REST `pulls?state=all` am 2026-12-01 | **BELEGT** |
| Repository-Sichtbarkeit | **öffentlich** (`visibility: public`), Standard-Branch `master` | GitHub REST `repos/…` | **BELEGT** |
| Aktive Konfiguration | Zwei Genesis-Varianten in Vercel (14-Tage-Policy `c8-fresh-20261122-14d` nur für den Branch `feat/c8-14d-serverless-test`; sonst `c8-fresh-20261115`) | `PROJECT-OVERVIEW.md` Kap. 11, Zeilen A7/A8 | **BELEGT** / A8 **TEILWEISE** |
| Abweichung Dokument ↔ Ledger | `docs/skillx-c8-14d-cloud-test.md` nennt als erwartete Abschluss-Sequenz **461**; das Ledger steht bei **479** (Tip). Zwischen den Sequenzen 457 und 479 liegen: die Ereignisse des Streit-Deals `…ab` bis zur Streiteröffnung (457–462), zwölf weitere `DealCreated` für `…0d` bis `…18` (463–474) sowie `JuryAssigned`, drei `JuryVoted` und `DisputeResolved` (475–479). Warum der Ablauf vom Runbook abweicht, ist nicht belegt | Runbook ↔ Ledger | **WIDERSPRÜCHLICH** (Zahlen belegt, Ursache **UNGEKLÄRT**) |

---

## 3. Geld, Credits und Escrow

**Grundlage:** Es gibt zwei getrennte Test-Ledger (Schema `skillx_c8_runtime`, Tip 457; Schema `skillx_c8_14d_test`, Tip 479). Das Guthaben stammt laut Angabe des Auftraggebers aus der Genesis (100 000 Treasury-Credits, 1 000 je Testkonto). Es ist **kein echtes Geld**. Die Genesis-Beträge wurden **nicht** selbst gelesen. **TEILWEISE BELEGT.**

### 3.1 Escrow-Summen (BELEGT per Summenrechnung der Ereignisse `EscrowFunded`, `EscrowReleased`, `FeeBurned`)

| Ledger | eingezahlt | ausgezahlt | verbrannt | **im Escrow** | wo |
|---|---|---|---|---|---|
| `skillx_c8_14d_test` | 5 048 (50 Zahlungen) | 4 752 (48) | 96 (48) | **200** | Deal `…aa` (100, gesperrt, keine Jury) und Deal `…ab` (100, Berufungsfrist läuft) |
| `skillx_c8_runtime` | 4 948 (49 Zahlungen) | 4 752 (48) | 96 (48) | **100** | Deal `…aa` (100, Jury zugewiesen, Frist abgelaufen, keine Stimmen) |

Rechenprobe: 5 048 − 4 752 − 96 = 200; 4 948 − 4 752 − 96 = 100. Die Zahlen decken sich genau mit den beiden bzw. dem einen Streit-Deal.

### 3.2 Gesperrt, freigegeben, offen

| Posten | Betrag | Zustand | Automatisch oder manuell | Risiko dauerhaft blockiert | Label |
|---|---|---|---|---|---|
| Deal `…ab`, 14-Tage-Ledger | 100 | entschieden (Käufer gewinnt), Berufungsfenster offen bis 2026-12-02 13:26:32 UTC | Auszahlung **manuell** (jedes Konto) | niedrig: Auszahlung ist jederzeit nach Fristende möglich; Voraussetzung ist ein Skript und ein beliebiger Kontoschlüssel | **BELEGT** |
| Deal `…aa`, 14-Tage-Ledger | 100 | Streit offen, keine Jury | `JuryAssigned` **manuell** | **mittel**: ohne Jury keine Entscheidung und kein Ausgang; Eintrag `JuryAssigned` ist wegen der Poolgröße evtl. nicht möglich (UNGEKLÄRT) | **BELEGT** (Zustand) / Machbarkeit **UNGEKLÄRT** |
| Deal `…aa`, Runtime-Ledger | 100 | Jury seit 2026-11-15 zugewiesen, nach 3 Tagen keine Stimme | Ersatz/Abstimmung **manuell** | **mittel**: abhängig von den Jurorenschlüsseln (lokale Vaults) | **BELEGT** (Zustand) |
| Treasury (Genesis) | laut Angabe 100 000 | – | – | – | **UNGEKLÄRT** (nicht gegen Genesis abgeglichen) |
| Anstehende Gebühren | **keine** offenen `FeeBurned` (48 von 48 je Ledger gebucht) | – | – | – | **BELEGT** |
| Offene Rückerstattungen | 100 (`…ab`, an Käufer) nach Fristende | s. o. | manuell | s. o. | **BELEGT** |
| Offene Auszahlungen an Verkäufer | **keine** | – | – | – | **BELEGT** |
| Juror-Auszahlung für `…ab` | 3 × `payoutPerCase`, aus Treasury, im Moment von Sequenz 479 gebucht | gebucht, falls `payoutPerCase` > 0 | automatisch (Teil von `DisputeResolved`) | – | **TEILWEISE BELEGT** (Betrag wegen unbekannter aktiver Genesis nicht belegt) |
| Berufungsgebühr | 10 (falls Berufung) | noch nicht entstanden | `AppealOpened` manuell | – | **BELEGT** (Formel) |

### 3.3 Kontenbewegungen aus Deals (ohne Genesis-Grants und ohne Juror-Auszahlung)

Netto aus `EscrowFunded` (Abzug beim Käufer) und `EscrowReleased` (Gutschrift an Empfänger), in Credits:

| Konto (Fingerabdruck) | 14-Tage-Ledger | Runtime-Ledger |
|---|---|---|
| `9Qk4cMXjCcm1` | +480 | −20 |
| `Dc6jmB1HYDff` | −612 | −12 |
| `e2WUGT/husnT` | +580 | −20 |
| `iQn5OBU/ZfSI` | −712 | −112 |
| `u+QnjNeKiEus` | −612 | −12 |
| `WxwJomV+Tq57` | +580 | −20 |
| **Summe** | **−296** (= −200 Escrow −96 verbrannt) | **−196** (= −100 Escrow −96 verbrannt) |

- **BELEGT**: Die Summen stimmen mit der Erhaltungsgleichung überein (Spezifikation §9).
- **Kontostände** ergeben sich erst mit den Genesis-Grants. Unter der **Annahme** von 1 000 je Konto hätte der Verkäufer `u+QnjNeKiEus` im 14-Tage-Ledger 1 000 − 612 = **388** Credits und könnte die 10 Credits Berufungsgebühr zahlen. Weil Grants und `payoutPerCase` nicht selbst gelesen wurden: **TEILWEISE BELEGT**.
- Auffällig: Im 14-Tage-Ledger stehen die Konten `9Qk4…`, `e2WU…` und `Wxwj…` im Plus, `Dc6j…`, `iQn5…` und `u+Qn…` im Minus. Das entspricht der Verteilung der Trainings-Deals (Commit „Balance C8 juror training escrow across genesis accounts“, `bb87b99`). Die Absicht ist aus dem Commit-Text ableitbar, nicht aus Daten. **TEILWEISE BELEGT**.

### 3.4 Risiko verlorener oder dauerhaft blockierter Beträge

- Alle 400 Credits Escrow sind Test-Credits ohne Geldwert (**Angabe** des Auftraggebers). Technisch gilt:
  - Deal `…ab`: kein Risiko, Auszahlung nach Fristende möglich.
  - Deal `…aa` (beide Ledger): kein Zeitgeber, der die Beträge freigibt; Freigabe braucht Jury-Ereignisse. Bei verlorenen Juror-Schlüsseln sind die Beträge im Escrow **dauerhaft blockiert**, bis eine neue Jury zugelassen ist. **UNGEKLÄRT**, ob die Juror-Schlüssel (Vaults und Passwörter) vorhanden sind.
- Es gibt keinen Mechanismus, der Escrow ohne Jury auflöst (kein Timeout für `disputed`). **BELEGT** (Zustandstabelle §8).

---

## 4. Sicherheit und Schlüssel (Ergänzung zu Kap. 11)

Die vollständige Schlüsselliste steht in `PROJECT-OVERVIEW.md` Kap. 11 (Tabellen A1–A14). Hier nur das, was die zweite Prüfung neu ergibt oder zuspitzt:

| Punkt | Befund | Quelle | Label |
|---|---|---|---|
| Wer kann am 2. Dezember handeln? | Eine Berufung braucht den privaten Schlüssel des Verkäufers `u+QnjNeKiEus`; eine Auszahlung den Schlüssel eines **beliebigen** Kontos. In keiner der drei Plattformen liegt ein privater Kontoschlüssel. Die Schlüssel liegen nach Angabe lokal (z. B. `extra-keys.json`, Juror-Vaults) | `PROJECT-OVERVIEW.md` Kap. 11.4 | **TEILWEISE BELEGT** |
| Ziel-Relay für Ereignisse | Der Relay-Schlüssel `63fc5c05…` (Fingerabdruck `oGokUzOPTvWn`) signiert Quittungen beider Test-Ledger. Er liegt als Secret-Variable `SKILLX_RELAY_PRIVATE_KEY` im Vercel-Projekt `skillx-web` (Scope Preview). Ein Backup ist nicht belegt | Vercel `filter_project_envs` (nur Namen), Quittungen | **BELEGT** (Ort), Backup **UNGEKLÄRT** |
| Ein Schlüssel für zwei Ledger | Beide Test-Ledger verwenden dasselben Relay-Schlüsselpaar (`63fc5c05…`); die frühere Kennung `c5c636fb…` kommt nur im Schema `skillx_runtime` vor | Quittungen `keyId` | **BELEGT** |
| 2-von-3-Multisig | Öffentliche Schlüssel `7L+4bMTdAZ5l`, `ebsfvQ4RoXiC`, `350i/xTWRT/H` in beiden Genesis-Varianten. Ob die drei lokalen Dateien des Auftraggebers diese Schlüssel sind, ist ungeprüft (Prüfanleitung T1 in `NOCH-OFFEN.md`) | `PROJECT-OVERVIEW.md` Kap. 11 | **TEILWEISE BELEGT** |
| Aktive Genesis ↔ Multisig | Prüfung steht aus, weil der Genesis-Wert nicht gelesen wurde | – | **UNGEKLÄRT** |
| Doppelte, alte, Test- oder möglicherweise offengelegte Schlüssel | Das Repository enthält in allen 179 Commits aller Branches keine Dateien mit den Namen `relay.key`, `b-key.json`, `multisig-keys.json`, `inviter.key` (siehe Kap. 11.4). Das Repository ist **öffentlich**; deshalb gilt: jeder Schlüssel, der je committet wurde, wäre als offengelegt zu behandeln. Gefunden wurde keiner | Historienprüfung in der ersten Untersuchung | **BELEGT** (für die genannten Namen); sonstige Funde **UNGEKLÄRT** (kein vollständiger Inhaltsscan auf Schlüsselformate über alle Commits in dieser zweiten Prüfung) |
| Test-Schlüssel als Produktionsschlüssel | `tools/manual/make-tester-genesis.mjs` erzeugt Multisig-Schlüssel **für Tests** und warnt davor (`multisig-keys.json`, „testing only“). Falls dieses Skript die aktive Genesis erzeugt hat, sind die Multisig-Schlüssel Testschlüssel | Skript Zeile mit `WARNING: multisig keys generated for testing only` | **TEILWEISE BELEGT** |
| Fehlende Schutzvorkehrungen | Kein belegtes Backup für Relay-Schlüssel, Genesis, Juror-Vaults; keine belegte Zugriffs- oder Wiederherstellungsregelung; GitHub-Branch-Schutz, Collaborators und Actions-Secrets sind über den Proxy nicht lesbar | `PROJECT-OVERVIEW.md` Kap. 11.5, Anhang B | **UNGEKLÄRT** |
| Zugriffsrechte | Vercel-Team: 1 Mitglied (OWNER), Hobby-Plan; Supabase-Organisation: Plan Free | Vercel/Supabase | **BELEGT** (ein Konto); Zwei-Faktor-Schutz **UNGEKLÄRT** |

---

## 5. Infrastruktur und Daten

| Bereich | Befund | Quelle | Label |
|---|---|---|---|
| Supabase | 1 Projekt `ppfimytabiidxlklfcah` („SkillX“, Region `eu-central-1`, Postgres 17, erstellt 2026-11-13), Status `ACTIVE_HEALTHY`; Organisation Plan Free | `get_project`, `get_organization` | **BELEGT** |
| Supabase-Schemas und Tabellen | Ledger `skillx_c8_runtime` (457 Einträge), Ledger `skillx_c8_14d_test` (479 Einträge), je `ledger_entries` und `rate_buckets`; weitere Schemas/Tabellen siehe `PROJECT-OVERVIEW.md` Kap. 4/11 (u. a. früheres `skillx_runtime`, Mailbox) | `list_tables`, SELECT-Abfragen | **BELEGT** |
| Zuordnung Relay-Profil → Schema | `default` → `skillx_c8_runtime`; `c8-14d-test` → `skillx_c8_14d_test` (Variable `SKILLX_RELAY_RPC_PROFILE` beim Branch) | Code `api/relay/[...path].ts`, Vercel-Variablennamen | **BELEGT** (Code), Variablenwert **nicht** gelesen |
| Supabase Backups | Keine Backups sichtbar; Free-Plan laut Dokumentation ohne herunterladbare Backups | Supabase-Dokumentation; Produktions-Checkliste | **TEILWEISE BELEGT** (Dokumentation belegt, Einstellungen dieses Projekts nicht einsehbar) |
| Supabase Migrationen | Migrationen wurden nur gelesen, nicht ausgeführt; Ledger-Tabellen mit Unveränderlichkeits-Trigger | `list_migrations`, Repository `supabase/` | **BELEGT** |
| Vercel | 1 Projekt `skillx-web`, Team `lukaspsenner12-1356`; 11 Umgebungsvariablen, alle nur Scope „preview“ (einige an Branches gebunden); Preview-Deployments `READY`; Produktions-Deployment gescheitert | `list_projects`, `filter_project_envs`, `list_deployments` | **BELEGT** |
| Zeitgeber / Cron | Kein `crons` in `vercel.json` | Repository | **BELEGT** (für `vercel.json`) |
| GitHub | Repo `Lukasper42/Decentralized-Service-Exchange-System-v1`, öffentlich; 19 Remote-Branches; PRs siehe Abschnitt 2 | GitHub REST | **BELEGT** |
| Abhängigkeiten | In `package.json`-Dateien der Teilprojekte; Updates/Sicherheitswarnungen (Dependabot, Code-Scanning) nicht lesbar | Repository; Proxy sperrt Details | **TEILWEISE BELEGT** |
| Datenverlust-Risiken | (1) Ledger liegt nur in einem Free-Projekt ohne sichtbares Backup; (2) möglicher Pause-Zustand bei Inaktivität; (3) Relay-Schlüssel nur als Vercel-Wert/lokale Datei; (4) der 14-Tage-Test-Code existiert nur im Branch von PR #19 (nicht in `master`); (5) das Ledger ist per Trigger unveränderlich, ein Fehler lässt sich nicht korrigieren, nur ein neues Ledger kann beginnen | Ergebnisse oben | **BELEGT** (jeweils Quelle in den Abschnitten) |

---

## 6. Betrieb und Recht

| Frage | Befund | Quelle | Label |
|---|---|---|---|
| Tatsächlicher Betreiber | Im Repository steht in der Lizenz „Copyright (c) 2026 Lukasper42“. Das ist ein GitHub-Benutzername, **kein** Name einer Person oder Firma. Die Vercel- und Supabase-Konten gehören laut Plattform je einem Konto (`lukaspsenner12-1356` bzw. Organisation „Lukasper42's Org“). Wer rechtlich Betreiber ist, ist **nicht** belegt | `LICENSE` (Wurzel und Teilprojekte), Vercel, Supabase | **UNGEKLÄRT** |
| Impressum | Nicht gefunden. Textsuche nach `impressum`, `imprint` in `master` und im Branch `feat/c8-14d-serverless-test` ohne Treffer | `git grep` beider Branches | **BELEGT** (keine Treffer in diesen zwei Branches); die anderen Branches wurden nicht einzeln durchsucht |
| Nutzungsbedingungen | Nicht gefunden (Suche nach `terms of use`, `terms of service`, `nutzungsbedingung`) | `git grep` | **BELEGT** (siehe oben, gleiche Einschränkung) |
| Datenschutzinformation | Nicht gefunden (Suche nach `datenschutz`, `privacy policy`) | `git grep` | **BELEGT** (siehe oben, gleiche Einschränkung) |
| „Policy documents“ im Repository | Die Datei `skillx-web/POLICY_DOCUMENTS.md` und `policy-documents.ts` betreffen **Protokoll-Policy-Parameter** (`PolicyUpdated`), **keine** rechtlichen Texte | `skillx-web/POLICY_DOCUMENTS.md` | **BELEGT** |
| Lizenz | MIT-Lizenz, Copyright 2026 Lukasper42; Mitwirkende werden in `skill-exchange-ledger/CONTRIBUTORS.md` genannt, die Datei hält ausdrücklich fest, dass sie keine Urheberrechtszuordnung ersetzt | `LICENSE`, `CONTRIBUTORS.md` | **BELEGT** |
| Rechtliche Natur der Credits | Technisch dokumentiert als interne Einheit des Ledgers (Ausgabe per Genesis oder 2-von-3-`CurrencyIssued`, Verbrennung der Gebühr, Erhaltungsgleichung). Eine rechtliche Einordnung (z. B. E-Geld, Gutscheine, Tauschsystem) ist nirgends dokumentiert. Auftraggeber: „Rechtlich ist es noch nicht vollständig geregelt“ | Spezifikation §9; Antwort des Auftraggebers vom 2026-11-30 | **BELEGT** (technisch) / rechtlich **UNGEKLÄRT** |
| Fehlende Entscheidungen | Betreiber und Rechtsform; Impressum/AGB/Datenschutz vor dem ersten externen Nutzer; Umgang mit Credits (Ausgabe, Rücknahme, Haftung); Verantwortliche für Schlüssel und Backups; Wer entscheidet bei Streit außerhalb der Jury; Umgang mit dem Partner (Contributor) | siehe `NOCH-OFFEN.md` E1–E14 | **UNGEKLÄRT** |

Eine rechtliche Bewertung gehört nicht zu dieser technischen Prüfung. Dieses Dokument ist keine Rechtsberatung.

---

## 7. Vollständigkeitsprüfung

### 7.1 Was der ersten Untersuchung fehlte oder nicht verknüpft war

| Lücke | Wirkung | Behebung in dieser Prüfung |
|---|---|---|
| Fristen wurden nicht aus Ledger und Policy abgeleitet (insbesondere Berufungsfrist von Sequenz 479) | Eine laufende Frist stand in keinem Dokument | Abschnitt 1 |
| Keine Deal-für-Deal-Zusammenstellung der offenen Escrows | Offene Beträge (400 Credits) und gesperrter Deal `…aa` nicht ausgewiesen | Abschnitt 3 |
| Der Eintrag in `NOCH-OFFEN.md` (E8) nannte nur „DisputeResolved am 2026-11-29 13:26 UTC“, aber keine Folgefrist | Fristende wirkte folgenlos | Ergänzung E8 und neuer Abschnitt „Zeitkritisch“ |
| Das Fehlen von Impressum, Nutzungsbedingungen und Datenschutzinformation wurde nur indirekt (E11) erwähnt | Rechtliche Lücke nicht belegt | Abschnitt 6 |
| Auszahlung benötigt ein signiertes Ereignis und keine Oberfläche | Der Weg „jemand klickt“ existiert nicht | Abschnitt 1.2 |

### 7.2 Möglicherweise übersehene Punkte (nicht vollständig prüfbar)

| Bereich | Grund |
|---|---|
| Aktive Genesis-Werte (`appealWindowMs`, `payoutPerCase`, Grants, Treasury, Multisig) | Wert liegt im Vercel-Secret `SKILLX_GENESIS_JSON`; er wird nur gekürzt ausgeliefert und wurde bewusst nicht entschlüsselt. Prüfung gegen die lokale Datei `genesis-14d.json` (Hash-Vergleich, Anleitung T2) steht aus |
| Ob **ein anderes Konto** der Genesis (Pool) für `JuryAssigned` bei Deal `…aa` zulässig ist | Das erfordert eine vollständige Pool-Berechnung nach Policy (Tier-Schwellen); sie wurde nicht ausgeführt, weil dafür die aktive Genesis nötig ist |
| Exakte Kontostände inklusive Grants und Juror-Auszahlung | Gleiche Ursache wie oben; die Netto-Bewegungen in 3.3 sind belegt, die Endstände nicht |
| GitHub: Collaborators, Actions-Secrets/-Variablen, Branch-Schutz, Webhooks, Deploy-Keys, Code-Scanning, Dependabot | Der Proxy blockiert die REST-Pfade (HTTP 403) |
| GitHub-Actions-Zeitpläne (`schedule`) | Die Workflow-Dateien wurden in der ersten Untersuchung gelesen; ein vollständiger Abgleich auf `schedule`-Einträge über alle Branches wurde in dieser Prüfung nicht wiederholt |
| Vollständiger Inhaltsscan nach Schlüssel-/Secret-Formaten über alle 179 Commits | Nur Dateinamen und Stichwortsuche wurden verwendet |
| Rechtliche Texte in den 17 nicht einzeln durchsuchten Branches | Textsuche nur in `master` und `feat/c8-14d-serverless-test`; Dateinamen in `tester-beta-prep` |
| Notion-Archiv, E-Mail-Postfächer, lokale Rechner, Passwortmanager | Kein Zugriff (Free-Plan, keine Verknüpfung mit dem Rechner) |
| Supabase: Backup-Einstellungen, Projekt-Mitglieder, Netzwerkbeschränkungen, Zwei-Faktor-Schutz | Über die verfügbaren Werkzeuge nicht lesbar |
| Vercel: Zugriffsschutz der Preview-URLs (SSO-/Passwortschutz), Domain-Einstellungen | In der ersten Untersuchung Teilbefund; in dieser Prüfung nicht erneut geprüft |
| Ob Ereignisse zwischen Prüfbeginn und Abgabe hinzukamen | Die Ledger-Abfragen sind Momentaufnahmen vom 2026-12-01 ca. 13:20–13:40 MEZ |

---

## 8. Entscheidungen und Handlungen mit Frist (Stand 2026-12-01; aktueller Stand in Abschnitt 0)

Dieser Abschnitt nennt Optionen. Ausgeführt wurde nichts. Die erste Zeile (Berufung bis 2026-12-02 14:26:32 MEZ) ist inzwischen verstrichen, ohne Berufung (Abschnitt 0).

| Wann | Wer | Was | Folge |
|---|---|---|---|
| **bis 2026-12-02 14:26:32 MEZ** | Verkäufer `u+QnjNeKiEus` (nur wenn gewünscht) | `AppealOpened` mit 10 Credits Gebühr, signiert mit dem Schlüssel dieses Kontos | Jury mit 5 Mitgliedern (Runde 1); ein neuer Streit läuft weitere Fristen. **Nicht** ausgeführt |
| ab 2026-12-02 13:26:32.745 UTC (14:26:32.745 MEZ) | beliebiges Konto | `EscrowReleased` an den Käufer (100 Credits) | Deal `…ab` wird `refunded`; die 100 Credits sind wieder verfügbar. **Nicht** ausgeführt |
| irgendwann, nicht fristgebunden | beliebiges Konto | `JuryAssigned` für Deal `…aa` (14-Tage-Ledger) bzw. `JurorReplaced`/Stimmen (Runtime-Ledger) | Löst die zwei gesperrten 100er-Beträge auf |
| vor dem ersten externen Nutzer | Auftraggeber | Entscheidungen E1–E14 aus `NOCH-OFFEN.md`, besonders E4 (Backups), E9 (Schlüssel), E11 (Recht) | – |

Zeitzone: 14:26:32 MEZ entspricht 13:26:32 UTC. Die Auszahlung ist ab der Millisekunde nach dem Fristende möglich.

---

## 9. Quellenübersicht (zusätzlich zu Anhang A in `PROJECT-OVERVIEW.md`)

| Kürzel | Quelle |
|---|---|
| Z01 | Supabase `ppfimytabiidxlklfcah`, Schema `skillx_c8_14d_test`, `ledger_entries`, Sequenzen 439–479 (Abfrage 2026-12-01) |
| Z02 | Supabase `ppfimytabiidxlklfcah`, Schema `skillx_c8_runtime`, `ledger_entries` (Typenzählung, offene Deals) |
| Z03 | `skill-exchange-ledger/docs/protocol-v1.md` §6, §8, §9 |
| Z04 | `skill-exchange-ledger/packages/domain/src/deal-machine.ts` Zeilen 225–262, 300–400 |
| Z05 | `skill-exchange-ledger/packages/domain/src/policy.ts` (`defaultBetaParams`, Zeile 1164) |
| Z06 | `skill-exchange-ledger/packages/domain/src/accounting.ts` (Zeile 396 ff., `juror_payout`) |
| Z07 | `docs/skillx-c8-14d-cloud-test.md`, `scripts/c8-fresh-jury-test-14d.mjs` (Branch `feat/c8-14d-serverless-test`, Commit `d07c355`) |
| Z08 | `tools/manual/make-tester-genesis.mjs` (Branch `feat/c8-14d-serverless-test`) |
| Z09 | Vercel `skillx-web`: `list_deployments` (Branch `feat/c8-14d-serverless-test`, `docs/project-overview`) |
| Z10 | GitHub REST: `pulls?state=all`, `repos/Lukasper42/Decentralized-Service-Exchange-System-v1` |
| Z11 | `LICENSE`, `skill-exchange-ledger/CONTRIBUTORS.md`, `skillx-web/POLICY_DOCUMENTS.md` |
| Z12 | Supabase-Dokumentation „Project Pausing“ und „Production Checklist“ (`search_docs`) |
