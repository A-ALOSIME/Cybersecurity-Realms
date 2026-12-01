# Certification audit response — 1 December 2026

The interrupted audit publication was reconstructed from the last published 493-entry catalog and rechecked against issuer pages. The catalog now contains 499 entries: all 493 pinned cert/map source IDs and six independently reviewed additions. This is not a claim that every credential worldwide is covered.

The earlier chat's unpublished files and exact six-item draft were unavailable. The six additions below are the ones actually verified for this reconstruction. The earlier screenshot's December 15 opening date could not be independently established and has not been copied into the catalog.

## Resolved findings

| Area | Result |
| --- | --- |
| Status filters | Every displayed option filters by its exact status. Unknown status labels no longer fall through to “Current catalog.” Default remains all entries, ordered Beginner through Expert. |
| Legacy exams and budgets | Splunk ES Certified Admin is marked legacy. Its issuer still offers exam registration at USD 130, so it can count in a budget. Retired, upcoming, presale, beta and unconfirmed entries remain excluded. A legacy label alone does not permit budgeting: explicit exam availability is also required. |
| AI discovery | AI Security finds 30 related entries across their existing primary focus areas. AAIA remains under Audit & Assurance; AI discovery does not move the audit track. |
| Footer line | Removed the matrix's outer bottom border and the list's last separator. Removed footer paragraphs remain removed. |
| Conflicting exam facts | CDP is six hours plus 24 hours for its report. C-ADPenX is seven hours. COASP is six hours, with 70 multiple-choice and performance-based questions. |
| Fortinet | Replaced inaccessible general links with current NSE 4 FortiOS and NSE 5 Secure Networking pages. Updated names, requirements and validity. NSE 5's reference price still excludes its NSE 4 prerequisite. |
| Other availability | Chainalysis Elite Investigator and Compliance Specialist say “Check back for details” on the issuer page and are marked upcoming. AWS Advanced Networking remains active with its announced December 31 retirement displayed in details. |
| Course and exam distinctions | Basel OSINT is a completion certificate; OSINT Industries is a training program. The edX AZ-500-aligned route notes the Microsoft credential's retirement. |
| Price scope | Fixed eight contradictions: four McAfee Institute program prices and four registrations that include a retake. Preserved the dated amounts rather than presenting these label repairs as fresh price checks. |
| Variable pricing | Cleared 14 fixed USD totals on variable-priced course/subscription entries. Their previous estimates remain in `reference_usd` and are not budget totals. |
| Price source | Replaced GPYC's dataset price-source link with GIAC pricing while retaining its unverified reference status. |
| Images | Removed 28 embedded loader placeholders, unrelated OpenText/Elastic logos, stock-photo icons, and several incorrectly reused provider badges. CHFI's brochure is a preview, not a certification icon. Safe HTTP(S)-only URL handling remains in place. Missing assets use the existing initials fallback. |
| Structured facts | Copied 159 explicit statements from existing catalog descriptions into the relevant detail fields, retaining a visible “confirm current details” note. These are not new issuer verifications. Excluded lifetime course access and course/video durations from credential validity and exam-time extraction. |
| Copy and metadata | Normalized 33 simple duration strings, fixed CO3's duplicated price note, and recorded previously missing HTTP codes as unknown rather than inventing successful responses. |

## Verified additions

| Credential | Issuer | Availability and checked scope |
| --- | --- | --- |
| [CCSE](https://www.practical-devsecops.com/certified-container-security-expert/) | Practical DevSecOps | Active; USD 599 training, labs and one exam attempt; six practical hours plus report time. |
| [CASP](https://www.practical-devsecops.com/certified-api-security-professional/) | Practical DevSecOps | Active; USD 899 training, labs and one exam attempt; six practical hours plus report time. |
| [CMCPSE](https://www.practical-devsecops.com/certified-mcp-security-expert/) | Practical DevSecOps | Active; USD 699 training, labs and one exam attempt; six practical hours plus report time. |
| [CAASE](https://www.practical-devsecops.com/certified-agentic-ai-security-expert/) | Practical DevSecOps | Issuer labels it Coming Soon. Upcoming; no current budget price or independently confirmed start date. |
| [SAIA](https://training.linuxfoundation.org/certification/secure-ai-associate-saia/) | Linux Foundation / OpenSSF | Active; USD 250 exam registration including one retake; 90 minutes; two-year validity; no prerequisites. |
| [CKNE](https://training.linuxfoundation.org/certification/certified-kubernetes-network-engineer-ckne/) | CNCF / Linux Foundation | Active; USD 445 exam registration including one retake; 120 minutes; two-year validity. |

Temporary promotional discounts are excluded from these list prices. The three Practical DevSecOps prices describe full packages, not exam-only prices.

## Findings that needed qualification

- PORP had already replaced PJOR in the published catalog's display name, URL and aliases. Its stable source ID is intentionally retained.
- The audit's proposed COASP “multiple-choice” correction omitted the performance-based questions shown by the issuer.
- A blocked or missing page does not establish retirement. CDPO remains unconfirmed; the categorical claim that it is absent from the current vendor catalog has been removed.
- Repeated acronyms across providers are not duplicate credentials. Matrix tooltips and accessible names include the provider.
- IBM Cybersecurity Analyst on Coursera and edX are platform-specific course offerings. Both remain, with a shared credential-family marker and a description explaining the relationship.
- The audit's “nine price-scope contradictions” list identifies eight entries. Those eight are corrected above.

## Work still requiring verification

The provider-expansion list in the submitted audit remains a research queue. Renamed credentials, combined achievements, training certificates, restricted government or partner programs, and unrelated IT credentials need individual decisions before addition. This release does not claim to have verified that entire list or that the audit's provider-completeness assertions are proven.

Inaccessible Cellebrite, SailPoint, Mandiant, Nozomi, Rapid7 and CyberWarFare Labs pages retain their uncertainty where a replacement public primary source was not checked. The remaining missing facts and image fallbacks also remain visible.

Issuer rechecks used the current CDP, C-ADPenX, COASP, Fortinet NSE 4/5, Splunk ES Admin, Chainalysis, Microsoft Azure Security Engineer and AWS Advanced Networking pages, as well as the six addition pages linked above. Old reference descriptions and prices have not been silently upgraded to verified facts.

## Validation

- All 22 automated catalog, rendering, filtering, source-parity, sorting and budget checks pass.
- All 499 detail renderers run against the production functions without missing-data exceptions.
- Every status filter returns exactly the corresponding catalog IDs.
- A mixed USD/SAR budget counts a free credential and the available USD 130 legacy exam, excludes unknown/upcoming/retired entries, and totals SAR 487.50.
- JavaScript syntax checks and `git diff --check` pass.
- A new visual browser check could not be completed: the local preview was unreachable through the in-app browser, and the Windows browser integration stopped because URL-policy enforcement is unsupported. The earlier chat's 2K visual result has not been claimed as a new check.
