import {
  SafetyChecklistItem,
  SafetyTopicDetail,
  RedFlagItem,
  EmergencyStepItem,
  ScorecardQuestion,
  CyberMythItem,
  RoadmapLevelItem,
} from '@/types';
import { STANDARDIZED_CYBER_SAFETY_TOPICS } from './standardizedCyberSafetyTopics';

// ==========================================
// 1. QUICK SAFETY CHECKLIST (8 Fundamental Items)
// ==========================================
export const QUICK_SAFETY_CHECKLIST: SafetyChecklistItem[] = [
  {
    id: 'strong-unique-passwords',
    title: 'Use strong, unique passwords',
    shortExplanation:
      'Create long, distinct passphrases for every single online account rather than reusing familiar words or patterns.',
    detailedAction:
      'Password reuse turns a single compromise on an obscure website into an open door to your email and financial accounts. Aim for 16+ character passphrases composed of random words or utilize an encrypted password manager.',
    iconName: 'KeyRound',
    category: 'Credential Hygiene',
    topicAnchor: 'password-security',
  },
  {
    id: 'enable-mfa',
    title: 'Enable multi-factor authentication (MFA)',
    shortExplanation:
      'Add a second verification step to verify your identity whenever logging in from unfamiliar devices.',
    detailedAction:
      'Even if your password is stolen, multi-factor authentication stops automated credential stuffers. Prioritize mobile authenticator apps (TOTP) or hardware passkeys over SMS-based codes when available.',
    iconName: 'ShieldCheck',
    category: 'Account Defense',
    topicAnchor: 'account-security',
  },
  {
    id: 'keep-os-apps-updated',
    title: 'Keep operating systems and apps updated',
    shortExplanation:
      'Turn on automatic updates so software vendors can patch known security flaws before attackers exploit them.',
    detailedAction:
      'Cybercriminals frequently target known vulnerabilities (CVEs) in outdated operating systems and browsers. Enabling automatic update downloads ensures critical security patches are installed immediately.',
    iconName: 'RefreshCw',
    category: 'Device Health',
    topicAnchor: 'computer-security',
  },
  {
    id: 'verify-suspicious-links',
    title: 'Verify suspicious links before opening them',
    shortExplanation:
      'Inspect destination URLs and avoid clicking unexpected links in text messages, emails, or direct messages.',
    detailedAction:
      'Look closely at the actual domain name rather than the display text. When receiving unexpected alerts about account suspensions or parcel deliveries, navigate directly to the official website instead of clicking the link.',
    iconName: 'MailWarning',
    category: 'Threat Awareness',
    topicAnchor: 'phishing',
  },
  {
    id: 'never-share-otps-codes',
    title: 'Avoid sharing OTPs, passwords, or recovery codes',
    shortExplanation:
      'Never disclose one-time verification passcodes, account passwords, or PINs to anyone over the phone or chat.',
    detailedAction:
      'Legitimate financial institutions, customer support agents, and government departments will never ask you to read out a temporary one-time password (OTP). These codes grant immediate authorization to transfer funds or reset credentials.',
    iconName: 'Lock',
    category: 'Payment & Identity',
    topicAnchor: 'digital-payments',
  },
  {
    id: 'download-trusted-sources',
    title: 'Download software only from trusted sources',
    shortExplanation:
      'Acquire applications exclusively through official app stores or verified developer websites.',
    detailedAction:
      'Avoid cracked software, pirated media, and third-party download mirrors. Unauthorized software packages often bundle background info-stealers, remote access trojans (RATs), or cryptominers.',
    iconName: 'Laptop',
    category: 'Device Integrity',
    topicAnchor: 'smartphone-security',
  },
  {
    id: 'review-privacy-settings',
    title: 'Review account privacy and security settings',
    shortExplanation:
      'Audit who can see your social profiles, limit telemetry, and restrict background app permissions.',
    detailedAction:
      'Regularly check installed apps and revoke unnecessary access to location data, cameras, microphones, and contacts. Set social media accounts to private to limit open-source intelligence (OSINT) harvesting.',
    iconName: 'Sliders',
    category: 'Data Protection',
    topicAnchor: 'privacy-protection',
  },
  {
    id: 'maintain-backups',
    title: 'Maintain reliable backups of important data',
    shortExplanation:
      'Keep independent copies of your essential documents, family photos, and records in secure locations.',
    detailedAction:
      'Adhere to the 3-2-1 backup principle: maintain 3 copies of vital data on 2 different storage media, with 1 stored securely off-site or in encrypted cloud storage. Backups protect against ransomware and hardware loss.',
    iconName: 'FileText',
    category: 'Resilience',
    topicAnchor: 'computer-security',
  },
];

// ==========================================
// 2. CYBER SAFETY TOPICS (12 Standardized Topics A - L)
// ==========================================
export const CYBER_SAFETY_TOPICS: SafetyTopicDetail[] = STANDARDIZED_CYBER_SAFETY_TOPICS;

// ==========================================
// 3. 10 RED FLAGS OF A POTENTIAL ONLINE SCAM
// ==========================================
export const SCAM_RED_FLAGS: RedFlagItem[] = [
  {
    number: 1,
    title: 'Unexpected Artificial Urgency',
    summary: 'Demanding immediate action within minutes to resolve an alleged crisis.',
    tacticExplanation:
      'Scammers fabricate artificial deadlines ("Your account will be suspended in 15 minutes", "Arrest warrant issued") to trigger panic and bypass critical analysis.',
    realWorldScenario:
      'An email warning that an unauthorized $1,200 charge will process permanently unless you click a link within 10 minutes.',
    defensiveAction:
      'Deliberately slow down. Step away from the screen. Genuine organizations provide reasonable windows to verify legitimate issues.',
  },
  {
    number: 2,
    title: 'Requests for OTPs, Passwords, or PINs',
    summary: 'Soliciting temporary security codes, account credentials, or master passwords.',
    tacticExplanation:
      'Attackers who already have your username trigger a password reset or financial debit, then contact you to extract the authorization code sent to your phone.',
    realWorldScenario:
      'A caller claiming to be from your bank asks: "I just sent a 6-digit confirmation code to your phone to stop the fraud. Please read it to me."',
    defensiveAction:
      'Never read or share one-time passcodes with anyone. Banks and service desks never ask for your temporary verification codes.',
  },
  {
    number: 3,
    title: 'Pressure to Transfer Money Immediately',
    summary: 'Urging you to move funds to "safe accounts" or pay via irreversible channels.',
    tacticExplanation:
      'Criminals insist on payment methods that offer zero consumer recourse: wire transfers, cryptocurrency, gift cards, or instant payment apps.',
    realWorldScenario:
      'A caller posing as a government tax officer orders you to settle an overdue fee immediately using retail gift cards.',
    defensiveAction:
      'Refuse payment immediately. Government agencies, utility providers, and financial institutions never demand payment in gift cards or crypto.',
  },
  {
    number: 4,
    title: 'Suspicious, Mismatched, or Lookalike URLs',
    summary: 'Web addresses featuring subtle typos, hyphens, or wrong top-level domains.',
    tacticExplanation:
      'Typosquatting mimics familiar brand domains using lookalike letters (homographs) or extra subdomains (e.g., login.apple.com.scam-verify.net).',
    realWorldScenario:
      'A message linking to "netflix-billing-update-center.org" instead of the legitimate "netflix.com".',
    defensiveAction:
      'Read URLs from right to left before the first single slash to identify the actual registered root domain.',
  },
  {
    number: 5,
    title: 'Unexpected Attachments or Archive Files',
    summary: 'Unsolicited emails carrying .zip, .iso, .exe, or macro-enabled documents.',
    tacticExplanation:
      'Attachments are disguised as invoices, receipts, or legal notices to trick victims into executing background malware or info-stealers.',
    realWorldScenario:
      'An email with subject "Overdue Invoice #8921" containing a password-protected zip file containing a malicious executable.',
    defensiveAction:
      'Do not download or open unexpected attachments. Confirm the request out-of-band with the purported sender via a trusted channel.',
  },
  {
    number: 6,
    title: 'Requests to Install Remote-Access Software',
    summary: 'Instructions to download AnyDesk, TeamViewer, UltraViewer, or QuickSupport.',
    tacticExplanation:
      'Remote-access software grants the scammer full visual and keyboard control over your computer, allowing them to initiate wire transfers while blinding you.',
    realWorldScenario:
      'A fake tech support technician claims your computer is transmitting viruses and instructs you to download a remote utility so they can "fix it".',
    defensiveAction:
      'Never allow unverified incoming callers to install remote support tools on your personal or work devices.',
  },
  {
    number: 7,
    title: 'Guaranteed Returns or Risk-Free Investments',
    summary: 'Promises of 100% guaranteed profits, rapid doubling of funds, or insider trading tips.',
    tacticExplanation:
      'All legitimate financial investments carry risk. High returns with zero risk are the hallmark of Ponzi schemes, pig butchering scams, and crypto fraud.',
    realWorldScenario:
      'A social media contact recommends an exclusive automated algorithmic trading platform promising 5% guaranteed daily yield.',
    defensiveAction:
      'Be skeptical of unsolicited investment recommendations. Verify financial entities through your national financial regulatory registry.',
  },
  {
    number: 8,
    title: 'Fake Claims of Authority or Law Enforcement',
    summary: 'Impersonating police, tax authorities, customs officials, or senior company executives.',
    tacticExplanation:
      'Scammers exploit innate respect for authority and fear of legal consequences to coerce targets into compliance without questioning.',
    realWorldScenario:
      'An automated robocall claiming your social security number or national ID has been implicated in a federal crime and you face imminent arrest.',
    defensiveAction:
      'Official law enforcement and tax authorities communicate through certified mail, never by threatening arrest over cold phone calls.',
  },
  {
    number: 9,
    title: 'Requests to Move Conversations to Off-Platform Channels',
    summary: 'Attempting to shift communication from protected marketplaces to WhatsApp or Telegram.',
    tacticExplanation:
      'Online marketplaces (eBay, Airbnb, Upwork) provide automated fraud detection and buyer protection. Moving off-platform eliminates safeguards.',
    realWorldScenario:
      'A buyer on an e-commerce platform insists on completing the deal via Telegram to "save fees" and sends an unverified payment link.',
    defensiveAction:
      'Keep all communications and financial transactions strictly within the official marketplace platform.',
  },
  {
    number: 10,
    title: 'Offers That Seem Unbelievably Good to Be True',
    summary: 'Free high-end smartphones, luxury vacation prizes, or unexpected lottery jackpots.',
    tacticExplanation:
      'Dangling an enticing prize creates cognitive euphoria, causing victims to overlook processing fees, shipping deposits, or credential forms.',
    realWorldScenario:
      'A pop-up announces: "Congratulations! You have been selected as today’s lucky winner of a brand new flagship smartphone. Pay only $2 shipping."',
    defensiveAction:
      'If you did not enter a verified contest, you did not win. Close the window and delete unsolicited notifications.',
  },
];

// ==========================================
// 4. EMERGENCY RESPONSE GUIDANCE (6 Clear Steps)
// ==========================================
export const EMERGENCY_STEPS: EmergencyStepItem[] = [
  {
    stepNumber: 1,
    title: 'Stop Interacting Immediately',
    action: 'Sever all communication with the suspected scammer on all channels.',
    details: [
      'Hang up the phone call immediately; do not engage in further debate or let them persuade you.',
      'Cease replying to emails, text messages, or direct messaging channels.',
      'Block the phone numbers, social media profiles, and email addresses involved.',
      'If remote-access software was installed, immediately disconnect your computer from Wi-Fi or pull the Ethernet cable.',
    ],
    criticalWarning:
      'Scammers will often call back aggressively from spoofed local numbers to regain psychological control. Do not answer.',
  },
  {
    stepNumber: 2,
    title: 'Do Not Send Additional Funds or Data',
    action: 'Halt all pending transfers, fees, or secondary verification requests.',
    details: [
      'Scammers often claim an extra "clearance fee", "unfreeze deposit", or "tax payment" will recover previously sent funds.',
      'Never send additional money under any circumstance—this is an extortion escalation tactic.',
      'Refrain from sharing further documents, photo IDs, or banking details.',
    ],
  },
  {
    stepNumber: 3,
    title: 'Change Affected Passwords from a Trusted Device',
    action: 'Update credentials for compromised accounts using a separate, uninfected device.',
    details: [
      'If you entered credentials on a suspicious link, change the master password for that account immediately.',
      'Use a trusted phone or clean computer to reset the password—not a machine that had remote-access software installed.',
      'If your email account was exposed, reset it first, as password resets for other services route through your email.',
      'Ensure the newly created password is long, random, and has never been used on any other website.',
    ],
  },
  {
    stepNumber: 4,
    title: 'Enable Strong Multi-Factor Authentication',
    action: 'Activate MFA on all core accounts to block unauthorized re-entry.',
    details: [
      'Turn on MFA across your email, financial institutions, cloud storage, and social accounts.',
      'Select authenticator apps (TOTP) or hardware passkeys rather than SMS codes where available.',
      'Generate and store emergency recovery codes in a secure offline location.',
    ],
  },
  {
    stepNumber: 5,
    title: 'Contact Relevant Bank or Payment Providers',
    action: 'Notify your financial institution to freeze compromised cards or reverse transfers.',
    details: [
      'Call the official fraud hotline printed directly on the back of your payment card or official banking statement.',
      'Inform the representative that your card, account number, or login credentials may have been compromised.',
      'Request an immediate block on affected debit/credit cards and ask for a replacement card with new numbers.',
      'Ask the bank fraud department whether recent unauthorized transactions can be disputed or recalled.',
    ],
  },
  {
    stepNumber: 6,
    title: 'Report Incident to Official Authorities',
    action: 'File an official report through your country’s designated cybercrime reporting agency.',
    details: [
      'In India, dial the National Cyber Crime Helpline 1930 immediately for financial fraud, file an online complaint at https://cybercrime.gov.in, and report fraudulent SMS/WhatsApp/calls on Sanchar Saathi Chakshu (https://sancharsaathi.gov.in).',
      'Document everything first: save screenshots, message transcripts, sender addresses/numbers, 12-digit UTR or transaction IDs, and exact timestamps.',
      'Report fake accounts or abusive behavior directly to the hosting platform and raise a formal transaction dispute with your bank or UPI app.',
      'Note that filing an official report establishes an audit record and assists freeze attempts, though financial recovery cannot be guaranteed.',
    ],
    criticalWarning:
      'Beware of secondary "recovery scammers" on social media or search engines claiming they can retrieve lost funds for a fee. Only official authorities and legitimate banks can assist.',
  },
];

// ==========================================
// 5. SECURITY HABITS SCORECARD (8 Assessment Questions)
// ==========================================
export const SCORECARD_QUESTIONS: ScorecardQuestion[] = [
  {
    id: 'score-passwords',
    question: 'Do you use unique, distinct passwords for each of your important accounts?',
    category: 'Password Security',
    whyItMatters:
      'Password reuse is the number one cause of cascading account compromises following third-party data breaches.',
    adviceIfNo:
      'Begin by adopting a reputable password manager and replacing reused passwords on your primary email and banking accounts with distinct passphrases.',
  },
  {
    id: 'score-mfa',
    question: 'Is multi-factor authentication (MFA) enabled on your primary email and banking portals?',
    category: 'Account Protection',
    whyItMatters:
      'MFA blocks over 90% of automated credential attacks even if an attacker manages to obtain your correct password.',
    adviceIfNo:
      'Open your account security settings today and set up an authenticator app (such as Google Authenticator, Aegis, or 2FAS) or passkeys.',
  },
  {
    id: 'score-updates',
    question: 'Are automatic security updates enabled on your computer and smartphone?',
    category: 'Device Hygiene',
    whyItMatters:
      'Updates repair known security bugs that cybercriminals automate attacks against across the internet.',
    adviceIfNo:
      'Visit your device settings and verify that automatic system updates and app updates are switched ON.',
  },
  {
    id: 'score-links',
    question: 'Do you routinely inspect destination URLs before clicking links in unexpected messages?',
    category: 'Phishing Awareness',
    whyItMatters:
      'Phishing links frequently mimic genuine brands using deceptive domains to harvest credentials and payment cards.',
    adviceIfNo:
      'Practice pausing before clicking. Check the actual web address or navigate to the official portal directly via your browser bookmarks.',
  },
  {
    id: 'score-otps',
    question: 'Do you strictly avoid sharing one-time passcodes (OTPs) and PINs over the phone or chat?',
    category: 'Payment Defense',
    whyItMatters:
      'OTPs are digital authorization keys that release money or transfer ownership of accounts; banks never ask you to disclose them.',
    adviceIfNo:
      'Adopt an unbreakable zero-sharing rule: under no circumstances read or forward a temporary security passcode to anyone.',
  },
  {
    id: 'score-permissions',
    question: 'Do you review and minimize the permissions requested by installed smartphone apps?',
    category: 'Privacy Control',
    whyItMatters:
      'Unrestricted background permissions expose your real-time location, microphone, and contacts to commercial brokers and potential malware.',
    adviceIfNo:
      'Open your smartphone’s App Settings and audit permissions, turning off location and microphone for apps that do not strictly need them.',
  },
  {
    id: 'score-backups',
    question: 'Do you maintain regular offline or encrypted cloud backups of your essential files and photos?',
    category: 'Data Resilience',
    whyItMatters:
      'Hardware failures, accidental deletion, and ransomware can destroy your memories and critical documents without recovery options.',
    adviceIfNo:
      'Implement an automated backup routine using an encrypted cloud provider or an external drive stored safely disconnected from your computer.',
  },
  {
    id: 'score-reporting',
    question: 'Do you know how to safely report a suspected cyber incident or scam in your jurisdiction?',
    category: 'Incident Readiness',
    whyItMatters:
      'Swift reporting enables financial institutions to freeze transactions and helps authorities track down criminal syndicates.',
    adviceIfNo:
      'Familiarize yourself with your national cybercrime portal and bookmark your bank’s official 24/7 fraud reporting telephone line.',
  },
];

// ==========================================
// 6. CYBER SAFETY MYTHS (4 Key Myths vs Facts)
// ==========================================
export const CYBER_MYTHS: CyberMythItem[] = [
  {
    id: 'myth-only-large-companies',
    myth: 'Only large corporations and wealthy individuals get targeted by hackers.',
    reality: 'Everyday internet users and small organizations are prime targets for automated attacks.',
    explanation:
      'Most cybercrime is not targeted by a human sitting at a console aiming at you specifically. Automated bots scan millions of IP addresses, test leaked passwords against consumer websites, and blast millions of phishing emails simultaneously. Ordinary users are attractive because they typically have fewer security defenses.',
    takeaway: 'Baseline cyber hygiene is essential for everyone who uses a smartphone or computer.',
  },
  {
    id: 'myth-familiar-logo',
    myth: 'If an email or website displays a familiar brand logo, it must be genuine.',
    reality: 'Brand logos, fonts, and email formats are trivial for any scammer to copy and paste.',
    explanation:
      'Anyone can save high-resolution logos from Google, Microsoft, Amazon, or banks and insert them into deceptive templates. Modern AI and automated website scrapers replicate legitimate landing pages with pixel-perfect precision within minutes.',
    takeaway: 'Verify the sender’s actual domain address and security headers, not graphical logos.',
  },
  {
    id: 'myth-https-is-trustworthy',
    myth: 'HTTPS and the browser padlock icon mean the website is legitimate and safe.',
    reality: 'HTTPS proves your connection is encrypted; it does not prove the website owner is honest.',
    explanation:
      'HTTPS (Hypertext Transfer Protocol Secure) ensures that traffic between your browser and the website cannot be intercepted by eavesdroppers on your Wi-Fi network. However, scammers can obtain free, automated SSL certificates for malicious phishing domains just as easily as legitimate businesses.',
    takeaway: 'A padlock ensures a secure connection to the server—even if that server belongs to a fraudster.',
  },
  {
    id: 'myth-nothing-to-hide',
    myth: 'I have nothing important on my devices, so online privacy does not matter to me.',
    reality: 'Your personal data, contacts, and accounts have high financial and social value to criminals.',
    explanation:
      'Even if you do not consider yourself wealthy, your email account is the master key to your digital identity. Compromised accounts are used to impersonate you to your family, commit tax fraud, open fraudulent credit lines, or act as an anonymous botnet relay for attacking others.',
    takeaway: 'Privacy is about protecting your identity, family, and autonomy from exploitation.',
  },
];

// ==========================================
// 7. BEGINNER ROADMAP (6 Progressive Levels)
// ==========================================
export const SAFETY_ROADMAP_LEVELS: RoadmapLevelItem[] = [
  {
    level: 1,
    title: 'Secure Your Accounts',
    subtitle: 'Foundation: Passwords & MFA',
    description:
      'Lock down your digital front doors. Eliminate password reuse, set up an encrypted password vault, and activate multi-factor authentication on every critical service.',
    milestones: [
      'Deploy an audited password manager',
      'Generate 16+ character passphrases',
      'Turn on authenticator app MFA for primary email & banking',
      'Store emergency account recovery codes offline',
    ],
    status: 'Current Guide',
    href: '#safety-checklist',
    iconName: 'KeyRound',
  },
  {
    level: 2,
    title: 'Recognize Scams',
    subtitle: 'Awareness: Social Engineering & Deception',
    description:
      'Develop cognitive reflexes to spot manipulation. Identify phishing emails, smishing texts, fake calls, urgent payment requests, and fraudulent shopping domains.',
    milestones: [
      'Master the 10 scam red flags',
      'Learn domain and URL inspection',
      'Understand payment OTP mechanics',
      'Practice calm pauses during urgent incoming demands',
    ],
    status: 'Scam Hub',
    href: '#red-flags',
    iconName: 'MailWarning',
  },
  {
    level: 3,
    title: 'Protect Your Devices',
    subtitle: 'Hardening: Operating Systems & Endpoints',
    description:
      'Turn smartphones, laptops, and home computers into resilient bastions. Keep software updated, manage app permissions, and prevent rogue installations.',
    milestones: [
      'Enable automated OS & browser patching',
      'Turn on full-disk encryption (BitLocker / FileVault)',
      'Audit smartphone permissions (camera, location, mic)',
      'Establish a 3-2-1 backup strategy for crucial data',
    ],
    status: 'Current Guide',
    href: '#safety-topics',
    iconName: 'Laptop',
  },
  {
    level: 4,
    title: 'Improve Your Privacy',
    subtitle: 'Footprint: Telemetry & Data Minimization',
    description:
      'Take control of your personal digital footprint. Restrict ad trackers, minimize shared details, use email aliases, and audit public social media profiles.',
    milestones: [
      'Lock down social media profiles to friends-only',
      'Use tracker-blocking DNS and browser extensions',
      'Deploy email masking aliases for commercial accounts',
      'Audit personal records on search engines',
    ],
    status: 'Current Guide',
    href: '#safety-topics',
    iconName: 'EyeOff',
  },
  {
    level: 5,
    title: 'Learn Cybersecurity',
    subtitle: 'Knowledge: How Networks & Systems Work',
    description:
      'Advance from basic user safety to understanding cybersecurity principles: network architecture, encryption protocols, web security basics, and defense-in-depth.',
    milestones: [
      'Understand TCP/IP, DNS, and TLS handshakes',
      'Learn how firewalls and zero-trust architectures operate',
      'Explore OWASP Top 10 web vulnerabilities',
      'Study incident response and threat modeling',
    ],
    status: 'Available',
    href: '/learning-paths',
    iconName: 'Compass',
  },
  {
    level: 6,
    title: 'Explore Ethical Hacking',
    subtitle: 'Mastery: Offensive Analysis for Defensive Hardening',
    description:
      'Discover how ethical security professionals identify vulnerabilities before malicious attackers do. Learn legal authorization, vulnerability assessment, and responsible disclosure.',
    milestones: [
      'Study legal authorization and responsible disclosure frameworks',
      'Understand vulnerability scanning & penetration testing basics',
      'Analyze security weaknesses safely inside authorized labs',
      'Review Defensive Remediation across all 6 Learning Paths',
    ],
    status: 'Available',
    href: '/learning-paths/ethical-hacking-fundamentals',
    iconName: 'Terminal',
  },
];

// ==========================================
// 8. TRUST TENETS (Brand Credibility)
// ==========================================
export const TRUST_TENETS = [
  {
    title: 'Threats Continually Evolve',
    description:
      'Attack tactics change rapidly as new technologies and AI tools emerge. Defensive education must focus on foundational principles and critical thinking rather than rigid, outdated rules.',
    iconName: 'Flame',
  },
  {
    title: 'No Guaranteed 100% Protection',
    description:
      'No single tool, practice, or vendor can guarantee absolute security. Resilient defense is built in layers—if one safeguard is bypassed, other layers minimize the potential damage.',
    iconName: 'ShieldAlert',
  },
  {
    title: 'Verify via Trusted Official Sources',
    description:
      'Whenever in doubt about unexpected security notices or banking demands, independently verify through official published telephone numbers or authentic primary websites.',
    iconName: 'CheckCircle2',
  },
  {
    title: 'Educational Guidance, Not Legal or IR Advice',
    description:
      'CyberAntigravity provides independent educational guidance. Our content is not a substitute for formal professional incident response, law enforcement action, or specialized legal counsel.',
    iconName: 'Info',
  },
];

// ==========================================
// 9. CYBER SAFETY FAQS (Structured Data & UI)
// ==========================================
export const CYBER_SAFETY_FAQS = [
  {
    question: 'What is the single most important cybersecurity habit for beginners?',
    answer:
      'The single most impactful habit is enabling multi-factor authentication (MFA) on your primary email and financial accounts, combined with using unique passwords stored in a password manager. MFA blocks over 90% of automated account takeover attempts even if your password is leaked in a third-party breach.',
  },
  {
    question: 'Why are passkeys considered safer than traditional passwords?',
    answer:
      'Passkeys use asymmetric public-key cryptography (WebAuthn/FIDO2) linked directly to the authentic domain name of the website. Unlike passwords, passkeys cannot be stolen in server breaches, cannot be guessed, and cannot be intercepted by phishing websites because your browser refuses to provide credentials to an illegitimate domain.',
  },
  {
    question: 'Does the padlock icon in the browser address bar mean a website is safe?',
    answer:
      'No. The padlock icon only indicates HTTPS encryption—meaning data in transit between your browser and the web server is encrypted. It does not certify that the website owner is legitimate. Scammers routinely obtain free, valid SSL certificates for malicious phishing and fake store websites.',
  },
  {
    question: 'What should I do immediately if I accidentally entered my password on a suspicious site?',
    answer:
      'Immediately open a trusted, separate browser window and log in to the authentic website to change your password. If you reuse that password on any other service (especially your primary email), change those passwords immediately as well. Finally, ensure multi-factor authentication (MFA) is turned on to block unauthorized access.',
  },
  {
    question: 'Can smartphones get infected with malware or spyware?',
    answer:
      'Yes. While modern smartphone operating systems (iOS and Android) utilize sandboxing to isolate applications, devices can still be compromised through malicious app sideloading (unverified APKs), fraudulent profiles, deceptive permission grants, and unpatched operating system vulnerabilities.',
  },
  {
    question: 'How does CyberAntigravity protect user privacy while browsing this guide?',
    answer:
      'CyberAntigravity operates with zero tracking cookies, zero behavioral advertising pixels, and zero third-party monetization scripts. All interactive checklists, entropy calculators, and self-assessments run exclusively in your local browser memory without transmitting your responses to our servers.',
  },
  {
    question: 'Does scanning a QR code or entering my UPI PIN ever let me receive money?',
    answer:
      'No. In UPI and instant payment systems, you never need to enter your UPI PIN, scan a payment QR code, or approve a Collect Request to receive money or a refund. Entering your UPI PIN always authorizes an outgoing payment from your account.',
  },
  {
    question: 'How should someone in India report online financial fraud or cybercrime?',
    answer:
      'If financial fraud has occurred in India, immediately call the National Cyber Crime Helpline at 1930, alert your bank or payment app fraud team to lock affected cards/UPI handles, preserve transaction IDs (UTR), timestamps, and screenshots, and file a formal complaint at https://cybercrime.gov.in. Suspicious fraud calls or messages can also be reported at https://sancharsaathi.gov.in. While prompt reporting aids freeze and investigation attempts, it cannot guarantee recovery of lost funds.',
  },
];

