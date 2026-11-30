# Certification catalog review — 2026-11-29

Historical snapshot: the [30 November follow-up](certification-review-2026-11-30.md) corrects exam-format mistakes and updates coverage, availability and multi-exam budget quantities. Use that report and the current JSON for the latest state.

This review covers all **478 existing credentials**, not only the examples reported by the user. The complete row-by-row register is [certification-audit-2026-11-29.csv](certification-audit-2026-11-29.csv). Stable IDs are preserved so existing links still work.

## Scope and evidence

Every credential was matched to the current cert/map record and its primary provider URL was requested. Original URLs and newer canonical URLs were checked, including shared pricing and policy pages. HTTP success alone was not accepted as proof of an exam's details: generic catalogs, sign-in pages, soft 404s, and redirects were reviewed separately. **409 records have readable primary pages; 69 have restricted/unavailable pages.** Shared provider pages mean a record count is different from a unique-URL count.

The availability result is 397 in the checked/reference current catalog, 68 unconfirmed, 8 not listed in the current catalog, and 5 discontinued or unavailable to new candidates. “Not listed” does not mean a previously earned award has expired. A readable marketing page is not a guarantee that enrollment is available in every country.

This is **not a claim that every field of every credential is verified**. Descriptions and difficulty estimates remain attributed reference/editorial information. Exam format, duration, renewal and eligibility are only labeled as checked when there is a primary source for that field; otherwise the details panel explicitly says they are not independently confirmed. Published provider-specific facts: format 151, duration 133, renewal 42, eligibility 6. Eligibility is deliberately sparse rather than replacing unknown experience requirements with “None.”

## Corrections

| Area | Change and rationale |
|---|---|
| Software security | Restored a distinct Application Security column; secure development is no longer collapsed into Security Architecture. |
| CWES, eWPT, eWPTX, GWAPT, OSWA and practical web testing | Classified under penetration testing, based on their practical assessment scope. CWES preserves CBBH as a searchable former name. |
| CWEE and OSWE | Placed under web exploitation; both involve advanced exploitation/code analysis. |
| OSAI+ and offensive AI credentials | Moved to AI Security; the certification is clearly distinguished from general architecture. |
| MASE | Kept under Application Security based on secure engineering/code-review scope; marked not found in the current MCSI catalog. No unsupported claim of retirement. |
| Threat intelligence / OSINT | Separate subcolumns instead of hiding both under general defensive operations. |
| OSEE | Removed the reference site's erroneous three-year renewal and mandatory OSED prerequisite. OffSec says this credential does not expire; advanced skills are recommended. |
| OffSec + credentials | Distinguish time-limited + awards from permanent base awards. |
| MCSI | Practical exercise submissions are not a 72-hour examination. Corrected currently published program acronyms where they differ from legacy names. |
| OSCC-SJD | Corrected the source description: Secure Java Development, not a SOC analyst course. |
| CASP+ | Displays current SecurityX name, with CASP+ retained as a search alias. |
| AZ-500 / PCNSE / PCCSE | Marked retired for new candidates. Existing credential holders must check individual validity. |
| GSNA / CCAK | Marked unavailable to new candidates; existing-holder support is separate. |
| Course certificates | Coursera/edX completions are explicitly distinguished from professional certification exams. Variable subscription costs are excluded from totals. |

Classification and difficulty are editorial aids. An exam can cover more than one field; a primary position does not mean it exclusively covers that field. All 478 primary positions were reassessed against the source domain and available provider scope, with focused corrections for offensive web/AI credentials.

## Prices and budget calculation

- **141 prices checked against primary provider pages or pricing tables.** These are dated list-price planning inputs, not quotes or assertions of Saudi checkout availability.
- **239 reference estimates** retained separately with their original source date. These are excluded from the budget unless the user explicitly enables them.
- **98 without a usable price.** An unavailable price is never zero.
- Inactive or unconfirmed credentials are excluded from totals, even if a generic provider fee is known. Variable subscriptions remain excluded even when reference estimates are enabled.
- Nonmember ISACA fees are the default; application and maintenance fees remain separate. GIAC uses the standard initial attempt rather than conditional discounts. Promotions are not baked into totals.
- OffSec and training-package prices are labeled as packages, not standalone exam fees. Required training or prerequisite credentials are explicitly marked where separately priced.
- A+ requires two exams: quantity two. A prerequisite-based award such as OSCE3 or GSE is not represented as a free qualification.
- Only USD and SAR are supported, using 1 USD = 3.75 SAR. Calculations use integer cents; each converted line is rounded once and totals sum displayed line amounts. Taxes, annual maintenance, travel, payment fees and optional training are excluded.

## Official images and links

117 credential-specific badges/illustrations and provider imagery for 364 records were identified from primary page image elements. Badge images are preferred over generic social banners. Images stay on official provider/CDN hosts, with a plain text fallback if unavailable. No invented badge or third-party favicon is used. Logos do not constitute endorsement.

## Main primary sources

- [HTB CWES](https://academy.hackthebox.com/preview/certifications/htb-certified-web-exploitation-specialist) / [CWEE](https://academy.hackthebox.com/preview/certifications/htb-certified-web-exploitation-expert)
- [INE eWPT](https://ine.com/security/certifications/ewpt-certification)
- [OffSec AI-300](https://www.offsec.com/courses/ai-300/) / [exam FAQ](https://help.offsec.com/hc/en-us/articles/24828221457940-OffSec-Certification-Exam-FAQ) / [prices](https://www.offsec.com/pricing/)
- [GIAC prices](https://www.giac.org/pricing)
- [ISC2 regional exam fees](https://www.isc2.org/register-for-exam/isc2-exam-pricing)
- [ISACA CISA fees and eligibility](https://www.isaca.org/credentialing/cisa)
- [AWS exam fees](https://aws.amazon.com/certification/faqs/)
- [MCSI current catalog](https://www.mosse-institute.com/certifications.html)
- [Palo Alto legacy-exam retirement notice](https://live.paloaltonetworks.com/t5/news/what-is-replacing-the-pcnse/ta-p/1227937)
- [CCAK availability notice](https://labs.cloudsecurityalliance.org/ccak/)
- [Microsoft retired exams](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams)
- [Saudi Central Bank exchange-rate policy](https://www.sama.gov.sa/en-US/MediaCenter/News/Pages/news-557.aspx)

Catalog source: [cert/map](https://certmap.dev/), bulk snapshot checked 2026-11-29, licensed CC BY 4.0. Source catalog values are not represented as live prices or independently verified fields. Every published checked fact includes its own primary URL and review date in certifications.json.

## Validation

Automated checks cover currency restrictions, exact cent conversion, unknown/free distinctions, multiple-exam quantities, duplicate selection, subscription exclusion, inactive credentials, opt-in estimates, persistence validation, catalog positions, source provenance and the reported classification regressions. Browser verification confirmed official CCSP imagery, USD 599.00 → SAR 2,246.25, reference-price exclusion and explicit opt-in, independent two-credential comparison, compact filtered results, empty results and saved budget/currency after reload. Responsive iframe checks at 320, 768, 2048 and 2560 CSS pixels found no document overflow; the complete matrix fits without horizontal scrolling at 2048 and 2560. Narrow screens retain scrolling inside the matrix. A 320px details panel had no internal horizontal overflow. Modal keyboard focus, Escape, and focus preservation after price-estimate changes passed. Page-specific browser error logs were empty; unrelated browser extension metadata errors were excluded.
