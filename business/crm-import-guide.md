# CRM-importstruktur v1

`crm-import-v1.csv` er en company-first importfil med de 100 prospects fra partnerdatabasen. Den kan mappes til HubSpot Companies, Salesforce Accounts eller et tilsvarende CRM. `crm-import-schema.json` er den kanoniske valideringskontrakt.

## Importflow

1. Importér virksomheder med `external_id` som unik nøgle og `company_domain` som sekundær deduplikeringsnøgle.
2. Opret pipelineværdierne før import, så felterne ikke bliver fritekst.
3. Tildel en reel `record_owner`; værdien `UNASSIGNED` er bevidst en blokering for outreach.
4. Berig kun Tier A-rækker først.
5. Opret personer som separate Contact-records, og forbind dem til Company/Account via `external_id`.
6. Start ikke outreach, før `pipeline_stage=ready_for_outreach`, `contact_lawful_basis` er fastlagt, og `next_action_date` er udfyldt.

## Kontrollerede værdier

- Lifecycle: `prospect`, `qualified`, `opportunity`, `partner`, `inactive`
- Pipeline: `research`, `ready_for_outreach`, `contacted`, `discovery`, `solution_fit`, `pilot_scoping`, `legal_security`, `pilot_active`, `commercial_negotiation`, `won`, `lost`, `nurture`
- Lawful basis: `not_collected`, `legitimate_interest`, `consent`, `contract`
- Objection/consent: `not_applicable`, `not_contacted`, `opted_out`, `consented`

## Persondata

Skemaet indeholder kontaktfelter, men v1-filen har ingen personoplysninger. Ved berigelse skal Arelunor registrere kilde, behandlingsgrundlag, formål og indsigelser. Masseindsamling af private kontaktoplysninger er ikke en del af dette aktiv.

## CRM-mapping

| Arelunor-felt | HubSpot | Salesforce |
| --- | --- | --- |
| `external_id` | Custom company property (unique) | External ID on Account |
| `company_name` | Company name | Account Name |
| `company_domain` | Company domain name | Website / custom domain |
| `pipeline_stage` | Custom dropdown | Account Stage custom field |
| `strategic_score` | Custom number | Strategic Score custom field |
| `priority_tier` | Custom dropdown | Rating or custom tier |
| `record_owner` | Company owner | Account Owner |
| `next_action_date` | Next activity date | Next Step Date custom field |

Efter import skal CRM'et afvise dubletter på `external_id`, advare på dubletter i `company_domain` og kræve en ny `next_action` efter hver aktivitet.
