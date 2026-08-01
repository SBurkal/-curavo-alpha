# Partnerdatabase v1

Denne database er Arelunors første prioriterede prospect-univers. Den er designet til desk research og outreach-planlægning — ikke som dokumentation for, at en organisation har accepteret kontakt eller samarbejde.

## Scope

- 100 organisationer på tværs af apoteker, grossister, producenter, telemedicin, health IT, data, forsikring, logistik, betaling og brancheorganisationer.
- Europa og Norden er prioriteret; globale aktører er medtaget, når de har høj strategisk eller teknisk relevans.
- Personnavne og persondata er bevidst udeladt i v1. CRM-berigelse skal ske på virksomhedsniveau først og derefter via lovlig, målrettet research.

## Scoringsmodel

Alle delscorer gives fra 1 til 5. Den samlede score beregnes som:

`strategisk værdi × 6 + integrationsparathed × 5 + geografisk rækkevidde × 4 + partnerskabssandsynlighed × 3 + dataværdi × 2`

Det giver maksimalt 100 point og følgende tiers:

- **A: 80–100** — aktiv research og outreach i første bølge.
- **B: 65–79** — kvalificeres efter de første pilotsamtaler.
- **C: under 65** — holdes i universet, men kontaktes ikke før en konkret use case er valideret.

`priority_rank` er en operationel rækkefølge og kombinerer score med nordisk relevans, sandsynlig adgang og evnen til at skabe et referenceforløb. Derfor er rækkefølgen ikke en ren sortering efter `total_score_100`.

## Datakvalitet og brug

- `source_checked_at` angiver seneste skrivebordsvalidering af organisationsidentitet og officiel webadresse.
- Felter som ejerstruktur, markedsdækning og beslutningstagerrolle skal genvalideres umiddelbart før outreach.
- Rækker markeret med en valideringsnote må ikke flyttes til aktiv outreach, før juridisk enhed og nuværende brandstatus er bekræftet.
- Arelunor bør kun hente personlige kontaktoplysninger, når der er et dokumenteret legitimt formål og en fastlagt opbevaringsperiode.

## Research baseline

- EU-Kommissionens oversigt over grænseoverskridende e-recepter: https://health.ec.europa.eu/ehealth-digital-health-and-care/electronic-cross-border-health-services_en
- EU's vejledning om lovlige onlineapoteker og fælles EU-logo: https://europa.eu/youreurope/citizens/health/prescription-medicine-abroad/buying-medicines-online/index_en.htm
- GIRP, European Healthcare Distribution Association: https://www.girp.eu
- European Association of E-Pharmacies: https://www.eaep.com
- European Association for Logistics and Transportation in Healthcare: https://www.ealth.org

## Definition of done for næste version

En organisation er outreach-ready, når juridisk enhed, relevant marked, konkret partnerhypotese, offentlig beslutningstagerrolle, kontaktkanal, databehandlingsgrundlag og næste handling er valideret i CRM'et.
