# Certification review — 30 November 2026

This pass reviewed the structure and rendering of all **478 records**, revisited suspect exam facts and prices against primary sources, and retried the previously unconfirmed provider pages. It changes **262 substantive fields across 103 credentials**; another 23 records receive only refreshed source-check metadata. These counts include additions and clarifications, not 262 distinct factual mistakes.

The [complete 478-row register](certification-review-2026-11-30.csv) separates known facts, missing facts, current availability, price confidence, required exam quantities and partial qualification costs. The [before/after correction log](certification-corrections-2026-11-30.csv) records each substantive change and its source. Stable credential IDs, existing links, the original matrix cells and editorial difficulty bands are preserved.

## Confirmed problems and corrections

| Area | Finding | Result |
|---|---|---|
| HTB CPTS, CJCA, COAE and CDEP | The exam-format field said multiple choice although the issuer explicitly describes practical assessments. | Corrected to practical assessment and professional report. Reviewed all nine HTB credentials together. |
| All 11 TCM credentials | The format field contradicted the practical exam description. Some source pages explicitly say there are **no** multiple-choice questions. | Corrected every TCM format; added assessment and reporting windows separately. PNPT also records its live debrief. |
| CPTS duration | The summary said seven days. | Corrected to ten days. Both the assessment and report must fit the same ten-day window. |
| Other HTB time limits | Missing distinction between lab and reporting deadlines. | Recorded the issuer's shared window: CPTS/CWEE/CAPE/CDEP ten days, CDSA/CWES/CWPE/COAE seven days, CJCA five days. These are not assessment time plus an extra reporting window. |
| CKA and LFCS | Format incorrectly mixed multiple-choice questions with performance tasks. | Corrected to live command-line tasks; recorded two-hour exam time. |
| eCTHP, ELPT and ODPC | Practical exams were labeled multiple choice. | Corrected formats. ELPT/ODPC record 48 hours for the practical exam followed by 48 hours for reporting. eCTHP renewal is three years. |
| CEH | The knowledge examination was labeled practical, conflating it with the separate CEH Practical record. | Recorded the 125-question multiple-choice knowledge examination and explained the optional practical exam and CEH Master combination. |
| CCT | Format omitted the knowledge component. Its issuer page also contradicts itself on time. | Recorded 50 multiple-choice plus ten practical questions. Duration says **Confirm with issuer**, with a note that the table says three hours and the FAQ says 185 minutes. Neither figure is silently chosen as definitive. |
| CFCE | Format omitted the knowledge test. | Recorded peer review, practical examination and the 100-question written knowledge test. |
| GIAC | Generic “practical assessment” wording lacked the issuer's specific format. | Checked all 53 primary GIAC pages; refreshed the 51 published durations, retained the portfolio/retired exceptions, and identified CyberLive where explicitly present. Existing durations agreed with those pages. No exam type is inferred just because the syllabus teaches hands-on skills. |
| LPIC-1, LPIC-2, F5-CTS LTM | Budget quantity was one although each requires two exams. | Quantity is now two. LPIC amounts remain regional/reference estimates; enabling estimates is still explicit. |
| CCNP Security and CCNP Cybersecurity | Only the USD 400 core exam was budgeted. | Each initial qualification now includes USD 400 core plus USD 300 concentration: **USD 700**. |
| CCIE Security | Only the USD 1,600 lab was budgeted. | Standard route includes USD 400 core plus USD 1,600 lab: **USD 2,000**. The higher-priced Cisco-kit mobile lab is explicitly distinguished. Travel and tax are excluded. |
| SC-100, CRT, CRIA and ITIL4-ISM | Required prior credentials were not reflected in the cost warning. | Marked partial qualification costs and sourced the eligibility requirements. Replaced the outdated AZ-500 example in SC-100. ITIL4-ISM's older package estimate was removed from calculation because the current storefront varies by region and includes VAT. |
| CRIA exam format | A tool-assisted multiple-choice exam was labeled simply practical. | Corrected to 150 multiple-choice questions in 2.5 hours, with three-year validity. Access to analysis tools does not make the answer format a hands-on deliverable. |
| Required access and prerequisites | Voucher prices could appear to cover the whole qualification. | Marked partial costs for all HTB job-role paths, CKS, BSCP and other explicitly separately priced requirements. CKS requires passing CKA, which need not still be active. |
| RHCE Enterprise Linux | The summary still described the Ansible route although the linked current credential page specifies RHCSA and EX342. | Aligned this record with that specific issuer page. Removed the older USD 500 estimate from calculation because the current route's price was not confirmed. Other Red Hat tracks and transition policies are not generalized from this page. |
| Cisco Ethical Hacking | A course/challenge certificate was typed as an exam certification. | Distinguished the course plus capture-the-flag certificate; removed the unsupported lifetime-validity assertion from its summary. |
| 13Cubed | Assessment details were missing. | Recorded the multiple-choice and practical knowledge assessment; confirmed the three readable course prices. IWE's price remains a reference estimate. |
| Availability | Many working provider pages were previously unconfirmed. | Restored 31 records to the current provider catalog after reviewing primary credential/program pages. SecOT+ remains unconfirmed because the catalog describes a future/pre-order exam. |

The repeated format errors are consistent with ignoring negation while extracting phrases such as “no multiple-choice questions.” That is an explanation of the observed pattern, not a proven account of how the earlier data was produced. Regression checks now explicitly cover these families.

## Coverage and remaining uncertainty

Primary-source work included all nine HTB credentials, all eleven TCM credentials, all 53 GIAC primary pages, the 69 records requiring a fresh availability decision after the SecOT+ correction, shared ISC2 pricing/exam documentation, and the specific Linux Foundation, Cisco, LPI, F5, EC-Council, INE, IACIS and White Knight Labs pages supporting corrections. Some retrievals returned errors, login screens, generic redirects or only a title. Those responses were not treated as proof of current enrollment or exam details.

**193 exam facts were newly checked or refreshed in this pass.** Other dated facts retain their earlier provenance; they were not all independently reverified today. Descriptions and difficulty placements remain reference/editorial information unless explicitly corrected with a primary source. A source link or successful HTTP response alone does not establish that every sentence in a record is correct.

| Current catalog state | Count |
|---|---:|
| Present in current provider catalog | 427 |
| Current availability unconfirmed | 38 |
| Not listed in the current provider catalog | 8 |
| Retired/unavailable to new candidates | 5 |
| **Total** | **478** |

“Current catalog” means the issuer currently presents that credential or assessment; it does not guarantee Saudi checkout availability, a local appointment or candidate eligibility. Unconfirmed and not-listed records are still accessible for reading. Neither status is presented as proof of retirement.

| Price confidence | Count |
|---|---:|
| Dated primary-source list prices | 153 |
| Reference estimates, excluded unless enabled | 225 |
| No usable current price | 100 |

There are 172 sourced format fields, 171 time fields, 44 renewal fields and 27 eligibility fields. **226 records still have no independently confirmed exam-fact fields.** Their details panel explicitly lists what is not confirmed. These gaps are not filled with “None,” zero prices or invented test formats. This is a comprehensive catalog/code review with targeted primary-source corrections, not a claim that every fact of every credential is now independently verified.

## Budget interpretation

Required retakes included in a package are not charged as extra required exams. Separately required initial exams are counted. Required prerequisites or access that cannot be priced reliably cause a **Known subtotal** label. Shared exams are not deduplicated between independently selected qualifications; the budget states this explicitly. Inactive/unconfirmed records and variable subscriptions remain excluded. USD/SAR conversion uses integer cents at 1 USD = 3.75 SAR; taxes, annual maintenance, travel, payment fees and optional training remain outside the total.

## Validation

`node --test tests/certifications.test.mjs`: **10 tests passed**. Checks include unique IDs, one valid matrix position per record, source/date presence, every required exam quantity, known/unknown/free distinctions, inactive and variable-price exclusion, reference-price opt-in, cent conversion, malformed saved preferences, missing images, the reported classification regressions and production detail-body rendering for all 478 records using a DOM adapter.

Browser checks verified corrected CPTS/PNPT details, empty search results, individual credential dialogs, two-credential comparison, the original 478-item matrix with empty cells intact, and budget behavior. Two CCNP selections total USD 1,400. Adding LPIC-1 and LPIC-2 with reference estimates enabled produces a known subtotal of USD 2,200 / SAR 8,250 and explains separate prerequisite costs. The test does not claim that all 478 dialogs were clicked end to end in the browser; exhaustive data-to-detail rendering is covered by the automated test. Browser extension metadata errors are unrelated to page JavaScript. The suspected retained drawer-scroll issue did not reproduce, so no speculative code fix was added.

## Selected primary references

- [HTB CPTS](https://academy.hackthebox.com/preview/certifications/htb-certified-penetration-testing-specialist), [CJCA](https://academy.hackthebox.com/preview/certifications/htb-certified-junior-cybersecurity-associate), [CDEP](https://academy.hackthebox.com/preview/certifications/htb-certified-detection-engineering-principal)
- [TCM PNPT](https://certifications.tcm-sec.com/pnpt/), [PORP](https://certifications.tcm-sec.com/porp/), [PSAP](https://certifications.tcm-sec.com/psap/); every other TCM correction has its own credential URL in the correction log
- [CKA exam instructions](https://docs.linuxfoundation.org/tc-docs/certification/tips-cka-and-ckad), [LFCS](https://training.linuxfoundation.org/certification/linux-foundation-certified-sysadmin-lfcs/), [CKS eligibility](https://www.cncf.io/training/certification/cks/)
- [CEH knowledge vs practical](https://www.eccouncil.org/train-certify/certified-ethical-hacker-ceh/), [CCT](https://www.eccouncil.org/train-certify/certified-cybersecurity-technician-certification/), [CFCE](https://www.iacis.com/certification/cfce/)
- [eCTHP](https://ine.com/security/certifications/ecthp-certification), [ELPT](https://training.whiteknightlabs.com/certifications/entry-level-penetration-tester-certification/), [ODPC](https://training.whiteknightlabs.com/certifications/offensive-development-practitioner-certification/)
- [Cisco exam fees](https://www.cisco.com/site/us/en/learn/training-certifications/exams/index.html), [CCNP requirements](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/professional/index.html), [CCIE lab options](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/expert/exams-training.html)
- [LPI required exams](https://www.lpi.org/about-lpi/frequently-asked-questions/), [F5 exam prices](https://support.education.f5.com/hc/en-us/articles/37276542073371-Price-list-for-F5-Certified-exams)
- [SC-100 eligibility](https://learn.microsoft.com/en-us/credentials/certifications/cybersecurity-architect-expert/), [CRT prerequisite](https://www.crest-approved.org/skills-certifications-careers/crest-registered-penetration-tester/), [CRIA exam and prerequisite](https://www.crest-approved.org/skills-certifications-careers/crest-registered-intrusion-analyst/), [ITIL4-ISM requirements](https://www.peoplecert.org/browse-certifications/it-governance-and-service-management/ITIL-1/itil-4-practitioner-information-security-management-3873)
- [RHCE Enterprise Linux](https://www.redhat.com/en/services/certification/red-hat-certified-engineer-in-enterprise-linux), [Cisco Ethical Hacking certificate](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/ethical-hacker/index.html), [13Cubed assessments](https://training.13cubed.com/certifications)

The JSON and correction log retain field-specific sources. Provider pages can change; this document records the evidence available on the review date.
