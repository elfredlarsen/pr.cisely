UI/UX-guideline — pr:cisely

Generelt
	- Tekst, knapper og meddelelser er på dansk.
	- Klikbare elementer har mindst 8px luft mellem sig, så fejlklik undgås (Fitts' lov).
	- Klikbare elementer er minimum 44×44px (Fitts' lov).
	- Alle slet-handlinger bekræftes i en dialogboks med tydelige knapper: "Annuller" og "Slet".
	- Kontrastforhold mindst 4.5:1 mellem tekst og baggrund (WCAG 2.1 AA).
	- Fokus-tilstand er synlig for tastaturnavigation (focus-visible ring).
	- Klikbare elementer ændrer sig visuelt ved hover.
	- Afrundede hjørner på inputfelter og knapper.

Tilgængelighed
	- Reduceret bevægelse (prefers-reduced-motion) understøttes: animationer og overgange afkortes til næsten 0, men dialoger og beskeder forbliver synlige.

Farver

Signaturgradient (ton-i-ton lilla) — kun til dekoration (logo, kolon, favicon).
Må ikke bruges på almindelige knapper eller baggrunde:
	- Indigo:  #6366f1
	- Lilla:   #9333ea (samme som primær accent)
	- Fuchsia: #d946ef
Små accenter (aktiv menulinje, rullebjælke) bruger primærfarven.

Flade (UI):
	- Primær accent (knapper, fokus, aktiv): #9333ea + hvid tekst   — 5,4:1
	- Baggrund:                    #fafafa
	- Overflader (kort/dialoger):  #ffffff
	- Tekst primær:                #1a1a1a
	- Tekst sekundær:              #666666 (på #fafafa)             — 5,5:1
	- Kant/input:                  #e6e6ea

Statusfarver — mørknet så hvid tekst når WCAG AA. Gul kan ikke nå 4,5:1
med hvid tekst og bruger derfor mørk tekst:
Som tekst på baggrund (ikke kun på knapper) klarer de sig også: success
#15803d giver 4,8:1 på #fafafa og 5,0:1 på #ffffff, fejl #b91c1c giver 6,2:1
på #fafafa.
	- Bekræftelse (success): #15803d + hvid tekst              — 5,0:1
	- Fejl (destructive):    #b91c1c + hvid tekst              — 6,5:1
	- Advarsel (warning):    #ffd23a + mørk tekst (#1a1a1a)    — 11,8:1
	- Info:                  #0e7490 + hvid tekst              — 5,4:1

Typografi
	- Font: Poppins (samme som logoet)
	- Overskrifter: 600 (semibold)
	- Brødtekst: 400 (regular)
	- Tal i timeren er en undtagelse: systemets skrift med fast bredde
	  (tabular-nums) og vægt 500 (medium), ikke Poppins. Tallene skal være
	  lette at aflæse, mens de tæller.

Stopur-knapper (hvid tekst og ikon) — tre lige store knapper på faste pladser
(Nulstil, Afslut, Start/Pause/Fortsæt), 56 px høje, 12 px hjørner, glaseffekt.
Før start er Nulstil og Afslut dæmpede.
Kort: 16 px hjørner, svag skygge. Dialoger: 20 px hjørner, sløret baggrund.
Menulinjen er frostet glas.
	- Start/Fortsæt: #15803d (skovgrøn, Play-ikon)       — 5,0:1
	- Pause: #1d4ed8 (klar blå, Pause-ikon)               — 6,7:1
	- Afslut: #9333ea (lilla, flueben-ikon)               — 5,4:1
	- Nulstil: sekundær knap (lys/dæmpet baggrund, kant, mørk tekst, samme størrelse) — underordnet Afslut og Pause/Fortsæt.
	- Nulstil bekræftes ikke, men kan fortrydes i 5 sekunder ("Fortryd"-besked).
	  Undtagelse fra bekræftelsesreglen, da ingen gemte data slettes.

Mørk tilstand (Lyst / Mørkt / Følg systemet i Indstillinger):
	- Baggrund:            #0f0f12
	- Overflader:          #18181c
	- Tekst primær:        #ededf0
	- Tekst sekundær:      #a1a1aa (på #0f0f12)   — 7,8:1
	- Kant:                #2e2e35
	- Primær accent:       #9333ea + hvid tekst      — 5,4:1
	- Stopur-knapperne beholder samme farver som i lyst tema.
	- Bekræftelse (success): #10b981 + mørk tekst (#0f0f12)   — 7,5:1
	- Tekst i primærfarven (links): #c084fc på mørk baggrund  — 6,7:1
	- Fejlknapper: #dc2626 + hvid tekst — 4,8:1; baggrundsfarven bevares.
	- Fejltekst og røde ikoner: #f87171 — 6,9:1 på #0f0f12,
	  6,4:1 på #18181c og 5,4:1 på #26262c. Bruges også ved hover.

- Enkelt-sletning og kategoriskift i tabeller bekræftes ikke: sletning kan fortrydes i 5 sekunder, kategori kan rettes igen. Sletning af en hel dag eller alt bekræftes stadig.
