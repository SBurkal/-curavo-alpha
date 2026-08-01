# Revenue Model v1

## Princip

Arelunor monetiserer partnerinfrastruktur og verificerbar serviceværdi. Betaling må ikke påvirke den neutrale rangering af medicin, apoteker eller tilbud. Sponsorerede placeringer skal være tydeligt mærkede og holdes uden for den organiske score.

## Prioriterede indtægtsstrømme

| Prioritet | Model | Kunde | Pris-hypotese | Faktureringsdriver | Startgate |
| ---: | --- | --- | ---: | --- | --- |
| 1 | Partner SaaS | Apotek; telemedicin; forsikring | DKK 7.500–25.000/måned | Marked + funktionspakke | Dokumenteret gentagen brug |
| 2 | Integration & onboarding | Enterprise-partner | DKK 40.000–150.000 engangsbeløb | Kompleksitet og datakilder | Godkendt integrationsscope |
| 3 | Enterprise/API | Health IT; insurer; platform | DKK 15.000–75.000/måned + usage | API-kald eller aktive medlemmer | Stabil SLA og måling |
| 4 | Qualified referral | Lovlig e-pharmacy/channel partner | DKK 20–100 pr. kvalificeret handoff eller 1–4 % | Transparente og attribuerede hændelser | Juridisk godkendelse pr. marked |
| 5 | White label | Insurer; pharmacy group | DKK 250.000–750.000/år | Brand; markeder; SLA | Repeterbar kerneplatform |
| 6 | Benchmark insights | Producent; distributor | DKK 100.000–400.000/år | Aggregeret rapport/API | Tilstrækkelig datadækning og anonymitet |
| 7 | Consumer premium | Slutbruger | DKK 39–79/måned | Abonnement | Valideret betalingsvillighed |

Prisintervaller er arbejdshypoteser til discovery og må ikke præsenteres som valideret willingness-to-pay.

## Pakker til første salg

### Pilot — DKK 0–50.000 / 90 dage

Én use case, én datakilde, sandbox, standard scorecard og ugentlig arbejdsgruppe. Gratis pilot kræver executive sponsor, rettidig dataadgang og ret til at bruge anonymiserede resultater internt. Enhver ekstra integration prissættes særskilt.

### Launch — DKK 12.500 / måned

Ét marked, op til to datakilder, partnerdashboard, standard support og månedlig datakvalitetsrapport. Månedlig usage-cap fastlægges efter pilotmålingen.

### Scale — fra DKK 35.000 / måned

Flere markeder eller brands, API, SLA, SSO, audit logs og kvartalsvis business review. Implementering fra DKK 100.000.

### Enterprise — individuelt tilbud

White label, særlige sikkerhedskrav, dedikeret support, høj usage og kontraktuelle SLA'er. Pris kræver cost-to-serve-estimat og minimum 65 % forventet bruttomargin.

## Unit economics

Brug følgende definitioner pr. kunde pr. måned:

- `MRR = base subscription + usage revenue + allocated annual fees / 12`
- `COGS = data licences + cloud/API usage + variable support + payment fees + partner revenue share`
- `Gross margin = (MRR - COGS) / MRR`
- `CAC = attributable sales and marketing cost / new customers won`
- `CAC payback months = CAC / monthly gross profit`
- `NRR = (opening MRR + expansion - contraction - churn) / opening MRR`

## Økonomiske gates

| Gate | Før scale |
| --- | ---: |
| Gross margin | ≥ 65 % |
| CAC payback | ≤ 15 måneder |
| Annual logo churn | < 12 % efter første kohorte |
| NRR | ≥ 105 % efter expansion er mulig |
| Single-customer concentration | < 25 % af ARR |
| Unbilled custom work | < 10 % af leverancetid |

Disse er styringsmål, ikke forecasts. Første kohorte bruges til at kalibrere dem.

## 12-måneders valideringstragt

1. **Måned 0–3:** 2–3 pilots; valider datatilgang, brugerflow og procurement.
2. **Måned 3–6:** konverter mindst 2 til betalt Launch; mål reel support- og datalicensomkostning.
3. **Måned 6–9:** sælg første Scale/API-aftale; standardiser onboarding.
4. **Måned 9–12:** test én ekstra strøm — referral eller white label — uden at svække neutralitet.

Consumer premium og benchmark insights aktiveres ikke, før kerneoplevelsen og datagrundlaget er stabile.

## Deal desk-regler

- Ingen eksklusivitet på tværs af et helt land eller en hel partnerkategori uden bestyrelsesgodkendelse og dokumenteret minimumsgaranti.
- Rabat over 20 % kræver en modydelse: længere binding, forudbetaling, reduceret scope eller referenceværdi.
- Custom features faktureres eller lægges på roadmap ud fra genbrugsværdi; de loves ikke uformelt.
- Referral-kompensation må aldrig ændre organisk ranking og kræver markedsspecifik juridisk vurdering.
- Alle tilbud indeholder datakilder, SLA, ansvar, sikkerhed, opsigelse og prisregulering.

## Månedlig ledelsesrapport

Rapportér MRR/ARR, gross margin, pipeline coverage, win rate, sales cycle, CAC, payback, pilot-to-paid conversion, NRR, churn, revenue concentration og faktisk supporttid. Alle beløb holdes adskilt i recurring, usage, implementation og pass-through data costs.
