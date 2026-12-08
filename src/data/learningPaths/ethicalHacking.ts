import type { LearningPathDefinition } from '../../types/learningPaths';

export const ETHICAL_HACKING_FUNDAMENTALS_PATH: LearningPathDefinition = {
  pathId: 'ethical-hacking-fundamentals',
  pathSlug: 'ethical-hacking-fundamentals',
  title: 'Ethical Hacking Fundamentals',
  shortDescription:
    'Learn how authorized security testing strengthens defense: legal authorization, rules of engagement, reconnaissance concepts, vulnerability assessment, and responsible disclosure.',
  difficulty: 'Intermediate',
  estimatedDuration: '3 hrs',
  accentColor: 'amber',
  iconName: 'Terminal',
  prerequisites: [
    'Completion of Cybersecurity Fundamentals or equivalent grasp of the CIA Triad and access control.',
    'Commitment to testing strictly inside legal, explicitly authorized, and controlled environments.',
  ],
  learningObjectives: [
    'Contrast authorized defensive security testing against illegal unauthorized exploitation.',
    'Define legal authorization, Rules of Engagement (RoE), and strict scope boundaries.',
    'Explain passive vs active reconnaissance concepts and public OSINT exposure.',
    'Describe systematic vulnerability assessment, risk scoring, and false-positive triage.',
    'Draft a clear, responsible vulnerability disclosure report with defensive remediation steps.',
  ],
  lessons: [
    {
      lessonId: 'ethical-hacking-principles',
      lessonSlug: 'ethical-hacking-principles',
      pathId: 'ethical-hacking-fundamentals',
      order: 1,
      title: 'Ethical Hacking Principles',
      estimatedMinutes: 30,
      summary:
        'Understand why organizations authorize security researchers to find weaknesses before malicious actors do—and the strict ethical boundaries involved.',
      learningObjectives: [
        'Explain the defensive purpose of authorized penetration testing and security auditing.',
        'Differentiate unauthorized intrusion from authorized ethical testing.',
        'Identify core ethical duties: authorization, minimal impact, confidentiality of discovered data, and remediation support.',
      ],
      theoryParagraphs: [
        'Ethical hacking—more accurately termed authorized security testing or penetration testing—uses security evaluation methodologies with explicit written permission from the system owner to uncover weaknesses so they can be fixed before attackers exploit them. Without explicit prior authorization, the exact same technical actions can constitute a criminal offense.',
        'Ethical testers operate under a clear defensive code: they test only approved targets, stop immediately if unexpected production disruption occurs, never exfiltrate or retain private customer records beyond minimal proof-of-concept evidence, and document actionable fixes rather than exploiting findings for leverage.',
        'Thinking defensively while understanding attacker techniques helps developers, system administrators, and analysts spot blind spots—such as forgotten staging environments, overly permissive APIs, or weak session controls—that automated checklists frequently miss.',
      ],
      importantConcepts: [
        {
          title: 'Defensive Purpose',
          description:
            'Every test exists to verify defensive controls, validate assumptions, and improve system resilience—never to prove cleverness at a system’s expense.',
          tag: 'Mindset',
        },
        {
          title: 'Minimal Impact & Do-No-Harm',
          description:
            'Authorized testers avoid destructive actions, denial-of-service floods, or modifying production records whenever non-destructive verification suffices.',
          tag: 'Ethics',
        },
        {
          title: 'Confidentiality of Findings',
          description:
            'Unpatched vulnerabilities and any inadvertently viewed metadata are treated as strictly confidential until safely remediated.',
          tag: 'Responsibility',
        },
      ],
      practicalExamples: [
        {
          title: 'Controlled Lab Practice vs Public Websites',
          detail:
            'Practicing vulnerability analysis on a locally hosted container or intentional sandbox environment builds skill safely without touching external infrastructure.',
          defensiveTakeaway:
            'Never use real third-party production websites as practice targets—even passive automated scanners can trigger alerts or legal liability.',
        },
        {
          title: 'Validating Fix Deployment',
          detail:
            'After developers patch an authorization flaw, an ethical tester re-verifies the endpoint in staging to confirm the fix holds.',
          defensiveTakeaway:
            'Security testing closes the loop only when remediation is verified.',
        },
      ],
      fictionalScenario: {
        title: 'The Authorized Staging Review',
        context:
          'In a fictional scenario, an engineering team invites an internal security reviewer to audit a new staging portal before launch.',
        whatHappened:
          'Using documented test accounts inside the dedicated staging environment, the reviewer discovers that changing a numeric profile ID parameter reveals another test user’s profile.',
        resolution:
          'Instead of pulling bulk records, the reviewer documents a minimal two-account proof on staging, helps developers implement server-side ownership checks, and confirms the fix before production release.',
      },
      defensivePractices: [
        'Practice hands-on security concepts strictly inside self-hosted labs or explicitly authorized educational sandboxes.',
        'Obtain written permission before scanning or testing any network, domain, or application you do not solely own.',
        'Minimize data access during verification—never download bulk user databases to "prove" an issue.',
        'Pair every discovered weakness with clear, practical remediation guidance.',
      ],
      keyTakeaways: [
        'Authorization and defensive intent—not technical cleverness—define ethical security work.',
        'Controlled local sandboxes provide full educational depth with zero legal or operational risk.',
        'Responsible testers prioritize data protection and system stability above everything else.',
      ],
      knowledgeCheck: [
        {
          id: 'eh-p1',
          question: 'What fundamentally separates ethical security testing from unauthorized intrusion?',
          topic: 'Ethics & Law',
          options: [
            { id: 'A', text: 'Using dark-themed terminal windows' },
            { id: 'B', text: 'Explicit prior written authorization from the asset owner within agreed scope and legal boundaries' },
            { id: 'C', text: 'Testing only on weekends' },
            { id: 'D', text: 'Running automated tools faster' },
          ],
          correctOptionId: 'B',
          explanation: 'Technical methods without explicit prior authorization are illegal; permission and scope define ethical testing.',
          whyItMatters: 'Respecting authorization keeps research legal, safe, and constructive.',
        },
        {
          id: 'eh-p2',
          question: 'During an authorized test, a tester confirms an access-control bug using two test accounts. What should they do next?',
          topic: 'Minimal Impact',
          options: [
            { id: 'A', text: 'Download all user records to create a dramatic spreadsheet' },
            { id: 'B', text: 'Stop expanding access, document minimal proof safely, and report remediation steps' },
            { id: 'C', text: 'Post the endpoint on social media immediately' },
            { id: 'D', text: 'Delete records to show urgency' },
          ],
          correctOptionId: 'B',
          explanation: 'Minimal proof protects user privacy and prevents unnecessary harm while enabling rapid fixes.',
          whyItMatters: 'Ethical testers protect data confidentiality even during security audits.',
        },
        {
          id: 'eh-p3',
          question: 'Where should students practice security testing techniques safely?',
          topic: 'Controlled Environments',
          options: [
            { id: 'A', text: 'Local virtual labs or authorized educational sandboxes designed for training' },
            { id: 'B', text: 'Random small-business websites found via search engines' },
            { id: 'C', text: 'Hospital or school portals without permission' },
            { id: 'D', text: 'Public government login pages' },
          ],
          correctOptionId: 'A',
          explanation: 'Local virtual labs and authorized sandboxes let learners experiment without risking real systems or violating cyber laws.',
          whyItMatters: 'Safe training environments never jeopardize third-party uptime or privacy.',
        },
        {
          id: 'eh-p4',
          question: 'Why do defensive engineers study attacker methodologies?',
          topic: 'Defensive Mindset',
          options: [
            { id: 'A', text: 'To anticipate blind spots, test controls, and strengthen real-world architecture' },
            { id: 'B', text: 'To remove authentication from APIs' },
            { id: 'C', text: 'To avoid applying software patches' },
            { id: 'D', text: 'To bypass backups' },
          ],
          correctOptionId: 'A',
          explanation: 'Understanding how flaws are discovered enables teams to design stronger preventive and detective controls.',
          whyItMatters: 'Informed defenders catch misconfigurations earlier in development.',
        },
        {
          id: 'eh-p5',
          question: 'If an authorized test unexpectedly degrades server performance, what is the ethical response?',
          topic: 'Operational Safety',
          options: [
            { id: 'A', text: 'Increase scanning threads to finish sooner' },
            { id: 'B', text: 'Halt the test immediately and notify the authorized point of contact' },
            { id: 'C', text: 'Hide the logs and walk away' },
            { id: 'D', text: 'Reboot the server remotely without asking' },
          ],
          correctOptionId: 'B',
          explanation: 'System availability and stakeholder communication come first when unexpected operational side effects occur.',
          whyItMatters: 'Immediate communication prevents minor anomalies from becoming outages.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'Analyze defensive HTTP configuration principles safely.',
        },
        {
          title: 'URL Structure Explainer',
          href: '/tools/url-explainer',
          description: 'Inspect URL anatomy locally without sending active probes.',
        },
      ],
      relatedTopics: [
        { title: 'Responsible Vulnerability Disclosure Policy', href: '/disclosure' },
        { title: 'Terms & Defensive Purpose Mandate', href: '/terms' },
      ],
    },
    {
      lessonId: 'legal-authorization-and-scope',
      lessonSlug: 'legal-authorization-and-scope',
      pathId: 'ethical-hacking-fundamentals',
      order: 2,
      title: 'Legal Authorization and Scope',
      estimatedMinutes: 35,
      summary:
        'Master Rules of Engagement (RoE), explicit scope definitions, third-party hosting boundaries, and applicable cybercrime law principles.',
      learningObjectives: [
        'Explain the elements of formal written authorization and Rules of Engagement (RoE).',
        'Distinguish in-scope assets from out-of-scope third-party dependencies.',
        'Recognize legal boundaries such as the Computer Fraud and Abuse Act (CFAA) and Computer Misuse Act concepts.',
      ],
      theoryParagraphs: [
        'Before a legitimate security assessment touches a single endpoint, both the asset owner and the testing team establish formal written authorization backed by Rules of Engagement (RoE). The RoE defines exactly which domains, IP ranges, or staging applications are in scope, what testing windows are permitted, which techniques (such as social engineering or load testing) are explicitly prohibited, and emergency escalation contacts.',
        'Scope boundaries matter enormously in cloud-hosted environments. A company might own its web application code while hosting it on a shared cloud provider or integrating third-party payment gateways. Testing a third-party vendor’s infrastructure without that vendor’s permission breaches scope even if your client authorized testing of their own app.',
        'Cybercrime statutes worldwide—such as the U.S. Computer Fraud and Abuse Act (CFAA), the UK Computer Misuse Act, and India’s Information Technology Act—penalize unauthorized access or exceeding authorized access. Even good-faith researchers rely on published Vulnerability Disclosure Policies (VDPs) with clear Safe Harbor language and scope rules.',
      ],
      importantConcepts: [
        {
          title: 'Rules of Engagement (RoE)',
          description:
            'A binding operational agreement specifying authorized targets, permitted hours, banned attack classes, and emergency stop contacts.',
          tag: 'Governance',
        },
        {
          title: 'Scope vs Out-of-Scope',
          description:
            'Strict lists of allowed domains/IPs vs excluded assets (such as third-party SaaS providers, production billing, or employee personal devices).',
          tag: 'Boundaries',
        },
        {
          title: 'Safe Harbor',
          description:
            'Legal commitment in a Vulnerability Disclosure Policy stating an organization will not pursue legal action against researchers acting strictly within policy rules.',
          tag: 'Legal Protection',
        },
      ],
      practicalExamples: [
        {
          title: 'Third-Party SaaS Exclusion',
          detail:
            'A company’s marketing site links to an external CRM form hosted on a third-party SaaS domain.',
          defensiveTakeaway:
            'Even during an authorized test of the main company site, the external SaaS domain remains out-of-scope unless separately authorized.',
        },
        {
          title: 'Bug Bounty Scope Verification',
          detail:
            'Reading a bug bounty program’s exclusions prevents testing staging subdomains or running noisy brute-force tools that are explicitly banned.',
          defensiveTakeaway:
            'Verify wildcards and exclusions carefully before sending any request.',
        },
      ],
      fictionalScenario: {
        title: 'The Shared-Hosting DNS Lookup Mistake',
        context:
          'In a fictional scenario, a junior auditor checks an IP address returned for a client subdomain without checking who owns the underlying server.',
        whatHappened:
          'By checking WHOIS and cloud headers first during planning, the auditor notices the subdomain points to an external CDN and third-party newsletter provider.',
        resolution:
          'The auditor removes the third-party provider endpoints from the test plan and documents the boundary clearly in the RoE sign-off.',
      },
      defensivePractices: [
        'Confirm explicit written authorization and emergency contacts prior to any security assessment.',
        'Cross-check every target hostname and IP against the approved scope list to avoid touching third-party providers.',
        'Read Vulnerability Disclosure Policy exclusions and Safe Harbor clauses completely before participating.',
        'Keep testing logs timestamped in case attribution verification is requested by the authorizing organization.',
      ],
      keyTakeaways: [
        'Verbal approval is insufficient—written Rules of Engagement protect both the organization and the tester.',
        'Third-party services linked from an authorized site remain out-of-scope without their own authorization.',
        'Safe Harbor protects good-faith researchers only when they remain strictly inside published policy rules.',
      ],
      knowledgeCheck: [
        {
          id: 'legal-q1',
          question: 'Which document specifies exact in-scope assets, testing windows, forbidden techniques, and emergency contacts?',
          topic: 'Governance',
          options: [
            { id: 'A', text: 'A public marketing brochure' },
            { id: 'B', text: 'Written Rules of Engagement (RoE)' },
            { id: 'C', text: 'A browser cookie banner' },
            { id: 'D', text: 'An SVG favicon file' },
          ],
          correctOptionId: 'B',
          explanation: 'Rules of Engagement establish legally binding operational boundaries before authorized testing begins.',
          whyItMatters: 'Clear RoE documents prevent accidental disruption and legal ambiguity.',
        },
        {
          id: 'legal-q2',
          question: 'A client authorizes testing on `app.example.com`, which embeds a chat widget from `chat-vendor.example`. Is `chat-vendor.example` automatically in scope?',
          topic: 'Scope Boundaries',
          options: [
            { id: 'A', text: 'Yes, anything linked from a page is always fair game' },
            { id: 'B', text: 'No—third-party vendor infrastructure is out-of-scope unless that vendor separately authorizes testing' },
            { id: 'C', text: 'Yes, if tested after midnight' },
            { id: 'D', text: 'Yes, if you use a VPN' },
          ],
          correctOptionId: 'B',
          explanation: 'An organization cannot grant permission for you to test servers owned and operated by a separate company.',
          whyItMatters: 'Testing third-party SaaS without consent violates scope and cyber laws.',
        },
        {
          id: 'legal-q3',
          question: 'What does a Safe Harbor clause in a Vulnerability Disclosure Policy provide?',
          topic: 'Safe Harbor',
          options: [
            { id: 'A', text: 'Unlimited permission to disrupt production traffic' },
            { id: 'B', text: 'A good-faith commitment not to pursue legal action when researchers follow the policy’s rules and scope' },
            { id: 'C', text: 'Free antivirus licenses' },
            { id: 'D', text: 'Automatic full-time employment' },
          ],
          correctOptionId: 'B',
          explanation: 'Safe Harbor protects good-faith researchers who adhere strictly to the published disclosure terms.',
          whyItMatters: 'Stepping outside scope or violating privacy voids Safe Harbor protections.',
        },
        {
          id: 'legal-q4',
          question: 'Why must authorized testers avoid social engineering or DoS unless explicitly written into the RoE?',
          topic: 'Prohibited Classes',
          options: [
            { id: 'A', text: 'They harm real staff or interrupt live service availability for customers' },
            { id: 'B', text: 'They require no technical skill' },
            { id: 'C', text: 'They improve server uptime too much' },
            { id: 'D', text: 'They disable browser CSS' },
          ],
          correctOptionId: 'A',
          explanation: 'Phishing staff or flooding services causes operational disruption and distress unless specifically scoped and controlled.',
          whyItMatters: 'Many assessments explicitly prohibit availability attacks and human targeting.',
        },
        {
          id: 'legal-q5',
          question: 'Why is verbal permission ("go ahead and test our server") risky for a security practitioner?',
          topic: 'Written Authorization',
          options: [
            { id: 'A', text: 'It slows down DNS resolution' },
            { id: 'B', text: 'It leaves no verifiable record of who authorized what targets and boundaries if an incident occurs' },
            { id: 'C', text: 'It disables TLS' },
            { id: 'D', text: 'It prevents password managers from saving keys' },
          ],
          correctOptionId: 'B',
          explanation: 'Without signed authorization specifying assets and dates, a tester cannot prove consent.',
          whyItMatters: 'Written scope protects everyone involved.',
        },
      ],
      relatedTools: [
        {
          title: 'URL Structure Explainer',
          href: '/tools/url-explainer',
          description: 'Distinguish exact domains and subdomains when verifying scope boundaries.',
        },
      ],
      relatedTopics: [
        { title: 'CyberAntigravity Responsible Disclosure', href: '/disclosure' },
        { title: 'Legal Authorization & Terms', href: '/terms' },
      ],
    },
    {
      lessonId: 'reconnaissance-concepts',
      lessonSlug: 'reconnaissance-concepts',
      pathId: 'ethical-hacking-fundamentals',
      order: 3,
      title: 'Reconnaissance Concepts',
      estimatedMinutes: 35,
      summary:
        'Explore how defenders map public exposure using passive Open-Source Intelligence (OSINT) vs active discovery within authorized scope.',
      learningObjectives: [
        'Distinguish passive reconnaissance (OSINT) from active interaction with target systems.',
        'Identify common accidental public exposures (metadata, public repos, DNS records, error pages).',
        'Explain how defenders use reconnaissance thinking to shrink external attack surfaces.',
      ],
      theoryParagraphs: [
        'Reconnaissance is the information-gathering phase of security assessment—understanding what an organization exposes externally before evaluating deeper controls. Defenders practice this same discipline under the name Attack Surface Management (ASM) because you cannot protect assets you do not know exist.',
        'Passive reconnaissance collects publicly available information without sending probes directly to the target’s servers. Examples include reading public Certificate Transparency logs, examining DNS records, reviewing public job postings that reveal software stacks, and auditing accidental leaks in public code repositories. Active reconnaissance interacts directly with authorized in-scope endpoints—and therefore strictly requires explicit authorization.',
        'Surprisingly often, organizations leak valuable structural clues unintentionally: verbose server error stack traces, EXIF GPS metadata inside published photos, forgotten development subdomains in DNS, or hardcoded test keys committed to public repositories.',
      ],
      importantConcepts: [
        {
          title: 'Passive OSINT',
          description:
            'Gathering public records (DNS, Certificate Transparency, public code repos, metadata) without probing target infrastructure directly.',
          tag: 'Passive Recon',
        },
        {
          title: 'Certificate Transparency & Subdomain Sprawl',
          description:
            'Public TLS certificate logs reveal hostnames an organization registered, helping defenders spot forgotten staging or dev subdomains.',
          tag: 'Visibility',
        },
        {
          title: 'Information Leakage Defense',
          description:
            'Suppressing detailed server version banners, stripping document EXIF metadata, and scanning repositories for secrets before publishing.',
          tag: 'Hardening',
        },
      ],
      practicalExamples: [
        {
          title: 'Secret Scanning Before Git Push',
          detail:
            'Enabling pre-commit secret scanning catches accidentally pasted API tokens before they hit public version control history.',
          defensiveTakeaway:
            'Once a secret enters a public repository, assume it has already been harvested and rotate it immediately.',
        },
        {
          title: 'Sanitizing Public Error Pages',
          detail:
            'Returning generic "500 Internal Error" pages to visitors while logging detailed stack traces internally keeps framework versions and file paths private.',
          defensiveTakeaway:
            'Verbose public errors hand reconnaissance details away for free.',
        },
      ],
      fictionalScenario: {
        title: 'The Forgotten Staging Subdomain Audit',
        context:
          'In a fictional scenario, a nonprofit asks its IT volunteer to review what public services the organization exposes.',
        whatHappened:
          'Reviewing their own DNS zone records and Certificate Transparency entries reveals an old "beta-2023" subdomain still pointing to a cloud server running outdated software.',
        resolution:
          'The volunteer confirms the beta project was retired, archives its database safely, shuts down the server, and deletes the dangling DNS record—preventing subdomain takeover.',
      },
      defensivePractices: [
        'Audit your own DNS records quarterly to remove retired or dangling subdomains.',
        'Turn on secret-scanning alerts in code repositories and use `.gitignore` for `.env` files.',
        'Disable verbose stack traces and unnecessary framework version headers in production.',
        'Strip sensitive EXIF location/device metadata from files before publishing publicly.',
      ],
      keyTakeaways: [
        'Passive reconnaissance reveals how much an asset exposes purely through public records and metadata.',
        'Defenders use attack-surface visibility to decommission forgotten services before attackers find them.',
        'Active probing always requires explicit written authorization within defined scope.',
      ],
      knowledgeCheck: [
        {
          id: 'rec-q1',
          question: 'What defines passive reconnaissance?',
          topic: 'Passive vs Active',
          options: [
            { id: 'A', text: 'Sending thousands of login guesses per second' },
            { id: 'B', text: 'Reviewing publicly available records without sending probes directly to the target server' },
            { id: 'C', text: 'Running password crackers against a database' },
            { id: 'D', text: 'Flooding a firewall with malformed packets' },
          ],
          correctOptionId: 'B',
          explanation: 'Passive recon relies on public records (such as DNS, public docs, and Certificate Transparency) without touching target systems directly.',
          whyItMatters: 'Auditing your own passive footprint reveals what anyone on the internet can already see.',
        },
        {
          id: 'rec-q2',
          question: 'Why should production web applications hide detailed database stack traces from public error pages?',
          topic: 'Information Leakage',
          options: [
            { id: 'A', text: 'Stack traces slow down CSS animations' },
            { id: 'B', text: 'Detailed error messages reveal internal file paths, database engines, and library versions to attackers' },
            { id: 'C', text: 'Search engines penalize short error messages' },
            { id: 'D', text: 'HTTPS stops working on error pages' },
          ],
          correctOptionId: 'B',
          explanation: 'Public stack traces disclose exact software components and query structures that aid targeted exploitation.',
          whyItMatters: 'Log details privately on the server; show generic error messages publicly.',
        },
        {
          id: 'rec-q3',
          question: 'If an API key is accidentally committed and pushed to a public GitHub repository for 30 seconds, what is the safest response?',
          topic: 'Secret Hygiene',
          options: [
            { id: 'A', text: 'Delete the line in a new commit and keep using the same key' },
            { id: 'B', text: 'Revoke and rotate the compromised key immediately, then inspect access logs' },
            { id: 'C', text: 'Make the repo private and keep the key active' },
            { id: 'D', text: 'Ignore it because 30 seconds is too short' },
          ],
          correctOptionId: 'B',
          explanation: 'Automated bots scrape public commits within seconds, and deleting a line leaves it in Git commit history.',
          whyItMatters: 'Once exposed publicly, only immediate revocation neutralizes the key.',
        },
        {
          id: 'rec-q4',
          question: 'What security risk can arise from leaving an unused DNS subdomain pointing to a deleted cloud hosting service?',
          topic: 'DNS Hygiene',
          options: [
            { id: 'A', text: 'Subdomain takeover—someone else might claim that cloud service name and serve spoofed content under your trusted domain' },
            { id: 'B', text: 'Faster battery drain on mobile browsers' },
            { id: 'C', text: 'Broken SVG favicon rendering' },
            { id: 'D', text: 'Extra spam filters turning on' },
          ],
          correctOptionId: 'A',
          explanation: 'Dangling CNAME records pointing to unclaimed cloud buckets or PaaS apps allow subdomain takeovers.',
          whyItMatters: 'Remove unused DNS records whenever decommissioning a service.',
        },
        {
          id: 'rec-q5',
          question: 'How does Attack Surface Management (ASM) benefit defenders?',
          topic: 'Visibility',
          options: [
            { id: 'A', text: 'It eliminates the need for passwords' },
            { id: 'B', text: 'It maintains an accurate inventory of exposed assets so forgotten services can be patched or retired' },
            { id: 'C', text: 'It encrypts physical USB cables' },
            { id: 'D', text: 'It turns HTTP into FTP' },
          ],
          correctOptionId: 'B',
          explanation: 'Organizations frequently get breached through shadow or forgotten servers; inventory visibility closes those blind spots.',
          whyItMatters: 'You cannot defend assets you do not realize are online.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'See what defensive security signals a web server exposes in HTTP headers.',
        },
        {
          title: 'URL Structure Explainer',
          href: '/tools/url-explainer',
          description: 'Examine hostname and subdomain hierarchies cleanly.',
        },
      ],
      relatedTopics: [
        { title: 'Security Headers Guide', href: '/tools/security-headers' },
        { title: 'Practical Browser Hardening', href: '/blog/practical-browser-hardening' },
      ],
    },
    {
      lessonId: 'vulnerability-assessment',
      lessonSlug: 'vulnerability-assessment',
      pathId: 'ethical-hacking-fundamentals',
      order: 4,
      title: 'Vulnerability Assessment',
      estimatedMinutes: 35,
      summary:
        'Learn how defenders identify, validate, score, and prioritize weaknesses using risk context rather than raw scanner counts.',
      learningObjectives: [
        'Differentiate automated vulnerability scanning from manual validation and penetration testing.',
        'Interpret severity vs real-world business risk (CVSS + exposure + asset criticality).',
        'Identify false positives and false negatives in security assessment outputs.',
      ],
      theoryParagraphs: [
        'Vulnerability assessment is the structured process of discovering, verifying, and prioritizing security weaknesses across authorized systems. Unlike full exploitation exercises, vulnerability assessment focuses on comprehensive coverage: identifying missing patches, weak TLS configurations, exposed storage buckets, and flawed dependency versions.',
        'Automated dependency and configuration scanners are valuable force multipliers, yet raw scanner reports often flood teams with hundreds of alerts—including false positives (warnings where a flaw does not actually exist or is mitigated elsewhere) and false negatives (complex business-logic flaws like broken authorization that scanners miss).',
        'To prevent alert fatigue, mature teams prioritize findings using risk context rather than CVSS base scores alone. A medium-severity authentication bypass on a public internet-facing checkout API typically deserves urgent fixing ahead of a high-severity flaw inside an isolated offline test box.',
      ],
      importantConcepts: [
        {
          title: 'False Positives vs False Negatives',
          description:
            'A false positive cries wolf on a non-issue; a false negative silently misses a real vulnerability. Human review catches both.',
          tag: 'Validation',
        },
        {
          title: 'CVSS vs Contextual Risk',
          description:
            'CVSS measures technical severity traits, while true priority weighs internet exposure, asset sensitivity, and compensating controls.',
          tag: 'Prioritization',
        },
        {
          title: 'Software Composition Analysis (SCA)',
          description:
            'Checking third-party open-source packages (`package.json`, containers) against known vulnerability advisories so stale libraries get updated.',
          tag: 'Supply Chain',
        },
      ],
      practicalExamples: [
        {
          title: 'Prioritizing Two Dependency Advisories',
          detail:
            'A scanner flags a regex denial-of-service advisory in an internal build-only tool and an auth bypass advisory in the live login library.',
          defensiveTakeaway:
            'The internet-facing login library flaw goes to the top of the remediation queue immediately.',
        },
        {
          title: 'Validating Scanner Findings Safely',
          detail:
            'Before filing an urgent ticket, an engineer verifies whether an old library function is actually reachable or already neutralized by strict validation.',
          defensiveTakeaway:
            'Validated tickets build trust between security and software engineering teams.',
        },
      ],
      fictionalScenario: {
        title: 'The 400-Alert Scanner Report',
        context:
          'In a fictional scenario, a student startup runs an automated dependency check for the first time and sees 420 warnings.',
        whatHappened:
          'Instead of panicking or ignoring all 420 alerts, the lead groups findings by exposure: internet-facing runtime dependencies vs offline dev-only scripts.',
        resolution:
          'They find 3 critical runtime dependency updates and 1 misconfigured public storage policy, patch them the same afternoon, and schedule weekly automated dependency checks.',
      },
      defensivePractices: [
        'Run automated dependency audits regularly in your local project workflow.',
        'Validate high-impact scanner alerts manually before escalating or patching blindly.',
        'Prioritize internet-exposed assets, authentication endpoints, and sensitive data stores first.',
        'Document compensating controls when immediate upgrades require staged testing.',
      ],
      keyTakeaways: [
        'Scanners identify known patterns fast, but human context separates real risk from noise.',
        'Contextual priority considers reachability, asset criticality, and active exposure—not just numerical scores.',
        'Dependency hygiene prevents inheriting known vulnerabilities from third-party libraries.',
      ],
      knowledgeCheck: [
        {
          id: 'va-q1',
          question: 'What is a "false negative" in a vulnerability scan?',
          topic: 'Assessment Accuracy',
          options: [
            { id: 'A', text: 'A real vulnerability exists, but the scanner fails to detect or report it' },
            { id: 'B', text: 'The scanner reports a bug that does not actually exist' },
            { id: 'C', text: 'A server responds with HTTP 200 OK' },
            { id: 'D', text: 'An update finishes successfully' },
          ],
          correctOptionId: 'A',
          explanation: 'False negatives leave teams unaware of real flaws—commonly business-logic or authorization issues.',
          whyItMatters: 'Combining automated scans with manual code/design review catches what scanners miss.',
        },
        {
          id: 'va-q2',
          question: 'Two CVEs have similar base scores: one sits on an internet-facing login API, and one sits in an offline developer test script. Which should be patched first?',
          topic: 'Risk Prioritization',
          options: [
            { id: 'A', text: 'The offline test script' },
            { id: 'B', text: 'The internet-facing login API due to direct external reachability and high asset impact' },
            { id: 'C', text: 'Patch neither until next year' },
            { id: 'D', text: 'Whichever has the shorter CVE number' },
          ],
          correctOptionId: 'B',
          explanation: 'Internet exposure and critical identity impact dramatically elevate real-world exploitation risk.',
          whyItMatters: 'Risk-based prioritization ensures teams fix what matters most first.',
        },
        {
          id: 'va-q3',
          question: 'Why do security teams care about Software Composition Analysis (checking third-party packages)?',
          topic: 'Dependencies',
          options: [
            { id: 'A', text: 'Third-party open-source packages can introduce documented vulnerabilities into your application' },
            { id: 'B', text: 'Packages control monitor resolution' },
            { id: 'C', text: 'It shrinks PNG file sizes' },
            { id: 'D', text: 'It removes the need for HTTPS' },
          ],
          correctOptionId: 'A',
          explanation: 'Modern apps rely heavily on third-party libraries; tracking advisories ensures vulnerable dependencies get updated.',
          whyItMatters: 'Unpatched dependencies are a frequent root cause of web breaches.',
        },
        {
          id: 'va-q4',
          question: 'What is the main drawback of treating unverified automated scanner output as ready-to-file emergency tickets?',
          topic: 'Triage',
          options: [
            { id: 'A', text: 'False positives waste engineering time and cause alert fatigue' },
            { id: 'B', text: 'Scanners use too little RAM' },
            { id: 'C', text: 'Tickets become too short' },
            { id: 'D', text: 'TLS stops encrypting packets' },
          ],
          correctOptionId: 'A',
          explanation: 'Validating findings filters out non-issues and clarifies exact reproduction steps for developers.',
          whyItMatters: 'High-signal reports accelerate remediation.',
        },
        {
          id: 'va-q5',
          question: 'Which flaw type are automated black-box web scanners LEAST likely to catch reliably without human logic review?',
          topic: 'Logic Flaws',
          options: [
            { id: 'A', text: 'Missing HTTP Strict-Transport-Security header' },
            { id: 'B', text: 'Business-logic authorization flaws (e.g., User A viewing User B’s order details)' },
            { id: 'C', text: 'Outdated TLS 1.0 protocol support' },
            { id: 'D', text: 'Missing server response header' },
          ],
          correctOptionId: 'B',
          explanation: 'Broken object-level authorization depends on understanding user roles and application intent.',
          whyItMatters: 'Manual authorization testing complements automated header and CVE checks.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'Review common HTTP configuration warnings and defensive headers.',
        },
      ],
      relatedTopics: [
        { title: 'CyberAntigravity Security Disclaimer', href: '/disclaimer' },
        { title: 'Web Application Security Path', href: '/learning-paths/web-application-security' },
      ],
    },
    {
      lessonId: 'responsible-disclosure',
      lessonSlug: 'responsible-disclosure',
      pathId: 'ethical-hacking-fundamentals',
      order: 5,
      title: 'Responsible Disclosure',
      estimatedMinutes: 30,
      summary:
        'Learn how coordinated vulnerability disclosure turns security discoveries into timely fixes while protecting users from premature public exposure.',
      learningObjectives: [
        'Follow the Coordinated Vulnerability Disclosure (CVD) lifecycle from discovery to public advisory.',
        'Structure a clear, reproducible, non-alarmist vulnerability report.',
        'Explain why researchers grant vendors reasonable remediation windows before public disclosure.',
      ],
      theoryParagraphs: [
        'Discovering a security bug is only half the work; communicating it safely is what protects real users. Coordinated Vulnerability Disclosure (CVD) is the industry standard process in which a researcher privately notifies the affected organization, gives engineers reasonable time to verify, patch, and roll out fixes, and only discusses details publicly (if at all) after users are protected.',
        'A high-quality disclosure report respects the engineering team’s time. It includes a concise summary, affected component/URL, clear impact statement, safe step-by-step reproduction instructions, and practical remediation advice—without extortion, threats, or unnecessary bulk data collection.',
        'Many organizations publish a dedicated `security.txt` file (under `/.well-known/security.txt`) or a Responsible Disclosure page specifying their preferred contact channel, PGP key, scope, and Safe Harbor commitment.',
      ],
      importantConcepts: [
        {
          title: 'Coordinated Vulnerability Disclosure (CVD)',
          description:
            'Privately reporting flaws to maintainers first and coordinating any public disclosure until fixes are deployed.',
          tag: 'Process',
        },
        {
          title: 'Actionable Remediation Reporting',
          description:
            'Clear reproduction steps + realistic impact + defensive fix guidance speed up resolution dramatically.',
          tag: 'Communication',
        },
        {
          title: 'No Extortion & Zero Exploitation',
          description:
            'Demanding payment to withhold public disclosure ("beg bounty" extortion) or accessing private user data crosses strict ethical and legal lines.',
          tag: 'Integrity',
        },
      ],
      practicalExamples: [
        {
          title: 'Writing a Clear Impact Section',
          detail:
            'Instead of vague exaggeration ("Complete system pwned"), describe the exact verified risk ("Authenticated standard users can read invoice metadata of other accounts via `/api/invoices/[id]`").',
          defensiveTakeaway:
            'Factual impact descriptions help engineers triage accurately.',
        },
        {
          title: 'Checking `security.txt` / Disclosure Policy',
          detail:
            'Looking up an organization’s official security contact page ensures sensitive details go directly to security triage rather than public support forums.',
          defensiveTakeaway:
            'Private encrypted channels prevent bystanders from seeing unpatched bug details.',
        },
      ],
      fictionalScenario: {
        title: 'The Coordinated University Portal Fix',
        context:
          'In a fictional scenario, a computer science student notices that a campus club sign-up page exposes member student IDs inside public HTML source comments.',
        whatHappened:
          'Rather than posting screenshots on campus social media—which would expose fellow students’ IDs—the student emails the university IT security desk privately with the exact page URL and safe removal recommendation.',
        resolution:
          'IT security acknowledges the report within 24 hours, strips the debug comment from the template, audits logs, and thanks the student under their campus disclosure policy.',
      },
      defensivePractices: [
        'Use private official security disclosure emails or `security.txt` channels—never public forums or social media.',
        'Never threaten public exposure or demand unpromised bounties.',
        'Provide minimal, reproducible steps using your own test account without touching other users’ data.',
        'Allow reasonable remediation time before discussing general lessons publicly.',
      ],
      keyTakeaways: [
        'Coordinated disclosure protects real users by ensuring patches exist before public awareness.',
        'Great reports are factual, concise, reproducible, and focused on remediation.',
        'Good-faith communication builds trust across the security ecosystem.',
      ],
      knowledgeCheck: [
        {
          id: 'disc-q1',
          question: 'Why does Coordinated Vulnerability Disclosure advise notifying the organization privately before publishing bug details?',
          topic: 'CVD Lifecycle',
          options: [
            { id: 'A', text: 'So attackers cannot exploit the unpatched flaw against real users before a fix is deployed' },
            { id: 'B', text: 'Because public websites cannot display text' },
            { id: 'C', text: 'To prevent developers from reading the bug' },
            { id: 'D', text: 'To delay patching indefinitely' },
          ],
          correctOptionId: 'A',
          explanation: 'Publishing exploit details before a patch exists puts everyday users at immediate risk.',
          whyItMatters: 'Protecting users is the central aim of responsible disclosure.',
        },
        {
          id: 'disc-q2',
          question: 'Where should you look first to find an organization’s preferred private channel for reporting security bugs?',
          topic: 'Reporting Channels',
          options: [
            { id: 'A', text: 'A public GitHub issue or social media comment section' },
            { id: 'B', text: 'Their Responsible Disclosure policy or `/.well-known/security.txt` contact' },
            { id: 'C', text: 'A random third-party blog' },
            { id: 'D', text: 'Public DNS TXT spam records' },
          ],
          correctOptionId: 'B',
          explanation: 'Dedicated disclosure pages and `security.txt` direct sensitive findings privately to security triage teams.',
          whyItMatters: 'Never post unpatched vulnerability details on public forums.',
        },
        {
          id: 'disc-q3',
          question: 'Which element makes a vulnerability report most helpful to engineers?',
          topic: 'Report Quality',
          options: [
            { id: 'A', text: 'Exaggerated alarmist claims with no reproduction steps' },
            { id: 'B', text: 'Factual summary, clear minimal reproduction steps, realistic impact, and suggested remediation' },
            { id: 'C', text: 'Automated scanner PDF dumps without explanation' },
            { id: 'D', text: 'Demands for immediate payment' },
          ],
          correctOptionId: 'B',
          explanation: 'Concise, verified reproduction steps and accurate impact let developers confirm and patch issues rapidly.',
          whyItMatters: 'Clear communication accelerates fixes.',
        },
        {
          id: 'disc-q4',
          question: 'If a company has no paid bug bounty program, demanding money under threat of publishing user data is considered:',
          topic: 'Ethics & Law',
          options: [
            { id: 'A', text: 'Standard responsible disclosure' },
            { id: 'B', text: 'Unethical extortion that violates Safe Harbor and cybercrime laws' },
            { id: 'C', text: 'Required by RFC standards' },
            { id: 'D', text: 'Normal QA testing' },
          ],
          correctOptionId: 'B',
          explanation: 'Coercing payment by threatening disclosure or harm is unethical and often illegal.',
          whyItMatters: 'Good-faith research never involves threats or ransom.',
        },
        {
          id: 'disc-q5',
          question: 'What is the best practice regarding screenshots or proof-of-concept payloads in a report?',
          topic: 'Data Minimization',
          options: [
            { id: 'A', text: 'Use only your own test accounts/data and redact any sensitive tokens or personal info' },
            { id: 'B', text: 'Attach a dump of 10,000 real customer emails' },
            { id: 'C', text: 'Share the unredacted video on YouTube' },
            { id: 'D', text: 'Include your own personal password in plain text' },
          ],
          correctOptionId: 'A',
          explanation: 'Minimal self-owned proof verifies the vulnerability without exposing anyone else’s private records.',
          whyItMatters: 'Data minimization upholds user privacy throughout triage.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'Inspect defensive configurations cleanly without active exploitation.',
        },
      ],
      relatedTopics: [
        { title: 'CyberAntigravity Responsible Disclosure Policy', href: '/disclosure' },
        { title: 'CyberAntigravity Terms of Service', href: '/terms' },
      ],
    },
  ],
};
