# Roadmap

- [x] Klikflader: Fold alle, Vis som og tidsjustering mindst 44×44 px med 8 px luft
- [x] Mørk fejlfarve: adskil tekst/ikoner fra knapbaggrunde og dokumentér i DESIGN.md

- [x] Fjern offline-køen; fejl i gem-vinduet; ryd precisely.offline-queue.v1
- [x] Fjern measurements.hidden og measurements.category
- [x] Erstat measurements.category med category_id + backfill
- [x] Normalisér kategoripræferencer (sort_order, hidden, last_category_id) og fjern gamle profilkolonner
- [x] CHECK-regler på measurements (ms >= 0, ended_at >= started_at)
- [x] Teknisk oprydning (ubrugte komponenter og pakker)
- [x] Løbende tid i browserfanen
- [x] Mørk tilstand (Lyst / Mørkt / Følg systemet)
- [x] Farvetokens: success #15803d, mørk primary #9333ea, destructive #b91c1c i DESIGN.md
- [x] Knapstørrelser min. 44×44 px med 8 px luft: Kategorier (flyt/omdøb/slet), Invitation (vis + kopiér), Oversigt (I dag, Slet dag)
- [x] DESIGN.md: typografi-undtagelse for timerens tal (systemets fastbredde, tabular-nums, vægt 500)
