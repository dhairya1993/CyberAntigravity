import type { LearningPathDefinition } from '../../types/learningPaths';

export const DIGITAL_PRIVACY_SECURITY_PATH: LearningPathDefinition = {
  pathId: 'digital-privacy-and-personal-security',
  pathSlug: 'digital-privacy-and-personal-security',
  title: 'Digital Privacy & Personal Security',
  shortDescription:
    'Protect your personal identity, accounts, and data: manage your digital footprint, upgrade to passkeys and strong 2FA, block identity theft, and secure personal files.',
  difficulty: 'Beginner',
  estimatedDuration: '2.5 hrs',
  accentColor: 'emerald',
  iconName: 'Lock',
  prerequisites: [
    'Open to all everyday internet users, students, and families.',
  ],
  learningObjectives: [
    'Reduce unnecessary public exposure across social profiles, data brokers, and browser tracking.',
    'Compare weak passwords, long random passphrases, password managers, and FIDO2 passkeys.',
    'Choose stronger Two-Factor Authentication methods (Hardware Keys / Authenticator Apps over SMS).',
    'Defend against identity theft, SIM swapping, and weak recovery-question traps.',
    'Protect personal data across devices, cloud permissions, and encrypted backups.',
  ],
  lessons: [
    {
      lessonId: 'digital-footprint',
      lessonSlug: 'digital-footprint',
      pathId: 'digital-privacy-and-personal-security',
      order: 1,
      title: 'Digital Footprint',
      estimatedMinutes: 25,
      summary:
        'Audit what personal details you share publicly online—and why shrinking passive digital footprints reduces both targeted scams and identity theft.',
      learningObjectives: [
        'Distinguish active digital footprints (posts, bios) from passive footprints (trackers, data brokers, EXIF metadata).',
        'Identify details attackers harvest from public social profiles to defeat security questions or craft spear-phishing.',
        'Harden browser privacy settings and clean up forgotten dormant accounts.',
      ],
      theoryParagraphs: [
        'Your digital footprint is the trail of data left behind by every account you register, photo you upload, forum comment you write, and tracker cookie loaded across websites. Attackers routinely review public profiles ("OSINT") before attempting targeted spear-phishing or guessing password-reset answers.',
        'Active footprints include social media bios, public birthdates, hometowns, pet names, and workplace badges posted openly—all classic answers to weak "security questions" (`What was your first pet’s name?`, `What high school did you attend?`). Passive footprints include third-party tracking scripts, app location permissions, and data-broker directories aggregating old public leaks.',
        'Minimizing your footprint does not require vanishing offline: locking down profile visibility, stripping unnecessary personal phone/address details, turning off unused app location permissions, deleting dormant accounts, and blocking third-party browser trackers shrinks both profiling and impersonation risk.',
      ],
      importantConcepts: [
        {
          title: 'Active vs Passive Footprint',
          description:
            'Active footprints are details you knowingly post; passive footprints are collected silently via trackers, telemetry, and device permissions.',
          tag: 'Privacy Model',
        },
        {
          title: 'OSINT & Security Question Risk',
          description:
            'Public birthday wishes, hometown tags, and pet photos often reveal the exact answers to legacy account recovery questions.',
          tag: 'Identity Risk',
        },
        {
          title: 'Account & Permission Minimization',
          description:
            'Deleting unused legacy accounts removes future breach targets; restricting camera, mic, and "Always Allow Location" app rights protects privacy.',
          tag: 'Minimization',
        },
      ],
      practicalExamples: [
        {
          title: 'Auditing Mobile App Permissions',
          detail:
            'Switching a flashlight or shopping app’s location permission from "Always" to "Never" or "While Using Only" when location is unnecessary.',
          defensiveTakeaway:
            'Apps should only hold permissions directly required for their visible function.',
        },
        {
          title: 'Treating Security Questions as Random Passwords',
          detail:
            'When forced to fill out legacy "Mother’s maiden name" questions, storing a random generated string inside your password manager instead of real biographical facts.',
          defensiveTakeaway:
            'Real biography facts can be found online; random vault answers cannot.',
        },
      ],
      fictionalScenario: {
        title: 'The Public Resume & Overshared Recovery Clues',
        context:
          'In a fictional scenario, a student shares a public celebratory post showing their new debit card edge and full birthdate along with hometown details.',
        whatHappened:
          'Before anyone misuses the photo, a cybersecurity classmate gently flags how visible birthday, school, and card digits combine into easy social-engineering fuel.',
        resolution:
          'The student removes the photo immediately, tightens profile privacy to Connections Only, enables MFA, and replaces biographical security questions with random vault entries.',
      },
      defensivePractices: [
        'Set social media profiles to Private/Friends-Only and hide birth year, personal phone, and home address.',
        'Review mobile app location, contacts, and microphone permissions every few months.',
        'Use tracker-blocking browser protections and clear/delete abandoned online accounts.',
        'Never answer legacy security questions truthfully when public data could expose those answers—store random strings in a password vault.',
      ],
      keyTakeaways: [
        'Overshared biographical facts make targeted phishing and password-reset guessing far easier.',
        'Minimal accounts and narrow device permissions cut passive data harvesting dramatically.',
        'Browser tracker protection + periodic privacy audits put control back in your hands.',
      ],
      knowledgeCheck: [
        {
          id: 'df-q1',
          question: 'Why are traditional security questions (like "What was your high school mascot?") considered weak today?',
          topic: 'OSINT Risk',
          options: [
            { id: 'A', text: 'Answers are often publicly discoverable from social profiles, yearbooks, and public records' },
            { id: 'B', text: 'They must be longer than 100 characters' },
            { id: 'C', text: 'Browsers block question forms' },
            { id: 'D', text: 'They disable HTTPS' },
          ],
          correctOptionId: 'A',
          explanation: 'Biographical facts are public or easy to research via OSINT rather than truly secret.',
          whyItMatters: 'Treat security question answers like secondary random passwords stored in your vault.',
        },
        {
          id: 'df-q2',
          question: 'Which habit reduces passive data collection when using everyday mobile apps?',
          topic: 'App Permissions',
          options: [
            { id: 'A', text: 'Granting "Always Allow Location" and full contacts access to every new game' },
            { id: 'B', text: 'Restricting location, contacts, and mic permissions strictly to apps that genuinely need them while active' },
            { id: 'C', text: 'Posting phone numbers in public bios' },
            { id: 'D', text: 'Turning off screen locks' },
          ],
          correctOptionId: 'B',
          explanation: 'Permission minimization stops background SDKs from harvesting location and contact graphs unnecessarily.',
          whyItMatters: 'Least privilege applies to mobile apps too.',
        },
        {
          id: 'df-q3',
          question: 'Why is deleting old, forgotten online accounts beneficial for personal security?',
          topic: 'Data Minimization',
          options: [
            { id: 'A', text: 'It eliminates accounts that could be breached in the future and leak your email or old personal details' },
            { id: 'B', text: 'It increases monitor refresh rates' },
            { id: 'C', text: 'It encrypts Wi-Fi routers' },
            { id: 'D', text: 'It disables spam filters' },
          ],
          correctOptionId: 'A',
          explanation: 'Every abandoned account holds stale profile data on someone else’s server; removing unused accounts shrinks breach exposure.',
          whyItMatters: 'Less stored personal data means less fallout when vendors get breached.',
        },
        {
          id: 'df-q4',
          question: 'What distinguishes an active digital footprint from a passive digital footprint?',
          topic: 'Footprint Types',
          options: [
            { id: 'A', text: 'Active data is intentionally posted by you (posts, comments); passive data is collected quietly behind the scenes (trackers, telemetry)' },
            { id: 'B', text: 'Active means wired Ethernet; passive means Wi-Fi' },
            { id: 'C', text: 'Active means HTTPS; passive means HTTP' },
            { id: 'D', text: 'There is no difference' },
          ],
          correctOptionId: 'A',
          explanation: 'Managing both requires mindful sharing (active) and browser/permission controls (passive).',
          whyItMatters: 'Addressing both halves builds holistic privacy.',
        },
        {
          id: 'df-q5',
          question: 'If a photo posted publicly online includes sensitive badges, house numbers, or embedded EXIF GPS tags, what risk does it pose?',
          topic: 'Metadata Leakage',
          options: [
            { id: 'A', text: 'Unintentional disclosure of physical locations, workplace details, or ID card numbers' },
            { id: 'B', text: 'Slow CSS transitions' },
            { id: 'C', text: 'Broken TLS certificates' },
            { id: 'D', text: 'Stronger password entropy' },
          ],
          correctOptionId: 'A',
          explanation: 'Visual backgrounds and embedded image metadata often leak sensitive physical details accidentally.',
          whyItMatters: 'Review backgrounds and strip metadata before public posting.',
        },
      ],
      relatedTools: [
        {
          title: 'Cyber Hygiene Checklist',
          href: '/tools/cyber-hygiene',
          description: 'Review privacy, browser, and account permissions.',
        },
      ],
      relatedTopics: [
        { title: 'Practical Browser Hardening', href: '/blog/practical-browser-hardening' },
      ],
    },
    {
      lessonId: 'password-and-passkey-security',
      lessonSlug: 'password-and-passkey-security',
      pathId: 'digital-privacy-and-personal-security',
      order: 2,
      title: 'Password and Passkey Security',
      estimatedMinutes: 30,
      summary:
        'Understand why length and randomness beat clever character tricks—and how FIDO2 Passkeys eliminate shared password secrets altogether.',
      learningObjectives: [
        'Explain why long random passphrases/passwords defeat brute-force attacks while predictable l33t substitutions fail.',
        'Use a password manager to maintain 100% unique credentials across every site.',
        'Describe how cryptographic Passkeys (WebAuthn/FIDO2) prevent both database password leaks and phishing.',
      ],
      theoryParagraphs: [
        'For decades, users were told to invent short complex passwords like `P@ssw0rd1!`—hard for humans to type yet trivial for modern cracking rigs running rule engines (`@ -> a`, `0 -> o`, `1 -> i`). What actually resists guessing is **length and unpredictability (entropy)**: a 16–20 character cryptographically random password or a 4–5 word random passphrase yields an astronomical search space.',
        'Even the strongest password fails if reused on two websites, because attackers take leaked dumps from one small site and automatically replay them elsewhere (credential stuffing). Using a trusted password manager lets you remember just ONE strong master passphrase while generating unique random credentials for hundreds of sites.',
        'The modern leap forward beyond passwords is **Passkeys (FIDO2 / WebAuthn)**. Instead of sending a shared text secret to a website, your phone or laptop signs a challenge locally using a private cryptographic key unlocked by biometrics/PIN, while the server stores only your public key. Because private keys never leave your device and are bound strictly to the true domain origin, passkeys cannot be stolen in server database leaks or phished on lookalike sites.',
      ],
      importantConcepts: [
        {
          title: 'Length & Randomness Over Predictable Rules',
          description:
            'Adding length increases brute-force complexity exponentially; simple l33t swaps or repeated characters (`aaaa...`) collapse effective resistance.',
          tag: 'Entropy',
        },
        {
          title: 'Strict Uniqueness via Vaults',
          description:
            'Every account must have its own unique password so one breach never compromises your email, banking, or cloud storage.',
          tag: 'Zero Reuse',
        },
        {
          title: 'Passkeys (Public-Key Cryptography)',
          description:
            'Device-held private keys + server-held public keys + strict domain origin binding eliminate shared-secret leaks and phishing.',
          tag: 'Future Standard',
        },
      ],
      practicalExamples: [
        {
          title: 'Comparing `Tr0ub4dor&3` vs 4-Word Random Passphrase',
          detail:
            'Rule-based mutations are tested immediately by modern GPU cracking wordlists, whereas independent random words or 20-character vault secrets expand search spaces massively.',
          defensiveTakeaway:
            'Let a password generator handle random logins; save high-entropy random passphrases for master vaults.',
        },
        {
          title: 'Enabling Passkeys on Supported Accounts',
          detail:
            'Turning on Passkey sign-in inside email, GitHub, and payment accounts while keeping recovery codes safely backed up.',
          defensiveTakeaway:
            'Passkeys combine faster sign-in with built-in domain phishing immunity.',
        },
      ],
      fictionalScenario: {
        title: 'The Leaked Forum Password Check',
        context:
          'In a fictional scenario, an old hobby forum suffers a breach and notifies members to change reused passwords.',
        whatHappened:
          'Because Omar had switched to a password manager two years earlier, his leaked forum password was a unique random string used nowhere else.',
        resolution:
          'He deletes his old forum account, verifies zero other services share that credential, and turns on passkey authentication for his primary email.',
      },
      defensivePractices: [
        'Use a reputable password manager so every website gets a unique, random 16+ character credential.',
        'Upgrade high-value accounts (email, cloud, developer tools, banks) to Passkeys wherever supported.',
        'Choose a memorable 4–6 random word Diceware-style passphrase for your password vault master secret.',
      ],
      keyTakeaways: [
        'Never reuse passwords across websites—uniqueness contains breaches.',
        'Long random passwords and passphrases beat clever substitutions every time.',
        'Passkeys remove shared passwords entirely, neutralizing server password dumps and phishing domains.',
      ],
      knowledgeCheck: [
        {
          id: 'pp-q1',
          question: 'Why do attackers crack predictable passwords like `P@ssw0rd2026!` quickly despite uppercase, digits, and symbols?',
          topic: 'Rule Attacks',
          options: [
            { id: 'A', text: 'Automated cracking tools apply dictionary + leetspeak + year-suffix mutation rules automatically' },
            { id: 'B', text: 'Capital letters lower entropy mathematically' },
            { id: 'C', text: 'Keyboards transmit passwords in DNS' },
            { id: 'D', text: 'Symbols are ignored by TLS' },
          ],
          correctOptionId: 'A',
          explanation: 'Wordlist mutation engines test `@ -> a`, `0 -> o`, and trailing numbers/years within seconds.',
          whyItMatters: 'True unpredictability requires random generation rather than predictable human substitutions.',
        },
        {
          id: 'pp-q2',
          question: 'Why is even a 25-character random password dangerous if used on multiple websites?',
          topic: 'Password Reuse',
          options: [
            { id: 'A', text: 'If one minor website gets breached or exposes hashes, attackers test that exact credential on your email and bank' },
            { id: 'B', text: 'Long passwords disable HTTPS' },
            { id: 'C', text: 'Browsers cannot auto-fill 25 characters' },
            { id: 'D', text: 'Salts stop working after 20 characters' },
          ],
          correctOptionId: 'A',
          explanation: 'Password reuse turns one weak site’s breach into a cross-account takeover.',
          whyItMatters: 'Unique passwords per service isolate breaches immediately.',
        },
        {
          id: 'pp-q3',
          question: 'How do Passkeys protect you if a server database is stolen?',
          topic: 'Passkeys',
          options: [
            { id: 'A', text: 'The server stores only a mathematical public key; your private signing key never leaves your device' },
            { id: 'B', text: 'Passkeys convert databases to PNG images' },
            { id: 'C', text: 'Passkeys send your biometrics to the server database' },
            { id: 'D', text: 'Passkeys delete cookies after 1 second' },
          ],
          correctOptionId: 'A',
          explanation: 'Public keys cannot be used to impersonate you without your private key stored safely on your hardware.',
          whyItMatters: 'Even a full server database leak does not hand attackers reusable login secrets.',
        },
        {
          id: 'pp-q4',
          question: 'Why are passkeys resistant to lookalike phishing domains?',
          topic: 'Origin Binding',
          options: [
            { id: 'A', text: 'Your browser/OS verifies the true website origin cryptographically and will not respond to a spoofed domain' },
            { id: 'B', text: 'Passkeys block all emails' },
            { id: 'C', text: 'Passkeys disable DNS' },
            { id: 'D', text: 'Passkeys expire every 30 seconds like SMS' },
          ],
          correctOptionId: 'A',
          explanation: 'WebAuthn binds credentials strictly to the registered domain origin.',
          whyItMatters: 'Stops automated credential-harvesting proxy sites.',
        },
        {
          id: 'pp-q5',
          question: 'What happens to mathematical cracking resistance if someone repeats the exact same character 16 times (`aaaaaaaaaaaaaaaa`)?',
          topic: 'Repetition Weakness',
          options: [
            { id: 'A', text: 'Effective unpredictability collapses—trivial pattern masks crack repetitive strings instantly regardless of length' },
            { id: 'B', text: 'It reaches 100+ bits of practical security' },
            { id: 'C', text: 'It becomes stronger than a passkey' },
            { id: 'D', text: 'It automatically hashes with Argon2' },
          ],
          correctOptionId: 'A',
          explanation: 'Naive length formulas assume independent uniform randomness; repeated identical characters offer virtually zero real-world resistance.',
          whyItMatters: 'Real security requires genuine character unpredictability across the password.',
        },
      ],
      relatedTools: [
        {
          title: 'Password Strength Educator',
          href: '/tools/password-strength',
          description: 'Test entropy, pattern penalties, and repetition flaws locally.',
        },
        {
          title: 'Password Generator',
          href: '/tools/password-generator',
          description: 'Create cryptographically random passwords and passphrases.',
        },
        {
          title: 'Password Reuse Risk Checker',
          href: '/tools/password-reuse',
          description: 'Model how credential reuse amplifies breach fallout.',
        },
      ],
      relatedTopics: [
        { title: 'Passkeys vs Passwords Guide', href: '/blog/passkeys-vs-passwords-guide' },
      ],
    },
    {
      lessonId: 'two-factor-authentication',
      lessonSlug: 'two-factor-authentication',
      pathId: 'digital-privacy-and-personal-security',
      order: 3,
      title: 'Two-Factor Authentication',
      estimatedMinutes: 30,
      summary:
        'Rank Two-Factor Authentication methods from weakest to strongest, defend against MFA fatigue prompts, and manage backup recovery safely.',
      learningObjectives: [
        'Compare SMS OTPs, TOTP authenticator apps, push-notification prompts, and FIDO2 hardware keys.',
        'Explain "MFA Fatigue" (prompt bombing) attacks and why number-matching defends against them.',
        'Maintain safe offline backup methods so upgrading MFA never locks you out.',
      ],
      theoryParagraphs: [
        'Two-Factor Authentication (2FA / MFA) stops automated password theft cold by requiring a second independent proof beyond your password. However, not all 2FA factors offer equal security!',
        'SMS text codes are far better than having no 2FA at all, yet SMS travels over telecom networks vulnerable to SIM swapping (convincing a mobile carrier to transfer your phone number to an attacker’s SIM) and SS7 interception. Time-based One-Time Password (TOTP) authenticator apps generate 6-digit codes locally using a shared secret seed tied to your device—immune to SIM swapping, though still phishable if typed onto a lookalike website.',
        'At the top sits **FIDO2 hardware security keys and Passkeys**, which validate the exact domain origin cryptographically. Meanwhile, if you use push-based mobile approvals, beware of **MFA Fatigue (prompt bombing)**: attackers who already obtained your password flood your phone with repeated "Approve Sign-In?" notifications late at night hoping you tap Yes just to make them stop. NEVER approve an unexpected MFA prompt—change your password immediately instead.',
      ],
      importantConcepts: [
        {
          title: '2FA Hierarchy (Best to Baseline)',
          description:
            'Hardware Security Keys / Passkeys (Phishing-Resistant) > TOTP Authenticator Apps & Number-Matched Push > SMS OTPs > No 2FA.',
          tag: 'Comparison',
        },
        {
          title: 'SIM Swapping Risk',
          description:
            'Attackers impersonate you to a mobile carrier to hijack your phone number and receive your SMS codes—blocked by moving critical accounts to authenticator apps/keys.',
          tag: 'Telecom Vector',
        },
        {
          title: 'MFA Fatigue Defense',
          description:
            'Unexpected "Approve login?" notifications mean someone ALREADY entered your password—always deny unknown prompts and reset that password.',
          tag: 'Alert Reflex',
        },
      ],
      practicalExamples: [
        {
          title: 'Upgrading Email & Banking Off SMS',
          detail:
            'Switching primary email, password vault, and financial logins from SMS OTP to an authenticator app or hardware key.',
          defensiveTakeaway:
            'Even if your phone number is ported or lost, your core accounts stay locked.',
        },
        {
          title: 'Responding to Unsolicited Login Pushes',
          detail:
            'Seeing an unexpected login approval prompt at 2:00 AM, tapping "Deny / Not Me", and changing the account’s password immediately.',
          defensiveTakeaway:
            'An unrequested MFA prompt is proof your password was leaked or guessed.',
        },
      ],
      fictionalScenario: {
        title: 'The Midnight MFA Push Flood',
        context:
          'In a fictional scenario, Sam wakes up to six consecutive "Approve sign-in from unknown device?" notifications on his authenticator app.',
        whatHappened:
          'Recognizing an MFA fatigue attack, Sam taps "Deny", refuses to enter any approval number, logs into the portal via his saved bookmark, and changes the password to a new unique 20-character credential.',
        resolution:
          'The attacker is locked out completely, and Sam removes an old third-party integration that had reused that password.',
      },
      defensivePractices: [
        'Use FIDO2 hardware keys/passkeys or TOTP authenticator apps rather than SMS on primary email, vault, and financial accounts.',
        'Never approve an unexpected MFA push or read an OTP code aloud to anyone calling you.',
        'Add a carrier account PIN / port-out lock with your mobile telecom provider.',
        'Print or safely back up one-time MFA recovery codes offline.',
      ],
      keyTakeaways: [
        'Any 2FA beats single-factor passwords, and app/hardware 2FA beats SMS against SIM swapping.',
        'Unexpected MFA prompts indicate an active login attempt using your password—deny and change that password immediately.',
        'Phishing-resistant hardware keys/passkeys stop real-time credential-relay proxies.',
      ],
      knowledgeCheck: [
        {
          id: 'mfa-q1',
          question: 'Which 2FA method offers the highest resistance against BOTH SIM swapping and phishing websites?',
          topic: 'Factor Strength',
          options: [
            { id: 'A', text: 'FIDO2 hardware security keys or origin-bound Passkeys' },
            { id: 'B', text: 'SMS text codes' },
            { id: 'C', text: 'Voice call codes' },
            { id: 'D', text: 'Security questions' },
          ],
          correctOptionId: 'A',
          explanation: 'FIDO2 keys/passkeys require physical possession and cryptographically verify the legitimate domain origin.',
          whyItMatters: 'Eliminates telecom SIM-swap risks and spoofed login traps simultaneously.',
        },
        {
          id: 'mfa-q2',
          question: 'What does an unsolicited "Approve Login?" MFA notification on your phone usually mean?',
          topic: 'MFA Fatigue',
          options: [
            { id: 'A', text: 'Someone has already entered your valid username and password and is trying to get past your second factor' },
            { id: 'B', text: 'Your phone battery needs charging' },
            { id: 'C', text: 'An automated backup succeeded' },
            { id: 'D', text: 'You should tap Approve to silence it' },
          ],
          correctOptionId: 'A',
          explanation: 'MFA challenges typically fire only after the first factor (password) matches—so unexpected prompts signal compromised credentials.',
          whyItMatters: 'Always tap Deny and rotate that password immediately.',
        },
        {
          id: 'mfa-q3',
          question: 'Why is an authenticator app (TOTP) generally safer than SMS text messages for 2FA?',
          topic: 'SIM Swapping',
          options: [
            { id: 'A', text: 'TOTP secrets live locally in the app rather than traveling over telecom SMS routing vulnerable to SIM swaps' },
            { id: 'B', text: 'TOTP codes are 200 characters long' },
            { id: 'C', text: 'SMS deletes cookies' },
            { id: 'D', text: 'TOTP disables HTTPS' },
          ],
          correctOptionId: 'A',
          explanation: 'Even if an attacker hijacks your phone number via carrier social engineering, they do not receive your local TOTP app seed.',
          whyItMatters: 'Moving high-value accounts off SMS closes telecom takeover paths.',
        },
        {
          id: 'mfa-q4',
          question: 'How does "Number Matching" improve push-notification 2FA?',
          topic: 'Number Matching',
          options: [
            { id: 'A', text: 'It forces you to read a code shown on the active login screen and type/pick it in the app, stopping blind accidental approvals' },
            { id: 'B', text: 'It shares your phone number publicly' },
            { id: 'C', text: 'It skips password checks' },
            { id: 'D', text: 'It disables account lockouts' },
          ],
          correctOptionId: 'A',
          explanation: 'Number matching prevents fatigued users from accidentally approving an attacker’s prompt with a single reflex tap.',
          whyItMatters: 'Requires deliberate presence at the login screen.',
        },
        {
          id: 'mfa-q5',
          question: 'Why should you register a backup hardware key or securely store offline recovery codes when enabling strict 2FA?',
          topic: 'Recovery Continuity',
          options: [
            { id: 'A', text: 'So losing or breaking your primary phone or security key does not lock you out permanently' },
            { id: 'B', text: 'To share access with strangers' },
            { id: 'C', text: 'Because recovery codes speed up CPU performance' },
            { id: 'D', text: 'To disable encryption' },
          ],
          correctOptionId: 'A',
          explanation: 'Redundant second factors and safe offline recovery codes balance strong security with reliable owner access.',
          whyItMatters: 'Prevents avoidable self-lockouts.',
        },
      ],
      relatedTools: [
        {
          title: 'Cyber Hygiene Checklist',
          href: '/tools/cyber-hygiene',
          description: 'Audit MFA protection across your top accounts.',
        },
      ],
      relatedTopics: [
        { title: 'Multi-Factor Authentication Guide', href: '/blog/multi-factor-authentication' },
        { title: 'Passkeys vs Passwords Guide', href: '/blog/passkeys-vs-passwords-guide' },
      ],
    },
    {
      lessonId: 'identity-theft-prevention',
      lessonSlug: 'identity-theft-prevention',
      pathId: 'digital-privacy-and-personal-security',
      order: 4,
      title: 'Identity Theft Prevention',
      estimatedMinutes: 30,
      summary:
        'Guard against financial and digital identity theft: credit freezes, SIM port-out locks, document protection, and rapid breach response.',
      learningObjectives: [
        'Understand how stolen PII (government IDs, birthdates, leaked forms) enables synthetic and account-takeover identity theft.',
        'Apply preventative identity locks including credit freezes, mobile carrier PINs, and bank alerts.',
        'Follow an immediate response checklist if personal documents or primary accounts are exposed.',
      ],
      theoryParagraphs: [
        'Identity theft happens when unauthorized actors acquire enough of your Personally Identifiable Information (PII)—such as full legal name, government/tax ID, birthdate, address, or banking credentials—to open credit lines, hijack phone numbers, file fraudulent claims, or take over financial accounts in your name.',
        'Because huge data breaches have already exposed basic identifiers for billions of people worldwide, passive secrecy alone is insufficient. Modern identity defense relies on **proactive locks**: placing security freezes at credit bureaus (where available in your jurisdiction) so no new loan or credit card can be opened using leaked IDs, setting a dedicated carrier SIM-lock/port-out PIN with your mobile provider, and enabling instant real-time SMS/app push alerts on every bank card charge.',
        'If identity documents or an account are compromised, speed limits fallout: change primary email & bank passwords immediately from a clean device, revoke unknown active sessions, notify your bank’s official fraud line, lock/replace affected cards, and document all dates and case numbers for national cybercrime reporting portals.',
      ],
      importantConcepts: [
        {
          title: 'Credit / Financial Freezes',
          description:
            'Restricting credit bureaus from releasing your file to new lenders without explicit temporary unfreeze approval blocks unauthorized new-account credit.',
          tag: 'Proactive Lock',
        },
        {
          title: 'Mobile Carrier Port-Out PIN',
          description:
            'A secret telecom account PIN blocking attackers from porting your mobile number onto their SIM card.',
          tag: 'Telecom Defense',
        },
        {
          title: 'Transaction & Login Alerts',
          description:
            'Real-time push alerts on every $1+ card charge and unfamiliar sign-in turn slow monthly bill discovery into instant detection.',
          tag: 'Early Detection',
        },
      ],
      practicalExamples: [
        {
          title: 'Enabling Instant Card Alerts',
          detail:
            'Setting your bank app’s transaction alert threshold to the lowest possible amount (e.g., $1 / ₹1) for card-not-present online charges.',
          defensiveTakeaway:
            'Attackers often test stolen cards with tiny $1 charges first—instant alerts catch them immediately.',
        },
        {
          title: 'Protecting Physical Mail & Disposed Paperwork',
          detail:
            'Shredding old bank statements, medical letters, and pre-approved credit offers before recycling.',
          defensiveTakeaway:
            'Offline document hygiene remains part of complete identity protection.',
        },
      ],
      fictionalScenario: {
        title: 'The Unexpected "New SIM Activated" Alert',
        context:
          'In a fictional scenario, Elena suddenly loses mobile signal in the middle of the afternoon and gets a carrier email thanking her for requesting a number transfer.',
        whatHappened:
          'Recognizing urgent SIM-swap warning signs, she borrows a trusted phone immediately, calls her carrier’s official fraud desk, freezes her bank cards via her banking app on Wi-Fi, and verifies primary email sessions.',
        resolution:
          'The carrier halts the fraudulent transfer within minutes, adds a strict in-person ID + PIN port lock, and zero financial loss occurs.',
      },
      defensivePractices: [
        'Place security freezes with credit bureaus where supported and enable bank fraud/transaction alerts.',
        'Set a unique carrier account PIN / Number Lock to block unauthorized SIM swaps.',
        'Never send photos of passports, driver’s licenses, or tax IDs over unverified email/chat requests.',
        'Review bank and card statements regularly alongside annual credit reports.',
      ],
      keyTakeaways: [
        'Proactive locks (credit freezes, carrier PINs, bank alerts) stop leaked PII from turning into financial theft.',
        'Sudden unexpected mobile network loss ("No Service") alongside carrier transfer emails signals possible SIM swapping.',
        'Immediate action across carrier, primary email, and bank limits damage rapidly.',
      ],
      knowledgeCheck: [
        {
          id: 'id-q1',
          question: 'What is the main protective effect of placing a credit freeze (security freeze) with credit reporting agencies?',
          topic: 'Credit Freeze',
          options: [
            { id: 'A', text: 'It blocks new lenders from checking your credit file to open fraudulent loans or cards in your name even if your ID leaked' },
            { id: 'B', text: 'It disables existing debit cards permanently' },
            { id: 'C', text: 'It lowers electricity bills' },
            { id: 'D', text: 'It removes the need for MFA on email' },
          ],
          correctOptionId: 'A',
          explanation: 'Lenders usually refuse to open new credit lines when a credit report is frozen.',
          whyItMatters: 'Stops stolen government IDs and birthdates from turning into unauthorized debt.',
        },
        {
          id: 'id-q2',
          question: 'If your smartphone unexpectedly drops to "SOS / No Service" while others nearby have full signal, alongside a carrier email about a SIM change you did not request, what might be happening?',
          topic: 'SIM Swapping',
          options: [
            { id: 'A', text: 'A SIM-swap takeover—contact your carrier’s fraud line immediately and secure bank/email accounts' },
            { id: 'B', text: 'Routine browser cookie clearing' },
            { id: 'C', text: 'Normal HTTPS rotation' },
            { id: 'D', text: 'Automatic OS patching' },
          ],
          correctOptionId: 'A',
          explanation: 'When an attacker ports your line to their SIM, your legitimate SIM disconnects from the cellular network.',
          whyItMatters: 'Fast action cuts off the attacker before they abuse SMS recovery.',
        },
        {
          id: 'id-q3',
          question: 'Why do security guides advise setting bank transaction alert thresholds as low as possible (e.g., every $1+ charge)?',
          topic: 'Fraud Detection',
          options: [
            { id: 'A', text: 'Card fraudsters frequently run tiny $1 test charges before attempting large purchases; instant alerts catch tests early' },
            { id: 'B', text: 'It lowers international exchange rates' },
            { id: 'C', text: 'It eliminates credit card numbers' },
            { id: 'D', text: 'It improves Wi-Fi speed' },
          ],
          correctOptionId: 'A',
          explanation: 'Early alerts let you freeze the card before major unauthorized transactions clear.',
          whyItMatters: 'Seconds matter during card compromise.',
        },
        {
          id: 'id-q4',
          question: 'Which action helps protect your mobile number against unauthorized porting?',
          topic: 'Carrier Security',
          options: [
            { id: 'A', text: 'Enabling a carrier Port-Out Lock / Number Lock and a unique telecom PIN not reused anywhere else' },
            { id: 'B', text: 'Sharing your phone number in public bios' },
            { id: 'C', text: 'Using your birthdate as your voicemail PIN' },
            { id: 'D', text: 'Disabling phone screen locks' },
          ],
          correctOptionId: 'A',
          explanation: 'Number locks and unique carrier PINs create extra authorization friction against social-engineered carrier swaps.',
          whyItMatters: 'Protects telecom identity.',
        },
        {
          id: 'id-q5',
          question: 'When reporting suspected identity or financial scam fallout, why should you keep exact timestamps, URLs, and case reference numbers?',
          topic: 'Incident Response',
          options: [
            { id: 'A', text: 'Banks, card disputes, and official cybercrime portals rely on accurate records and timelines to trace and resolve claims' },
            { id: 'B', text: 'It changes DNS records automatically' },
            { id: 'C', text: 'It generates new passkeys' },
            { id: 'D', text: 'It increases CPU speed' },
          ],
          correctOptionId: 'A',
          explanation: 'Preserved evidence strengthens bank fraud claims and law-enforcement reports.',
          whyItMatters: 'Calm documentation supports rapid recovery.',
        },
      ],
      relatedTools: [
        {
          title: 'Account Takeover Scam Guide',
          href: '/scam-awareness/types/account-takeover',
          description: 'See signs and defense steps for account takeover attempts.',
        },
      ],
      relatedTopics: [
        { title: 'What To Do If Scammed', href: '/scam-awareness/response' },
      ],
    },
    {
      lessonId: 'personal-data-protection',
      lessonSlug: 'personal-data-protection',
      pathId: 'digital-privacy-and-personal-security',
      order: 5,
      title: 'Personal Data Protection',
      estimatedMinutes: 30,
      summary:
        'Safeguard sensitive files on laptops, phones, cloud drives, and external backups using device encryption, scoped sharing links, and clean 3-2-1 resilience.',
      learningObjectives: [
        'Configure device lockouts and full-disk encryption (BitLocker, FileVault, mobile device encryption).',
        'Audit cloud storage sharing permissions so private documents never stay open to "Anyone with the link."',
        'Verify reliable 3-2-1 backups and safe device disposal / wiping procedures.',
      ],
      theoryParagraphs: [
        'Protecting personal data means making sure your documents, photos, and tax files remain confidential against unauthorized access AND recoverable against hardware failure or ransomware. On laptops and smartphones, **full-disk encryption** paired with a strong screen lock PIN/passphrase ensures that a lost or stolen device exposes unreadable scrambled storage rather than open personal files.',
        'Cloud drives add collaborative convenience alongside a subtle risk: oversharing. Sharing a folder with "Anyone with the link" can leave private resumes, ID scans, or budgets indexed or forwarded unintentionally. Periodic sharing audits—and setting link expiration dates where supported—keep shared folders tightly scoped.',
        'Finally, remember data lifecycle hygiene: maintain a tested 3-2-1 backup routine with an encrypted offline backup drive stored disconnected from daily browsing, and perform an official factory reset / cryptographic wipe before selling, donating, or recycling any old smartphone, computer, or USB drive.',
      ],
      importantConcepts: [
        {
          title: 'Device Encryption & Screen Lockout',
          description:
            'BitLocker (Windows), FileVault (macOS), LUKS (Linux), and modern Android/iOS hardware encryption lock storage behind your device PIN/passcode.',
          tag: 'At-Rest Security',
        },
        {
          title: 'Cloud Sharing Link Hygiene',
          description:
            'Invite specific verified email accounts instead of leaving sensitive cloud files open to "Anyone with the link."',
          tag: 'Cloud Privacy',
        },
        {
          title: 'Secure Wipe Before Device Disposal',
          description:
            'Signing out of accounts, disabling Find-My activation locks appropriately for legitimate transfers, and running full encrypted factory resets wipes residual personal data.',
          tag: 'Lifecycle',
        },
      ],
      practicalExamples: [
        {
          title: 'Auditing Cloud Drive Links',
          detail:
            'Reviewing "Shared by me" inside your cloud drive and revoking public link sharing on old project folders or scanned tax PDFs.',
          defensiveTakeaway:
            'Temporary sharing links should be closed once collaboration ends.',
        },
        {
          title: 'Testing Offline Backups',
          detail:
            'Restoring one sample folder from your encrypted external backup SSD quarterly confirms the backup actually works before an emergency hits.',
          defensiveTakeaway:
            'An untested backup is an unverified assumption.',
        },
      ],
      fictionalScenario: {
        title: 'Selling an Old Laptop Responsibly',
        context:
          'In a fictional scenario, a student upgrades laptops and plans to sell their previous machine locally.',
        whatHappened:
          'Instead of merely dragging "Documents" to the Trash/Recycle Bin—which leaves recoverable file fragments and saved browser sessions on disk—they verify their offline backup, sign out of all cloud accounts, and perform a full OS clean erase/reinstall with disk encryption enabled.',
        resolution:
          'The buyer gets a fresh machine, and zero personal photos, browser cookies, or saved files remain recoverable.',
      },
      defensivePractices: [
        'Verify full-disk encryption and strong device lock PINs/passcodes are active on every phone and computer.',
        'Prefer specific-person cloud sharing over "Anyone with the link" and remove expired links quarterly.',
        'Keep an encrypted offline backup disconnected from everyday browsing to survive ransomware or SSD failure.',
        'Perform a full factory reset / encrypted wipe before selling, trading in, or recycling devices.',
      ],
      keyTakeaways: [
        'Encryption at rest + short screen lock timeouts defend against physical loss and theft.',
        'Cloud folders need explicit permission hygiene just like local disks.',
        'True data protection covers creation, active sharing, offline backup, and final secure wiping.',
      ],
      knowledgeCheck: [
        {
          id: 'pdp-q1',
          question: 'Why is simply dragging personal files to the Recycle Bin / Trash before selling a computer unsafe?',
          topic: 'Device Disposal',
          options: [
            { id: 'A', text: 'Deleted files and saved browser sessions often remain recoverable on disk unless properly reset/cryptographically wiped' },
            { id: 'B', text: 'Recycle Bins upload files publicly to DNS' },
            { id: 'C', text: 'Deleting files turns off the monitor' },
            { id: 'D', text: 'It weakens Wi-Fi encryption' },
          ],
          correctOptionId: 'A',
          explanation: 'Normal file deletion removes directory pointers rather than erasing underlying storage blocks or browser profiles.',
          whyItMatters: 'Always perform a proper full factory reset / wipe before transferring a device.',
        },
        {
          id: 'pdp-q2',
          question: 'When sharing sensitive personal documents in cloud storage with one colleague, which permission option is safest?',
          topic: 'Cloud Permissions',
          options: [
            { id: 'A', text: '"Anyone on the internet with the link can edit"' },
            { id: 'B', text: 'Restricted sharing explicitly granting access only to that verified colleague’s account (with view/download scope as needed)' },
            { id: 'C', text: 'Posting the open URL publicly on social media' },
            { id: 'D', text: 'Saving your cloud password inside the filename' },
          ],
          correctOptionId: 'B',
          explanation: 'Named-user sharing ensures forwarded links cannot be opened by unauthorized third parties.',
          whyItMatters: 'Enforces Least Privilege on cloud documents.',
        },
        {
          id: 'pdp-q3',
          question: 'What does full-disk encryption (such as FileVault or BitLocker) protect against?',
          topic: 'Encryption at Rest',
          options: [
            { id: 'A', text: 'Someone removing the drive from a lost or stolen computer to read files offline without your unlock key/PIN' },
            { id: 'B', text: 'Clicking a phishing link while logged in' },
            { id: 'C', text: 'Weak passwords reused across websites' },
            { id: 'D', text: 'Spam emails' },
          ],
          correctOptionId: 'A',
          explanation: 'Full-disk encryption scrambles data at rest on the storage hardware.',
          whyItMatters: 'Protects confidential files even when physical hardware is lost.',
        },
        {
          id: 'pdp-q4',
          question: 'Why should you periodically test restoring a file from your offline backup?',
          topic: 'Backup Reliability',
          options: [
            { id: 'A', text: 'To confirm the backup is complete, readable, and decryption passwords work before a real emergency occurs' },
            { id: 'B', text: 'To delete the cloud copy automatically' },
            { id: 'C', text: 'To turn off MFA' },
            { id: 'D', text: 'Because backups expire after 10 minutes' },
          ],
          correctOptionId: 'A',
          explanation: 'Silent backup failures or forgotten backup encryption passwords are only caught when restoration is tested.',
          whyItMatters: 'Verified recovery turns backups into real resilience.',
        },
        {
          id: 'pdp-q5',
          question: 'Why is using a 4-digit "1234" screen unlock PIN risky even if disk encryption is turned on?',
          topic: 'Lockout Strength',
          options: [
            { id: 'A', text: 'Shoulder-surfers or simple guessing can unlock the phone directly, exposing open authenticated apps and email' },
            { id: 'B', text: '4-digit PINs break HTTPS certificates' },
            { id: 'C', text: 'Operating systems reject 4 digits over Wi-Fi' },
            { id: 'D', text: 'It slows down battery charging' },
          ],
          correctOptionId: 'A',
          explanation: 'An easily guessed or shoulder-surfed PIN lets anyone who picks up your unlocked phone access banking, email, and MFA apps.',
          whyItMatters: 'Use a longer non-trivial passcode (6+ random digits or alphanumeric) + biometrics.',
        },
      ],
      relatedTools: [
        {
          title: 'Cyber Hygiene Checklist',
          href: '/tools/cyber-hygiene',
          description: 'Review your full personal data protection checklist.',
        },
        {
          title: 'Password Strength Educator',
          href: '/tools/password-strength',
          description: 'Check backup encryption passphrase strength locally.',
        },
      ],
      relatedTopics: [
        { title: 'Cybersecurity Fundamentals Path', href: '/learning-paths/cybersecurity-fundamentals' },
        { title: 'Cyber Safety Foundation Hub', href: '/cyber-safety' },
      ],
    },
  ],
};
