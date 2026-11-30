# Missing credential image audit — 2026-11-30

The catalog contains 478 credentials. At the start of this audit, 96 had neither a usable credential image nor a provider image in the local data. This is a catalog coverage gap, not proof that the issuer has no image.

The rendering bug was independent of image availability: `new URL(undefined, location.href)` resolved to a relative URL, then `imageElement` accessed `data.url` on an undefined object. Missing/blank/non-string URLs now return `null` and use a text fallback. All 478 catalog image inputs pass the regression test.

Direct retrieval of all 96 affected credential pages returned 17 readable pages and 79 failures. Some readable pages expose only generic navigation artwork. A failed retrieval or missing HTML image does not establish that an official badge is unavailable. No guessed badge URLs are used.

Added verified official provider logos for Zero-Point Security, IAPP and Fortinet, plus the Vault Operations Advanced credential badge: 12 formerly missing image records. All four assets returned HTTP 200 with an image content type. Provider logos remain explicitly marked as provider artwork, not credential badges. The remaining 84 records still need image sourcing.

| Credential | Provider | Page retrieval | Official page |
|---|---|---|---|
| CRTO | Zero-Point Security | Readable; 3 HTML image entries | [Source](https://www.zeropointsecurity.co.uk/course/red-team-ops) |
| SAA-C03 | AWS | HTTP Error 403: Forbidden | [Source](https://aws.amazon.com/certification/certified-solutions-architect-associate/) |
| SCS-C03 | AWS | HTTP Error 403: Forbidden | [Source](https://aws.amazon.com/certification/certified-security-specialty/) |
| PCA | Google | HTTP Error 403: Forbidden | [Source](https://cloud.google.com/learn/certification/cloud-architect) |
| CCNA | Cisco | HTTP Error 403: Forbidden | [Source](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html) |
| CCNP Security | Cisco | HTTP Error 403: Forbidden | [Source](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/security/ccnp-security/index.html) |
| CCIE Security | Cisco | HTTP Error 403: Forbidden | [Source](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/security/ccie-security/index.html) |
| CCO | Cellebrite | HTTP Error 403: Forbidden | [Source](https://cellebrite.com/training/cellebrite-training-inseyets/) |
| SP-IIQ | SailPoint | HTTP Error 403: Forbidden | [Source](https://university.sailpoint.com/sailpoint-certified-identityiq-engineer) |
| CIPM | IAPP | Readable; 6 HTML image entries | [Source](https://iapp.org/certify/cipm/) |
| CLF-C02 | AWS | HTTP Error 403: Forbidden | [Source](https://aws.amazon.com/certification/certified-cloud-practitioner/) |
| SAP-C03 | AWS | HTTP Error 403: Forbidden | [Source](https://aws.amazon.com/certification/certified-solutions-architect-professional/) |
| ANS-C01 | AWS | HTTP Error 403: Forbidden | [Source](https://aws.amazon.com/certification/certified-advanced-networking-specialty/) |
| ACE | Google | HTTP Error 403: Forbidden | [Source](https://cloud.google.com/learn/certification/cloud-engineer) |
| PSE | Google | HTTP Error 403: Forbidden | [Source](https://cloud.google.com/learn/certification/cloud-security-engineer) |
| CCST CS | Cisco | HTTP Error 403: Forbidden | [Source](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/support-technician/index.html) |
| CCNA Cybersecurity | Cisco | HTTP Error 403: Forbidden | [Source](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/cybersecurity/ccna-cybersecurity/index.html) |
| RHCSA | Red Hat | HTTP Error 403: Forbidden | [Source](https://www.redhat.com/en/services/certification/rhcsa) |
| RHCE | Red Hat | HTTP Error 403: Forbidden | [Source](https://www.redhat.com/en/services/certification/red-hat-certified-engineer-in-enterprise-linux) |
| CIPT | IAPP | Readable; 6 HTML image entries | [Source](https://iapp.org/certify/cipt/) |
| IEC 62443 | ISA | Readable; 1 HTML image entries | [Source](https://www.isa.org/certification/certificate-programs/isa-iec-62443-cybersecurity-certificate-program) |
| NSE 4 | Fortinet | HTTP Error 403: Forbidden | [Source](https://www.fortinet.com/training-certification) |
| NSE 5 | Fortinet | HTTP Error 403: Forbidden | [Source](https://www.fortinet.com/training-certification) |
| VCP-DCV | VMware | HTTP Error 403: Forbidden | [Source](https://www.broadcom.com/support/education/vmware/certification/vcp-dcv) |
| JNCIA-Junos | Juniper | Readable; 0 HTML image entries | [Source](https://networking-training.hpe.com/content/user_activity_info.aspx?id=14354) |
| JNCIS-SEC | Juniper | Readable; 0 HTML image entries | [Source](https://networking-training.hpe.com/content/user_activity_info.aspx?id=14363) |
| DOP-C02 | AWS | HTTP Error 403: Forbidden | [Source](https://aws.amazon.com/certification/certified-devops-engineer-professional/) |
| PCNE | Google | HTTP Error 403: Forbidden | [Source](https://cloud.google.com/learn/certification/cloud-network-engineer) |
| PCDE | Google | HTTP Error 403: Forbidden | [Source](https://cloud.google.com/learn/certification/cloud-devops-engineer) |
| AIGP | IAPP | Readable; 6 HTML image entries | [Source](https://iapp.org/certify/aigp/) |
| CRTL | Zero-Point Security | Readable; 3 HTML image entries | [Source](https://www.zeropointsecurity.co.uk/course/red-team-ops-ii) |
| PSOE | Google | HTTP Error 403: Forbidden | [Source](https://cloud.google.com/learn/certification/security-operations-engineer) |
| CCNP Cybersecurity | Cisco | HTTP Error 403: Forbidden | [Source](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/cybersecurity/ccnp-cybersecurity/index.html) |
| Cisco EH | Cisco | HTTP Error 403: Forbidden | [Source](https://www.cisco.com/site/us/en/learn/training-certifications/certifications/ethical-hacker/index.html) |
| SOA-C03 | AWS | HTTP Error 403: Forbidden | [Source](https://aws.amazon.com/certification/certified-cloudops-engineer-associate/) |
| SP-ISE | SailPoint | Readable; 5 HTML image entries | [Source](https://community.sailpoint.com/t5/Identity-University-Blog/What-s-new-in-SailPoint-s-Certification-and-Credentialing/ba-p/263974) |
| SCF | SABSA | HTTP Error 403: Forbidden | [Source](https://sabsa.org/certification/) |
| CRTA | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/red-team-analyst-crta) |
| ZDTA | Zscaler | HTTP Error 403: Forbidden | [Source](https://www.zscaler.com/zscaler-cyber-academy/digital-transformation-administrator) |
| DAF | Chainalysis | HTTP Error 403: Forbidden | [Source](https://www.chainalysis.com/digital-asset-fundamentals/) |
| Elite Investigator | Chainalysis | HTTP Error 403: Forbidden | [Source](https://www.chainalysis.com/chainalysis-certification-programs/) |
| Compliance Analyst | Chainalysis | HTTP Error 403: Forbidden | [Source](https://www.chainalysis.com/certified-compliance-analyst/) |
| Compliance Spec. | Chainalysis | HTTP Error 403: Forbidden | [Source](https://www.chainalysis.com/chainalysis-certification-programs/) |
| Asset Seizure | Chainalysis | HTTP Error 403: Forbidden | [Source](https://www.chainalysis.com/asset-seizure-certification/) |
| CCPA | Cellebrite | HTTP Error 403: Forbidden | [Source](https://cellebrite.com/training/cellebrite-training-inseyets/) |
| CCME | Cellebrite | HTTP Error 403: Forbidden | [Source](https://cellebrite.com/training/cellebrite-certified-mobile-examiner-ccme/) |
| CERT-F | Cellebrite | HTTP Error 403: Forbidden | [Source](https://cellebrite.com/training/cellebrite-evidence-repair-technician-forensic/) |
| OSIP | IntelTechniques | HTTP Error 403: Forbidden | [Source](https://inteltechniques.com/training-osip) |
| CO3 | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/offensive-osint-operator-co3) |
| OCP1 | Social Links | Readable; 2 HTML image entries | [Source](https://social-links.learnworlds.com/course/ocp1) |
| OSINT Ind. | OSINT Industries | Readable; 43 HTML image entries | [Source](https://www.osint.industries/services/training) |
| IWE | 13Cubed | HTTP Error 403: Forbidden | [Source](https://training.13cubed.com/investigating-windows-endpoints) |
| IWM | 13Cubed | HTTP Error 403: Forbidden | [Source](https://training.13cubed.com/investigating-windows-memory) |
| ILD | 13Cubed | HTTP Error 403: Forbidden | [Source](https://training.13cubed.com/investigating-linux-devices) |
| IME | 13Cubed | HTTP Error 403: Forbidden | [Source](https://training.13cubed.com/investigating-macos-endpoints) |
| C)PTE | Mile2 | HTTP Error 403: Forbidden | [Source](https://mile2.com/product/cpte-exam-combo/) |
| SSAP | SANS | Readable; 5 HTML image entries | [Source](https://www.sans.org/cyber-security-certifications/sans-security-awareness-professional-credential) |
| Web-RTA | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/web-red-team-analyst-web-rta) |
| API-RTA | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/api-red-team-analyst-api-rta) |
| AzRTS | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/azure-red-team-specialist-azrts) |
| CARTS | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/aws-cloud-red-team-specialist-carts) |
| GCRTS | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/google-cloud-red-team-specialist-gcrts) |
| CHMRTS | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/hybrid-multi-cloud-red-team-specialist-chmrts) |
| DO-RTA | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/devops-red-team-analyst-do-rta) |
| K8s-RTA | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/k8s-red-team-analyst-k8s-rta) |
| MCBTA | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/multi-cloud-blue-team-analyst-mcbta) |
| CRTS V2 | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/red-team-specialist-crts-v2) |
| CRT-ID | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/red-team-infra-developer-crt-id) |
| AD-RTS | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/active-directory-red-team-specialist-ad-rts) |
| CELMS | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/enterprise-lateral-movement-specialist-celms) |
| CWI-RTO | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/windows-internals-red-team-operator-cwi-rto) |
| CSCO | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/stealth-cyber-operator-csco) |
| CEDP | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/exploit-development-professional-cedp) |
| CRT-COI | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/red-team-credops-infiltrator-crt-coi) |
| CPTA V2 | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/purple-team-analyst-cpta-v2) |
| COPO | CyberWarFare Labs | HTTP Error 403: Forbidden | [Source](https://cyberwarfare.live/certifications/offensive-phishing-operator-copo) |
| MCTIA | Mandiant | HTTP Error 403: Forbidden | [Source](https://cloud.google.com/learn/security/mandiant-academy-certifications) |
| ZTCA | Zscaler | HTTP Error 403: Forbidden | [Source](https://www.zscaler.com/zscaler-cyber-academy/ztca-zero-trust-cyber-associate) |
| ZDTE | Zscaler | HTTP Error 403: Forbidden | [Source](https://www.zscaler.com/zscaler-academy/digital-transformation-engineer) |
| EX415 | Red Hat | HTTP Error 403: Forbidden | [Source](https://www.redhat.com/en/services/training/ex415-red-hat-certified-specialist-security-linux-exam) |
| CTPRP | Shared Assessments | HTTP Error 403: Forbidden | [Source](https://sharedassessments.org/ctprp/) |
| CTPRA | Shared Assessments | HTTP Error 403: Forbidden | [Source](https://sharedassessments.org/ctpra/) |
| SP-IIQ-A | SailPoint | HTTP Error 403: Forbidden | [Source](https://university.sailpoint.com/sailpoint-certified-identityiq-associate) |
| SP-ISA | SailPoint | HTTP Error 403: Forbidden | [Source](https://university.sailpoint.com/sailpoint-certified-identity-security-administrator) |
| Vault Ops Adv | HashiCorp | Readable; 7 HTML image entries | [Source](https://developer.hashicorp.com/certifications/vault-advanced) |
| NSE 7 SN | Fortinet | Readable; 3 HTML image entries | [Source](https://training.fortinet.com/local/staticpage/view.php?page=nse_7_secure_networking) |
| NSE 7 SASE | Fortinet | Readable; 3 HTML image entries | [Source](https://training.fortinet.com/local/staticpage/view.php?page=nse_7_sase) |
| NSE 8 | Fortinet | Readable; 3 HTML image entries | [Source](https://training.fortinet.com/local/staticpage/view.php?page=nse_8) |
| Fortinet OT | Fortinet | Readable; 3 HTML image entries | [Source](https://training.fortinet.com/local/staticpage/view.php?page=nse_industry_ot_security) |
| NNCE | Nozomi Networks | HTTP Error 403: Forbidden | [Source](https://academy.nozominetworks.com/certified-engineer-exam) |
| SCP | SABSA | HTTP Error 403: Forbidden | [Source](https://sabsa.org/certification/) |
| SCM | SABSA | HTTP Error 403: Forbidden | [Source](https://sabsa.org/certification/) |
| Tenable VM | Tenable | HTTP Error 403: Forbidden | [Source](https://www.tenable.com/education/certification-program) |
| Tenable SC | Tenable | HTTP Error 403: Forbidden | [Source](https://www.tenable.com/education/certification-program) |
| Tenable OT | Tenable | HTTP Error 403: Forbidden | [Source](https://www.tenable.com/education/certification-program) |
| InsightVM Admin | Rapid7 | HTTP Error 403: Forbidden | [Source](https://academy.rapid7.com/insightvm-certified-administrator-exam) |
