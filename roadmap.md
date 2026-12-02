# Roadmap

- [x] Fjern offline-køen; fejl i gem-vinduet; ryd precisely.offline-queue.v1
- [x] Fjern measurements.hidden og measurements.category
- [x] Erstat measurements.category med category_id + backfill
- [x] Normalisér kategoripræferencer (sort_order, hidden, last_category_id) og fjern gamle profilkolonner
- [x] CHECK-regler på measurements (ms >= 0, ended_at >= started_at)
- [x] Teknisk oprydning (ubrugte komponenter og pakker)
- [x] Løbende tid i browserfanen
- [x] Mørk tilstand (Lyst / Mørkt / Følg systemet)
- [ ] Farvetokens: success til #15803d, mørk primary til #9333ea, destructive #b91c1c i DESIGN.md (kun styles.css + DESIGN.md)
- [ ] Knapstørrelser min. 44×44 px med 8 px luft: Indstillinger (flyt op/ned, omdøb, slet; vis/skjul + kopiér adgangsnøgle) og Oversigt (I dag, Slet dag)
- [ ] DESIGN.md: typografi-undtagelse for timerens tal (systemets fastbredde, tabular-nums, vægt 500)
