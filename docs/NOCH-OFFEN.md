# SkillX – Noch offen: Entscheidungshilfe

**Stand:** 2026-12-04 (Untersuchung von GitHub, Vercel und Supabase am 2026-11-29 bis 2026-12-01; Ledger-Stand erneut geprüft am 2026-12-04)

> **Zeitkritisch, seit der zweiten Prüfung:** Die Berufungsfrist für den Streitfall im 14-Tage-Ledger (Deal `…ab`) endete am **2026-12-02 um 14:26:32 MEZ**. Es hat niemand berufen und niemand ausgezahlt. Die 100 Test-Credits liegen weiter im Escrow und können jederzeit an den Käufer zurückgezahlt werden. Nichts geschieht automatisch. Es ging nichts verloren. Einzelheiten, Quellen und weitere Fristen: [`ZWEITE-PRUEFUNG.md`](ZWEITE-PRUEFUNG.md).
**Für wen:** Sie als Projektverantwortlicher, **ohne** Entwicklerwissen vorausgesetzt.
**Zusammenhang:** Die Belege zu jeder Aussage stehen in [`PROJECT-OVERVIEW.md`](PROJECT-OVERVIEW.md). Dort sind sie mit `[Q..]` (Quelle) und Kapitelnummern verknüpft. Hier steht, **was Sie entscheiden müssen** und was nur noch **geprüft** werden muss.

> **Wichtig vorab:** Dieses Dokument verändert nichts an SkillX. Alle Folgeschritte unter „Was passiert nach Ihrer Entscheidung?" sind **Vorschläge**. Sie werden erst ausgeführt, wenn Sie das ausdrücklich wollen. Ich bin keine Rechts- oder Finanzberatung. Wo es um Recht geht, ist das nur eine Orientierung.

## So lesen Sie dieses Dokument

Jeder Entscheidungspunkt hat sieben Abschnitte:

- **A** Was ist noch ungeklärt? – **B** Warum ist das wichtig? – **C** Welche Möglichkeiten gibt es? – **D** Vor- und Nachteile – **E** Meine Empfehlung – **F** Was Sie entscheiden müssen – **G** Was danach passiert.

Jede wichtige Aussage trägt ein Label: **BELEGT** (ich habe es selbst gesehen), **TEILWEISE BELEGT**, **UNGEKLÄRT** (nicht feststellbar) oder **WIDERSPRÜCHLICH** (zwei Quellen sagen Verschiedenes).

**Kleine Begriffserklärung, die Sie öfter brauchen:**

| Begriff | Bedeutung im Alltag |
|---|---|
| **Relay** | Der „Schalter", der alle Aktionen im System der Reihe nach annimmt, abstempelt und signiert. Es gibt davon nur einen. |
| **Relay-Schlüssel** | Der digitale Stempel des Relays. Wer ihn hat, kann in seinem Namen stempeln. |
| **Ledger** | Das Kassenbuch: eine Liste aller Aktionen, in die nur angehängt, aber nie geändert wird. |
| **Genesis** | Die „Gründungsurkunde" eines Kassenbuchs: Regeln, Startkonten, Startguthaben. Sie darf danach nie ausgetauscht werden. |
| **Multisig 2-von-3** | Drei Schlüssel; für besonders heikle Aktionen (z. B. neues Guthaben schaffen) müssen **zwei** davon zustimmen. |
| **Preview** | Eine Test-Veröffentlichung auf Vercel, die bei jedem Hochladen eines Branches entsteht. **Production** wäre die „echte" Veröffentlichung. |
| **Branch** | Eine Arbeitskopie des Codes. `master` ist die Hauptlinie. |
| **PR (Pull Request)** | Ein Vorschlag, eine Arbeitskopie in die Hauptlinie zu übernehmen. **Draft** = noch nicht fertig. |
| **Merge** | Das Übernehmen eines PR in die Hauptlinie. |

---

## Teil 0 – Entscheidungen vom 2026-12-05

Die Projektverantwortlichen haben in einer Entscheidungsrunde (Multiple-Choice mit Claude, 2026-12-05) folgende Möglichkeiten gewählt. Das sind **Entscheidungen, noch keine Umsetzung**: an den Systemen wurde nichts geändert. Die Antworten sind Angaben der Projektverantwortlichen und nicht unabhängig geprüft.

| Nr. | Gewählte Möglichkeit | Stand der Umsetzung |
|---|---|---|
| E1 | Schrittweise: zuerst #17, dann #19 in `master` | offen |
| E2 | Production vorbereiten; zuerst ein eigenes Supabase-Projekt | offen |
| E3 | Relay-Schlüssel so lassen (gilt für die Testumgebung; für Production braucht es später einen eigenen Schlüssel) | keine Aktion nötig, Backup des Schlüssels bleibt **UNGEKLÄRT** |
| E4 | Manuelle Exporte vor wichtigen Testphasen | offen (erster Export fehlt; sichert nur die Datenbank, nicht den Relay-Schlüssel) |
| E5 | Wird nach der technischen Prüfung T1 entschieden | offen |
| E6 | Secret Scanning, Push Protection und Schutz für `master` | offen |
| E7 | Notion-Archiv im Projekt lassen, Rechte für `anon`/`authenticated` entziehen | offen |
| E8 | 14-Tage-Ledger weiterlaufen lassen; Rückzahlung von 100 Credits bei Deal `…ab` bewusst offen | Frist abgelaufen, siehe `ZWEITE-PRUEFUNG.md` |
| E9 | Browser-Tresor und Wiederherstellungs-Wörter parallel | offen (Entwicklung nötig) |
| E10 | Offene Beta | offen; **Hinweis:** erst nach E11 sinnvoll |
| E11 | Rechtliche Erstberatung einplanen | offen |
| E12 | Schriftliche Vereinbarung mit dem Partner „supreme“ | offen |
| E13 | Die drei Nutzer-Regeln vor dem Pilot durchgehen | offen |
| E14 | Offene PRs schließen oder mergen (nach Klärung von E12 für #1 und #3) | offen |
| Deals `…aa` | Bewusst offen lassen (je 100 Credits im 14-Tage- und Runtime-Ledger) | bewusst offen |

### Vorschlag für die Reihenfolge der Umsetzung (nicht verbindlich)

1. **Technische Prüfungen T1 bis T3** (2026-12-06): danach E5 entscheiden.
2. **E4:** ersten manuellen Export anlegen und lokal sicher ablegen.
3. **E6:** Secret Scanning, Push Protection und Schutz für `master` in den GitHub-Einstellungen einschalten.
4. **E7:** Rechte im Notion-Archiv entziehen (Entwickler, Datenbankänderung).
5. **E11 und E12:** Erstberatung und Vereinbarung mit dem Partner anstoßen (laufen länger).
6. **E1 und E14:** #17 prüfen und mergen, danach #19; Vorsicht: Ein Merge löst eine Production-Veröffentlichung in Vercel aus, die ohne Production-Variablen fehlschlägt (siehe E1, Teil G).
7. **E2:** eigenes Supabase-Projekt, eigene Genesis, eigener Schlüssel, Domain, Zugriffsschutz.
8. **E13, E9, E10:** vor dem Pilot; die offene Beta erst nach der Beratung (E11).

---

## Teil 1 – Überblick: Was ist Entscheidung, was nur Prüfung?

### 1.1 Entscheidungen (nur Sie können sie treffen)

| Nr. | Thema | Dringlichkeit | Stand Ihrer Antworten |
|---|---|---|---|
| E1 | Welcher Code wird die Hauptlinie? | hoch | Architektur ist entschieden (Vercel + Supabase); Branch offen |
| E2 | Nur Testbetrieb oder auch „echte" Veröffentlichung (Production)? | hoch | Vercel-Plan Hobby; Rest offen |
| E3 | Sicherheit der Schlüssel in Vercel (Relay-Schlüssel) | hoch | nicht beantwortet |
| E4 | Backups und Aufbewahrung der Daten | hoch | Free-Plan bekannt, Rest offen |
| E5 | Multisig-Schlüssel: Test oder echt, wer besitzt sie? | mittel (vor Pilot hoch) | nicht beantwortet |
| E6 | Schutz des GitHub-Repositorys | mittel | nicht beantwortet |
| E7 | Notion-Archiv im selben Datenbank-Projekt | mittel | nicht beantwortet |
| E8 | Umgang mit dem 14-Tage-Test-Ledger | mittel | nicht beantwortet |
| E9 | Schlüsselverwaltung für Nutzer (Wiederherstellung) | mittel (vor Pilot hoch) | „Weiß ich nicht" |
| E10 | Erste Nutzer und Start des Pilotbetriebs | mittel | „Noch nicht festgelegt" |
| E11 | Recht, Betreiber, Datenschutz | vor Pilot hoch | „Noch nicht vollständig geregelt" |
| E12 | Partner „supreme": Rechte, Listener, offene PRs | mittel | Partner bekannt, Vereinbarung offen |
| E13 | Spielregeln im Protokoll (Annahmen) | vor Pilot mittel | „Weiß ich nicht" |
| E14 | Alte PRs und Branches aufräumen | niedrig | „Weiß ich nicht" |

### 1.2 Nur technisch zu prüfen (keine Entscheidung nötig)

| Nr. | Prüfung | Wer kann sie machen |
|---|---|---|
| T1 | Gehören Ihre lokalen Schlüsseldateien zur aktiven Genesis? (Fingerabdruck-Vergleich) | **Sie** (am eigenen Rechner), Anleitung in 3.1 |
| T2 | Stimmt die lokale Genesis-Datei mit der in Vercel überein? (Hash-Vergleich) | **Sie**, Anleitung in 3.2 |
| T3 | Gibt es Datenbank-Backups in Supabase? | **Sie**, im Supabase-Dashboard, Anleitung in 3.3 |
| T4 | Besteht das Kassenbuch die vollständige Prüfung (Signaturen, Ketten)? | Entwickler / ich auf Anweisung |
| T5 | Warum weicht die Migrationsnummer ab (Datenbank `…165307`, Repository `…165042`)? | Entwickler |
| T6 | Antwortet die Preview-Adresse aktuell? | **Sie**, Anleitung in 3.4 |
| T7 | Warum enthält das 14-Tage-Ledger 479 statt 461 Einträge? | Entwickler (Skript-Läufe nachvollziehen) |
| T8 | Wer hat Schreibrechte auf GitHub, welche Actions-Secrets gibt es? | **Sie**, GitHub-Einstellungen, Anleitung in 3.5 |
| T9 | Wer ist Mitglied in Ihrer Supabase-Organisation? | **Sie**, Supabase-Dashboard, Anleitung in 3.5 |

**Empfohlene Reihenfolge:** zuerst T1 und T2 (Sie finden dabei heraus, was Sie lokal besitzen), dann E3, E4 und E6 (kleine, schnelle Sicherheitsgewinne), dann E1/E2 (Grundlage), danach E5 bis E14.

---

## Teil 2 – Entscheidungen im Einzelnen

### E1 – Welcher Code wird die Hauptlinie (`master`)?

**A. Was ist ungeklärt?**
Der Code, der tatsächlich in der Cloud läuft, liegt **nicht** in der Hauptlinie `master`, sondern in vier getrennten Arbeitskopien (Branches), davon drei als Entwurf-PR (#17, #18, #19). **BELEGT** [Übersicht Kap. 5.1]. Die Hauptlinie selbst ist in Vercel als „Production" fehlgeschlagen (kein Ausgabeordner), **BELEGT** [Kap. 5.2]. Die Branches bauen aufeinander auf: Die älteste Serverless-Basis steckt in #17, und #19 (14-Tage-Test) enthält #17. Der Branch #18 (FileStore) enthält #17, ist aber nicht in #19 enthalten. **BELEGT** [Kap. 5.1, „Branch-Beziehungen"].

**B. Warum ist das wichtig?**
Solange die Hauptlinie nicht der laufende Stand ist, weiß niemand sicher, was „das SkillX" eigentlich ist. Neue Mitwirkende arbeiten am falschen Stand, und eine echte Veröffentlichung ist nicht möglich.

**C. Möglichkeiten**
1. **#19 als neue Grundlage übernehmen.** Es enthält #17 und die Serverless-Basis, also den laufenden Stand. #18 folgt später oder gar nicht.
2. **Schrittweise übernehmen:** erst #17, dann #19 (und #18 getrennt). Jeder Schritt wird einzeln geprüft.
3. **Nichts übernehmen:** `master` bleibt die reine Protokoll-Basis, die Cloud-Version bleibt als Test-Branch.

**D. Vor- und Nachteile**

| | Sicherheit | Kosten/Aufwand | Wartbarkeit | Auswirkung |
|---|---|---|---|---|
| 1 | Ein großer Sprung, schwerer zu prüfen (rund 51 geänderte Dateien) | gering | gut danach | Beendet die Aufspaltung schnell |
| 2 | Besser prüfbar | mittel (mehr Schritte) | sehr gut | Sauberste Geschichte |
| 3 | Keine neue Gefahr, aber auch kein Fortschritt | keiner | schlecht (Aufspaltung bleibt) | Production bleibt kaputt |

**E. Empfehlung:** Möglichkeit 2, in der Praxis **#17 zuerst, danach #19**. #19 enthält #17 ohnehin, deshalb ist der Mehraufwand klein; so erkennt man Probleme früher. Wichtig: Nach einem Merge versucht Vercel automatisch eine Production-Veröffentlichung. Weil es **keine Production-Variablen** gibt (**BELEGT**), würde sie keinen funktionierenden Relay liefern (*Schluss*). Das ist unkritisch, aber erwartbar (siehe E2).

**F. Entscheidungsfrage:** *Soll der Cloud-Stand (zuerst #17, danach #19) nach einer Prüfung in die Hauptlinie übernommen werden: ja, nein oder erst später?*

**G. Danach:** GitHub: Prüfung der PRs, dann Merge (durch Sie oder auf Ihre Anweisung). Vercel: automatischer Production-Build; ohne Variablen kein funktionierender Relay. Supabase und lokale Dateien: keine Änderung.

---

### E2 – Nur Testbetrieb oder auch „echte" Veröffentlichung (Production)?

**A.** Entschieden ist: Vercel + Supabase, Vercel-Plan Hobby. **Nicht** festgelegt: Production-Variablen, eigene Domain, Zugriffsschutz. **BELEGT** (Variablenliste: nur Scope „preview"). Alle Preview-Adressen sind öffentlich erreichbar, ohne Passwort. **BELEGT** [Kap. 5.2].

**B.** Ohne Entscheidung bleibt unklar, ob SkillX nur ein Experiment ist oder ein Produkt werden soll. Eine öffentlich erreichbare Test-Schnittstelle, die Daten schreiben darf (nur mit gültigen Signaturen), ist für Tests in Ordnung, nicht für echte Werte.

**C.**
1. **Weiter nur Testbetrieb** über Previews. Production bleibt absichtlich leer.
2. **Production mit eigener Umgebung vorbereiten:** eigenes Supabase-Projekt, eigene Genesis und eigener Relay-Schlüssel, eigene Domain, Zugriffsschutz.
3. **Eigener Server** (Docker, Paket `ops/`). Durch Ihre Entscheidung (Vercel + Supabase) nicht mehr vorgesehen.

**D.**

| | Sicherheit | Kosten | Aufwand | Auswirkung |
|---|---|---|---|---|
| 1 | Testdaten, kein echter Wert | keine Mehrkosten | keiner | Fokus auf Qualität, kein Produktstart |
| 2 | Höchster Schutz möglich, aber erst nach Review sinnvoll | evtl. kostenpflichtige Pläne und Domain (Preise bei Vercel/Supabase selbst prüfen) | hoch | Basis für echte Nutzer |

**E. Empfehlung:** Möglichkeit 1 **jetzt**, Möglichkeit 2 **erst nach** einem Sicherheits-Review und nach den Entscheidungen E3 bis E5, E9 und E11. Der Grund: Vor dem Review würden Sie echte Schlüssel in ein System legen, das laut Projekt selbst nicht für echte Guthaben gedacht ist [Q02].

**F.** *Soll SkillX in den nächsten Monaten bewusst nur als Testsystem laufen (ja/nein)? Wenn nein: Ab wann soll eine echte Veröffentlichung geplant werden?*

**G.** Bei „nur Test": keine Änderungen. Bei „Production vorbereiten": GitHub Merge (E1), Vercel neue Variablen für Production und Domain, Supabase zweites Projekt und neue Migrationen, lokal neue Schlüssel und Genesis (siehe E3, E5).

---

### E3 – Wie sicher ist der Relay-Schlüssel in Vercel?

**A.** Der Relay-Schlüssel steht als geheime Variable `SKILLX_RELAY_PRIVATE_KEY` in Vercel. Er gilt für **jeden Preview-Branch**, nicht nur für den Test-Branch. **BELEGT** [Übersicht Kap. 11, A1]. Das Gleiche gilt für den Datenbank-Schlüssel `SUPABASE_SECRET_KEY`. Vercel zeigt den Wert nach dem Anlegen nicht mehr an. Ob es eine zweite Kopie (Datei `relay.key`) gibt, ist **UNGEKLÄRT**. Das Vercel-Team hat nur **ein** Mitglied. **BELEGT**.

**B.** Der Relay-Schlüssel ist die Identität des Kassenbuchs. Geht er verloren, kann diese Kette nicht fortgesetzt werden: neue Genesis, neues Kassenbuch [Q17]. Wer ihn in die Hände bekommt, kann gültige Quittungen stempeln. Weil er für jeden Preview-Build bereitsteht, könnte *Code in einem beliebigen Branch* ihn beim Bauen auslesen (*Schluss*). Das setzt voraus, dass jemand Code in das Repository bringen kann.

**C.**
1. **So lassen** (Testbetrieb).
2. **Gültigkeit einschränken:** Den Schlüssel nur für die Test-Branches setzen, die ihn brauchen (`feat/c8-14d-serverless-test`), und ein sicheres Backup der Datei anlegen (Passwort-Manager mit Dateianhang oder verschlüsselter USB-Stick, an zwei Orten).
3. **Schlüssel erneuern:** neuer Relay-Schlüssel, neue Genesis, neues Kassenbuch. Das ist nur dort sinnvoll, wo ein Neuaufbau ohnehin geplant ist.

**D.**

| | Sicherheit | Kosten | Aufwand | Auswirkung |
|---|---|---|---|---|
| 1 | niedrig | keine | keiner | Risiko bleibt |
| 2 | deutlich besser | keine | gering | Test-Ledger bleiben nutzbar |
| 3 | hoch (alter Schlüssel wird wertlos) | keine | hoch | Bestehende Test-Ledger sind danach „alte Kette" |

**E. Empfehlung:** Möglichkeit 2 und vorher T1 (prüfen, ob Sie `relay.key` besitzen). Es ist wenig Aufwand und senkt das Risiko spürbar. Möglichkeit 3 erst, wenn ohnehin eine neue Umgebung entsteht (E2).

**F.** *Darf der Relay-Schlüssel künftig nur für ausgewählte Test-Branches gelten, und wollen Sie, dass ich Ihnen eine Schritt-für-Schritt-Anleitung für das Backup erstelle?*

**G.** Vercel: Variablen-Gültigkeit anpassen (nur nach Ihrer Freigabe, durch Sie oder auf Ihre Anweisung). Lokal: Backup der Schlüsseldatei. GitHub und Supabase: keine Änderung.

---

### E4 – Backups und Aufbewahrung der Daten

**A.** Das Supabase-Projekt läuft im Free-Plan. **BELEGT** (Organisations-Plan `free`, Ihre Angabe stimmt überein). Ob es automatische oder manuelle Sicherungen gibt, konnte ich nicht sehen. **UNGEKLÄRT** [Kap. 11, E1]. Das Kassenbuch ist durch einen Datenbank-Schutz nur anfügbar, ersetzt aber kein Backup. Die Schlüsseldateien (Relay, Multisig, Tests) sind laut Ihren Angaben und laut Code nur lokal vorgesehen, ein Backup-Konzept ist nicht belegt.

**B.** Bei Datenverlust (Projekt gelöscht, Konto gesperrt, Fehler) wären die Test-Ledger und eventuell die Archivdaten weg. Die Test-Ledger sind durch Skripte neu erzeugbar (*Schluss* aus den Skripten), bei Echtdaten ginge das nicht.

**C.**
1. **Nichts tun** (nur Testdaten).
2. **Manuelle Exporte** vor wichtigen Testphasen (Datenbank-Auszug lokal speichern).
3. **Bezahlten Plan mit automatischen Backups** (Preise und Leistungsumfang auf der Supabase-Preisseite prüfen).

**D.**

| | Sicherheit | Kosten | Aufwand |
|---|---|---|---|
| 1 | niedrig | keine | keiner |
| 2 | mittel | keine | gering bis mittel (jedes Mal) |
| 3 | hoch | monatliche Kosten | gering |

**E. Empfehlung:** **Jetzt Möglichkeit 2**, kombiniert mit T3 (im Dashboard nachsehen, was es schon gibt). **Möglichkeit 3** zwingend vor dem ersten Pilot mit echten Nutzern. Notion-Archiv: Zusätzlich lokal exportieren, falls es nirgendwo sonst existiert (**UNGEKLÄRT**, ob Notion selbst noch eine Kopie hält).

**F.** *Dürfen die aktuellen Test-Ledger notfalls neu erzeugt werden (ja/nein)? Falls nein: Welche Inhalte müssen unbedingt erhalten bleiben (Test-Ledger, Notion-Archiv, anderes)?*

**G.** Supabase: nur Ansicht im Dashboard (T3). Lokal: Export-Dateien an einem sicheren Ort. Bei Möglichkeit 3: Plan-Wechsel in Supabase. Keine Änderung an Code oder Vercel.

---

### E5 – Multisig-Schlüssel: Test oder echt, und wer besitzt sie?

**A.** Die aktive Genesis legt drei Multisig-Mitglieder fest (öffentliche Schlüssel, Fingerabdrücke `7L+4bMTdAZ5l…`, `ebsfvQ4RoXiC…`, `350i/xTWRT/H…`); zwei müssen zustimmen. **BELEGT** [Kap. 11, A5]. Dieselben drei stehen in beiden Genesis. Wer die privaten Teile besitzt, ist **nicht belegt**. Sie vermuten, dass Ihre drei Multisig-Dateien dazugehören. Das lässt sich in 3.1 (T1) prüfen. Die Anleitung `make-tester-genesis.mjs` erzeugt solche Schlüssel als Test-Schlüssel in der Datei `multisig-keys.json` (Klartext), wenn man keine echten angibt (*im Code belegt*).

**B.** Multisig schützt vor einseitiger Geldschöpfung: Wer zwei Schlüssel hat, kann neues Guthaben ausgeben oder Regeln ändern. Liegen alle drei bei einer Person in einer Klartext-Datei, schützt das 2-von-3 praktisch nicht.

**C.**
1. **Test-Schlüssel behalten** (nur Testwährung).
2. **Vor dem Pilot neue Multisig-Schlüssel** auf drei verschiedenen Geräten/Personen, mit Hardware-Schlüsseln oder verschlüsselten Dateien.
3. **Schwelle senken** (z. B. 1-von-1) für einfachere Tests. Das wäre ein Rückschritt.

**D.**

| | Sicherheit | Kosten | Aufwand |
|---|---|---|---|
| 1 | niedrig, aber für Testwährung vertretbar | keine | keiner |
| 2 | hoch | evtl. Hardware-Schlüssel | mittel |
| 3 | sehr niedrig | keine | gering |

**E. Empfehlung:** Möglichkeit 1 **jetzt** (T1 durchführen, damit der Besitz geklärt ist), Möglichkeit 2 **verbindlich vor jedem echten Betrieb**. Möglichkeit 3 nicht empfohlen.

**F.** *Sollen die drei Multisig-Schlüssel später drei verschiedenen Personen oder Geräten gehören? Wenn ja: Wer wären die drei (Rollen genügen)?*

**G.** Lokal: T1 prüfen, Dateien sichern. Bei Möglichkeit 2 später: neue Genesis (neues Kassenbuch), Vercel/Supabase neue Umgebung (E2). Jetzt keine Änderung.

---

### E6 – Schutz des GitHub-Repositorys

**A.** Das Repository ist **öffentlich**. `master` ist **nicht geschützt**; **Secret Scanning und Push Protection sind deaktiviert**, Dependabot-Sicherheitsupdates sind aus. **BELEGT** [Kap. 11, C1]. In der gesamten Historie (179 Commits, alle Branches) fand ich **keine** Schlüssel oder Schlüsseldateien. **BELEGT** (mit Grenze: Suche nach bekannten Mustern).

**B.** Wird einmal versehentlich eine Schlüsseldatei hochgeladen, bemerkt es niemand automatisch. In einem öffentlichen Repository wäre ein Schlüssel sofort für alle lesbar und müsste als verloren gelten.

**C.**
1. **Nichts ändern.**
2. **Secret Scanning und Push Protection einschalten** (bei öffentlichen Repositories in der Regel kostenlos, in den GitHub-Einstellungen prüfen).
3. **Zusätzlich `master` schützen:** Änderungen nur per PR, mindestens Pflicht zur erfolgreichen Prüfung (CI).

**D.**

| | Sicherheit | Kosten | Aufwand | Wartbarkeit |
|---|---|---|---|---|
| 1 | niedrig | keine | keiner | – |
| 2 | deutlich besser | keine | sehr gering | gut |
| 3 | zusätzlich Schutz vor Versehen | keine | gering | als Einzelperson etwas umständlicher (Sie können Ausnahmen für sich zulassen) |

**E. Empfehlung:** Möglichkeit 3. Der Schalter für Secret Scanning ist der wichtigste und billigste Schritt.

**F.** *Soll das Repository mit Secret Scanning, Push Protection und Schutz für `master` abgesichert werden: ja oder nein?*

**G.** GitHub: Einstellungen unter „Settings → Code security" und „Branches" (durch Sie oder auf Ihre Anweisung). Vercel, Supabase, lokal: keine Änderung.

---

### E7 – Notion-Archiv im selben Datenbank-Projekt?

**A.** Im Supabase-Projekt „SkillX" liegt neben den Kassenbüchern ein Archiv Ihres früheren Notion-Wissens: Schema `skillx` (47 Dokumente, 12 Aufgaben, 23 Wissenseinträge, 4 Incidents) und `public.notion_*`. **BELEGT** [Kap. 5.3]. Die Tabellen `public.notion_*` geben den Rollen `anon` und `authenticated` Tabellenrechte; nur ein Zeilenschutz ohne Regeln (RLS ohne Policy) sperrt sie. **BELEGT**. Ob diese Daten jemand außer Ihnen sehen darf, ist nicht festgelegt.

**B.** Eine spätere Änderung im Zeilenschutz oder neue Regeln könnten interne Projektinhalte öffentlich machen. Zudem vermischt es Test-Betriebsdaten mit privatem Wissen.

**C.**
1. **So lassen.**
2. **Rechte für `anon`/`authenticated` entziehen**, Archiv im selben Projekt behalten.
3. **Archiv auslagern** (lokal oder in ein eigenes privates Projekt) und aus dem SkillX-Projekt entfernen.

**D.**

| | Sicherheit | Kosten | Aufwand |
|---|---|---|---|
| 1 | gering, aber heute ohne bekannte Lücke | keine | keiner |
| 2 | gut | keine | gering (eine kleine Datenbank-Änderung durch einen Entwickler) |
| 3 | sehr gut | evtl. weiteres Projekt | mittel (Export, Prüfung, Löschen) |

**E. Empfehlung:** Möglichkeit 2 kurzfristig, Möglichkeit 3 mittelfristig. Vor jeder Löschung Backup (siehe E4).

**F.** *Soll das Notion-Archiv im SkillX-Datenbankprojekt bleiben: ja, bleibt (mit gesperrten Rechten), oder auslagern?*

**G.** Supabase: nach Ihrer Freigabe eine kleine Änderung der Rechte (Datenbank-Änderung, nicht von mir ohne Auftrag). Lokal: Export. GitHub/Vercel: keine Änderung.

---

### E8 – Umgang mit dem 14-Tage-Test-Ledger

**A.** Das Ledger `skillx_c8_14d_test` hat 479 Einträge, geschrieben in drei Phasen (2026-11-26, 2026-11-27, 2026-11-29). Die letzten Einträge (u. a. `DisputeResolved`) stammen vom 2026-11-29, 13:26 UTC. **BELEGT** [Kap. 5.3]. Auf den Streit folgt eine 3-Tage-Berufungsfrist (Ende: 2026-12-02, 13:26:32 UTC); sie ist ohne Berufung verstrichen, die Auszahlung der 100 Credits an den Käufer steht aus. Das Ledger steht am 2026-12-04 unverändert bei Eintrag 479. **BELEGT** (siehe `ZWEITE-PRUEFUNG.md`, Abschnitte 0 und 1). Das heißt für Möglichkeit 2 („einfrieren“): Vorher entscheiden, ob die Rückzahlung noch eingereicht oder bewusst offen gelassen wird. Ein vollständiger 14-Tage-Partnertest ist laut Ihrer Angabe nicht nachgewiesen. Das Runbook erwartet 461 Einträge, vorhanden sind 479. **WIDERSPRÜCHLICH** (siehe T7).

**B.** Die Test-Adresse ist öffentlich und beschreibbar (mit gültigen Signaturen). Das Ledger ist der einzige Beleg für einen durchlaufenen Streitfall mit Jury. Er sollte nicht unbemerkt verändert oder gelöscht werden.

**C.**
1. **Weiterlaufen lassen** für den Partnertest.
2. **Als abgeschlossen erklären und einfrieren:** Auszug lokal sichern, Dokumentation des Ergebnisses, danach nicht mehr beschreiben.
3. **Neues Ledger für einen sauberen Partnertest** aufsetzen (neues Schema, neue Genesis), das alte als Archiv behalten.

**D.**

| | Nachvollziehbarkeit | Aufwand | Risiko |
|---|---|---|---|
| 1 | Verwässert die Beweislage | keiner | Weitere ungeklärte Einträge |
| 2 | Gut | gering | gering |
| 3 | Sehr gut für den Partnertest | hoch | mittel |

**E. Empfehlung:** Möglichkeit 2 sofort; Möglichkeit 3 erst, wenn der Partnertest wirklich stattfinden soll (siehe E10, E12). Vor dem Einfrieren T7 abklären.

**F.** *Gilt der C8-Jurytest als abgeschlossen, und soll das 14-Tage-Ledger gesichert und eingefroren werden?*

**G.** Supabase: Auszug lesen/exportieren (T4/T7). GitHub: kurze Notiz im Runbook. Vercel/lokal: keine Änderung. Technisches „Einfrieren" (z. B. Schreibzugriff sperren) wäre eine eigene Änderung an Vercel-Variablen oder Datenbank und braucht Ihre ausdrückliche Freigabe.

---

### E9 – Schlüsselverwaltung für Nutzer (Wiederherstellung)

**A.** Nutzer halten ihren Schlüssel in einem verschlüsselten **Tresor im Browser** (`vault.ts`, Export als `skillx-vault.json`). Im Test-Setup ist der Wiederherstellungsschlüssel **gleich** dem Kontoschlüssel. **BELEGT** [Kap. 3.3, 11 A13]. Daneben gibt es ein fertiges Paket `keystore` mit **Wiederherstellungs-Wörtern** (wie bei einer Krypto-Wallet), das die Web-Oberfläche aber nicht nutzt. **BELEGT**. Schlüsseltausch (Rotation) hat keine Oberfläche.

**B.** Vergisst ein Nutzer sein Tresor-Passwort oder verliert den Browser, ist sein Konto samt Guthaben weg. Ohne getrennten Wiederherstellungsschlüssel gibt es keinen Notausgang.

**C.**
1. **Browser-Tresor beibehalten.**
2. **`keystore` einbauen:** Konten mit 12 oder 24 Wiederherstellungs-Wörtern und getrenntem Notfallschlüssel.
3. **Beide Wege** zeitweise parallel anbieten.

**D.**

| | Sicherheit | Aufwand | Nutzerfreundlichkeit |
|---|---|---|---|
| 1 | Konto verloren bei Passwortverlust | keiner | einfach |
| 2 | Wiederherstellung möglich | mittel bis hoch (UI, Tests, Prüfung) | mehr Schritte beim Anlegen |
| 3 | wie 2, aber zwei Systeme | hoch | komplex |

**E. Empfehlung:** Möglichkeit 2 als Ziel, **noch nicht umsetzen**, sondern vor dem Pilot (E10). Für reine Tests reicht 1. Dass Sie die Frage nicht beantworten können, ist in Ordnung: Es ist eine Produktentscheidung, keine technische.

**F.** *Sollen normale Nutzer ihr Konto später mit einer Wiederherstellungs-Wortliste retten können, auch wenn die Anmeldung dadurch aufwendiger wird: ja, nein oder unsicher?*

**G.** Bei „ja": Entwicklungsarbeit in GitHub (Web-App), danach Tests und Review. Vercel/Supabase: nur Neuveröffentlichung. Heute keine Änderung.

---

### E10 – Erste Nutzer und Start des Pilotbetriebs

**A.** „Noch nicht festgelegt" (Ihre Angabe). Offen ist: Wer macht mit, wie kommen Konten ins System (Genesis oder Einladung durch den Inviter), wer gibt Testwährung aus (heute: ein Inviter-Schlüssel und Multisig). **BELEGT** [Kap. 2.2, 11 A10].

**B.** Ohne Zielgruppe lässt sich nicht entscheiden, welche Funktionen (Katalog/Suche, Benachrichtigungen, Streit-Oberfläche) wirklich nötig sind. Diese fehlen heute. **BELEGT** [Kap. 4].

**C.**
1. **Geschlossener Test** mit wenigen bekannten Personen (z. B. 3 bis 10), nur Testwährung.
2. **Offene Beta** für Interessierte.
3. **Noch kein Nutzerkontakt**, weiter nur interne Tests.

**D.**

| | Sicherheit | Aufwand | Aussagekraft |
|---|---|---|---|
| 1 | gut (kontrolliert) | mittel | hoch für Bedienbarkeit und Streitpfad |
| 2 | geringer (Missbrauch möglich) | hoch (Moderation fehlt) | höher, aber riskant |
| 3 | höchste | keiner | gering |

**E. Empfehlung:** Möglichkeit 1, **nachdem** E1 bis E4 und E11 geklärt sind. Jury-Streit braucht mindestens 3 Juroren mit ausreichend Aktivität; mit nur 6 Testkonten und der Hürde von 20 Deals/5 Gegenparteien in der Test-Policy ist die Auswahl begrenzt (*Schluss* aus der Genesis).

**F.** *Wer soll SkillX als Erstes ausprobieren (Anzahl und Art der Personen), und soll es dabei ausschließlich Testwährung geben?*

**G.** Je nach Antwort: Anleitungen und Konten vorbereiten (lokal), neue Genesis mit passender Policy (neue Umgebung, E2), Vercel/Supabase wie in E2.

---

### E11 – Recht, Betreiber und Datenschutz

**A.** Sie sagen: Rechtlich ist SkillX noch nicht vollständig geregelt. Offen ist, was geregelt und was nicht ist. **UNGEKLÄRT**. Themen laut Projekt: interne Währung (kein Zahlungsmittel?), Streitentscheidung durch Juroren, Pseudonymität, Datenspeicherung in der Cloud (Supabase `eu-central-1`, Vercel-Funktionen in `iad1`, USA) **BELEGT** [Kap. 5.2, 5.3].

**B.** Solange nur Testwährung und bekannte Testpersonen beteiligt sind, ist das Risiko klein. Bei echten Nutzern oder echtem Wert können Pflichten entstehen (z. B. Datenschutz, Verbraucherrecht, evtl. Zahlungsdienste-Recht), je nach Land und Gestaltung. Hier kann ich keine verbindliche Auskunft geben.

**C.**
1. **Reiner Test ohne reale Werte**, klar so kommuniziert (Test, keine Auszahlung, keine Gegenleistung).
2. **Rechtliche Erstberatung** vor dem Pilot einplanen (Währung, AGB, Datenschutzerklärung, Haftung, Rolle der Jury).
3. **Selbst recherchieren** und bei Bedarf nachbessern.

**D.**

| | Sicherheit/Risiko | Kosten | Aufwand |
|---|---|---|---|
| 1 | niedrig, solange nichts Reales passiert | keine | gering |
| 2 | geringstes Restrisiko | Beratungskosten | mittel |
| 3 | schwer einschätzbar | keine | mittel |

**E. Empfehlung:** Möglichkeit 1 jetzt und Möglichkeit 2 **vor** dem ersten Pilot mit echten Personen. Bereiten Sie die Fragen schriftlich vor: Wer ist Betreiber? Was ist die Währung rechtlich? Wer haftet bei Fehlentscheidungen der Jury? Wo liegen die Daten?

**F.** *Wollen Sie vor dem ersten Pilot eine rechtliche Erstberatung einplanen, und wer soll als Betreiber auftreten (Sie persönlich, eine Firma)?*

**G.** Keine Änderung an GitHub, Vercel, Supabase oder Dateien. Ergebnis fließt später in Texte (Nutzungsbedingungen, Datenschutz) und in die Policy.

---

### E12 – Partner „supreme": Rechte, Listener, offene PRs

**A.** In `skill-exchange-ledger/CONTRIBUTORS.md` ist ein Partner „supreme" (GitHub `vasanthshettihallirajesh-netizen`) genannt, Autor des Listeners (erkennt Kreishandel) und des Report-Receivers. PR #4 wurde gemergt (2026-10-31). Offen sind PR #1 (Listener-Prototyp) und #3 (Lückenanalyse), PR #2 ist geschlossen. **BELEGT** [Q42]. Die Datei sagt selbst, dass sie **keine** Urheber- oder Nutzungsrechte regelt. Ob eine Vereinbarung existiert, ist **UNGEKLÄRT**. Der Partnertest stand laut „Project Hub" am 2026-11-09 noch aus. Wer Listener und Receiver betreibt, ist **UNGEKLÄRT** (Ihre Angabe: „Weiß ich nicht").

**B.** Ohne Vereinbarung ist unklar, wem der Code gehört, ob er in einem Produkt genutzt werden darf und wie der Partner beteiligt ist. Das kann später Streit und Verzögerung bedeuten.

**C.**
1. **Kurze schriftliche Vereinbarung** (Lizenz/Urheberschaft, Namensnennung, Beteiligung).
2. **Beiträge ersetzen oder entfernen** (nicht empfohlen, da PR #4 schon in `master` ist).
3. **So lassen.**

**D.**

| | Rechtssicherheit | Aufwand | Beziehung |
|---|---|---|---|
| 1 | hoch | gering bis mittel | klar |
| 2 | mittel | hoch | belastend |
| 3 | niedrig | keiner | offen |

**E. Empfehlung:** Möglichkeit 1, **bevor** #1 und #3 gemergt oder geschlossen werden. Der Listener ist nur lesend und läuft außerhalb des Kassenbuchs [Q36]; er wird für einen ersten Test nicht gebraucht und muss nicht betrieben werden (*Schluss*).

**F.** *Gibt es mit „supreme" eine schriftliche Vereinbarung? Falls nein: Soll sie vor dem Pilot angestoßen werden?*

**G.** GitHub: erst nach Klärung PR #1/#3 mergen oder schließen. Keine Änderung an Vercel, Supabase, lokalen Dateien.

---

### E13 – Spielregeln im Protokoll (Annahmen)

**A.** Das Protokoll v1 ist „eingefroren", enthält aber bewusst markierte Annahmen. **BELEGT** [Q07]. Die drei, die Nutzer unmittelbar spüren:
- **Rückerstattung ohne Gebühr:** Wenn der Verkäufer nicht liefert, bekommt der Käufer sein Geld ohne Abzug zurück.
- **Ablehnung ohne Streit:** Lehnt der Käufer ab und niemand eröffnet innerhalb von 7 Tagen einen Streitfall, ist die Ablehnung endgültig und der Käufer erhält den Betrag zurück.
- **Abstimmungsfrist der Jury:** 3 Tage in der Spezifikation (im Test 14 Tage).

Weitere, eher technische Annahmen betreffen die Zufallsquelle für die Jury, fehlende Beweise und nicht gelistete Prüfdienste.

**B.** Eine Änderung nach dem Start ist teuer: Alle Beteiligten müssten die neuen Regeln annehmen, bestehende Kassenbücher würden nicht mehr passen.

**C.**
1. **Als gesetzt lassen** bis nach dem Pilot.
2. **Die drei Nutzer-Regeln vor dem Pilot in einfachen Worten durchgehen** und gegebenenfalls anpassen.
3. **Alles neu bewerten** (Workshop mit Fachleuten).

**D.**

| | Risiko | Aufwand |
|---|---|---|
| 1 | Unpassende Regeln erst im Pilot sichtbar | keiner |
| 2 | gering | gering |
| 3 | sehr gering | hoch |

**E. Empfehlung:** Möglichkeit 2. Die technischen Annahmen (Zufall, Beweise) bleiben bis zum Sicherheits-Review unangetastet.

**F.** *Wollen Sie die drei Nutzer-Regeln (Rückerstattung, Ablehnung ohne Streit, Abstimmungsfrist) vor dem Pilot in einfachen Worten durchsprechen?*

**G.** GitHub: ggf. Änderung der Spezifikation und der Policy (neue Genesis). Vercel/Supabase: nur bei neuer Umgebung (E2). Heute keine Änderung.

---

### E14 – Alte PRs und Branches aufräumen

**A.** Das Repository hat 19 Branches (davon einer von mir für die Dokumentation) und drei ältere offene PRs: #1 und #3 (Partner, 2026-10-24/25) und #12 („Fix load test import on Windows", von Ihnen, 2026-11-03). **BELEGT**. Welche davon noch gebraucht werden, ist **UNGEKLÄRT** („Weiß ich nicht"). Zuordnung der Branch-Namen zu Inhalten habe ich nur für die vier Cloud-Branches belegt.

**B.** Ein unübersichtliches Repository erschwert neuen Mitwirkenden den Einstieg und verschleiert, welcher Stand gilt. Branch-Löschen ist kaum rückgängig zu machen (für fremde Branches kein Zugriff nötig).

**C.**
1. **Nichts tun.**
2. **Offene PRs schließen oder mergen** nach Klärung (E12 für #1, #3).
3. **Branches sichten und gemeinsam entscheiden**, wobei erledigte Branches nach Backup gelöscht werden.

**D.**

| | Risiko | Aufwand | Übersicht |
|---|---|---|---|
| 1 | keines | keiner | schlecht |
| 2 | gering | gering | besser |
| 3 | gering bei Vorsicht | mittel | gut |

**E. Empfehlung:** Möglichkeit 2 und 3 nacheinander: zuerst nach E1 und E12, dann Branches einzeln sichten. Nichts löschen, bevor Sie eine Liste gesehen und freigegeben haben. Ich kann die Liste mit Inhalt und Alter erstellen.

**F.** *Soll ich nach E1 und E12 eine Liste aller Branches mit Inhalt und letztem Datum erstellen, damit Sie über Löschen oder Behalten entscheiden können?*

**G.** GitHub: Schließen/Löschen nur nach Ihrer Freigabe. Vercel: bei Branch-Löschung verschwinden zugehörige Preview-Variablen nicht automatisch, sie wären separat zu prüfen. Supabase/lokal: keine Änderung.

---

## Teil 3 – Technische Prüfungen, die Sie selbst durchführen können

**Wichtig bei allen Dateien mit Schlüsseln:** Öffnen Sie sie nur lokal, kopieren Sie nie private Teile (`privateKey`, Inhalt von `relay.key`, `inviter.key`) in Chats, E-Mails oder Dokumente.

### 3.1 T1 – Gehören Ihre Schlüsseldateien zur aktiven Genesis?

Die Test-Skripte schreiben `multisig-keys.json` und `extra-keys.json` als Liste von Einträgen mit `publicKey` (öffentlich) und `privateKey` (geheim) [Skripte `tools/manual/make-tester-genesis.mjs`]. So prüfen Sie:

1. Öffnen Sie die Datei in einem Texteditor und sehen Sie nur auf die Zeilen **`publicKey`**.
2. Jeder öffentliche Schlüssel beginnt mit `MCowBQYDK2VwAyEA`. Vergleichen Sie die **nächsten 12 Zeichen** mit dieser Liste (aus der aktiven Genesis, **BELEGT**):

| Rolle | Fingerabdruck (12 Zeichen nach dem Präfix) |
|---|---|
| Multisig-Mitglied 1 | `7L+4bMTdAZ5l` |
| Multisig-Mitglied 2 | `ebsfvQ4RoXiC` |
| Multisig-Mitglied 3 | `350i/xTWRT/H` |
| Relay (öffentlich) | `oGokUzOPTvWn` |
| Startkonto 1 | `9Qk4cMXjCcm1` |
| Startkonto 2 (zugleich Inviter und Checker) | `Dc6jmB1HYDff` |
| Startkonto 3 | `WxwJomV+Tq57` |
| Startkonto 4 | `e2WUGT/husnT` |
| Startkonto 5 | `iQn5OBU/ZfSI` |
| Startkonto 6 | `u+QnjNeKiEus` |

3. Notieren Sie, **welche Datei welche Fingerabdrücke enthält**. Passen alle drei Multisig-Fingerabdrücke zu Ihren drei Dateien, besitzen Sie die privaten Teile (**dann wäre E5/„Wo liegen die Schlüssel?" gelöst**). Passen sie nicht, sind es andere Schlüssel, und der Besitz der echten Multisig-Schlüssel ist ungeklärt.
4. Für den **Relay-Schlüssel** (`relay.key`) zeigt das Verwaltungsprogramm beim Erzeugen eine Zeile `public_key=…`. Ist die Datei da, können Sie damit den öffentlichen Teil neu ausgeben lassen (Anleitung in `skillx-web/SMOKETEST.md`, Befehl `keygen`); er muss mit `oGokUzOPTvWn…` beginnen. Wenn Sie unsicher sind, lassen Sie sich helfen, ohne den Dateiinhalt zu zeigen.

### 3.2 T2 – Stimmt die lokale Genesis-Datei?

Unter Windows (PowerShell, wie in der Anleitung `SMOKETEST.md`): `Get-FileHash genesis-14d.json -Algorithm SHA256` (bzw. `genesis.json`). Das Ergebnis muss **entweder** `6980d098fef7131e70f7240df5e28913f2d21f2b4720a88496bdeb8e0eeda4e4` (14-Tage-Test) **oder** `f6f0cc2feac2d6e4c58b9d1a7d01da5f474f9a42785af2978f773f197367c54e` (übrige Previews) lauten (Kleinbuchstaben). Beide Werte sind öffentlich. Stimmt keiner, ist es eine andere oder veränderte Datei.

### 3.3 T3 – Backups in Supabase

Supabase-Dashboard → Ihr Projekt „SkillX" → **Database → Backups**. Notieren Sie, ob dort Sicherungen oder Wiederherstellungspunkte stehen und von wann. Link: `https://supabase.com/dashboard/project/ppfimytabiidxlklfcah` (Link, nicht von mir aufgerufen).

### 3.4 T6 – Antwortet die Preview?

Öffnen Sie im Browser die Relay-Basisadresse des Runbooks mit `/v1/health` am Ende: `https://skillx-web-git-feat-c8-14d-serverless-test-lukaspsenner12-1356.vercel.app/api/relay/v1/health`. Eine kurze Statusantwort heißt: erreichbar. (Pfad aus dem Runbook abgeleitet, von mir nicht aufgerufen.)

### 3.5 T8 und T9 – Wer hat Zugriff?

- **GitHub:** Repository → Settings → **Collaborators** (Wer darf schreiben?), → **Secrets and variables → Actions** (welche Geheimnisse gibt es?), → **Security → Code scanning**.
- **Supabase:** Organisation → **Team** (Mitglieder).
- **Vercel:** Zugriff ist bereits geprüft: **1 Mitglied** (Rolle OWNER) **BELEGT**.

### 3.6 Prüfungen, die ein Entwickler (oder ich auf Anweisung) übernimmt

- **T4:** Die drei Ledger mit dem Projekt-Prüfprogramm vollständig verifizieren (Signaturen, Ketten, Buchhaltungsgleichung). Bisher nur Prüfsummen (**TEILWEISE BELEGT**).
- **T5:** Migrationen von Repository und Datenbank gegenüberstellen (`supabase_migrations`-Tabelle gegen den Ordner `supabase/migrations` im Branch). **WIDERSPRÜCHLICH** in den Versionsnummern.
- **T7:** Die Skript-Läufe des 14-Tage-Tests nachvollziehen (Einträge 440–479 nach Zeit und Typ) und erklären, woher 74 Deals und 2 Streitfälle kommen.

---

## Teil 4 – Was bleibt, wenn Sie nichts entscheiden?

Nichts bricht. Die Test-Umgebung läuft weiter, aber:
- Die Hauptlinie bleibt unbrauchbar für eine echte Veröffentlichung (E1, E2).
- Der Relay-Schlüssel bleibt für jeden Preview-Branch erreichbar (E3) und eventuell ohne zweite Kopie.
- Das Repository erkennt eingecheckte Schlüssel nicht (E6).
- Es gibt keine belegten Backups (E4).

Die **schnellsten Sicherheitsgewinne** sind T1/T2 (Klarheit über Ihre lokalen Dateien), E6 (Schalter in GitHub), E3 (Gültigkeit des Relay-Schlüssels) und E4 (Backup-Export). Alle vier ändern am Verhalten von SkillX nichts.
