# Affenbande

Klettertagebuch für die Leistungsgruppe (Bouldern, Lead & Speed), Saison 2026/27.

Die App ist im Stil einer alpinen Kletterhalle gestaltet: Affen schwingen an Seilen, die Wand ist voller bunter Griffe.

## Was drin ist

**Für die Kinder**
- **Basislager:** nächstes Training mit Technik der Woche, Countdown zum nächsten Wettkampf, eigener Fokus, Stempelheft und Nachrichten der Trainerin.
- **Tagebuch:** Einträge für Training, Wettkampf und freie Gedanken, mit Stimmung, Anstrengung und Schmerz-Check.
- **Gipfelpfad:** die 6 Phasen des Saisonplans als Etappen auf einem Berg, alle Wochen, Technik-Lexikon und Kletterwissen.
- **Kalender:** Montag Bouldern, Mittwoch Klettern & Speed, ohne Hamburger Schulferien und Feiertage, dazu die Wettkämpfe.
- **Ziele:** Vision, Saisonziele, Stärken & Schwächen als Netzdiagramm, 2 Fokus-Felder mit Übungen.
- **Sammeln:** Hüttenstempel für Meilensteine, Kartenpäckchen mit 28 Gipfelkarten, Freundschaften, Kartentausch und Kletter-Quartett.

**Für die Trainerin**
- Gruppe, Einheiten mit Anwesenheit, Wettkämpfe, Challenges.
- **Mein Weg:** persönliche Leistungs-Roadmap mit Leistungstests, Mesozyklus-Plan (rote, gelbe, grüne Einheiten) und Trainingslog.

## Aufbau

```
src/           Quellcode (Daten, Zeichnungen, App-Logik, Styles)
build.py       baut daraus die eine Datei index.html
index.html     fertige App (für GitHub Pages)
```

Nach Änderungen in `src/`:

```
python3 build.py
```

## Speicherung

Die App speichert ihre Daten aktuell in der Datenbank von claude.ai (`claude.use("db")`). Außerhalb von claude.ai, zum Beispiel auf GitHub Pages, startet sie im **Demo-Modus**: Kinder-PIN `1234`, Trainer-PIN `0000`, nichts wird gespeichert.

Für den Betrieb außerhalb von claude.ai braucht die App einen eigenen Datenbank-Dienst, zum Beispiel Supabase.

Im Repo liegen keine Daten der Kinder, nur der Code und der Saisonplan.
