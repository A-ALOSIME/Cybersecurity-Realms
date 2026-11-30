# Catalog sections and domain detail review — 30 November 2026

The existing catalog mixed distinct defensive practices into Security Operations or Forensics, put adversary-emulation qualifications in Penetration Testing, and placed several IT fundamentals in Data Protection. The Domains drawer repeated the visible specialty tree and used a generic fallback for specialties without descriptions.

## Result

- Added explicit Red Team Operations, Detection & Hunting, Malware Analysis, DevSecOps and Vulnerability Management focuses; made Security Operations and Secure Development labels explicit.
- Added IT Foundations, moving A+, Tech+, Server+ and VCP-DCV out of Data Protection. Data+ belongs with the IT foundations; SC-401 belongs in Data Protection.
- Kept all 478 credentials, their levels, price evidence, budgets and original matrix bands/empty-cell structure. There are 25 focus columns.
- Reviewed 41 primary-focus placements (listed below). These are editorial navigation decisions. A credential can cover several disciplines; placement does not imply issuer endorsement or complete coverage. Cloud, IAM, network security, ICS/IoT, AI, OSINT, threat intelligence, GRC and data protection already had catalog coverage. No empty tracks were added solely to mimic a framework.
- Wrote distinct descriptions, two representative work activities and documentation-linked tool examples for all 53 realms, specialties, nested specialties and bridge entries. Tool examples illustrate workflows; they are not a required stack or a proficiency claim.
- Removed the repeated specialty tree from the drawer. Resources links open the parent realm’s resources; Certifications uses a narrower focus where a suitable one exists, otherwise the realm. Purple Teaming links open the full directories.
- Added six sort modes next to search for both views; ordering is preserved in the URL and when switching views. Missing, reference, inactive and variable prices stay after confirmed prices in either direction. Genuine confirmed zero prices remain valid.
- Matrix name/price order applies within each level and focus; level sorting reverses the level bands. This preserves the visual meaning of the matrix.

## Research basis

NICE supplies a vocabulary for cybersecurity work, rather than an official certification layout. The November 2026 review uses the current NICE update to check breadth and issuer scope to justify catalog splits.

- [NIST NICE Framework Components v2.2.0](https://www.nist.gov/news-events/news/2026/04/nice-releases-nice-framework-components-v220): explicit DevSecOps and cryptography competency areas and supply-chain risk work role.
- [HTB certifications](https://academy.hackthebox.com/preview/certifications): differentiates SOC analysis, detection engineering, penetration testing and advanced web exploitation.
- [GIAC GRTP](https://www.giac.org/certifications/red-team-professional-grtp): adversary emulation and red-team engagements.
- [GIAC GCDA](https://www.giac.org/certifications/certified-detection-analyst-gcda): detection using endpoint, network and cloud telemetry.
- [GIAC GREM](https://www.giac.org/certifications/reverse-engineering-malware-grem): malware code and behavioral analysis.
- [Practical DevSecOps CDP](https://www.pdevsecops.com/certified-devsecops-professional/): secure delivery workflows, SAST, DAST, SCA and security as code.
- [Tenable VM Specialist](https://www.tenable.com/education/courses/vulnerability-management-specialist): vulnerability management platform scope.
- [Zero-Point Red Team Ops](https://www.zeropointsecurity.co.uk/course/red-team-ops), [CREST Red Team Specialist](https://www.crest-approved.org/skills-certifications-careers/crest-certified-red-team-specialist/), [TCM PMRP](https://certifications.tcm-sec.com/pmrp/), [INE eCTHP](https://ine.com/security/certifications/ecthp-certification), [EC-Council ECDE](https://www.eccouncil.org/train-certify/certified-devsecops-engineer-ecde/) and [GitHub Advanced Security](https://learn.microsoft.com/en-us/credentials/certifications/github-advanced-security/): supporting issuer scope checks.

Descriptions are original editorial explanations. Each tool example links directly to its project/vendor documentation in `domains.json`. Examples include Burp, Nmap, BloodHound, Ghidra, WinDbg, Sentinel, Sigma, Velociraptor, Volatility, YARA, MISP, CodeQL, Trivy, Dependency-Track, Sigstore, Entra, Keycloak, Vault, Purview, Presidio, OpenSSL, garak, OSCAL, eramba, ServiceNow, OpenSCAP, Ansible, MobSF, OpenOCD, Binwalk, Veeam and Atomic Red Team.

## Placement changes

| Credential | Previous focus | Revised focus | Issuer scope |
|---|---|---|---|
| Certified Red Team Operator | offense:pentesting | offense:red-team | [Source](https://www.zeropointsecurity.co.uk/course/red-team-ops) |
| Certified Red Team Lead | offense:pentesting | offense:red-team | [Source](https://www.zeropointsecurity.co.uk/course/red-team-ops-ii) |
| Certified Red Team Master | offense:pentesting | offense:red-team | [Source](https://www.alteredsecurity.com/gcb) |
| GIAC Red Team Professional | offense:pentesting | offense:red-team | [Source](https://www.giac.org/certifications/red-team-professional-grtp) |
| Advanced Red Team Operations Certification | offense:pentesting | offense:red-team | [Source](https://training.whiteknightlabs.com/certifications/advanced-red-team-operations-certification/) |
| CREST Certified Red Team Specialist | offense:pentesting | offense:red-team | [Source](https://www.crest-approved.org/skills-certifications-careers/crest-certified-red-team-specialist/) |
| CREST Certified Red Team Manager | offense:pentesting | offense:red-team | [Source](https://www.crest-approved.org/skills-certifications-careers/crest-certified-red-team-manager/) |
| Certified Red Team Analyst | offense:pentesting | offense:red-team | [Source](https://cyberwarfare.live/certifications/red-team-analyst-crta) |
| Certified Red Teamer | offense:pentesting | offense:red-team | [Source](https://pentestingexams.com/certifications/professional/certified-red-teamer/) |
| Certified Red Teamer eXpert | offense:pentesting | offense:red-team | [Source](https://pentestingexams.com/certifications/expert/certified-red-teamer-expert/) |
| Red Team Specialist | offense:pentesting | offense:red-team | [Source](https://cyberwarfare.live/certifications/red-team-specialist-crts-v2) |
| Certified Offensive Phishing Operator | offense:pentesting | offense:red-team | [Source](https://cyberwarfare.live/certifications/offensive-phishing-operator-copo) |
| HTB Certified Detection Engineering Principal | defense:general | defense:detection | [Source](https://academy.hackthebox.com/preview/certifications/htb-certified-detection-engineering-principal) |
| MCSI Threat Hunter | defense:general | defense:detection | [Source](https://www.mosse-institute.com/certifications/mth-certified-threat-hunter.html) |
| eLearnSecurity Certified Threat Hunting Professional | defense:intel | defense:detection | [Source](https://ine.com/security/certifications/ecthp-certification) |
| CrowdStrike Certified Falcon Hunter | defense:general | defense:detection | [Source](https://www.pearsonvue.com/us/en/crowdstrike.html) |
| GIAC Certified Detection Analyst | defense:general | defense:detection | [Source](https://www.giac.org/certifications/certified-detection-analyst-gcda/) |
| GIAC Defending Advanced Threats | defense:general | defense:detection | [Source](https://www.giac.org/certifications/defending-advanced-threats-gdat/) |
| Splunk Certified Cybersecurity Defense Engineer | defense:general | defense:detection | [Source](https://www.splunk.com/en_us/training/certification-track/splunk-certified-cybersecurity-defense-engineer.html) |
| GIAC Reverse Engineering Malware | defense:forensics | defense:malware | [Source](https://www.giac.org/certifications/reverse-engineering-malware-grem/) |
| Practical Malware Research Professional | defense:forensics | defense:malware | [Source](https://certifications.tcm-sec.com/pmrp/) |
| Certified Android Malware Reverse Engineer | defense:forensics | defense:malware | [Source](https://www.8ksec.io/camre/) |
| Certified iOS Malware Reverse Engineer | defense:forensics | defense:malware | [Source](https://www.8ksec.io/cimre/) |
| Certified Mobile Malware Reverse Engineer | defense:forensics | defense:malware | [Source](https://www.8ksec.io/cmmre/) |
| MCSI Reverse Engineer | defense:forensics | defense:malware | [Source](https://www.mosse-institute.com/certifications/mre-certified-reverse-engineer.html) |
| Certified DevSecOps Professional | appsec:general | appsec:devsecops | [Source](https://www.practical-devsecops.com/certified-devsecops-professional/) |
| Certified DevSecOps Expert | appsec:general | appsec:devsecops | [Source](https://www.practical-devsecops.com/certified-devsecops-expert/) |
| EC-Council Certified DevSecOps Engineer | appsec:general | appsec:devsecops | [Source](https://www.eccouncil.org/train-certify/certified-devsecops-engineer-ecde/) |
| GitHub Advanced Security | appsec:general | appsec:devsecops | [Source](https://learn.microsoft.com/en-us/credentials/certifications/github-advanced-security/) |
| Certified Security Champion | appsec:general | appsec:devsecops | [Source](https://www.practical-devsecops.com/certified-security-champion/) |
| Certified Software Supply Chain Security Expert | appsec:general | appsec:devsecops | [Source](https://www.practical-devsecops.com/certified-software-supply-chain-security-expert/) |
| Tenable One Vulnerability Management Specialist | defense:general | assessment:vulnerability | [Source](https://www.tenable.com/education/certification-program) |
| Tenable Security Center Specialist | defense:general | assessment:vulnerability | [Source](https://www.tenable.com/education/certification-program) |
| InsightVM Certified Administrator | defense:general | assessment:vulnerability | [Source](https://academy.rapid7.com/insightvm-certified-administrator-exam) |
| CompTIA A+ | data:general | foundations:general | [Source](https://www.comptia.org/certifications/a) |
| CompTIA Tech+ | data:general | foundations:general | [Source](https://www.comptia.org/en-us/certifications/tech/) |
| CompTIA Server+ | data:general | foundations:general | [Source](https://www.comptia.org/certifications/server) |
| VMware Certified Professional - Data Center Virtualization | data:general | foundations:general | [Source](https://www.broadcom.com/support/education/vmware/certification/vcp-dcv) |
| CompTIA Data+ | grc:governance | foundations:general | [Source](https://www.comptia.org/en-us/certifications/data/) |
| Microsoft Information Security Administrator | grc:governance | data:general | [Source](https://learn.microsoft.com/credentials/certifications/information-security-administrator/) |
| OffSec Threat Hunter | defense:intel | defense:detection | [Source](https://www.offsec.com/courses/th-200/) |

## Validation

`node --test tests/*.test.mjs`: all 15 tests pass, including all 478 certification detail renderers, all 53 domain detail renderers, valid focus targets, both price directions, level order and matrix structure. Interactive browser checks: all six sort options are available in both views; both confirmed-price directions, level-band reversal, new focus filtering, URL restoration, budget selection and Escape/focus restoration passed. Responsive browser checks used real iframe layout widths of 320, 768, 1024, 1440, 2048 and 2560 CSS pixels. At 2048 and 2560 the complete 25-column matrix fits without horizontal scrolling; smaller widths retain contained matrix scrolling and a responsive list. The 320-pixel sort control uses its own row for a readable selected label.
