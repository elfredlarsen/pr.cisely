# Designguide – pr:cisely

Sagsbehandleren i skranken skal kunne måle tiden uden at bruge for meget mental belastning, også midt i en samtale og med mange afbrydelser. Derfor gælder: få valg, store knapper, samme udtryk overalt og tydelig feedback.

Guiden gælder for alt, der bygges i pr:cisely.

---

## Stilprompt

Lovable skal følge designguiden ved alle ændringer af brugerfladen (det står i `AGENTS.md`). Stilprompten sammenfatter stilen og bruges, når der skal laves nyt design.

> Brug et *calm*, *minimal* design med et *clean*, *sleek* look med *glassmorphism*, *soft rounded corners* og *subtle depth*. Lys neutral baggrund, én lilla accentfarve (#9333ea), *soft shadows* og *generous whitespace*. Skriften er Poppins. Den samlede tone skal føles *clear and trustworthy*.

---

## 1. Principper

| Princip | Regel |
|---|---|
| **Fitts' lov** | Klikbare elementer skal være mindst 44 × 44 px med mindst 8 px luft imellem på alle skærmstørrelser. |
| **Millers lov** | Information skal grupperes og opsummeres. |
| **Gestalt** | Det, der hører sammen, skal stå samlet. |
| **Gradvis afsløring** | Sjældne funktioner skal ligge i en menu, ikke på forsiden. |
| **Konsistens** | Skrift, knapper, farver, hjørner og ord skal være de samme på alle sider. Samme farve skal altid betyde det samme (afsnit 3), og samme ting skal altid hedde det samme (afsnit 6). |
| **Nielsen** | Status skal altid være synlig. Det, der ikke kan fortrydes, skal bekræftes. Alt andet skal kunne fortrydes. |

---

## 2. Tilgængelighed (WCAG 2.1 AA)

- Kontrasten skal være mindst 4,5:1 for tekst og 3:1 for stor tekst.
- Alt skal kunne bruges med tastatur, og fokus skal altid være synligt.
- Farve må aldrig stå alene. Der skal også være tekst eller ikon.
- Animationer skal afkortes, når brugeren har valgt reduceret bevægelse.
- Al tekst skal være på dansk.

---

## 3. Farver

| Rolle | Lyst tema | Mørkt tema |
|---|---|---|
| Baggrund | #fafafa | #0f0f12 |
| Kort og dialoger | #ffffff | #18181c |
| Tekst | #1a1a1a | #ededf0 |
| Sekundær tekst | #666666 | #a1a1aa |
| Kant | #e6e6ea | #2e2e35 |
| Primær (knapper, fokus) | #9333ea | #9333ea (som tekst: #c084fc) |
| Bekræftelse | #15803d | #10b981 |
| Pause (stopur) | #1d4ed8 | #1d4ed8 |
| Fejl og slet | #b91c1c | #dc2626 (som tekst: #f87171) |
| Advarsel (med mørk tekst) | #ffd23a | #ffd23a |
| Info | #0e7490 | #0e7490 |
| Pause | #1d4ed8 | #1d4ed8 |

- Kun farverne i tabellen må bruges. Alle par opfylder kravet til kontrast, og nye farver skal måles, før de tages i brug.
- Signaturgradienten (#6366f1 → #9333ea → #d946ef) må kun bruges i logo og favicon.

---

## 4. Skrift og komponenter

- **Skrift:** Poppins skal bruges overalt, undtagen i uret. Overskrifter skal have vægt 600 og brødtekst 400.
- **Uret:** tallene skal bruge systemets skrift med fast bredde og vægt 500, så de ikke hopper.
- **Stopurets knapper:** skal være tre lige store knapper på faste pladser, 56 px høje, med glaseffekt, tekst og ikon.
  - Start/Fortsæt skal være grøn (#15803d), Pause blå (#1d4ed8) og Afslut lilla (#9333ea).
  - Nulstil skal være en lys sekundær knap.
  - Før start skal Nulstil og Afslut være dæmpede.
- **Hjørner:** knapper og felter skal have 12 px, kort 16 px og dialoger 20 px.
- **Menulinjen:** skal være frostet glas.
- **Mus over:** klikbare elementer skal ændre sig, når musen er over dem.
- **Beskeder:** skal vises nederst i midten og må ikke dække knapperne. Fortryd vises i 5 sekunder, andre beskeder i 3.

---

## 5. Bekræft eller fortryd

| Handling | Regel |
|---|---|
| Kan ikke fortrydes (slet dag, alt eller konto) | Skal bekræftes med „Annuller“ og „Slet“. |
| Kan fortrydes (slet én registrering, nulstil) | Skal vise „Fortryd“ i 5 sekunder. |
| Kan rettes igen (skift kategori) | Må ikke bekræftes. |

---

## 6. Ordliste

Disse ord skal altid bruges for det samme:

| Ord | Betyder | Ikke |
|---|---|---|
| Registrering | én gemt tid i en kategori | måling, post |
| Kategori | den type opgave, tiden hører til | emne, type |
| Stopur, Oversigt, Indstillinger | appens tre sider | andre navne |
| Gem, Slet, Fortryd, Annuller | knappernes handlinger | OK, Ja, Fjern |
