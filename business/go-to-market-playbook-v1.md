# Go-to-Market playbook v1

## Beachhead

Arelunor starter i Danmark med en neutral, ikke-klinisk kerne: verificeret medicininformation samt pris-, tilgængeligheds- og leveringsdata. Første kommercielle wedge er B2B2C gennem apoteker, grossister og digitale behandlingskanaler — ikke bred betalt forbrugeranskaffelse.

Fase 1 må ikke love grænseoverskridende køb eller medicinsk substitution. EU's fælles logo og nationale registre skal indgå i partnerverifikation for onlineapoteker: https://europa.eu/youreurope/citizens/health/prescription-medicine-abroad/buying-medicines-online/index_en.htm

## Ideel første partnerprofil

En Tier A-partner med:

- en digital brugerrejse og en tydelig product owner,
- ret til at levere de nødvendige data,
- mulighed for en afgrænset sandbox eller filbaseret pilot,
- dansk eller nordisk markedsadgang,
- et problem Arelunor kan måle inden for 90 dage.

## Første outreach-bølge

| Rækkefølge | Organisation | Hypotese | Første ask |
| ---: | --- | --- | --- |
| 1 | Apopro | Digital-native dansk apotek kan validere pris/tilgængelighed hurtigt | 25 min discovery + datafelts-review |
| 2 | Webapoteket | Direkte fit til dansk pris- og lagerpilot | 25 min discovery + sandbox-eksempel |
| 3 | Nomeco | Et feed kan åbne flere apoteksrelationer | 30 min data/innovation workshop |
| 4 | TMJ | Alternativ dansk grossistvej reducerer koncentrationsrisiko | 30 min data/innovation workshop |
| 5 | Kry/Livi | Post-consultation handoff kan reducere patientfriktion | 25 min product discovery |
| 6 | Systematic | Lokal health-IT partner kan kvalificere interoperabilitet | 30 min architecture discovery |
| 7 | Trifork | Hurtig integrations- og channel-partner mulighed | 25 min partnership discovery |
| 8 | Signicat | Identitet/consent er en afgrænset infrastrukturpilot | 25 min solution workshop |
| 9 | Apoteket AB | Svensk reference for omnichannel tilgængelighed | 25 min digital partnerships call |
| 10 | Apotea | API-first onlineaktør med nordisk skalerbarhed | 25 min data partnership call |
| 11 | Oriola | Nordisk distribution og data | 30 min business/data workshop |
| 12 | Tamro | Multi-nordisk feedhypotese | 30 min business/data workshop |
| 13 | PostNord | ETA/tracking kan styrke leveringsconfidence | 25 min logistics discovery |
| 14 | Tryg | Medicinnavigation kan testes som medlemsfordel | 25 min health partnerships call |
| 15 | PFA | Employer channel kan validere brugerbehov | 25 min health solutions call |

## Budskabsarkitektur

**Problem:** Medicininformation, pris, lager og leveringsvilkår ligger i adskilte systemer, så brugeren og partnerens support bruger tid på at skabe overblik.

**Tilbud:** En 90-dages, afgrænset pilot, hvor Arelunor normaliserer partnergodkendte data og måler datakvalitet og brugerflow. Ingen skjult rangering og ingen medicinsk rådgivning i pilotscope.

**Partnergevinst:** bedre digital service, målbar handoff-konvertering, lav integrationsrisiko og en fælles beslutning efter 90 dage.

**Bevis:** vis datafelt-map, confidence-/freshness-logik, pilot-scorecard og sikkerhedsgates; undgå uprøvede markeds- eller besparelsespåstande.

## Outreach-sekvens — 21 dage

### Dag 0 — kvalificering

Bekræft juridisk enhed, officiel kanal, aktuel rolle, konkret use case og hvorfor netop denne partner. Flyt først CRM-rækken til `ready_for_outreach`, når owner, lawful basis og næste dato er udfyldt.

### Dag 1 — kort e-mail

**Emne:** Dansk pilot: bedre overblik over medicin og tilgængelighed

Hej [fornavn]

Jeg kontakter dig, fordi [organisation] allerede har [konkret kapabilitet]. Arelunor bygger et neutralt overblik over verificeret medicininformation, pris, tilgængelighed og levering.

Vi vil teste én afgrænset use case med [partner-type]: [konkret use case]. Piloten varer 90 dage, starter i sandbox/med testdata og måles på datakvalitet og brugerflow — uden eksklusivitet og uden medicinske anbefalinger.

Er du den rette til en 25-minutters afklaring, eller kan du pege mig mod den ansvarlige for [digital partnerships/data/innovation]?

Venlig hilsen
[navn]

### Dag 3 — LinkedIn

Hej [fornavn] — jeg sendte en kort note om en afgrænset Arelunor-pilot med [organisation]. Hypotesen er, at [én linje med partnergevinst]. Hvis området ligger hos en kollega, tager jeg gerne imod en retning.

### Dag 7 — værdifuld opfølgning

Send en én-sides pilotramme med de fem nødvendige datafelter, 90-dages forløbet og scorecardet. Tilføj én organisation-specifik observation; gentag ikke første mail.

### Dag 12 — telefon eller omstilling

Målet er kun at identificere ejer og relevans. Script: “Jeg ringer om en konkret 90-dages pilot vedrørende [use case]. Hvem ejer digitale partnerskaber eller produktdata på området?”

### Dag 16 — breakup-mail

**Emne:** Lukker jeg denne for nu?

Hej [fornavn]

Jeg vil ikke fylde din indbakke. Skal jeg lukke dialogen for nu, eller er [use case] relevant at vurdere i [måned/kvartal]? Et “senere” er helt fint; så registrerer jeg den konkrete genåbningsdato.

Venlig hilsen
[navn]

### Dag 21 — nurture eller luk

Uden svar: flyt til `nurture`, registrér en saglig genåbningsbetingelse og stop sekvensen. Ved indsigelse: markér `opted_out` og kontakt ikke igen.

## Discovery-call — 25 minutter

1. 0–3 min: bekræft problem og mødemål.
2. 3–10 min: nuværende brugerflow, datakilder og flaskehalse.
3. 10–16 min: rettigheder, integration, sikkerhed og regulatoriske gates.
4. 16–21 min: målbar pilot og intern ejer.
5. 21–25 min: næste beslutning, ansvarlig og dato.

Kvalificerende spørgsmål:

- Hvilken bruger- eller driftsfriktion er dyr nok til at løse nu?
- Hvem ejer de relevante data, og hvor ofte opdateres de?
- Hvilke felter må deles til hvilket formål?
- Hvilken sikkerheds- eller juridisk gate har længst lead time?
- Hvad skal være målbart efter 90 dage for at I fortsætter?

## Pipeline-SLA og KPI'er

- Alle aktive prospects har owner, næste handling og dato.
- Svar på positiv interesse inden én arbejdsdag.
- Discovery-noter og beslutning registreres samme dag.
- Maksimalt 15 prospects i aktiv sekvens pr. founder/BD owner.
- Uge-KPI'er: nye outreach-ready accounts, positive svar, bookede discoveries, kvalificerede pilots, tid pr. pipelinefase og årsag til tab.

Første 30-dages mål: 15 kvalificerede accounts, 12 startede sekvenser, 4 discoveries, 2 pilot-scoping sessions og 1 underskrevet pilot-LOI. Tallene er interne læringsmål, ikke forecast.
