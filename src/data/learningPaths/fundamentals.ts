import type { LearningPathDefinition } from '../../types/learningPaths';

export const CYBERSECURITY_FUNDAMENTALS_PATH: LearningPathDefinition = {
  pathId: 'cybersecurity-fundamentals',
  pathSlug: 'cybersecurity-fundamentals',
  title: 'Cybersecurity Fundamentals',
  shortDescription:
    'Build a rock-solid foundation in digital defense: core security goals, the CIA Triad, common threat vectors, access control, and everyday defensive habits.',
  difficulty: 'Beginner',
  estimatedDuration: '2.5 hrs',
  accentColor: 'cyan',
  iconName: 'Shield',
  prerequisites: [
    'No prior technical or security background required.',
    'Familiarity with using a web browser, email account, and mobile phone.',
  ],
  learningObjectives: [
    'Define cybersecurity in terms of protecting people, systems, and data from unauthorized harm or disruption.',
    'Analyze real incidents through the Confidentiality, Integrity, and Availability (CIA) Triad.',
    'Distinguish among common threat categories including malware, phishing, and software vulnerabilities.',
    'Explain how Authentication, Authorization, and Least Privilege limit unauthorized access.',
    'Apply daily security hygiene practices to reduce personal and organizational risk.',
  ],
  lessons: [
    {
      lessonId: 'intro-to-cybersecurity',
      lessonSlug: 'intro-to-cybersecurity',
      pathId: 'cybersecurity-fundamentals',
      order: 1,
      title: 'Introduction to Cybersecurity',
      estimatedMinutes: 25,
      summary:
        'Understand what cybersecurity actually protects, how risk connects threats and vulnerabilities, and why defense relies on layered controls.',
      learningObjectives: [
        'Explain the difference between an asset, a threat, a vulnerability, and risk.',
        'Describe why cybersecurity protects physical safety, privacy, and service continuity—not just secret files.',
        'Identify the core idea behind Defense-in-Depth.',
      ],
      theoryParagraphs: [
        'Cybersecurity is the practice of protecting computers, networks, applications, accounts, and data from unauthorized access, misuse, alteration, or disruption. Rather than a single tool you install once, cybersecurity is an ongoing system of engineering choices, software updates, access policies, and human habits.',
        'To reason clearly about security, defenders separate four foundational terms: an asset (anything valuable, such as customer records, bank logins, or hospital equipment), a vulnerability (a weakness such as an unpatched bug or reused password), a threat (an actor or event capable of exploiting that weakness), and risk (the likelihood and impact of that harm occurring).',
        'Because no single lock stops every attacker, modern defenders apply Defense-in-Depth: stacking independent protective layers so that if one safeguard fails—for example, a user clicks a deceptive link—secondary controls like Multi-Factor Authentication (MFA), browser isolation, and least-privilege accounts still contain the damage.',
      ],
      importantConcepts: [
        {
          title: 'Asset, Vulnerability, Threat, and Risk',
          description:
            'Risk rises when a credible threat meets an exposed vulnerability on a high-value asset. Reducing risk means patching weaknesses, shrinking attack surfaces, or lowering exposure.',
          tag: 'Core Model',
        },
        {
          title: 'Attack Surface',
          description:
            'Every open port, installed browser extension, forgotten account, and email inbox creates an entry point attackers can probe. Smaller attack surfaces are easier to defend.',
          tag: 'Architecture',
        },
        {
          title: 'Defense-in-Depth',
          description:
            'Combining technical, administrative, and human controls—such as encryption, patching, MFA, and backups—so no single point of failure grants total access.',
          tag: 'Strategy',
        },
      ],
      practicalExamples: [
        {
          title: 'Securing an Online Storefront Account',
          detail:
            'An independent seller protects their store dashboard using a unique 16-character passphrase, an authenticator app, and automatic browser updates.',
          defensiveTakeaway:
            'Even if another website leaks the seller’s email address, unique credentials and MFA prevent credential stuffing from succeeding.',
        },
        {
          title: 'Reducing Browser Attack Surface',
          detail:
            'Removing unused third-party browser extensions eliminates code that requests broad permissions to read pages you visit.',
          defensiveTakeaway:
            'Every uninstalled unnecessary plugin removes a potential supply-chain hijack vector.',
        },
      ],
      fictionalScenario: {
        title: 'The Forgotten Side-Project Server',
        context:
          'In a fictional scenario, Maya builds a student event site hosted on a cloud instance and forgets to disable an old testing admin page left open to the public internet.',
        whatHappened:
          'Automated scanners discover the exposed test endpoint and attempt default logins within hours of DNS indexing.',
        resolution:
          'Maya receives a cloud login alert, immediately disables the unused test route, rotates API tokens, and turns on MFA and firewall IP allowlists.',
      },
      defensivePractices: [
        'Inventory the accounts, devices, and cloud services you rely on most and secure your primary email account first.',
        'Enable automatic operating system and web browser security updates.',
        'Remove unused software, mobile apps, and browser extensions to shrink your attack surface.',
        'Back up irreplaceable files offline or to a separate versioned storage account.',
      ],
      keyTakeaways: [
        'Cybersecurity manages risk across assets, threats, and vulnerabilities rather than promising impossible 100% immunity.',
        'Shrinking your attack surface and layering defenses prevents single mistakes from becoming catastrophic breaches.',
        'Every security decision balances usability, cost, and real-world risk reduction.',
      ],
      knowledgeCheck: [
        {
          id: 'intro-q1',
          question: 'Which term describes a flaw or weakness in software or configuration that an attacker could exploit?',
          topic: 'Risk Terminology',
          options: [
            { id: 'A', text: 'Asset' },
            { id: 'B', text: 'Vulnerability' },
            { id: 'C', text: 'Backup' },
            { id: 'D', text: 'Encryption' },
          ],
          correctOptionId: 'B',
          explanation: 'A vulnerability is an exploitable weakness—such as an unpatched software bug, weak credential, or misconfigured permission.',
          whyItMatters: 'Identifying vulnerabilities lets defenders remediate flaws before attackers discover them.',
        },
        {
          id: 'intro-q2',
          question: 'What is the primary goal of Defense-in-Depth?',
          topic: 'Defense-in-Depth',
          options: [
            { id: 'A', text: 'Relying on a single complex firewall rule to stop every attack' },
            { id: 'B', text: 'Replacing user awareness entirely with antivirus pop-ups' },
            { id: 'C', text: 'Layering multiple independent safeguards so one failure does not cause total compromise' },
            { id: 'D', text: 'Disabling internet connectivity permanently' },
          ],
          correctOptionId: 'C',
          explanation: 'Defense-in-Depth places multiple independent controls across network, device, identity, and data layers.',
          whyItMatters: 'Single-layer defenses fail catastrophically when bypassed; layered defenses contain incidents.',
        },
        {
          id: 'intro-q3',
          question: 'How does uninstalling unused browser extensions improve security?',
          topic: 'Attack Surface',
          options: [
            { id: 'A', text: 'It increases Wi-Fi signal strength' },
            { id: 'B', text: 'It reduces your attack surface and limits privileged third-party code' },
            { id: 'C', text: 'It eliminates the need for strong passwords' },
            { id: 'D', text: 'It hides your IP address from websites' },
          ],
          correctOptionId: 'B',
          explanation: 'Extensions often run with access to page content and cookies; removing unused ones shrinks your attack surface.',
          whyItMatters: 'Minimal software footprints reduce maintenance overhead and unexpected supply-chain risk.',
        },
        {
          id: 'intro-q4',
          question: 'Why should defenders prioritize securing their primary email account early?',
          topic: 'Risk Prioritization',
          options: [
            { id: 'A', text: 'Email providers charge less when MFA is enabled' },
            { id: 'B', text: 'Primary email receives password-reset links for almost every other online account' },
            { id: 'C', text: 'Email accounts store BIOS firmware updates' },
            { id: 'D', text: 'Email encrypts all files on your local hard drive automatically' },
          ],
          correctOptionId: 'B',
          explanation: 'Because most services use email for account recovery, compromising an inbox often lets attackers reset connected accounts.',
          whyItMatters: 'Protecting high-impact choke points yields the largest immediate reduction in takeover risk.',
        },
        {
          id: 'intro-q5',
          question: 'Which statement accurately reflects real-world cybersecurity?',
          topic: 'Security Mindset',
          options: [
            { id: 'A', text: 'Installing one paid security app guarantees 100% immunity forever' },
            { id: 'B', text: 'Only large banks and governments are targeted by automated scans' },
            { id: 'C', text: 'Security is continuous risk reduction combining technology, configuration, and habits' },
            { id: 'D', text: 'Strong passwords make software updates unnecessary' },
          ],
          correctOptionId: 'C',
          explanation: 'No control provides 100% immunity; effective security combines patching, access control, and continuous vigilance.',
          whyItMatters: 'Realistic expectations encourage consistent habits rather than false confidence.',
        },
      ],
      relatedTools: [
        {
          title: 'Cyber Hygiene Checklist',
          href: '/tools/cyber-hygiene',
          description: 'Audit your essential device, account, and backup safeguards.',
        },
        {
          title: 'Password Strength Educator',
          href: '/tools/password-strength',
          description: 'Explore why length and unpredictability strengthen credential defenses.',
        },
      ],
      relatedTopics: [
        { title: 'Cyber Safety Foundation Hub', href: '/cyber-safety' },
        { title: 'CIA Triad Explained', href: '/blog/cia-triad' },
      ],
    },
    {
      lessonId: 'cia-triad',
      lessonSlug: 'cia-triad',
      pathId: 'cybersecurity-fundamentals',
      order: 2,
      title: 'The CIA Triad',
      estimatedMinutes: 30,
      summary:
        'Master Confidentiality, Integrity, and Availability—the three core pillars used to classify threats and design defensive controls.',
      learningObjectives: [
        'Define Confidentiality, Integrity, and Availability with concrete technical controls for each.',
        'Classify real security incidents according to which CIA pillar(s) they impact.',
        'Explain why backups and redundancy are security controls, not merely IT conveniences.',
      ],
      theoryParagraphs: [
        'The CIA Triad—Confidentiality, Integrity, and Availability—is the classic mental model used by security engineers to describe what makes information systems trustworthy. Whenever an organization evaluates a new feature or investigates an incident, it checks how all three pillars are affected.',
        'Confidentiality ensures that sensitive data is readable only by authorized parties. Encryption in transit (TLS/HTTPS), encryption at rest (disk encryption), and strict access permissions protect confidentiality so eavesdroppers or leaked backups expose ciphertext rather than plaintext secrets.',
        'Integrity guarantees that data and code have not been silently altered, forged, or corrupted in storage or transit. Cryptographic hashes (like SHA-256), digital signatures, code-signing certificates, and append-only audit logs allow systems to detect tampering immediately. Availability ensures authorized users can reliably access systems when needed via redundancy, DDoS mitigation, and offline backups.',
      ],
      importantConcepts: [
        {
          title: 'Confidentiality',
          description:
            'Preventing unauthorized disclosure using encryption, access control lists, and data minimization.',
          tag: 'C — Secrecy',
        },
        {
          title: 'Integrity',
          description:
            'Protecting accuracy and authenticity using cryptographic checksums, digital signatures, and input validation.',
          tag: 'I — Trustworthiness',
        },
        {
          title: 'Availability',
          description:
            'Keeping systems and records reachable under stress using failover servers, rate limiting, and tested offline backups.',
          tag: 'A — Reliability',
        },
      ],
      practicalExamples: [
        {
          title: 'Hospital Ransomware Outage',
          detail:
            'Ransomware encrypts a clinic’s appointment and allergy database without necessarily leaking it publicly first.',
          defensiveTakeaway:
            'Locking doctors out of critical records is an Availability catastrophe; immutable offline backups restore availability without paying extortion.',
        },
        {
          title: 'Tampered Software Download',
          detail:
            'An attacker replaces a downloadable utility installer on a mirror server with a trojanized binary.',
          defensiveTakeaway:
            'Verifying the publisher’s SHA-256 checksum or OS digital signature detects the Integrity failure before execution.',
        },
      ],
      fictionalScenario: {
        title: 'The Altered Vendor Invoice PDF',
        context:
          'In a fictional scenario, a mid-sized studio receives an email appearing to update their cloud vendor’s bank routing details.',
        whatHappened:
          'While no server crashed (Availability intact), the invoice PDF contents were secretly forged in an interception attack—representing an Integrity failure.',
        resolution:
          'The finance lead follows out-of-band callback verification using the phone number on file, catches the altered routing number, and prevents an unauthorized transfer.',
      },
      defensivePractices: [
        'Enable full-disk encryption (BitLocker or FileVault) to protect data Confidentiality if a laptop is lost or stolen.',
        'Verify cryptographic signatures or official store distributions before installing system utilities.',
        'Maintain a 3-2-1 backup routine (3 copies, 2 media types, 1 offline/immutable copy) to preserve Availability.',
        'Use HTTPS-only browsing to protect both Confidentiality and Integrity over untrusted networks.',
      ],
      keyTakeaways: [
        'Confidentiality prevents unauthorized reading; Integrity prevents unauthorized changing; Availability prevents unauthorized denial of access.',
        'A single attack such as ransomware or database theft can violate multiple CIA pillars simultaneously.',
        'Encryption, hashing/signatures, and backups map directly to protecting C, I, and A respectively.',
      ],
      knowledgeCheck: [
        {
          id: 'cia-q1',
          question: 'A clinic cannot open patient allergy charts because ransomware encrypted its primary server. Which CIA pillar is directly disrupted for the doctors?',
          topic: 'Availability',
          options: [
            { id: 'A', text: 'Availability' },
            { id: 'B', text: 'Steganography' },
            { id: 'C', text: 'Compression' },
            { id: 'D', text: 'Anonymity' },
          ],
          correctOptionId: 'A',
          explanation: 'Availability ensures authorized users can reach needed systems and data reliably; locking files disrupts operational availability.',
          whyItMatters: 'Availability failures can halt healthcare, utilities, and daily business even without public data leaks.',
        },
        {
          id: 'cia-q2',
          question: 'Which control primarily verifies that a downloaded software file was not modified after the developer published it?',
          topic: 'Integrity',
          options: [
            { id: 'A', text: 'Dark mode UI' },
            { id: 'B', text: 'Cryptographic hash / digital signature verification' },
            { id: 'C', text: 'Incognito browser window' },
            { id: 'D', text: 'Disabling screen lock' },
          ],
          correctOptionId: 'B',
          explanation: 'Cryptographic hashes (e.g., SHA-256) and digital signatures change completely if even a single bit of the file is altered.',
          whyItMatters: 'Integrity checks catch tampered downloads and supply-chain modifications before code runs.',
        },
        {
          id: 'cia-q3',
          question: 'Full-disk encryption on a stolen laptop primarily protects which pillar?',
          topic: 'Confidentiality',
          options: [
            { id: 'A', text: 'Availability' },
            { id: 'B', text: 'Confidentiality' },
            { id: 'C', text: 'Physical weight' },
            { id: 'D', text: 'Network bandwidth' },
          ],
          correctOptionId: 'B',
          explanation: 'Full-disk encryption ensures someone with physical possession of the drive cannot read stored files without the key.',
          whyItMatters: 'Hardware theft becomes a replaceable device loss rather than a catastrophic data breach.',
        },
        {
          id: 'cia-q4',
          question: 'An attacker secretly modifies the transfer amount inside an unencrypted API request in transit. Which pillar was violated?',
          topic: 'Integrity',
          options: [
            { id: 'A', text: 'Integrity' },
            { id: 'B', text: 'Availability only' },
            { id: 'C', text: 'Hardware ergonomics' },
            { id: 'D', text: 'Search engine optimization' },
          ],
          correctOptionId: 'A',
          explanation: 'Unauthorized alteration of message contents in transit is a breach of Integrity.',
          whyItMatters: 'TLS (HTTPS) protects integrity alongside confidentiality so messages cannot be silently rewritten.',
        },
        {
          id: 'cia-q5',
          question: 'Why does the 3-2-1 backup strategy require at least one offline or immutable copy?',
          topic: 'Resilience',
          options: [
            { id: 'A', text: 'To reduce monitor brightness' },
            { id: 'B', text: 'So ransomware or compromised admin sessions cannot also encrypt or delete your only backup' },
            { id: 'C', text: 'Because cloud storage cannot store PDF files' },
            { id: 'D', text: 'To speed up browser autocomplete' },
          ],
          correctOptionId: 'B',
          explanation: 'Always-connected sync drives often get encrypted alongside primary disks during ransomware infections.',
          whyItMatters: 'Isolated immutable backups preserve Availability when active systems are compromised.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'See how HTTP headers like HSTS and CSP protect confidentiality and integrity.',
        },
        {
          title: 'Cyber Hygiene Checklist',
          href: '/tools/cyber-hygiene',
          description: 'Check your backup and device encryption readiness.',
        },
      ],
      relatedTopics: [
        { title: 'CIA Triad Deep-Dive Article', href: '/blog/cia-triad' },
        { title: 'HTTPS & Padlock Explained', href: '/blog/https-explained' },
      ],
    },
    {
      lessonId: 'common-threats-and-vulnerabilities',
      lessonSlug: 'common-threats-and-vulnerabilities',
      pathId: 'cybersecurity-fundamentals',
      order: 3,
      title: 'Common Threats and Vulnerabilities',
      estimatedMinutes: 30,
      summary:
        'Recognize how malware, social engineering, credential stuffing, and unpatched software flaws are used to compromise everyday targets.',
      learningObjectives: [
        'Compare major threat categories: phishing, malware/ransomware, credential stuffing, and misconfigurations.',
        'Explain what CVEs and security patches accomplish.',
        'Recognize why most real-world breaches exploit known flaws or reused passwords rather than exotic movie-style hacks.',
      ],
      theoryParagraphs: [
        'Popular culture depicts cyberattacks as rapid keystrokes bypassing neon firewalls, yet real incident reports tell a much more grounded story. Most breaches begin through one of four predictable vectors: social engineering (tricking a person via phishing or pretexting), credential abuse (reusing leaked passwords), unpatched software vulnerabilities, or cloud/permission misconfigurations.',
        'Software flaws tracked publicly receive standardized identifiers called CVEs (Common Vulnerabilities and Exposures). When vendors publish security updates—patches—defenders race to apply them before automated scanners exploit newly disclosed flaws across unpatched systems.',
        'Malware (malicious software) encompasses ransomware (extortion via file encryption), infostealers (quietly harvesting saved browser cookies and passwords), trojans disguised as legitimate downloads, and spyware. Nearly all of these require an initial entry path—often a deceptive link, cracked software installer, or weak remote login.',
      ],
      importantConcepts: [
        {
          title: 'Phishing & Social Engineering',
          description:
            'Exploiting human trust, urgency, or fear through spoofed emails, SMS messages, or phone calls to steal logins or trigger wire transfers.',
          tag: 'Human Vector',
        },
        {
          title: 'Credential Stuffing',
          description:
            'Testing username-and-password pairs leaked from one breached service automatically against banks, email providers, and shopping sites.',
          tag: 'Identity Vector',
        },
        {
          title: 'CVE & Patch Management',
          description:
            'Publicly cataloged software flaws (CVEs) fixed by vendor updates. Delaying updates leaves documented weaknesses exposed.',
          tag: 'Software Vector',
        },
      ],
      practicalExamples: [
        {
          title: 'Fake Software Update Trojan',
          detail:
            'A pop-up on a shady streaming page claims your browser is out of date and offers an executable download.',
          defensiveTakeaway:
            'Browser updates should only be applied through the official built-in browser settings menu or OS package manager—never downloaded from webpage pop-ups.',
        },
        {
          title: 'Password Reuse Domino Effect',
          detail:
            'An old gaming forum is breached, exposing an email and password reused on a primary cloud storage account without MFA.',
          defensiveTakeaway:
            'Using unique passwords per site prevents a breach at one minor service from compromising critical accounts.',
        },
      ],
      fictionalScenario: {
        title: 'The "Free Premium Plugin" Infostealer',
        context:
          'In a fictional scenario, a video creator downloads a pirated editing plugin from an unofficial forum to save money.',
        whatHappened:
          'Alongside the plugin installer, an infostealer script runs silently in user space, copying active browser session tokens and saved credentials.',
        resolution:
          'Upon seeing unusual account alerts from a new region, the creator disconnects the machine, runs clean OS recovery from known-good media, revokes active sessions across accounts, and switches to official software + password manager + MFA.',
      },
      defensivePractices: [
        'Download software strictly from verified official vendor domains or official OS app stores.',
        'Never reuse the same password across any two websites—use a reputable password manager.',
        'Install OS, router, and browser security patches promptly.',
        'Inspect links and sender domains carefully instead of reacting to urgent messages.',
      ],
      keyTakeaways: [
        'Attackers take the path of least resistance: stolen/reused passwords, phishing lures, and unpatched known CVEs.',
        'Cracked or pirated downloads are one of the highest-probability sources of infostealers and ransomware.',
        'Timely patching and unique credentials eliminate the majority of opportunistic compromises.',
      ],
      knowledgeCheck: [
        {
          id: 'threats-q1',
          question: 'What is credential stuffing?',
          topic: 'Credential Attacks',
          options: [
            { id: 'A', text: 'Encrypting a hard drive with BitLocker' },
            { id: 'B', text: 'Automatically testing leaked username/password pairs from one breach across many other websites' },
            { id: 'C', text: 'Updating antivirus definitions twice a day' },
            { id: 'D', text: 'Rotating TLS certificates every 90 days' },
          ],
          correctOptionId: 'B',
          explanation: 'Credential stuffing exploits password reuse by replaying breached credentials on high-value accounts.',
          whyItMatters: 'Unique passwords per service make credential stuffing ineffective.',
        },
        {
          id: 'threats-q2',
          question: 'What does a CVE identifier represent?',
          topic: 'Vulnerabilities',
          options: [
            { id: 'A', text: 'A standardized public identifier for a disclosed cybersecurity vulnerability' },
            { id: 'B', text: 'A brand of hardware security key' },
            { id: 'C', text: 'A type of encrypted Wi-Fi router' },
            { id: 'D', text: 'A browser incognito setting' },
          ],
          correctOptionId: 'A',
          explanation: 'CVE (Common Vulnerabilities and Exposures) assigns unique IDs so defenders and vendors can track and patch specific flaws.',
          whyItMatters: 'Promptly patching known CVEs closes doors that automated attack tools scan for daily.',
        },
        {
          id: 'threats-q3',
          question: 'Why are pirated software installers a major risk for infostealer malware?',
          topic: 'Malware Delivery',
          options: [
            { id: 'A', text: 'They disable monitor speakers' },
            { id: 'B', text: 'Attackers bundle hidden stealer scripts inside unofficial executables you run voluntarily' },
            { id: 'C', text: 'They automatically delete browser bookmarks' },
            { id: 'D', text: 'Official vendors block Wi-Fi routers' },
          ],
          correctOptionId: 'B',
          explanation: 'Malicious actors frequently repackage unofficial downloads with trojans that steal session tokens and saved passwords.',
          whyItMatters: 'Using official verified sources avoids running untrusted code with your user privileges.',
        },
        {
          id: 'threats-q4',
          question: 'How does an infostealer often bypass simple passwords even when MFA is present?',
          topic: 'Session Tokens',
          options: [
            { id: 'A', text: 'By stealing active authenticated browser session cookies directly from the compromised device' },
            { id: 'B', text: 'By guessing the router serial number' },
            { id: 'C', text: 'By turning off HTTPS on the internet globally' },
            { id: 'D', text: 'By physically mailing a letter' },
          ],
          correctOptionId: 'A',
          explanation: 'If malware executes on an endpoint, it can copy active session cookies before they expire.',
          whyItMatters: 'Endpoint hygiene (verified software + timely patching) works hand-in-hand with MFA.',
        },
        {
          id: 'threats-q5',
          question: 'A web pop-up claims your browser has a critical bug and tells you to download "UpdatePatch.exe". What should you do?',
          topic: 'Safe Browsing',
          options: [
            { id: 'A', text: 'Download and run it immediately' },
            { id: 'B', text: 'Close the tab and check for updates only inside the browser’s built-in settings menu' },
            { id: 'C', text: 'Forward the file to coworkers' },
            { id: 'D', text: 'Temporarily turn off OS protections to run it' },
          ],
          correctOptionId: 'B',
          explanation: 'Fake update prompts are classic social-engineering lures designed to trick users into installing malware.',
          whyItMatters: 'Updates belong in official built-in updaters—never random web pop-ups.',
        },
      ],
      relatedTools: [
        {
          title: 'Password Reuse Risk Checker',
          href: '/tools/password-reuse',
          description: 'Visualize how one breach cascades across reused credentials.',
        },
        {
          title: 'Scam Detection Sandbox',
          href: '/scam-awareness/simulator',
          description: 'Inspect simulated deceptive lures safely.',
        },
      ],
      relatedTopics: [
        { title: 'Common Online Scams Guide', href: '/blog/common-online-scams' },
        { title: 'What Is Phishing?', href: '/blog/what-is-phishing' },
      ],
    },
    {
      lessonId: 'authentication-and-access-control',
      lessonSlug: 'authentication-and-access-control',
      pathId: 'cybersecurity-fundamentals',
      order: 4,
      title: 'Authentication and Access Control',
      estimatedMinutes: 30,
      summary:
        'Distinguish Authentication (who you are) from Authorization (what you can do) and apply the Principle of Least Privilege.',
      learningObjectives: [
        'Separate Authentication (AuthN), Authorization (AuthZ), and Accounting (AAA).',
        'Identify the three authentication factors: knowledge, possession, and inherence.',
        'Apply the Principle of Least Privilege (PoLP) to everyday accounts and apps.',
      ],
      theoryParagraphs: [
        'Every time you unlock a laptop, sign into an email portal, or approve a cloud action, the system evaluates two distinct security questions: "Who are you?" (Authentication, abbreviated AuthN) and "What are you allowed to do here?" (Authorization, abbreviated AuthZ). Confusing the two creates serious security flaws when an authenticated user is treated as automatically trusted to access everything.',
        'Strong Authentication combines multiple independent factors: something you know (a long passphrase), something you have (a FIDO2 passkey, hardware security key, or authenticator app), and something you are (biometrics verifying local unlock). When an attacker steals a password, a second independent factor stops the login.',
        'Authorization governs permissions after login. Guided by the Principle of Least Privilege (PoLP), every user, mobile app, and background service should receive only the minimal permissions strictly necessary to perform its job—and nothing more. Combining Least Privilege with Accounting (audit logs recording sensitive actions) ensures anomalies can be detected and contained.',
      ],
      importantConcepts: [
        {
          title: 'Authentication (AuthN)',
          description:
            'Verifying identity using independent factors such as passphrases, authenticator codes, or cryptographic passkeys.',
          tag: 'Identity Verification',
        },
        {
          title: 'Authorization (AuthZ)',
          description:
            'Enforcing granular permissions (such as Role-Based Access Control) to decide whether an authenticated identity can read, edit, or approve an action.',
          tag: 'Permission Boundary',
        },
        {
          title: 'Principle of Least Privilege (PoLP)',
          description:
            'Limiting users, tokens, and applications to minimal required privileges reduces blast radius if an account or device is compromised.',
          tag: 'Access Control',
        },
      ],
      practicalExamples: [
        {
          title: 'Standard User vs Administrator Desktop Account',
          detail:
            'Using a Standard (non-admin) everyday OS user account blocks accidental background installers from modifying system drivers silently.',
          defensiveTakeaway:
            'Reserving administrator privileges strictly for explicit maintenance limits malware persistence.',
        },
        {
          title: 'OAuth Third-Party App Permissions',
          detail:
            'When signing into a new app with an account provider, reviewing the consent screen reveals whether it asks only for email identity or full mailbox read/write access.',
          defensiveTakeaway:
            'Deny unnecessary read/write scopes to third-party apps that only need basic sign-in.',
        },
      ],
      fictionalScenario: {
        title: 'The Over-Privileged API Key',
        context:
          'In a fictional scenario, a student analytics dashboard uses a single cloud API key granted full Admin read/write/delete rights across the entire project instead of read-only analytics scope.',
        whatHappened:
          'A misconfigured script accidentally prints part of the configuration in a public error log.',
        resolution:
          'The student rotates the key immediately, replaces it with a scoped read-only token restricted to one dataset, and enables audit logging.',
      },
      defensivePractices: [
        'Use phishing-resistant MFA (passkeys / hardware keys) or authenticator apps instead of passwords alone.',
        'Audit third-party app permissions connected to your Google, Microsoft, or GitHub accounts quarterly.',
        'Run everyday desktop sessions as a non-administrator user when possible.',
        'Grant teammates and API integrations the narrowest role needed rather than default Admin access.',
      ],
      keyTakeaways: [
        'Authentication proves identity; Authorization restricts allowed actions.',
        'Multi-Factor Authentication requires genuinely independent factor types.',
        'Least Privilege ensures that even a compromised token or user session cannot touch unrelated sensitive systems.',
      ],
      knowledgeCheck: [
        {
          id: 'auth-q1',
          question: 'An employee logs in cleanly with their password and MFA code, then receives "Access Denied" when trying to open payroll files. Which mechanism blocked the file?',
          topic: 'AuthN vs AuthZ',
          options: [
            { id: 'A', text: 'Authentication' },
            { id: 'B', text: 'Authorization' },
            { id: 'C', text: 'Disk Defragmentation' },
            { id: 'D', text: 'DNS Resolution' },
          ],
          correctOptionId: 'B',
          explanation: 'Authentication already succeeded; Authorization evaluated the user’s role and denied access to payroll.',
          whyItMatters: 'Systems must enforce Authorization checks on every sensitive action, not only at login.',
        },
        {
          id: 'auth-q2',
          question: 'Which pair represents two DIFFERENT authentication factor categories?',
          topic: 'MFA Factors',
          options: [
            { id: 'A', text: 'A password and a security question about your pet' },
            { id: 'B', text: 'A long passphrase (knowledge) and a hardware security key (possession)' },
            { id: 'C', text: 'Two separate passwords typed one after another' },
            { id: 'D', text: 'Your username and your email address' },
          ],
          correctOptionId: 'B',
          explanation: 'True MFA combines distinct categories (something you know + something you have / are), not two pieces of knowledge.',
          whyItMatters: 'Independent factors prevent password leaks from bypassing login protection.',
        },
        {
          id: 'auth-q3',
          question: 'What does the Principle of Least Privilege recommend?',
          topic: 'Least Privilege',
          options: [
            { id: 'A', text: 'Giving every intern full administrator access to avoid support tickets' },
            { id: 'B', text: 'Granting only the minimum permissions necessary for a specific task or role' },
            { id: 'C', text: 'Sharing one admin password among an entire team' },
            { id: 'D', text: 'Disabling audit logs for administrators' },
          ],
          correctOptionId: 'B',
          explanation: 'Least Privilege constrains access to exactly what is required, reducing blast radius during mistakes or compromise.',
          whyItMatters: 'Scoped accounts and tokens limit what an attacker can reach if one credential leaks.',
        },
        {
          id: 'auth-q4',
          question: 'When connecting a third-party utility via "Sign in with...", it requests permission to read and delete all your emails even though it only builds a color palette. What should you do?',
          topic: 'OAuth Scopes',
          options: [
            { id: 'A', text: 'Approve it anyway because login buttons are always safe' },
            { id: 'B', text: 'Decline the over-privileged permission request and avoid the app' },
            { id: 'C', text: 'Email your password to the developer directly' },
            { id: 'D', text: 'Turn off MFA first' },
          ],
          correctOptionId: 'B',
          explanation: 'Excessive OAuth scopes grant full data access without needing your password; always deny unneeded permissions.',
          whyItMatters: 'Reviewing OAuth consent screens blocks silent data-harvesting apps.',
        },
        {
          id: 'auth-q5',
          question: 'In the AAA security framework, what is the purpose of Accounting?',
          topic: 'AAA Framework',
          options: [
            { id: 'A', text: 'Calculating monthly electricity bills' },
            { id: 'B', text: 'Recording user activities and security events in audit logs for traceability' },
            { id: 'C', text: 'Replacing TLS encryption' },
            { id: 'D', text: 'Compressing image assets' },
          ],
          correctOptionId: 'B',
          explanation: 'Accounting tracks who accessed what and when, enabling incident response and anomaly detection.',
          whyItMatters: 'Without logs, teams cannot verify whether unauthorized actions occurred.',
        },
      ],
      relatedTools: [
        {
          title: 'Password Strength Educator',
          href: '/tools/password-strength',
          description: 'Test how passphrase length and unpredictability affect brute-force resistance.',
        },
        {
          title: 'URL Structure Explainer',
          href: '/tools/url-explainer',
          description: 'Inspect login URLs before entering credentials or approving OAuth.',
        },
      ],
      relatedTopics: [
        { title: 'Passkeys vs Passwords Guide', href: '/blog/passkeys-vs-passwords-guide' },
        { title: 'Multi-Factor Authentication Guide', href: '/blog/multi-factor-authentication' },
      ],
    },
    {
      lessonId: 'security-hygiene',
      lessonSlug: 'security-hygiene',
      pathId: 'cybersecurity-fundamentals',
      order: 5,
      title: 'Security Hygiene',
      estimatedMinutes: 25,
      summary:
        'Turn foundational security principles into sustainable everyday habits covering updates, backups, password vaults, and account recovery.',
      learningObjectives: [
        'Build a repeatable personal security hygiene routine covering credentials, devices, and backups.',
        'Understand why password managers and automatic patching dramatically outperform manual memory.',
        'Configure recovery options safely so you do not lock yourself out or leave weak fallback doors open.',
      ],
      theoryParagraphs: [
        'Digital security hygiene is the cybersecurity equivalent of washing hands and locking doors—small, routine habits that quietly prevent the overwhelming majority of common compromises. You do not need to be a specialist to maintain elite everyday hygiene.',
        'Four pillars anchor reliable security hygiene: (1) unique, high-entropy passphrases generated and stored in a password manager; (2) strong Multi-Factor Authentication on email, banking, cloud, and social accounts; (3) automated updates across operating systems, routers, and browsers; and (4) offline/versioned backups tested periodically so recovery works when needed.',
        'Equally important is securing account recovery paths. Storing printed or offline-encrypted MFA recovery codes in a safe physical location prevents permanent lockout if a phone is lost, while removing outdated recovery phone numbers prevents hijacking.',
      ],
      importantConcepts: [
        {
          title: 'Password Vault Workflow',
          description:
            'Remembering one strong master passphrase lets a reputable password manager generate unique 20+ character passwords for every site and auto-fill only on exact matching domains.',
          tag: 'Credential Hygiene',
        },
        {
          title: 'Patch Velocity',
          description:
            'Enabling automatic security updates closes newly discovered bugs before widespread exploitation kits target them.',
          tag: 'Device Hygiene',
        },
        {
          title: 'Recovery Hygiene',
          description:
            'Keeping MFA backup codes safely stored offline and keeping recovery emails/phones current protects against both lockouts and SIM-swap recovery takeovers.',
          tag: 'Continuity',
        },
      ],
      practicalExamples: [
        {
          title: 'Domain Auto-Fill Phishing Check',
          detail:
            'A password manager refuses to auto-fill credentials on "login-paypa1-support.com" because the domain does not match "paypal.com".',
          defensiveTakeaway:
            'Auto-fill mismatch acts as an automatic phishing tripwire for tired users.',
        },
        {
          title: 'Quarterly Account & Session Review',
          detail:
            'Checking active signed-in devices inside your primary email and cloud accounts once a quarter spots old tablets or forgotten sessions.',
          defensiveTakeaway:
            'Signing out stale sessions shrinks long-lived access exposure.',
        },
      ],
      fictionalScenario: {
        title: 'The Dropped Smartphone Recovery Test',
        context:
          'In a fictional scenario, Liam drops his phone on a train trip and loses access to his authenticator app.',
        whatHappened:
          'Because he had stored his printed MFA backup recovery sheet at home and used an encrypted cloud password vault with recovery keys, he restores his accounts on a replacement device in under an hour.',
        resolution:
          'He immediately revokes the lost phone’s active sessions and SIM carrier access, ensuring no bystander can reuse old notifications.',
      },
      defensivePractices: [
        'Use a password manager to eliminate reused passwords across all personal and school/work sites.',
        'Store MFA backup codes offline in a secure physical spot—never as an unencrypted screenshot in public folders.',
        'Keep automatic OS, browser, and mobile app updates switched on.',
        'Lock unattended devices with a PIN/biometric screen timeout of 1–3 minutes.',
      ],
      keyTakeaways: [
        'Sustainable habits beat complex one-off configurations that get abandoned.',
        'Password managers improve both security (unique random credentials) and phishing resistance (strict domain matching).',
        'Tested backups and protected recovery codes ensure security never locks out the legitimate owner.',
      ],
      knowledgeCheck: [
        {
          id: 'hyg-q1',
          question: 'Why does a password manager help defend against lookalike phishing domains?',
          topic: 'Password Managers',
          options: [
            { id: 'A', text: 'It blocks all incoming emails' },
            { id: 'B', text: 'It refuses to auto-fill saved credentials when the website domain does not match the legitimate site' },
            { id: 'C', text: 'It resets your Wi-Fi router every hour' },
            { id: 'D', text: 'It converts all sites to plain HTTP' },
          ],
          correctOptionId: 'B',
          explanation: 'Password managers match credentials strictly by origin domain, failing to auto-fill on lookalike spoof domains.',
          whyItMatters: 'Noticeable auto-fill failure often catches subtle typosquatting links before you submit credentials.',
        },
        {
          id: 'hyg-q2',
          question: 'What is the safest way to handle one-time MFA recovery codes?',
          topic: 'Account Recovery',
          options: [
            { id: 'A', text: 'Post them in a private social media bio' },
            { id: 'B', text: 'Store them securely offline (e.g., locked physical paper copy or encrypted vault) so a lost phone does not lock you out' },
            { id: 'C', text: 'Delete them immediately and never enable backups' },
            { id: 'D', text: 'Send them unencrypted via SMS to yourself' },
          ],
          correctOptionId: 'B',
          explanation: 'Secure offline storage protects recovery codes from online leaks while preventing permanent lockout if your phone breaks.',
          whyItMatters: 'Preparedness ensures account recovery remains fast and safe.',
        },
        {
          id: 'hyg-q3',
          question: 'Which habit most effectively closes newly disclosed browser vulnerabilities?',
          topic: 'Patch Hygiene',
          options: [
            { id: 'A', text: 'Clearing browser history nightly' },
            { id: 'B', text: 'Enabling automatic browser and OS security updates and restarting when prompted' },
            { id: 'C', text: 'Using only full-screen mode' },
            { id: 'D', text: 'Renaming the browser shortcut' },
          ],
          correctOptionId: 'B',
          explanation: 'Browser security patches only take effect once downloaded and the browser restarts.',
          whyItMatters: 'Prompt updates eliminate known exploits used in drive-by web attacks.',
        },
        {
          id: 'hyg-q4',
          question: 'Why should you audit active signed-in devices periodically?',
          topic: 'Session Hygiene',
          options: [
            { id: 'A', text: 'To revoke access from old, sold, or unrecognized devices' },
            { id: 'B', text: 'To increase CPU clock speed' },
            { id: 'C', text: 'To remove HTTPS certificates' },
            { id: 'D', text: 'To share sessions with coworkers' },
          ],
          correctOptionId: 'A',
          explanation: 'Removing old device sessions prevents forgotten laptops or unfamiliar logins from maintaining silent access.',
          whyItMatters: 'Periodic session cleanup enforces ongoing least-privilege access.',
        },
        {
          id: 'hyg-q5',
          question: 'Which combination represents strong daily security hygiene?',
          topic: 'Holistic Hygiene',
          options: [
            { id: 'A', text: 'One easy password + SMS only + no backups' },
            { id: 'B', text: 'Unique vault passwords + MFA/passkeys + automatic updates + 3-2-1 backups' },
            { id: 'C', text: 'Disabling updates + sharing admin credentials' },
            { id: 'D', text: 'Saving plain-text passwords on the desktop' },
          ],
          correctOptionId: 'B',
          explanation: 'Combining unique credentials, MFA, patching, and isolated backups builds comprehensive everyday resilience.',
          whyItMatters: 'Together, these four habits stop most opportunistic cyber threats.',
        },
      ],
      relatedTools: [
        {
          title: 'Password Generator',
          href: '/tools/password-generator',
          description: 'Generate cryptographically random passwords locally in your browser.',
        },
        {
          title: 'Cyber Hygiene Checklist',
          href: '/tools/cyber-hygiene',
          description: 'Score your current security hygiene posture.',
        },
      ],
      relatedTopics: [
        { title: 'Cyber Hygiene Complete Guide', href: '/blog/cyber-hygiene' },
        { title: 'Strong Passwords Guide', href: '/blog/strong-passwords' },
      ],
    },
  ],
};
