# cert/map coverage and ordering review — 30 November 2026

The site contained 478 source records. The current cert/map dataset contains 493. An ID-by-ID comparison found exactly 15 missing entries, no local-only entries, and no duplicate source IDs. All 478 existing learning levels matched the current reference. This review adds the missing records and checks the resulting full catalog.

## Current coverage

| Check | Result |
|---|---|
| Current reference records | 493 |
| Local records | 493 |
| Missing reference IDs | 0 |
| Local-only source IDs | 0 |
| Duplicate source IDs | 0 |
| Matching learning levels | 493 / 493 |
| Full detail rendering | 493 / 493 |

The [row-by-row comparison](certmap-parity-2026-11-30.csv) records every source ID, source domain, local focus, level, source priority and availability. The [reference ID manifest](certmap-reference-2026-11-30.json) pins the comparison to source dataset Git blob `740ca637bebb319b5a5f0d17a96adbeed69ed934`. This is complete coverage of that reference snapshot, not a claim to list every certification offered worldwide or to remain automatically current.

## Heading corrections

| Parent | Previous subheading | Current subheading |
|---|---|---|
| Security Architecture | blank general track | Architecture & Design |
| Security Architecture | *nix | Linux / Unix |
| Security Management | blank general track | General Security |

The blank headings were a labeling omission, not missing records or an empty track. Single-track categories still use their parent heading without redundant repeated subheadings. Every multi-track category now has an explicit label on every track, enforced by a regression check.

## Ordering

The source’s [matrix renderer](https://github.com/securitycerts/certmap/blob/main/assets/js/render.js) orders entries inside each domain/level cell by descending editorial `weight`, then by the selected secondary order (alphabetical acronym by default). Its [level definitions](https://github.com/securitycerts/certmap/blob/main/assets/js/format.js) put Expert before Beginner in the matrix. Its list renderer does not apply that matrix weight rule automatically.

Cybersecurity Realms defaults to **learning level, Beginner → Intermediate → Advanced → Expert**, as requested. Within the same level, the default retains the source’s matrix priority and original acronym tie-breaker. Explicit name and price sorts remain available in both views. The additional **cert/map matrix priority** option uses the reference matrix priority and restores Expert-first matrix bands. In List it applies that priority to the list; it is not a reproduction of the source’s flat list order.

The complete visual layout deliberately differs from the source because Realms has additional focus areas and reviewed placements. For example, CWES/eWPT stay in Penetration Testing; CWEE/OSWE stay in Exploitation; AI and DevSecOps have their own focuses; IT support qualifications are separated from Data Protection. Previously checked prices, exam facts and availability corrections are preserved rather than replaced by source defaults.

## Added entries and primary checks

All 15 official credential pages were opened. Facts are populated only when supported by a primary page; otherwise the existing explicit unknown state remains. GIAC GGRCL/GAIPT are marked presale, and EC-Council CAIPM is marked beta. GIAC GPYC’s source estimate remains a reference because it was not located in the current primary pricing table. A USD 100 CAIPM application fee is not presented as the exam price. INE subscription-plus-voucher requirements remain visible, and unconfirmed prices are excluded from budgets.

| Entry | Provider | Availability | Price evidence | Official page |
|---|---|---|---|---|
| GPYC | GIAC | active | reference | [Issuer](https://www.giac.org/certifications/python-coder-gpyc/) |
| GCED | GIAC | active | verified | [Issuer](https://www.giac.org/certifications/certified-enterprise-defender-gced/) |
| GCCC | GIAC | active | verified | [Issuer](https://www.giac.org/certifications/critical-controls-certification-gccc/) |
| GISP | GIAC | active | verified | [Issuer](https://www.giac.org/certifications/information-security-professional-gisp/) |
| GGRCL | GIAC | presale | unavailable | [Issuer](https://www.giac.org/certifications/grc-leader-ggrcl/) |
| GAIPT | GIAC | presale | unavailable | [Issuer](https://www.giac.org/certifications/offensive-ai-penetration-tester-gaipt/) |
| CAIPM | EC-Council | beta | unavailable | [Issuer](https://cert.eccouncil.org/certified-ai-program-manager.html) |
| AIE | EC-Council | active | unavailable | [Issuer](https://cert.eccouncil.org/artificial-intelligence-essentials.html) |
| eAIS | INE | active | unavailable | [Issuer](https://ine.com/security/certifications/eais-certification) |
| eEDA | INE | active | unavailable | [Issuer](https://ine.com/security/certifications/eeda-certification) |
| eIAMA | INE | active | unavailable | [Issuer](https://ine.com/security/certifications/eiama-certification) |
| eCRA | INE | active | unavailable | [Issuer](https://ine.com/security/certifications/ecra-certification) |
| PMPA | TCM Security | active | verified | [Issuer](https://certifications.tcm-sec.com/pmpa/) |
| ISO 42001 LI | PECB | active | unavailable | [Issuer](https://pecb.com/en/education-and-certification-for-individuals/iso-iec-42001/iso-iec-42001-lead-implementer) |
| NIS 2 LI | PECB | active | unavailable | [Issuer](https://pecb.com/en/education-and-certification-for-individuals/nis-2-directive/nis-2-directive-lead-implementer) |

Primary shared pricing source: [GIAC pricing](https://www.giac.org/pricing). PMPA uses its issuer’s standard USD 249 list price rather than a temporary promotion. The full PECB Lead Implementer credentials distinguish passing the exam from meeting professional and project experience requirements.

## Validation

All 19 automated checks pass, including reference ID parity, unique source positions, labels on all multi-track sections, all 493 detail renderers, source-priority ordering, Beginner-first defaults, explicit URL overrides, price sorting and budget exclusions. Interactive browser checks passed for the initial Beginner-first value in Matrix and List, all 493 visible entries without filters, corrected subheadings, the reference-priority option, PMPA pricing and practical exam details, and explicit GAIPT presale / CAIPM beta states. Explicit sort URLs continue to override the default.

## Audit & Assurance focus

The Assurance track was empty because audit-focused credentials were assigned to GRC. After checking issuer scope, the populated **Audit & Assurance** focus groups seven current and two legacy credentials under Assessment & Testing. Each credential retains one primary position; no duplicate records were created. Their related realm remains GRC, so they remain discoverable through the GRC domain filter. The catalog still covers all 493 reference IDs and now has 25 populated focus columns.

The Security Audit & Assurance specialty links directly to this focus. Broader governance, risk, compliance and program-management credentials remain in their existing focuses. Prices, levels, exam facts, source priority, eligibility and availability were not changed by this placement update. CIA is a broad internal-audit credential, not a cybersecurity-only qualification.

| Credential | Focus evidence | Availability | Source |
|---|---|---|---|
| CISA | Information systems auditing and evaluation of security controls. | active | [Issuer](https://www.isaca.org/credentialing/cisa/cisa-exam-content-outline) |
| AAIA | Audit and advisory work on AI governance, operations and auditing techniques. | active | [Issuer](https://www.isaca.org/credentialing/aaia) |
| ISO 27001 LA | Planning and performing internal and external information security management system audits. | active | [Issuer](https://pecb.com/en/education-and-certification-for-individuals/iso-iec-27001/iso-iec-27001-lead-auditor) |
| GRCA | Audit and assurance of organizational GRC capabilities. | active | [Issuer](https://www.oceg.org/certifications/grc-audit-certification/) |
| CIA | Broad internal-audit qualification; it is not restricted to cybersecurity. | active | [Issuer](https://www.theiia.org/en/certifications/cia/) |
| CTPRA | Third-party IT risk and control assessment. | active | [Issuer](https://education.sharedassessments.org/) |
| GCCC | Implementation and auditing of the CIS Critical Security Controls. | active | [Issuer](https://www.giac.org/certifications/critical-controls-certification-gccc/) |
| GSNA | Technical information-system and network auditing; legacy credential in abeyance. | retired | [Issuer](https://www.giac.org/certifications/systems-network-auditor-gsna/) |
| CCAK | Cloud auditing knowledge; legacy credential no longer available for new purchase. | retired | [Issuer](https://labs.cloudsecurityalliance.org/ccak/) |

GSNA is in GIAC abeyance; CCAK is no longer available for new purchase. Their existing legacy status and budget exclusions are preserved. The regression check requiring every configured focus to have entries remains in place.
