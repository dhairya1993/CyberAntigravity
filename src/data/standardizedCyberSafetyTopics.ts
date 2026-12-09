import type { SafetyTopicDetail } from '@/types';

/**
 * 12 Standardized Cyber Safety Topics (Stage 4 Content Intelligence Expansion)
 * Each topic follows an 8-section educational structure with India-relevant response guidance
 * and non-accreditation / non-recovery-guarantee clarity.
 */
export const STANDARDIZED_CYBER_SAFETY_TOPICS: SafetyTopicDetail[] = [
  {
    id: 'phishing',
    letter: 'A',
    category: 'Deception & Social Engineering',
    title: 'Phishing Attacks',
    iconName: 'MailWarning',
    readTime: '6 min read',
    summary:
      'Phishing is a deceptive communication technique where attackers impersonate trusted banks, couriers, employers, or cloud services to harvest passwords, OTPs, payment details, or trigger unsafe downloads.',
    whatItIs:
      'Phishing is an attack in which criminals send fraudulent emails, SMS messages (smishing), chat links, or voice calls (vishing) disguised as legitimate institutions. Rather than breaking technical encryption directly, phishing persuades you to hand over credentials, verification codes, or remote device control willingly on spoofed portals.',
    howItWorks: [
      'Impersonation & Baiting: Attackers replicate official logos, email footers, and sender display names while using lookalike domains (e.g., support@portal-verify-example.invalid) or compromised accounts.',
      'Urgency Trigger: Messages manufacture a synthetic crisis—such as an account suspension, failed parcel delivery, KYC expiry, or suspicious transaction—designed to rush critical thinking.',
      'Credential or Token Harvest: Embedded links lead to replica login pages or Adversary-in-the-Middle (AiTM) proxies that capture usernames, passwords, and live OTP/session cookies.',
      'Follow-On Compromise: Stolen credentials are tested against email, cloud storage, and payment services or used to bypass password resets.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'SMS + Email Alert',
      scenario:
        'Rohan (fictional student) receives an SMS from a random +91-90000-00112 number: "Notice: Your CloudMail mailbox exceeded quota and will lock in 2 hours. Verify at hxxps://cloudmail-quota-fix[.]example/verify to retain access."',
      deceptionMechanism:
        'Uses a short countdown deadline paired with a non-official `.example` domain to pressure the recipient into typing primary email credentials before inspecting the URL root domain.',
    },
    warningSigns: [
      'Sender display name looks familiar, but the actual email domain after "@" uses extra words, hyphens, or swapped characters.',
      'Artificial deadlines demanding immediate action within 30 minutes to 24 hours.',
      'Generic greetings or unusual formatting paired with login links routing through URL shorteners.',
      'Requests to enter banking PINs, passwords, or multi-factor codes through a link sent inside a message.',
    ],
    howToPrevent: [
      'Open critical banking, government, and email accounts only via trusted bookmarks or official apps—never from links inside unexpected messages.',
      'Inspect the registered domain immediately to the left of the first single forward slash ("/") before trusting any webpage.',
      'Use a password manager: it only auto-fills credentials on the authentic stored domain, refusing to populate phishing clones.',
      'Upgrade primary email and financial logins from SMS OTPs to phishing-resistant passkeys (WebAuthn/FIDO2) or authenticator apps.',
    ],
    victimResponse: {
      immediateSteps: [
        'Close the suspicious page immediately and do not enter additional codes or card numbers.',
        'From a separate known-clean browser or device, change the compromised password immediately—prioritizing your primary email account first.',
        'Use "Sign out of all active sessions" in account security settings and remove unfamiliar recovery phone numbers, forwarding rules, or OAuth apps.',
        'If malware or a browser extension was downloaded, disconnect from the network and run an offline antivirus scan before signing back in.',
      ],
      indiaReporting: [
        'If banking credentials or money were exposed, dial the National Cyber Crime Helpline 1930 immediately and call your bank’s official customer fraud number to freeze cards/netbanking.',
        'Report phishing SMS, calls, or WhatsApp messages used to deceive users on Sanchar Saathi Chakshu (https://sancharsaathi.gov.in).',
        'Submit a formal complaint with screenshots, headers, sender IDs, and fraudulent URLs on the National Cyber Crime Reporting Portal (https://cybercrime.gov.in).',
      ],
      importantNotice:
        'Prompt reporting helps authorities and banks attempt account freezes and trace patterns, but filing a complaint does not guarantee financial recovery. Ignore callers or "recovery agents" claiming they can retrieve lost funds for a fee.',
    },
    safetyChecklist: [
      'Always verify the sender email address domain—not just the display name.',
      'Hover over or long-press links to preview destinations before tapping.',
      'Keep password autofill enabled in a password manager to detect domain mismatches automatically.',
      'Never submit an OTP or password after clicking an unsolicited link.',
    ],
    relatedResources: [
      {
        title: 'Phishing Detective Interactive Lab',
        href: '/scam-awareness/simulator',
        type: 'Tool',
        description: 'Inspect simulated emails and messages for hidden domain and social engineering clues.',
      },
      {
        title: 'URL Structure Explainer',
        href: '/tools/url-explainer',
        type: 'Tool',
        description: 'Dissect subdomains and root domains locally before trusting links.',
      },
      {
        title: 'Phishing Fundamentals Lesson',
        href: '/learning-paths/phishing-and-scam-awareness/phishing-fundamentals',
        type: 'Lesson',
        description: 'Structured lesson with fictional scenarios and a 5-question Knowledge Check.',
      },
      {
        title: 'What Is Phishing? (Deep-Dive Guide)',
        href: '/blog/what-is-phishing',
        type: 'Article',
      },
    ],
    coreConcepts: [
      {
        title: 'Spoofed Display Names vs. True Domain',
        description:
          'Mail clients often prominently display "Bank Security Alert" while hiding a throwaway domain like mailer@alert-verify.example.',
        keyTip: 'Always expand the sender header to verify the actual domain after "@".',
      },
      {
        title: 'Urgency & Fear Conditioning',
        description:
          'Synthetic emergencies (account lockouts, tax notices, missed parcels) bypass analytical verification.',
      },
    ],
    practicalActions: [
      'Practice navigating to banks and government portals strictly via verified bookmarks.',
      'Test your detection skills in CyberAntigravity’s Phishing Detective Lab before encountering real lures.',
      'Enable passkeys or authenticator-app MFA on primary email accounts.',
    ],
    commonMisconceptions: [
      'Misconception: "Phishing messages always have spelling mistakes." — Reality: Modern AI tools produce fluent, localized, grammatically accurate deceptive templates.',
    ],
  },
  {
    id: 'upi-qr-scams',
    legacyAnchorIds: ['digital-payments'],
    letter: 'B',
    category: 'Financial Protection',
    title: 'UPI and QR Code Scams',
    iconName: 'CreditCard',
    readTime: '6 min read',
    summary:
      'Instant payment rails make everyday commerce effortless, but scammers exploit misunderstandings around "Collect Requests", screen-sharing apps, and tampered QR codes to trick users into authorizing outgoing transfers.',
    whatItIs:
      'UPI and QR code scams occur when fraudsters manipulate users into entering their UPI PIN or approving payment requests under the false belief that they are receiving a refund, cashback, marketplace payment, or prize. Entering a UPI PIN only ever authorizes money leaving your account—never money arriving.',
    howItWorks: [
      'Fake Marketplace Buyer Pretext: A buyer offers instant advance payment on a classifieds portal and sends a UPI QR code or "Collect Request" disguised as a payout.',
      'Pin-to-Receive Deception: The fraudster claims, "Scan this QR code and enter your UPI PIN to verify your bank and accept ₹4,500."',
      'Tampered Physical Stickers ("Quishing"): Attackers paste counterfeit QR stickers over genuine merchant shop signs or parking kiosks so payments route to mule accounts or phishing links.',
      'Remote Screen-Share Hijacking: Fake helpline callers instruct victims to install screen-sharing apps while opening their UPI app, reading OTPs and card digits live.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'Classifieds Chat + UPI App',
      scenario:
        'Meera (fictional seller) lists a study desk online. A buyer quickly agrees without negotiating and sends a QR image on chat: "My corporate UPI sends funds when you scan and enter your PIN. Notice it says ₹12,000—approve it to collect."',
      deceptionMechanism:
        'Exploits confusion between receiving money and approving a "Pay / Collect" authorization prompt; entering the PIN immediately debits Meera’s own bank balance.',
    },
    warningSigns: [
      'Anyone claiming you must scan a QR code, click a payment link, or enter a UPI PIN to receive money or a refund.',
      'Collect requests appearing unexpectedly in your UPI app from unknown handles or "Cashback Desk" names.',
      'High-pressure buyers refusing cash or verified bank account details while insisting on immediate screen-sharing.',
      'Physical QR standees showing peeled edges or an overlaid paper sticker covering a printed merchant code.',
    ],
    howToPrevent: [
      'Remember the unbreakable rule: Receiving money in UPI requires zero QR scanning and zero UPI PIN entry.',
      'Carefully read the full UPI app screen and SMS text—check whether it reads "Pay to" or "Request from" and verify the exact payee name before entering your PIN.',
      'Keep daily UPI transaction limits conservative inside your banking app and disable international/unused card channels.',
      'Obtain bank or payment app customer support strictly inside the official app’s Help section—never from search engine ads.',
    ],
    victimResponse: {
      immediateSteps: [
        'End the phone call or chat immediately; uninstall any remote-access/screen-sharing app immediately and disconnect internet access if installed.',
        'Lock your UPI handle, debit cards, and netbanking through your bank’s official app or verified fraud helpline.',
        'Save crucial evidence right away: the 12-digit UTR / UPI Transaction Reference Number, exact date/time, amount, scammer UPI ID/VPA, phone numbers, and chat screenshots.',
      ],
      indiaReporting: [
        'Call the National Cyber Crime Helpline 1930 immediately (time-critical "golden hour") so CFCFRMS alerts both remitting and beneficiary banks to attempt freezing funds.',
        'Raise a formal dispute inside your UPI app / payment service provider (PSP) using the UTR number, and escalate via the bank’s official grievance desk or NPCI Dispute Redressal mechanisms (https://www.npci.org.in) if unresolved.',
        'File a detailed cybercrime complaint with transaction proofs and screenshots at https://cybercrime.gov.in and report scammer numbers on Sanchar Saathi Chakshu (https://sancharsaathi.gov.in).',
      ],
      importantNotice:
        'Immediate reporting to 1930 and your bank maximizes the chance of putting suspicious funds on hold, but recovery of lost money is never guaranteed. Beware of anyone promising guaranteed fund recovery in exchange for advance fees.',
    },
    safetyChecklist: [
      'Never enter your UPI PIN to receive money, refunds, or cashback.',
      'Verify the merchant display name after scanning any physical QR sticker.',
      'Reject unexpected "Collect Requests" from unverified handles.',
      'Bookmark your bank’s official customer care number—do not trust top search ads.',
    ],
    relatedResources: [
      {
        title: 'UPI and QR Code Scams Lesson',
        href: '/learning-paths/phishing-and-scam-awareness/upi-and-qr-scams',
        type: 'Lesson',
        description: 'Step-by-step defensive training and 5-question quiz in Learning Paths.',
      },
      {
        title: 'QR Code Scam Types Guide',
        href: '/scam-awareness/types/qr',
        type: 'Scam Guide',
        description: 'Warning signs and safe response playbook for quishing attacks.',
      },
      {
        title: 'Banking & Payment Fraud Guide',
        href: '/scam-awareness/types/banking-payment',
        type: 'Scam Guide',
      },
      {
        title: 'Official Scam Incident Response Hub',
        href: '/scam-awareness/response',
        type: 'Scam Guide',
      },
    ],
    coreConcepts: [
      {
        title: 'UPI PIN Authorization Mechanics',
        description:
          'A UPI PIN cryptographically authorizes debiting funds from your linked bank account; incoming transfers require only sharing your public UPI ID/VPA or bank account number.',
        keyTip: 'If an app asks for your PIN, money is always going OUT.',
      },
      {
        title: 'Quishing (Tampered QR Codes)',
        description:
          'QR codes encode plain URLs or UPI payment intents visually without human-readable inspection until scanned.',
      },
    ],
    practicalActions: [
      'Enable transaction alerts for every debit over ₹1 via SMS and app notifications.',
      'Set lower per-day UPI limits for everyday spending accounts.',
      'Audit connected UPI auto-pay mandates periodically.',
    ],
    commonMisconceptions: [
      'Misconception: "Scanning a QR code can only send my details—entering a PIN just verifies who I am." — Reality: Entering your PIN immediately authorizes outgoing payment.',
    ],
  },
  {
    id: 'fake-job-scams',
    letter: 'C',
    category: 'Employment & Scams',
    title: 'Fake Job and Recruitment Scams',
    iconName: 'Briefcase',
    readTime: '6 min read',
    summary:
      'Fraudulent recruiters target students and job seekers with promises of effortless remote work, high salaries, or instant placement—before demanding security deposits, task-scam prepayments, or sensitive identity documents.',
    whatItIs:
      'Fake job and recruitment scams impersonate HR departments of well-known corporations, staffing agencies, or freelance platforms. They exploit urgency around employment to steal upfront registration fees, run prepaid "task/review boosting" traps, launder funds as fake equipment drops, or harvest identity documents for fraud.',
    howItWorks: [
      'Too-Good-To-Be-True Outreach: Unsolicited messages arrive on messaging apps or job boards offering flexible data-entry, app-rating, or remote analyst roles at unrealistic pay.',
      'Instant Offer Without Real Vetting: "Interviews" occur purely over text chat or Telegram without video calls, technical assessment, or official company-domain emails.',
      'Fee Extraction or Task Traps: Candidates are asked to pay for "training kits," "background check deposits," or recharge small "merchant task wallets" with promised commissions.',
      'Escalation & Lockout: Initial tiny payouts build trust before victims are pushed into depositing larger sums that are subsequently frozen behind fabricated "tax/tier" fees.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'Messaging App Recruit Alert',
      scenario:
        'Arjun (fictional graduate) receives a message from "HR Desk — TechNova Recruitment" (`technova.hiring-desk@webmail-example.invalid`) offering ₹4,000/day for rating online products after paying a refundable ₹1,500 "onboarding merchant verification fee."',
      deceptionMechanism:
        'Impersonates an established company using a free webmail address and frames an upfront advance-fee demand as a "refundable onboarding deposit."',
    },
    warningSigns: [
      'Recruiters communicating strictly from free personal domains (@gmail.com, @outlook.com) or encrypted messaging apps rather than corporate domains.',
      'Requests to pay registration charges, visa processing advances, training deposits, or prepaid "task recharge" amounts.',
      'Job offers extended within minutes based on a simple form without live structured interviews.',
      'Requests for bank login credentials, Aadhaar/PAN scans, or UPI OTPs before signing a verified offer letter.',
    ],
    howToPrevent: [
      'Cross-verify every job opening directly on the company’s official careers webpage or verified LinkedIn corporate profile.',
      'Never pay money to apply for, interview for, or accept a legitimate employment offer.',
      'Verify the recruiter’s email domain carefully—corporate HR contacts originate from official organizational domains.',
      'Do not share sensitive national IDs or banking credentials until an offer is independently authenticated via corporate channels.',
    ],
    victimResponse: {
      immediateSteps: [
        'Stop sending money or completing any "task upgrades" immediately—even if the scammer claims one final deposit will unlock earlier funds.',
        'Cease communication, block the recruiter handles, and change passwords if you logged into an unfamiliar job portal.',
        'Notify your bank immediately if you transferred funds or shared bank/card details so accounts can be secured.',
      ],
      indiaReporting: [
        'If money was lost through UPI, cards, or bank transfers, call Helpline 1930 immediately and alert your bank’s fraud desk.',
        'Preserve chat exports, job offer PDFs, fake recruiter phone numbers, bank/UPI account details used by scammers, and UTR numbers.',
        'File a formal report at https://cybercrime.gov.in and report fraudulent recruitment phone numbers/WhatsApp IDs via Sanchar Saathi Chakshu (https://sancharsaathi.gov.in).',
      ],
      importantNotice:
        'No legitimate company charges job applicants fees for offers or commissions, and no recovery agent can guarantee retrieval of funds already transferred.',
    },
    safetyChecklist: [
      'Never pay registration, kit, or verification deposits for a job offer.',
      'Check recruiter email addresses against the employer’s official website domain.',
      'Reject "prepaid task" or review-clicking earning schemes on Telegram/WhatsApp.',
      'Only share tax/ID paperwork once hiring is confirmed via verified corporate systems.',
    ],
    relatedResources: [
      {
        title: 'Fake Job Scams Structured Lesson',
        href: '/learning-paths/phishing-and-scam-awareness/fake-job-scams',
        type: 'Lesson',
      },
      {
        title: 'Job & Recruitment Scams Guide',
        href: '/scam-awareness/types/job',
        type: 'Scam Guide',
      },
      {
        title: 'Common Online Scams Explained',
        href: '/blog/common-online-scams',
        type: 'Article',
      },
      {
        title: 'Scam Reporting & Response Hub',
        href: '/scam-awareness/response',
        type: 'Scam Guide',
      },
    ],
    coreConcepts: [
      {
        title: 'Advance-Fee Employment Fraud',
        description:
          'Legitimate employers fund onboarding expenses internally rather than collecting fees or equipment deposits from applicants.',
        keyTip: 'If you have to pay to work, it is a scam.',
      },
      {
        title: 'Task Scam Escalation',
        description:
          'Small initial payouts condition targets to trust fabricated account dashboards before demanding high deposits.',
      },
    ],
    practicalActions: [
      'Always verify recruiter identity through a company’s official careers portal.',
      'Share job scam red flags with peers entering university placement seasons.',
    ],
    commonMisconceptions: [
      'Misconception: "They sent an official-looking offer letter with a corporate seal, so it must be genuine." — Reality: Letterheads, logos, and signatures are trivially copied into PDFs.',
    ],
  },
  {
    id: 'online-shopping-safety',
    letter: 'D',
    category: 'E-Commerce Defense',
    title: 'Online Shopping Fraud',
    iconName: 'ShoppingCart',
    readTime: '6 min read',
    summary:
      'Fraudulent storefronts, social-media ad clones, and fake courier redelivery texts lure shoppers with steep discounts before stealing payments, shipping counterfeit items, or harvesting card credentials.',
    whatItIs:
      'Online shopping fraud uses fake e-commerce websites, deceptive marketplace listings, or forged delivery alerts to collect money for non-existent goods or capture payment card details. Scammers often use targeted social ads and newly registered domains during festive or clearance sales.',
    howItWorks: [
      'Clone Storefronts & Social Ads: Criminals copy photos from real brands and advertise 70–90% discounts on social feeds linking to newly registered websites.',
      'Upfront Prepaid Pressure: Checkout pages restrict buyers to UPI transfers, prepaid wallets, or card entry directly on unverified forms while disabling cash-on-delivery or buyer protection.',
      'Missing Goods or Courier Bait: Buyers receive fake tracking IDs or subsequent SMS alerts requesting small "customs/redelivery fees" to harvest full card numbers and CVVs.',
      'Disappearance: Within weeks, the clone store vanishes and re-launches under a fresh domain name.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'Social Media Ad + Storefront URL',
      scenario:
        'An online ad promotes flagship wireless headphones at 85% off on `clearance-audio-deals[.]example`, displaying a countdown timer ("Offer ends in 06:42") and accepting only direct UPI transfer with zero return address.',
      deceptionMechanism:
        'Pairs artificial scarcity countdowns with heavy discounting and removes buyer-protected checkout mechanisms.',
    },
    warningSigns: [
      'Unbelievable markdowns (75–90% off current market prices) on high-demand electronics or luxury goods.',
      'Missing physical company address, missing GST/business registration details, or copied generic policy pages.',
      'Pressure to complete transactions off-platform via WhatsApp links or direct peer-to-peer UPI handles.',
      'Newly created domain names with spelling substitutions (typosquatting) imitating established retailers.',
    ],
    howToPrevent: [
      'Inspect unfamiliar retail URLs using our URL Structure Explainer before entering card or personal details.',
      'Use payment methods with strong dispute/chargeback protections (credit cards or trusted marketplace escrow) rather than direct wire/P2P transfers.',
      'Search the store name independently alongside terms like "reviews" or "scam" before ordering.',
      'Do not click parcel redelivery links in unsolicited SMS messages—check order status only inside the merchant app you ordered from.',
    ],
    victimResponse: {
      immediateSteps: [
        'If card credentials were entered on a suspicious checkout form, block/freeze that debit or credit card immediately inside your banking app and request a replacement.',
        'Preserve order confirmation pages, merchant URLs, payment receipts, UTR/reference IDs, and chat logs.',
        'Dispute unauthorized or undelivered card transactions promptly through your card issuer’s chargeback/fraud team.',
      ],
      indiaReporting: [
        'For financial losses via UPI, netbanking, or cards, call Helpline 1930 immediately and inform your bank fraud cell.',
        'File a complaint on https://cybercrime.gov.in with merchant URLs, payment proofs, and advertiser handles.',
        'Consumer marketplace disputes involving registered domestic sellers can also be documented with evidence for official consumer/cyber channels.',
      ],
      importantNotice:
        'Prompt disputes with your card network and reporting to 1930 improve investigation records, though reimbursement depends on bank/card issuer policies and cannot be guaranteed.',
    },
    safetyChecklist: [
      'Verify business contact address, return policy, and domain spelling before checkout.',
      'Inspect suspicious retail URLs locally with a URL breakdown tool first.',
      'Use virtual cards or low-limit accounts when testing unfamiliar online stores.',
      'Avoid moving verified marketplace purchases onto external messaging apps.',
    ],
    relatedResources: [
      {
        title: 'Online Shopping Fraud Lesson',
        href: '/learning-paths/phishing-and-scam-awareness/online-shopping-fraud',
        type: 'Lesson',
      },
      {
        title: 'URL Structure Explainer',
        href: '/tools/url-explainer',
        type: 'Tool',
      },
      {
        title: 'Delivery & Parcel Scams Guide',
        href: '/scam-awareness/types/delivery',
        type: 'Scam Guide',
      },
      {
        title: 'Fake Website Warning Signs',
        href: '/blog/fake-website-warning-signs',
        type: 'Article',
      },
    ],
    coreConcepts: [
      {
        title: 'HTTPS Padlock Limitations',
        description:
          'A padlock icon only confirms encrypted transit between browser and server—even fraudulent stores obtain free SSL certificates.',
        keyTip: 'Encryption is not verification of business honesty.',
      },
      {
        title: 'Off-Platform Fee Evasion Trap',
        description:
          'Moving negotiations off official marketplaces voids escrow and buyer-dispute protections.',
      },
    ],
    practicalActions: [
      'Always type known retailer URLs directly or use saved bookmarks during sales events.',
      'Enable instant SMS/email spending alerts on all payment cards.',
    ],
    commonMisconceptions: [
      'Misconception: "An ad shown on a major social network must be vetted and safe." — Reality: Malicious actors frequently run short-lived sponsored ads before moderation catches them.',
    ],
  },
  {
    id: 'social-engineering',
    legacyAnchorIds: ['social-media-safety'],
    letter: 'E',
    category: 'Deception & Social Engineering',
    title: 'Social Engineering',
    iconName: 'UserCheck',
    readTime: '6 min read',
    summary:
      'Social engineering exploits human psychology—authority, urgency, sympathy, fear, or reciprocity—to persuade victims to disclose secrets, bypass procedures, or transfer funds across phones, chat, and social media.',
    whatItIs:
      'Social engineering is psychological manipulation aimed at getting people to break normal security practices. Attackers research public social profiles (OSINT), impersonate executives, police, tech support, or close friends, and even use AI-cloned audio or cloned profiles to establish false credibility.',
    howItWorks: [
      'Public Reconnaissance: Attackers harvest friend lists, job titles, travel posts, and hobbies from public social profiles to tailor convincing stories.',
      'Pretexting: Criminals adopt believable personas—IT support, courier customs, HR executive, or a distressed relative—to justify unusual requests.',
      'Emotional Hijacking: Artificial emergencies (e.g., "digital arrest" threats, frozen accounts, stranded friends) overwhelm calm reasoning.',
      'Extraction or Action: Victims are persuaded to forward OTPs, change invoice routing, grant remote support access, or wire funds silently.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'Direct Social Message + Voice Note',
      scenario:
        'A cloned account mimicking Priya’s cousin messages at 11 PM: "My phone was stolen and I lost access to my bank app. Please forward the 6-digit recovery code that just arrived on your number so I can unlock it!"',
      deceptionMechanism:
        'Relies on urgency and familial trust to trick the recipient into reading out a password-reset OTP meant for the recipient’s own social or bank account.',
    },
    warningSigns: [
      'Unexpected authority figures threatening immediate arrest, legal penalties, or account termination unless kept "strictly confidential."',
      'Known contacts messaging from brand-new accounts or unfamiliar numbers requesting emergency money or security codes.',
      'Instructions to download remote support utilities (AnyDesk, TeamViewer) for unsolicited "refunds" or "security cleanups."',
      'Pressure to bypass verification rules or stay on an active voice/video call to keep you from checking with family.',
    ],
    howToPrevent: [
      'Establish an out-of-band verification habit: hang up and call back using a independently saved number or speak to a trusted relative in person.',
      'Lock down social media privacy settings so friends lists, phone numbers, and personal milestones cannot be scraped.',
      'Treat confidentiality demands ("don’t tell anyone, stay on this video call") as an immediate red flag of intimidation fraud.',
      'Practice slowing down for 60 seconds whenever emotion, fear, or excitement rises during an unsolicited conversation.',
    ],
    victimResponse: {
      immediateSteps: [
        'Disconnect the call or video chat immediately; do not feel pressured to be polite to suspected impersonators.',
        'Change passwords and revoke unfamiliar sessions if any OTPs, credentials, or screen access were disclosed.',
        'Warn family members or colleagues if your social profile was cloned so others do not send funds to the impersonator.',
      ],
      indiaReporting: [
        'If coerced into sending money (including fake police/"digital arrest" extortion), call Helpline 1930 immediately and report to your bank.',
        'Document caller numbers, impersonated profiles, chat threads, and video/audio handles and submit a complaint on https://cybercrime.gov.in.',
        'Report impersonating calls, SMS, or WhatsApp messages on https://sancharsaathi.gov.in (Chakshu) and use the host platform’s Impersonation Report feature.',
      ],
      importantNotice:
        'Law enforcement and tax agencies never demand immediate payment, video-call interrogation fees, or gift cards over phone/chat. Reporting creates an investigation trail without guaranteeing recovery.',
    },
    safetyChecklist: [
      'Verify any emergency financial request from a friend using an existing trusted phone number.',
      'Never share OTPs or authenticator numbers—even with people claiming to be "trusted contacts."',
      'Set social media friend lists and personal details to private.',
      'Refuse requests to stay on a secret phone call while visiting a bank or ATM.',
    ],
    relatedResources: [
      {
        title: 'How Scams Work (Social Psychology)',
        href: '/scam-awareness/how-scams-work',
        type: 'Scam Guide',
      },
      {
        title: 'Social Engineering Lesson',
        href: '/learning-paths/phishing-and-scam-awareness/social-engineering',
        type: 'Lesson',
      },
      {
        title: 'Social Media Impersonation Guide',
        href: '/scam-awareness/types/social-media',
        type: 'Scam Guide',
      },
      {
        title: 'Social Engineering Defense Guide',
        href: '/blog/social-engineering',
        type: 'Article',
      },
    ],
    coreConcepts: [
      {
        title: 'Pretexting & Authority Exploitation',
        description:
          'Attacking human trust by fabricating an authoritative or urgent backstory that discourages verification.',
        keyTip: 'Legitimate institutions never prohibit you from verifying independently.',
      },
      {
        title: 'Profile Cloning & Takeover Chains',
        description:
          'Compromising one contact creates a high-trust launchpad to target dozens of mutual connections.',
      },
    ],
    practicalActions: [
      'Agree on a family verification phrase with close relatives for urgent financial requests.',
      'Audit public profile visibility quarterly across social networks.',
    ],
    commonMisconceptions: [
      'Misconception: "Only gullible people fall for social engineering." — Reality: Tailored emotional stress, fatigue, and realistic voice/video deepfakes can challenge anyone who does not pause to verify.',
    ],
  },
  {
    id: 'password-security',
    legacyAnchorIds: ['passwords'],
    letter: 'F',
    category: 'Access & Authentication',
    title: 'Password Security',
    iconName: 'KeyRound',
    readTime: '6 min read',
    summary:
      'Strong, unique passwords stop automated brute-force guessing and isolate your important email and banking accounts when unrelated websites suffer data breaches.',
    whatItIs:
      'Password security combines high unpredictability (entropy and length) with strict uniqueness across every account. Because breached credential lists circulate continuously, any password reused across multiple services exposes your entire digital life once a single minor site is compromised.',
    howItWorks: [
      'Credential Stuffing: Automated bots replay email-and-password pairs leaked from one breached website across thousands of banking, shopping, and cloud logins.',
      'Dictionary & Rule-Based Cracking: Offline GPU tools rapidly test common words paired with predictable substitutions (like replacing "a" with "@" or ending in "2025!").',
      'Length Advantage: Every extra random character or diceware word multiplies guessing space exponentially, far outweighing short "complex" tricks.',
      'Zero-Knowledge Vaults: Modern password managers generate, store, and auto-fill unique 16+ character passphrases so you only remember one strong master passphrase.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'Credential Stuffing Cascade',
      scenario:
        'A user registers on a hobby recipe forum with `hobby.reader@example.invalid` and password `Cricket@1998!`. Six months later, that forum suffers a breach, and automated scripts successfully reuse that exact pair on the user’s primary email.',
      deceptionMechanism:
        'Predictable substitution ("@" + birth year) paired with password reuse lets a low-value breach unlock high-value primary accounts.',
    },
    warningSigns: [
      'Reusing the same password (or slight variations like adding "1", "2", "!") across email, banking, and casual apps.',
      'Passwords shorter than 12 characters containing names, birthdates, phone numbers, or keyboard walks ("qwerty", "123456").',
      'Unexpected "New login detected" emails or password reset messages you did not initiate.',
      'Storing sensitive master passwords in plain notes apps or unencrypted spreadsheets.',
    ],
    howToPrevent: [
      'Use our local Password Strength Simulator to learn how length and unpredictability defeat common pattern cracking.',
      'Assess credential exposure habits with the Password Reuse Risk Checker without sharing any real passwords.',
      'Generate random 16+ character passwords or 4+ word random passphrases via Web Crypto tools and store them in an encrypted password manager.',
      'Make your primary email password completely unique—whoever controls your primary inbox can reset other accounts.',
    ],
    victimResponse: {
      immediateSteps: [
        'Immediately change the password on the affected account using a known-clean device, selecting a fresh random passphrase.',
        'Change passwords on EVERY other site where that same or similar password was reused, starting with primary email and banks.',
        'Revoke active device sessions ("Sign out everywhere") and enable multi-factor authentication (MFA).',
      ],
      indiaReporting: [
        'If compromised passwords led to unauthorized financial transactions or account hijacking, contact your bank immediately and call Helpline 1930.',
        'Report unauthorized account takeover, identity misuse, or extortion resulting from credential theft at https://cybercrime.gov.in.',
        'For technical breach advisories or institutional incidents in India, reference CERT-In guidance (https://www.cert-in.org.in).',
      ],
      importantNotice:
        'Password evaluators—including CyberAntigravity’s—provide educational approximations locally in your browser and never guarantee absolute immunity against phishing or malware; no real password should ever be entered into untrusted sites.',
    },
    safetyChecklist: [
      'Every critical account (email, banking, cloud, government IDs) uses a unique password.',
      'Primary passwords are 16+ characters or 4+ random unconnected words.',
      'Credentials are stored in an encrypted password manager—not reused from memory.',
      'Master passphrase is never used anywhere else online.',
    ],
    relatedResources: [
      {
        title: 'Password Security Simulator',
        href: '/tools/password-strength',
        type: 'Tool',
        description: 'Client-side entropy, pattern detection, and hypothetical guessing difficulty explorer.',
      },
      {
        title: 'Password Reuse Risk Checker',
        href: '/tools/password-reuse',
        type: 'Tool',
      },
      {
        title: 'Secure Password Generator',
        href: '/tools/password-generator',
        type: 'Tool',
      },
      {
        title: 'Password and Passkey Security Lesson',
        href: '/learning-paths/digital-privacy-and-personal-security/password-and-passkey-security',
        type: 'Lesson',
      },
    ],
    coreConcepts: [
      {
        title: 'Length Beats Trivial Complexity',
        description:
          'Predictable 8-character "mixed" passwords like P@ssw0rd! crack quickly, whereas 4–5 unrelated random words provide drastically larger search spaces.',
        keyTip: 'Aim for 16+ characters generated randomly.',
      },
      {
        title: 'Eliminating Reuse Blast Radius',
        description:
          'Unique passwords confine any third-party website breach to that single service alone.',
      },
    ],
    practicalActions: [
      'Run the Password Reuse Risk Checker to identify high-risk shared logins.',
      'Replace reused email and financial passwords first using the Secure Generator.',
    ],
    commonMisconceptions: [
      'Misconception: "Changing my password every 30 days keeps accounts safe." — Reality: Frequent forced rotations encourage predictable suffixes ("Winter26!" -> "Spring26!"). Prioritize uniqueness and MFA.',
    ],
  },
  {
    id: 'two-factor-authentication',
    legacyAnchorIds: ['account-security'],
    letter: 'G',
    category: 'Account Defense',
    title: 'Two-Factor Authentication',
    iconName: 'ShieldCheck',
    readTime: '6 min read',
    summary:
      'Two-Factor Authentication (2FA/MFA) adds a critical verification barrier beyond your password—protecting accounts even when credentials leak, especially when upgraded from SMS to authenticator apps or passkeys.',
    whatItIs:
      'Two-Factor Authentication (and broader Multi-Factor Authentication) requires proving identity with more than just "something you know" (a password) by adding "something you have" (a cryptographic passkey, hardware security key, or authenticator app code) or "something you are."',
    howItWorks: [
      'Layered Verification: After validating your password, the service demands a time-based 6-digit code (TOTP), push challenge, or cryptographic WebAuthn signature before issuing a session.',
      'Strength Hierarchy: SMS codes can be intercepted via SIM swapping; authenticator apps (TOTP) isolate secrets locally; FIDO2 passkeys and hardware keys bind authentication strictly to the genuine website origin.',
      'Defeating MFA Fatigue: Attackers with stolen passwords sometimes send rapid repeated push prompts hoping a tired user hits "Approve"—modern number-matching stops blind approvals.',
      'Backup Recovery Discipline: One-time emergency backup codes restore access if your phone is lost, provided they are stored safely offline.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'Authentication Prompt Storm',
      scenario:
        'At 2:15 AM, Kabir (fictional designer) receives 8 consecutive "Approve Sign-In?" MFA notifications from an unfamiliar city. Recognizing credential compromise, he taps "Deny" instead of approving just to silence the alerts.',
      deceptionMechanism:
        'Uses MFA fatigue ("push bombing") combined with stolen passwords to wear victims down into approving an attacker login.',
    },
    warningSigns: [
      'Unsolicited MFA push notifications or OTP SMS alerts arriving when you are not actively signing in.',
      'Anyone calling or texting asking you to read back an authenticator code or approve a verification prompt for "maintenance."',
      'Unexpected mobile SIM signal loss ("No Service") followed by password-reset notifications—a potential SIM-swap indicator.',
      'New unknown trusted devices or recovery phone numbers appearing in account security logs.',
    ],
    howToPrevent: [
      'Enable MFA immediately on primary email, banking, cloud storage, social profiles, and password manager vaults.',
      'Prefer FIDO2/WebAuthn passkeys or hardware security keys on high-value accounts; use authenticator apps (TOTP) wherever passkeys are unavailable.',
      'Store offline emergency backup codes securely—never inside unencrypted cloud drafts or SMS chats.',
      'Add a SIM PIN/carrier transfer lock through your mobile operator to reduce SIM-swap risk.',
    ],
    victimResponse: {
      immediateSteps: [
        'Deny unexpected MFA prompts immediately and change that account’s password right away using a clean device (because the attacker likely already has the old password).',
        'If your mobile number suddenly loses network service unexpectedly, contact your telecom carrier immediately to investigate unauthorized SIM replacement.',
        'Sign out all active sessions, audit linked recovery emails/phones, and rotate backup recovery codes.',
      ],
      indiaReporting: [
        'If SIM swap or MFA bypass resulted in financial fraud, immediately call Helpline 1930 and alert your bank to freeze mobile banking/UPI.',
        'Contact your telecom operator’s official helpline to block unauthorized SIM re-issuance and inspect registered mobile connections via Sanchar Saathi (https://sancharsaathi.gov.in).',
        'Submit a complaint with timestamps, SMS logs, and bank UTR details at https://cybercrime.gov.in.',
      ],
      importantNotice:
        'While phishing-resistant MFA (passkeys/hardware keys) dramatically reduces credential theft risk, no defense guarantees 100% security if malware steals active session cookies from an infected device.',
    },
    safetyChecklist: [
      'MFA is active on primary email, banking, cloud backups, and password vaults.',
      'Passkeys or TOTP authenticator apps are preferred over SMS wherever supported.',
      'Emergency MFA backup recovery codes are saved safely offline.',
      'Unknown MFA prompts are always denied and followed by an immediate password change.',
    ],
    relatedResources: [
      {
        title: 'Two-Factor Authentication Lesson',
        href: '/learning-paths/digital-privacy-and-personal-security/two-factor-authentication',
        type: 'Lesson',
      },
      {
        title: 'Authentication & Access Control Lesson',
        href: '/learning-paths/cybersecurity-fundamentals/authentication-and-access-control',
        type: 'Lesson',
      },
      {
        title: 'Cyber Hygiene 9-Point Checklist',
        href: '/tools/cyber-hygiene',
        type: 'Tool',
      },
      {
        title: 'Passkeys vs Passwords Guide',
        href: '/blog/passkeys-vs-passwords-guide',
        type: 'Article',
      },
    ],
    coreConcepts: [
      {
        title: 'Origin-Bound Passkeys (WebAuthn)',
        description:
          'Passkeys verify the true cryptographic domain, automatically blocking spoofed phishing pages.',
        keyTip: 'Adopt passkeys wherever your primary email or cloud service offers them.',
      },
      {
        title: 'Recovery Channel Hardening',
        description:
          'An insecure recovery email or SIM weakens strong MFA by offering an alternate takeover path.',
      },
    ],
    practicalActions: [
      'Upgrade your primary inbox from SMS to an authenticator app or passkey today.',
      'Audit "Active Devices" and remove old laptops or lost phones.',
    ],
    commonMisconceptions: [
      'Misconception: "SMS OTPs make phishing impossible." — Reality: Real-time phishing proxies and social engineering frequently trick victims into submitting SMS OTPs.',
    ],
  },
  {
    id: 'malware-ransomware',
    legacyAnchorIds: ['computer-security', 'smartphone-security'],
    letter: 'H',
    category: 'Endpoint Protection',
    title: 'Malware and Ransomware',
    iconName: 'Laptop',
    readTime: '7 min read',
    summary:
      'Malware—including info-stealers, remote access trojans, malicious APKs, and ransomware—infects phones and computers through cracked downloads, weaponized attachments, and unpatched software flaws.',
    whatItIs:
      'Malware is harmful software crafted to spy on keystrokes, steal browser session cookies, hijack cameras/SMS permissions, or encrypt files for extortion (ransomware). Infections on desktops and smartphones commonly arrive disguised as pirated utilities, fake browser updates, or invoice attachments.',
    howItWorks: [
      'Trojanized Installers & Sideloaded APKs: Attackers hide info-stealers inside "free cracked software," pirated games, browser extensions, or `.apk` links circulated on messaging groups.',
      'Weaponized Attachments & Scripts: Macro-enabled office documents, `.zip`/`.iso` archives, or double-extension files (`invoice.pdf.exe`) trigger hidden payloads when opened.',
      'Browser Token & Credential Theft: Info-stealers silently extract saved browser passwords and active session cookies—bypassing MFA without triggering a new login.',
      'Ransomware Encryption: Destructive malware locks local folders and connected shared drives, demanding cryptocurrency while threatening public data leaks.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'Messaging Group File Download',
      scenario:
        'A college group shares a link to "Free Pro PDF Editor Premium.apk" (`apk-mirror-hub[.]example`). Installing it triggers a prompt requesting Android Accessibility Services permission, which malware abuses to read SMS OTPs silently.',
      deceptionMechanism:
        'Uses sideloaded third-party software outside vetted app stores paired with excessive Accessibility/SMS permissions.',
    },
    warningSigns: [
      'Sideloaded `.apk` files, unsolicited `.exe`/`.msi`/`.zip` attachments, or urgent "Update Chrome/Flash" pop-ups on unfamiliar sites.',
      'Requests from utility apps (flashlights, PDF readers, calculators) for Accessibility Service, Device Admin, SMS, or screen-overlay access.',
      'Sudden browser slowdowns, unfamiliar extensions, renamed files with odd extensions, or disabled built-in antivirus.',
      'Unexpected account logins despite having MFA enabled (a hallmark of browser cookie/session theft).',
    ],
    howToPrevent: [
      'Enable automatic updates for Windows, macOS, Android, iOS, and web browsers so known flaws are patched swiftly.',
      'Install apps strictly from official stores (Google Play, Apple App Store) or verified vendor pages—never pirated/cracked downloads.',
      'Keep native protections enabled (Microsoft Defender / macOS XProtect / Play Protect) and audit browser extensions regularly.',
      'Maintain offline 3-2-1 backups (3 copies, 2 media types, 1 disconnected/off-site) so ransomware cannot hold irreplaceable files hostage.',
    ],
    victimResponse: {
      immediateSteps: [
        'Disconnect the infected device from Wi-Fi, Ethernet, and mobile data immediately to halt exfiltration or lateral spread to shared drives.',
        'Do NOT reset passwords from the compromised machine; use a separate clean device to change critical passwords and terminate all active sessions.',
        'Preserve ransom notes/file indicators without paying extortion demands; remove malicious apps (booting into Safe Mode if Device Admin blocks uninstall) or perform a verified OS wipe and clean restore from offline backups.',
      ],
      indiaReporting: [
        'If malware caused financial loss or bank/UPI hijacking, call Helpline 1930 immediately and contact your bank to lock netbanking/cards.',
        'File a formal report detailing malware source URLs, APK names, and any financial fraud on https://cybercrime.gov.in.',
        'Technical malware or ransomware incidents affecting institutions or systems in India can be reported to CERT-In (incident@cert-in.org.in / https://www.cert-in.org.in / Toll-Free +91-1800-11-4949).',
      ],
      importantNotice:
        'Paying a ransomware demand does not guarantee working decryption keys or prevent criminals from demanding further payments or leaking data.',
    },
    safetyChecklist: [
      'Automatic OS and browser updates are turned on across every device.',
      'Apps come only from verified official app stores or vendor domains.',
      'Unused browser extensions and excessive smartphone permissions are removed.',
      'Offline or versioned cloud backups protect essential photos and documents.',
    ],
    relatedResources: [
      {
        title: 'Cyber Hygiene 9-Point Audit',
        href: '/tools/cyber-hygiene',
        type: 'Tool',
        description: 'Review updates, backups, antivirus, and app permissions interactively.',
      },
      {
        title: 'Common Threats & Vulnerabilities Lesson',
        href: '/learning-paths/cybersecurity-fundamentals/common-threats-and-vulnerabilities',
        type: 'Lesson',
      },
      {
        title: 'Security Hygiene Lesson',
        href: '/learning-paths/cybersecurity-fundamentals/security-hygiene',
        type: 'Lesson',
      },
      {
        title: 'Build a Basic Cyber Hygiene Routine',
        href: '/blog/cyber-hygiene',
        type: 'Article',
      },
    ],
    coreConcepts: [
      {
        title: '3-2-1 Backup Resilience',
        description:
          '3 copies across 2 media types with 1 offline disconnected copy neutralize ransomware extortion leverage.',
        keyTip: 'An always-connected USB drive gets encrypted alongside your laptop.',
      },
      {
        title: 'Info-Stealer Session Hijacking',
        description:
          'Stealing live browser cookies lets attackers impersonate logged-in sessions without knowing your password.',
      },
    ],
    practicalActions: [
      'Use Cyber Hygiene Checklist to confirm backups and disk encryption.',
      'Display full file extensions in Windows Explorer/Finder so `.pdf.exe` traps stand out.',
    ],
    commonMisconceptions: [
      'Misconception: "Smartphones and Macs cannot get malware." — Reality: Rogue APKs, abusive MDM profiles, adware, and macOS info-stealers actively target mobile and Apple ecosystems.',
    ],
  },
  {
    id: 'public-wifi',
    letter: 'I',
    category: 'Network Security',
    title: 'Public Wi-Fi Risks',
    iconName: 'Wifi',
    readTime: '5 min read',
    summary:
      'Open hotspots in cafes, airports, trains, and hotels expose connected devices to rogue "evil twin" networks, local probing, and deceptive captive portals if basic precautions are skipped.',
    whatItIs:
      'Public Wi-Fi networks share broadcast airspace and local network segments among strangers. Without encryption on the network itself or on local services, attackers nearby can broadcast counterfeit hotspots ("evil twins"), tamper with captive login portals, or inspect unencrypted DNS and HTTP metadata.',
    howItWorks: [
      'Evil Twin Hotspots: Using a portable hotspot named "Airport_Free_WiFi_5G," an attacker tricks devices into routing all traffic through their laptop.',
      'Captive Portal Credential Lures: Fake Wi-Fi sign-in pages prompt travelers to "Log in with Google/Facebook or enter card details for high-speed access."',
      'Local Network Probing: Shared subnets allow curious or malicious neighbors to scan open file-sharing ports if OS firewall profiles are left permissive.',
      'DNS & Unencrypted Exposure: Even when visiting HTTPS websites, unencrypted DNS lookups reveal which domain names a device connects to unless encrypted DNS/VPN is enabled.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'Rogue Airport Captive Portal',
      scenario:
        'While waiting at a cafe, Dev (fictional traveler) connects to `"Cafe_Guest_Fast"` (auto-joined without asking staff). A captive popup immediately asks him to "Sign in with Google or enter bank card ₹2 refundable check" to unlock free browsing.',
      deceptionMechanism:
        'Combines an Evil Twin hotspot with a credential-harvesting captive portal disguised as standard guest Wi-Fi onboarding.',
    },
    warningSigns: [
      'Multiple near-identical open network names ("Station_Free_WiFi" and "Station_Free_WiFi_1") appearing simultaneously.',
      'Wi-Fi login pages asking for your email password, social media credentials, or software downloads ("Install Wi-Fi certificate/update").',
      'Browser certificate warnings ("Your connection is not private") popping up on familiar websites.',
      'Devices connecting automatically to remembered public SSIDs without confirmation.',
    ],
    howToPrevent: [
      'Prefer your smartphone’s 4G/5G cellular connection or personal tethered hotspot for banking, work logins, and private tasks.',
      'Turn off "Auto-Join" for open public Wi-Fi networks and verify exact SSID names with venue staff.',
      'Set your OS network classification strictly to "Public" (disabling AirDrop/Nearby Sharing and network file sharing).',
      'Always verify strict HTTPS (`https://`) and consider encrypted DNS (DoH) or a trusted encrypted VPN when using untrusted hotspots.',
    ],
    victimResponse: {
      immediateSteps: [
        'Disconnect immediately from the suspicious hotspot ("Forget Network"), switch to cellular data, and check whether any browser certificates or utilities were installed.',
        'If you entered credentials on a captive portal or ignored a certificate warning, immediately reset that account’s password over cellular data and revoke active sessions.',
        'Monitor bank notifications closely if payment card details were requested on a portal.',
      ],
      indiaReporting: [
        'For any unauthorized banking or card transactions following public hotspot exposure, call Helpline 1930 immediately and lock your card with your bank.',
        'Use verified Public Wi-Fi networks (such as authorized station/PM-WANI hotspots) and report financial cyber fraud incidents at https://cybercrime.gov.in.',
        'Keep evidence of suspicious captive portal screenshots and timestamps if reporting an incident.',
      ],
      importantNotice:
        'Using HTTPS protects message contents in transit, while cellular hotspots bypass local LAN attacks; neither guarantees security if credentials are typed into a spoofed login page.',
    },
    safetyChecklist: [
      'Auto-connect to open Wi-Fi hotspots is turned OFF.',
      'Sensitive banking and email resets happen over cellular data—not open cafe Wi-Fi.',
      'File sharing and AirDrop/Bluetooth visibility are disabled in crowded venues.',
      'Certificate warnings are never clicked past on public networks.',
    ],
    relatedResources: [
      {
        title: 'Network Threats Structured Lesson',
        href: '/learning-paths/network-security/network-threats',
        type: 'Lesson',
      },
      {
        title: 'Secure Network Practices Lesson',
        href: '/learning-paths/network-security/secure-network-practices',
        type: 'Lesson',
      },
      {
        title: 'Security Headers Educator (HSTS & TLS)',
        href: '/tools/security-headers',
        type: 'Tool',
      },
      {
        title: 'HTTPS Explained Guide',
        href: '/blog/https-explained',
        type: 'Article',
      },
    ],
    coreConcepts: [
      {
        title: 'What HTTPS Protects vs. What It Hides',
        description:
          'HTTPS encrypts payloads to legitimate servers, stopping casual Wi-Fi sniffing, but cannot validate whether the server itself belongs to an imposter.',
        keyTip: 'Never bypass browser TLS certificate warnings.',
      },
      {
        title: 'Network Isolation on Cellular',
        description:
          'Mobile carrier 4G/5G links isolate your traffic from other strangers sitting nearby.',
      },
    ],
    practicalActions: [
      'Switch laptop Wi-Fi profile to "Public" and clear saved hotel/airport SSIDs after trips.',
      'Test encrypted DNS settings inside your browser privacy preferences.',
    ],
    commonMisconceptions: [
      'Misconception: "If cafe Wi-Fi uses a shared password written on the wall, nobody else can sniff or attack my laptop." — Reality: Everyone sharing that password shares the same wireless security context.',
    ],
  },
  {
    id: 'website-url-safety',
    letter: 'J',
    category: 'Web & Link Defense',
    title: 'Website and URL Safety',
    iconName: 'Globe',
    readTime: '6 min read',
    summary:
      'Learning how web addresses are structured—separating protocols, subdomains, and registered domains—prevents you from being fooled by lookalike URLs, deceptive prefixes, or misunderstood padlock icons.',
    whatItIs:
      'Website and URL safety is the skill of reading a Uniform Resource Locator accurately before visiting or submitting information. Attackers disguise malicious hosts by placing trusted brand names in subdomains or paths (such as `bank-login.support-verify[.]example`) or swapping visually similar characters.',
    howItWorks: [
      'Subdomain Spoofing: The true server hosting a page sits immediately to the left of the first single slash (`/`). Attackers prepend trusted brand words as subdomains to mislead left-to-right readers.',
      'Lookalike Characters (Typosquatting / Homographs): Swapping `rn` for `m`, `0` for `O`, `1` for `l`, or mixing non-Latin script characters fools hurried eyes.',
      'Free SSL Illusion: Because any domain owner can obtain an automated HTTPS certificate within minutes, phishing pages regularly show a padlock icon.',
      'Shortener Concealment: Links like `bit.ly` or open redirects hide destination domains until the browser follows the redirect.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'Suspicious URL Breakdown',
      scenario:
        'A portal alert displays `https://secure.mybank-portal.account-check[.]example/session/login`. Scanning left-to-right shows "secure.mybank-portal," while the true registered root domain is actually `account-check[.]example`.',
      deceptionMechanism:
        'Abuses left-to-right reading habits by stuffing legitimate brand keywords into subdomains while hosting the login form on an attacker-controlled root domain.',
    },
    warningSigns: [
      'Authentic brand names appearing inside subdomains separated by hyphens before an unrelated root domain.',
      'URL shorteners or search-engine "Sponsored" ad results routing to unfamiliar domains instead of known official portals.',
      'Excessive redirect parameters (`?next=`, `?redirect=`) pointing toward external websites.',
      'Urgent login forms on non-HTTPS (`http://`) sites or sites showing browser certificate mismatch alerts.',
    ],
    howToPrevent: [
      'Inspect unfamiliar links safely—without visiting them—using our local URL Structure Explainer.',
      'Read hostnames backward from the first single `/` to locate the true registered domain + top-level suffix (like `.gov.in` or `.com`).',
      'Inspect HTTP defensive posture concepts with our Security Headers Educator (CSP, HSTS, X-Frame-Options).',
      'Always type official portal URLs manually or launch them from verified bookmarks.',
    ],
    victimResponse: {
      immediateSteps: [
        'Close the deceptive webpage immediately without typing passwords, card digits, or OTPs.',
        'If credentials were entered, immediately rotate the password on the legitimate domain from a fresh tab and terminate active sessions.',
        'If a suspicious file downloaded automatically, delete it without opening and scan your system.',
      ],
      indiaReporting: [
        'If entering details on a spoofed URL led to financial loss, call Helpline 1930 immediately and alert your bank.',
        'Submit full deceptive URLs and screenshots to https://cybercrime.gov.in and report scam links/messages via Sanchar Saathi Chakshu (https://sancharsaathi.gov.in).',
        'Flag malicious domains inside browser safety tools (such as Google Safe Browsing / Microsoft SmartScreen) to protect other visitors.',
      ],
      importantNotice:
        'Static URL inspection helps spot obvious deception markers, but cannot prove a website is safe—even legitimate websites can occasionally be compromised.',
    },
    safetyChecklist: [
      'Locate the true registered domain directly before the first single `/`.',
      'Verify official Indian government portals end in authentic `.gov.in` or `.nic.in` suffixes.',
      'Treat the HTTPS padlock strictly as transport encryption—not proof of legitimacy.',
      'Test unfamiliar URLs in a safe local explainer rather than clicking blindly.',
    ],
    relatedResources: [
      {
        title: 'URL Structure Explainer',
        href: '/tools/url-explainer',
        type: 'Tool',
        description: 'Break down protocol, subdomains, root domain, path, and query locally.',
      },
      {
        title: 'Security Headers Educator',
        href: '/tools/security-headers',
        type: 'Tool',
      },
      {
        title: 'HTTP and HTTPS Lesson',
        href: '/learning-paths/web-application-security/http-and-https',
        type: 'Lesson',
      },
      {
        title: 'Fake Website Warning Signs',
        href: '/blog/fake-website-warning-signs',
        type: 'Article',
      },
    ],
    coreConcepts: [
      {
        title: 'Anatomy of Hostname vs. Subdomain',
        description:
          'Everything before the root domain is controlled solely by whoever owns the root domain.',
        keyTip: 'In a.b.c.example/login, the actual domain owner is c.example.',
      },
      {
        title: 'Open Redirect Exploitation',
        description:
          'Links starting on trusted sites can bounce users off-site if query parameters accept unvalidated redirect targets.',
      },
    ],
    practicalActions: [
      'Practice breaking down sample phishing URLs using the URL Structure Explainer.',
      'Review Suspicious URL Investigation Lab cases inside Scam Simulator.',
    ],
    commonMisconceptions: [
      'Misconception: "If a link starts with https:// and shows a brand name on the left, it belongs to that company." — Reality: Anyone can register sub-domains under an unrelated root domain with free HTTPS.',
    ],
  },
  {
    id: 'identity-theft',
    letter: 'K',
    category: 'Identity Defense',
    title: 'Identity Theft',
    iconName: 'Fingerprint',
    readTime: '6 min read',
    summary:
      'Identity theft happens when criminals obtain government ID numbers, KYC documents, banking proofs, or compromised accounts to open loans, SIM cards, or fraudulent profiles in your name.',
    whatItIs:
      'Identity theft is the unauthorized collection and misuse of personally identifiable information (PII)—such as Aadhaar, PAN, passport copies, tax records, phone numbers, or login credentials—to impersonate a victim for loans, telecom SIMs, digital wallets, or reputation abuse.',
    howItWorks: [
      'Fake KYC & Verification Harvest: Scammers pose as couriers, landlords, employers, or bank KYC teams to collect selfies and ID card photos.',
      'SIM Issuance & Takeover: Fraudsters use leaked ID copies to obtain unauthorized duplicate SIMs or register mobile numbers under the victim’s name.',
      'Micro-Loan & Credit Abuse: Leaked PAN/ID details and OTP tricks are used to apply for instant app loans or credit lines silently.',
      'Account Takeover Chains: Once primary email or social logins are hijacked, attackers lock out owners and impersonate them to contacts.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'Rental Listing & Document Harvest',
      scenario:
        'Kiran (fictional renter) replies to an online apartment listing. Before showing the flat, the "broker" asks for front/back photos of PAN and Aadhaar plus a live selfie "to issue a society visitor gate pass." Months later, unknown loan alerts appear on Kiran’s credit report.',
      deceptionMechanism:
        'Collects high-resolution ID documents + selfie biometrics under an everyday pretext, enabling fraudulent KYC verification elsewhere.',
    },
    warningSigns: [
      'Credit alerts, loan inquiries, or unfamiliar mobile connections appearing in your financial or telecom history.',
      'Calls from collection agencies regarding purchases, credit cards, or loans you never requested.',
      'Password-reset emails or OTPs for accounts you did not attempt to access.',
      'Unexpected loss of mobile SIM connectivity indicating a possible unauthorized SIM replacement.',
    ],
    howToPrevent: [
      'Apply masked ID formats (such as Masked Aadhaar) where full biometric/ID numbers are not strictly legally required, and add clear dated watermarks ("Only for rental inquiry") when sharing documents.',
      'Lock Aadhaar biometrics when not actively using biometric authentication.',
      'Check mobile connections issued under your identity regularly via official government utilities like Sanchar Saathi (TAFCOP).',
      'Review credit reports periodically and protect primary email and financial accounts with strong unique passwords and MFA.',
    ],
    victimResponse: {
      immediateSteps: [
        'Immediately lock compromised accounts, reset primary email/banking passwords from a trusted device, and place alerts/disputes with affected banks or lenders.',
        'Lock biometric verification where supported and contact your telecom carrier if unauthorized SIM cards or SIM swaps are suspected.',
        'Collect all evidence: credit report entries, loan reference IDs, unfamiliar phone numbers, and chat screenshots showing document requests.',
      ],
      indiaReporting: [
        'Check and report unauthorized mobile numbers linked to your ID immediately via Sanchar Saathi TAFCOP (https://sancharsaathi.gov.in).',
        'If identity misuse involves unauthorized loans, credit cards, or bank withdrawals, call Helpline 1930 and submit a formal cybercrime complaint at https://cybercrime.gov.in.',
        'Dispute fraudulent credit entries directly with the concerned lender/NBFC and national credit bureaus alongside your cybercrime acknowledgement number.',
      ],
      importantNotice:
        'Filing formal police/cybercrime acknowledgements helps lenders investigate and contest fraudulent accounts, though clearing disputed records takes formal follow-up and cannot be rushed by third-party paid "fixers."',
    },
    safetyChecklist: [
      'Avoid sending unwatermarked scans of government IDs over casual messaging chats.',
      'Audit mobile numbers registered against your ID periodically on official portals.',
      'Review credit bureau activity to catch unauthorized loans early.',
      'Keep your primary email and SIM protected with MFA and carrier locks.',
    ],
    relatedResources: [
      {
        title: 'Identity Theft Prevention Lesson',
        href: '/learning-paths/digital-privacy-and-personal-security/identity-theft-prevention',
        type: 'Lesson',
      },
      {
        title: 'Account Takeover Scams Guide',
        href: '/scam-awareness/types/account-takeover',
        type: 'Scam Guide',
      },
      {
        title: 'Incident Response Protocol Hub',
        href: '/scam-awareness/response',
        type: 'Scam Guide',
      },
      {
        title: 'Two-Factor Authentication Topic',
        href: '/cyber-safety#two-factor-authentication',
        type: 'Learning Path',
      },
    ],
    coreConcepts: [
      {
        title: 'Document Watermarking & Masked KYC',
        description:
          'Adding purpose and date across shared ID copies limits reuse in unrelated loan applications.',
        keyTip: 'Share masked IDs whenever legally permitted.',
      },
      {
        title: 'Telecom & Credit Monitoring',
        description:
          'Early detection of rogue SIMs or unexpected credit inquiries prevents prolonged identity abuse.',
      },
    ],
    practicalActions: [
      'Verify registered mobile numbers linked to your ID on official government portals.',
      'Remove photos of boarding passes, ID badges, or keys from public social media.',
    ],
    commonMisconceptions: [
      'Misconception: "Sharing only a photo of my ID card cannot hurt me without my signature." — Reality: Digital KYC onboarding often requires little more than clear ID scans paired with harvested personal facts.',
    ],
  },
  {
    id: 'privacy-protection',
    legacyAnchorIds: ['digital-privacy'],
    letter: 'L',
    category: 'Privacy & Data Rights',
    title: 'Data Privacy',
    iconName: 'EyeOff',
    readTime: '6 min read',
    summary:
      'Data privacy puts you in control of who collects your location, contacts, photos, and browsing history—shrinking both commercial profiling and the raw data attackers rely on for targeted scams.',
    whatItIs:
      'Data privacy is the disciplined practice of limiting how websites, smartphone apps, data brokers, and social networks collect, retain, and share your personal information. Even routine data leaks—birthdates, phone numbers, home neighborhoods, and app usage—fuel targeted spear-phishing and social engineering.',
    howItWorks: [
      'Excessive Mobile Permissions: Free utility, loan, or flashlight apps request permanent access to Contacts, Location, SMS, and Storage purely to harvest or monetize user profiles.',
      'Cross-Site Tracking & Data Brokers: Advertising pixels and third-party scripts compile behavioral profiles linking your browsing across shopping, news, and health sites.',
      'Public Social Oversharing: Open posts showing school uniforms, travel itineraries, or phone numbers feed automated intelligence scrapers.',
      'EXIF Metadata Leakage: Smartphone photos embed hidden GPS coordinates and camera timestamps unless stripped by platforms or privacy settings.',
    ],
    fictionalExample: {
      label: 'Fictional Scenario — Educational Simulation',
      channel: 'Mobile App Permission Harvesting',
      scenario:
        'A user installs an unverified free "Document Scanner Pro" app that demands access to Contacts, Call Logs, and Always-On Location. Weeks later, the user notices spam calls targeting specific contacts from their address book.',
      deceptionMechanism:
        'Abuses overly broad permission approvals on non-essential apps to upload personal contact graphs and behavioral data.',
    },
    warningSigns: [
      'Simple utility apps requesting Contacts, SMS, Microphone, or Always-On Location permissions unrelated to their stated task.',
      'Receiving targeted scam messages referencing your real birthday, employer, or recent purchases.',
      'Social media profiles indexing publicly on search engines with visible phone numbers and family connections.',
      'Browser toolbars or promotional extensions monitoring visited webpages across tabs.',
    ],
    howToPrevent: [
      'Practice data minimization: leave optional phone numbers, birthdays, and address fields blank on non-essential forms.',
      'Audit smartphone app permissions regularly—switch Location to "Only while using" or "Don’t allow" and revoke unneeded Contacts/Microphone access.',
      'Use unique email aliases for newsletters, loyalty programs, and trial signups so third-party spam or breaches stay isolated.',
      'Harden browser privacy settings, disable third-party tracking cookies, and remove unnecessary extensions.',
    ],
    victimResponse: {
      immediateSteps: [
        'Immediately revoke excessive app permissions, uninstall suspicious apps, and revoke third-party OAuth logins inside your Google, Apple, or Microsoft accounts.',
        'Delete old unused accounts holding your personal records or change their email aliases/passwords.',
        'Update social privacy controls to private and scrub publicly visible phone numbers or ID photos.',
      ],
      indiaReporting: [
        'Report rogue apps or unauthorized personal data misuse leading to harassment, stalking, or extortion at https://cybercrime.gov.in.',
        'Use Google Play / Apple App Store reporting tools to flag deceptive data-harvesting apps and block suspicious spam callers on Sanchar Saathi Chakshu (https://sancharsaathi.gov.in).',
        'Follow CyberAntigravity’s local privacy posture steps—our site runs zero tracking ads and stores no sensitive passwords.',
      ],
      importantNotice:
        'Private/Incognito browser windows only prevent your device from storing local history and cookies; websites, employers, and networks can still observe traffic.',
    },
    safetyChecklist: [
      'Background location, contacts, and microphone permissions are stripped from unneeded apps.',
      'Email aliases or separate accounts isolate shopping/newsletters from primary banking.',
      'Social media profiles hide friends lists, phone numbers, and location tags.',
      'Unused online accounts and risky browser extensions are periodically deleted.',
    ],
    relatedResources: [
      {
        title: 'Digital Footprint Structured Lesson',
        href: '/learning-paths/digital-privacy-and-personal-security/digital-footprint',
        type: 'Lesson',
      },
      {
        title: 'Personal Data Protection Lesson',
        href: '/learning-paths/digital-privacy-and-personal-security/personal-data-protection',
        type: 'Lesson',
      },
      {
        title: 'Practical Browser Hardening Guide',
        href: '/blog/practical-browser-hardening',
        type: 'Article',
      },
      {
        title: 'Cyber Hygiene Checklist',
        href: '/tools/cyber-hygiene',
        type: 'Tool',
      },
    ],
    coreConcepts: [
      {
        title: 'Data Minimization Principle',
        description:
          'Data you never hand over cannot be leaked in a future vendor breach or sold to aggressive brokers.',
        keyTip: 'Leave optional profile fields blank by default.',
      },
      {
        title: 'Email Alias Isolation',
        description:
          'Masked email addresses pinpoint which vendor leaked your address and let you disable spam with one click.',
      },
    ],
    practicalActions: [
      'Complete a 10-minute smartphone permission sweep across Location, Camera, Mic, and Contacts.',
      'Review browser cookie and tracker-blocking preferences.',
    ],
    commonMisconceptions: [
      'Misconception: "Incognito Mode makes me anonymous across the internet." — Reality: Incognito only clears local device tabs/cookies after closing; your ISP and visited websites still see connections.',
    ],
  },
];
