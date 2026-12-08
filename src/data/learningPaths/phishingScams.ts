import type { LearningPathDefinition } from '../../types/learningPaths';

export const PHISHING_SCAM_AWARENESS_PATH: LearningPathDefinition = {
  pathId: 'phishing-and-scam-awareness',
  pathSlug: 'phishing-and-scam-awareness',
  title: 'Phishing & Online Scam Awareness',
  shortDescription:
    'Recognize and defeat deceptive digital fraud: email/SMS phishing, UPI and QR code traps, fake recruitment offers, counterfeit shopping fraud, and social engineering.',
  difficulty: 'Beginner',
  estimatedDuration: '2.5 hrs',
  accentColor: 'rose',
  iconName: 'MailWarning',
  prerequisites: [
    'No technical background required — designed for everyday internet, smartphone, and digital-payment users.',
  ],
  learningObjectives: [
    'Spot spoofed sender domains, lookalike URLs, and urgency manipulation in emails and SMS.',
    'Explain why scanning an unknown QR code or approving a UPI "Collect" request never deposits money into your account.',
    'Detect advance-fee fake job scams and counterfeit e-commerce storefronts before sharing money or IDs.',
    'Defend against social engineering hooks including authority impersonation, scarcity, and deepfake pretexting.',
  ],
  lessons: [
    {
      lessonId: 'phishing-fundamentals',
      lessonSlug: 'phishing-fundamentals',
      pathId: 'phishing-and-scam-awareness',
      order: 1,
      title: 'Phishing Fundamentals',
      estimatedMinutes: 30,
      summary:
        'Learn how phishing emails, smishing texts, and lookalike login links spoof trusted brands—and master quick domain & sender checks.',
      learningObjectives: [
        'Inspect the actual registered domain in a URL rather than trusting display names or subdomains.',
        'Recognize common phishing triggers: artificial urgency, suspended-account threats, and unexpected attachments.',
        'Practice out-of-band verification by visiting official bookmarks or apps directly.',
      ],
      theoryParagraphs: [
        'Phishing is a deceptive communication attack—sent via email, SMS ("smishing"), messaging apps, or voice calls ("vishing")—that impersonates a trustworthy bank, delivery courier, school, or workplace IT team to steal passwords, one-time codes, or money. Because it targets human attention rather than software flaws, phishing succeeds even against updated phones and laptops.',
        'Attackers disguise fake destinations using tricks like lookalike characters ("typosquatting", e.g., `paypa1-verify.example` or `micros0ft-login.top`), misleading subdomains (`bank.example.attacker-domain.com`, where the true domain sits immediately before `.com`!), and friendly display names ("Security Team") masking completely unrelated sender addresses.',
        'The single strongest habit against phishing is **never logging in through an unexpected link inside a message**. Instead, open a fresh browser tab, type the official domain manually or use a saved bookmark/official mobile app, and check your account status directly.',
      ],
      importantConcepts: [
        {
          title: 'Display Name vs Registered Domain',
          description:
            'Anyone can set their email Display Name to "IT Support" or "Bank Fraud Desk"; inspect the full address after `@` and the root domain before the first single `/` in any URL.',
          tag: 'Verification',
        },
        {
          title: 'Subdomain Deception',
          description:
            'In `login.paypal.com.verify-check.example`, the real controlling domain is `verify-check.example`—everything to the left is merely a label controlled by the attacker.',
          tag: 'URL Anatomy',
        },
        {
          title: 'Out-of-Band Verification',
          description:
            'Independently navigating via your saved bookmark, official app, or verified back-of-card phone number neutralizes link-based traps.',
          tag: 'Golden Habit',
        },
      ],
      practicalExamples: [
        {
          title: 'Spotting Deceptive Subdomains',
          detail:
            'Comparing `https://accounts.google.com/signin` against `https://accounts.google.com.session-check.example/signin`.',
          defensiveTakeaway:
            'Read URLs from right to left starting immediately before the single `/` path separator.',
        },
        {
          title: 'Ignoring Urgency Deadlines',
          detail:
            'A message warning "Your mailbox will be deleted in 2 hours unless you verify below" creates panic to bypass critical thinking.',
          defensiveTakeaway:
            'Artificial countdowns are red flags—pause and check via official portals.',
        },
      ],
      fictionalScenario: {
        title: 'The Urgent Courier Re-Delivery Fee Text',
        context:
          'In a fictional scenario, Arjun receives an SMS claiming a parcel could not be delivered due to an incomplete address and linking to `parcel-track-update.example` for a small fee.',
        whatHappened:
          'Noticing he never ordered a package and seeing an unfamiliar `.example` domain rather than the official postal portal, Arjun refuses to tap the link.',
        resolution:
          'He checks his recent online orders directly inside the shopping app, confirms nothing is pending, deletes the SMS, and reports the number as spam.',
      },
      defensivePractices: [
        'Never sign into banks, email, or school portals via links inside unexpected texts or emails—open official apps or saved bookmarks instead.',
        'Inspect full sender email addresses and true root URL domains before trusting any request.',
        'Enable phishing-resistant MFA (passkeys / hardware keys) which binds cryptographically to real domains.',
      ],
      keyTakeaways: [
        'Phishing exploits urgency, authority, and deceptive domains to capture credentials or OTPs.',
        'The true owner of a URL is the registered root domain—not brand words placed in subdomains or paths.',
        'Direct navigation via bookmarks + passkeys/MFA makes credential phishing far harder to succeed.',
      ],
      knowledgeCheck: [
        {
          id: 'phf-q1',
          question: 'Which organization actually controls the domain `https://secure.yourbank.com.login-verify.example/auth`?',
          topic: 'URL Inspection',
          options: [
            { id: 'A', text: 'Your bank (`yourbank.com`)' },
            { id: 'B', text: 'Whoever registered `login-verify.example`' },
            { id: 'C', text: 'Your internet service provider' },
            { id: 'D', text: 'The browser maker' },
          ],
          correctOptionId: 'B',
          explanation: 'Everything to the left of the registered domain (`login-verify.example`) is a subdomain controlled by `login-verify.example`.',
          whyItMatters: 'Checking the real root domain prevents subdomain spoofing.',
        },
        {
          id: 'phf-q2',
          question: 'Why does an email sender showing "Bank Fraud Desk" not prove the message came from your bank?',
          topic: 'Sender Spoofing',
          options: [
            { id: 'A', text: 'Display names are freely typed text; only the verified domain and independent confirmation matter' },
            { id: 'B', text: 'Banks cannot send plain-text emails' },
            { id: 'C', text: 'Email headers expire in 5 minutes' },
            { id: 'D', text: 'HTTPS blocks display names' },
          ],
          correctOptionId: 'A',
          explanation: 'Display names can say anything an attacker types—always inspect the real address and verify independently.',
          whyItMatters: 'Mobile email apps often hide full addresses unless tapped.',
        },
        {
          id: 'phf-q3',
          question: 'You receive an urgent email claiming unauthorized activity on your account with a "Review Activity Now" button. What is the safest response?',
          topic: 'Out-of-Band Check',
          options: [
            { id: 'A', text: 'Click the button immediately and enter your password and OTP' },
            { id: 'B', text: 'Ignore the button, open the official website via your saved bookmark or official app, and check notifications there' },
            { id: 'C', text: 'Reply to the email with your birthdate' },
            { id: 'D', text: 'Forward the link to friends to test it' },
          ],
          correctOptionId: 'B',
          explanation: 'Navigating independently guarantees you reach the authentic platform rather than a lookalike site.',
          whyItMatters: 'Direct navigation defeats link-based credential harvesting cleanly.',
        },
        {
          id: 'phf-q4',
          question: 'Why do passkeys (FIDO2 / WebAuthn) outperform 6-digit SMS codes against phishing sites?',
          topic: 'Phishing-Resistant Auth',
          options: [
            { id: 'A', text: 'Passkeys cryptographically bind authentication to the exact true website origin and will not sign a phishing lookalike domain' },
            { id: 'B', text: 'Passkeys send louder audio alerts' },
            { id: 'C', text: 'Passkeys remove TLS encryption' },
            { id: 'D', text: 'Passkeys share passwords across sites' },
          ],
          correctOptionId: 'A',
          explanation: 'Even if a user is tricked onto a spoofed domain, browser WebAuthn origin checks refuse to match the real passkey.',
          whyItMatters: 'Origin-bound authentication stops real-time phishing proxy attacks.',
        },
        {
          id: 'phf-q5',
          question: 'Which emotional cue is most commonly manufactured inside phishing lures?',
          topic: 'Psychological Hooks',
          options: [
            { id: 'A', text: 'Artificial urgency, panic, or fear of immediate account loss or missed prize deadlines' },
            { id: 'B', text: 'Calm reminders to check documentation at your leisure' },
            { id: 'C', text: 'Encouragement to call the bank’s printed official number' },
            { id: 'D', text: 'Clear explanation of domain verification' },
          ],
          correctOptionId: 'A',
          explanation: 'Urgency pushes victims to act rapidly before verifying sender domains or thinking carefully.',
          whyItMatters: 'Treating urgent payment/login demands as pause triggers prevents rushed mistakes.',
        },
      ],
      relatedTools: [
        {
          title: 'URL Structure Explainer',
          href: '/tools/url-explainer',
          description: 'Dissect suspicious subdomains, userinfo `@` traps, and lookalike paths.',
        },
        {
          title: 'Phishing Detective & Scam Sandbox',
          href: '/scam-awareness/simulator',
          description: 'Practice spotting deceptive lures across 5 interactive cases.',
        },
      ],
      relatedTopics: [
        { title: 'Phishing Interactive Lab', href: '/scam-awareness/types/phishing' },
        { title: 'What Is Phishing?', href: '/blog/what-is-phishing' },
      ],
    },
    {
      lessonId: 'upi-and-qr-scams',
      lessonSlug: 'upi-and-qr-scams',
      pathId: 'phishing-and-scam-awareness',
      order: 2,
      title: 'UPI and QR Scams',
      estimatedMinutes: 30,
      summary:
        'Understand the golden rules of digital payments: why receiving money NEVER requires scanning a QR code, entering a UPI PIN, or approving a Collect request.',
      learningObjectives: [
        'Distinguish "Send/Pay" flows (PIN + QR scan required) from "Receive" flows (zero PIN or QR needed).',
        'Spot fake payment screenshots, Collect-request traps, and sticker QR overlays on merchant stands.',
        'Recognize malicious QR codes (`quishing`) redirecting to spoofed login or payment portals.',
      ],
      theoryParagraphs: [
        'Instant QR-based and UPI payment platforms have made everyday transactions effortless—and made payment manipulation scams common among marketplace buyers, sellers, and travelers. Understanding one core design rule prevents almost all payment-request fraud: **entering your UPI/payment PIN ONLY ever authorizes money leaving your account. You NEVER enter a PIN or scan a QR code to receive money.**',
        'Scammers routinely contact online marketplace sellers claiming to send an advance deposit—then send a "Collect / Request Money" prompt or QR code disguised with notes like "Scan and enter PIN to receive refund/advance." The moment the seller enters their PIN, funds are debited instead of credited.',
        'QR codes also introduce "Quishing" (QR phishing) and physical sticker-swapping: attackers paste a rogue QR sticker over a real cafe or parking meter sign, or embed a QR code inside an email/PDF to bypass text link scanners and land victims on spoofed payment or login URLs.',
      ],
      importantConcepts: [
        {
          title: 'PIN = Money Leaving',
          description:
            'Digital payment PINs authorize outbound transfers only. Receiving a payment happens silently to your verified ID/bank without PIN entry.',
          tag: 'Payment Rule #1',
        },
        {
          title: 'UPI Collect / Request Spoofing',
          description:
            'Scammers write misleading labels like "₹2,500 Refund Credited" inside the memo of a Collect request hoping victims tap Pay + enter PIN without reading.',
          tag: 'Deception',
        },
        {
          title: 'Quishing & QR Tampering',
          description:
            'QR codes hide underlying URLs until scanned; always preview the exact decoded domain and check physical payment stickers for tampering.',
          tag: 'QR Risk',
        },
      ],
      practicalExamples: [
        {
          title: 'Used-Furniture Marketplace Buyer Trap',
          detail:
            'A buyer claims they sent a ₹5,000 advance and sends a QR code asking the seller to scan and enter PIN to "claim" the funds.',
          defensiveTakeaway:
            'Refuse immediately—legitimate buyers pay to your UPI ID/bank without you ever scanning or entering a PIN.',
        },
        {
          title: 'Verifying QR Destinations',
          detail:
            'Checking the URL preview popup after scanning a printed sign—and confirming the payee name displayed inside the payment app matches the shop counter.',
          defensiveTakeaway:
            'Mismatch between the merchant name on screen and the store counter signals a tampered QR sticker.',
        },
      ],
      fictionalScenario: {
        title: 'The Fake Refund QR Code',
        context:
          'In a fictional scenario, Priya lists a study desk on a local classifieds site. A caller says they will send a token deposit immediately.',
        whatHappened:
          'Instead of sending money, the caller texts a QR code image claiming "Scan this QR and approve with PIN so the business account releases your deposit."',
        resolution:
          'Remembering that receiving funds never requires a PIN or QR scan, Priya declines, blocks the caller, and warns marketplace support.',
      },
      defensivePractices: [
        'NEVER enter your UPI/wallet PIN or scan a QR code to "receive" a refund, prize, or buyer deposit.',
        'Read the full transaction screen ("Paying to..." vs "Requesting from...") carefully before entering any PIN.',
        'Inspect physical payment QR stands for pasted replacement stickers and verify the recipient name on screen.',
        'Verify real bank balance updates directly inside your banking app—never trust forwarded payment-success screenshots.',
      ],
      keyTakeaways: [
        'PIN entry strictly sends money out—it is never required to receive funds.',
        'Payment screenshots are trivially forged; verify settled credits inside your own bank/UPI transaction history.',
        'Always inspect QR-decoded URLs and on-screen payee names before proceeding.',
      ],
      knowledgeCheck: [
        {
          id: 'upi-q1',
          question: 'When someone wants to SEND money to your bank/UPI account, do you ever need to enter your UPI PIN or scan a QR code they sent you?',
          topic: 'Core Payment Rule',
          options: [
            { id: 'A', text: 'Yes, for amounts over 1,000' },
            { id: 'B', text: 'No—entering a PIN or scanning a payment QR only sends money OUT; receiving requires zero PIN entry' },
            { id: 'C', text: 'Yes, only on weekends' },
            { id: 'D', text: 'Yes, if it is labeled "Refund"' },
          ],
          correctOptionId: 'B',
          explanation: 'UPI/payment PINs strictly authorize outbound debits. Any prompt asking for your PIN to "receive" funds is a scam.',
          whyItMatters: 'This single rule stops the vast majority of marketplace and refund payment scams.',
        },
        {
          id: 'upi-q2',
          question: 'A caller sends a WhatsApp screenshot showing "Payment Successful" and asks you to hand over an item or refund an "extra zero" they typed. What should you do?',
          topic: 'Forged Screenshots',
          options: [
            { id: 'A', text: 'Send back the difference immediately' },
            { id: 'B', text: 'Open your own official bank/UPI app directly and verify actual settled balance and transaction history—never trust screenshots' },
            { id: 'C', text: 'Scan their QR code to verify' },
            { id: 'D', text: 'Share your OTP' },
          ],
          correctOptionId: 'B',
          explanation: 'Fake payment receipt generators and edited screenshots take seconds to fabricate.',
          whyItMatters: 'Always verify funds directly inside your own banking/payment app.',
        },
        {
          id: 'upi-q3',
          question: 'What is "Quishing"?',
          topic: 'QR Phishing',
          options: [
            { id: 'A', text: 'Phishing attacks delivered via malicious QR codes hiding deceptive login or payment URLs' },
            { id: 'B', text: 'A fast SQL database query' },
            { id: 'C', text: 'Updating router firmware' },
            { id: 'D', text: 'Encrypting a backup drive' },
          ],
          correctOptionId: 'A',
          explanation: 'QR codes obscure raw links visually and often bypass email link filters, leading victims onto spoofed pages.',
          whyItMatters: 'Always inspect the preview URL revealed by your camera before opening a QR link.',
        },
        {
          id: 'upi-q4',
          question: 'Before entering your payment PIN at a shop counter after scanning a QR stand, what should you check on screen?',
          topic: 'Payee Verification',
          options: [
            { id: 'A', text: 'Confirm the displayed verified merchant/payee name matches the store you are paying' },
            { id: 'B', text: 'Check whether the QR poster is colorful' },
            { id: 'C', text: 'Disable screen lock' },
            { id: 'D', text: 'Turn off mobile data' },
          ],
          correctOptionId: 'A',
          explanation: 'Physical QR sticker swaps redirect funds to a scammer’s account; checking the payee name catches mismatched recipients.',
          whyItMatters: 'Two seconds of payee verification stops physical QR tampering.',
        },
        {
          id: 'upi-q5',
          question: 'A scammer sends a Collect request whose memo reads "Click Pay + Enter PIN to RECEIVE ₹3,000 cashback". What happens if you enter your PIN?',
          topic: 'Collect Request Fraud',
          options: [
            { id: 'A', text: '₹3,000 is debited FROM your account to the scammer' },
            { id: 'B', text: '₹3,000 is credited to your savings' },
            { id: 'C', text: 'Your bank closes the scammer automatically' },
            { id: 'D', text: 'Your PIN resets safely' },
          ],
          correctOptionId: 'A',
          explanation: 'The memo text is arbitrary text written by the requester—approving a Collect request with your PIN always sends money out.',
          whyItMatters: 'Ignore misleading note descriptions; look at whether the action is Pay vs Receive.',
        },
      ],
      relatedTools: [
        {
          title: 'QR Code Scam Guide',
          href: '/scam-awareness/types/qr',
          description: 'Review detailed red flags for physical and digital QR traps.',
        },
        {
          title: 'Banking & Payment Scams Guide',
          href: '/scam-awareness/types/banking-payment',
          description: 'Explore Collect-request and OTP fraud prevention steps.',
        },
      ],
      relatedTopics: [
        { title: 'Scam Response Recovery Steps', href: '/scam-awareness/response' },
      ],
    },
    {
      lessonId: 'fake-job-scams',
      lessonSlug: 'fake-job-scams',
      pathId: 'phishing-and-scam-awareness',
      order: 3,
      title: 'Fake Job Scams',
      estimatedMinutes: 25,
      summary:
        'Detect fraudulent recruitment offers, advance-fee "training/equipment" scams, task-scam pyramids, and identity-harvesting interviews.',
      learningObjectives: [
        'Recognize hallmark red flags of fake job and remote "like/review task" scams.',
        'Explain why legitimate employers never ask applicants to pay fees or deposit fake checks for home-office gear.',
        'Verify recruiters independently through official company careers portals.',
      ],
      theoryParagraphs: [
        'Fake job scams target students, graduates, and job seekers with promises of effortless remote income, flexible hours, and instant hiring without real interviews. Common variations include "task scams" (paying tiny rewards at first for liking posts or rating apps, then demanding larger upfront "VIP deposits" to unlock trapped earnings), fake home-office equipment checks (where a check bounces weeks later after you wired money to a fake vendor), and advance-fee registration/training charges.',
        'Scammers impersonate well-known tech, logistics, or HR firms using free webmail addresses (`hr-company@gmail.com`) or newly registered lookalike domains, conducting interviews solely via encrypted chat messages rather than verifiable company video calls or official recruitment portals.',
        'Two non-negotiable rules protect every job seeker: legitimate employers NEVER charge applicants to apply, interview, or unlock salary payouts, and NEVER ask you to deposit a check and wire back part of it to an "equipment vendor."',
      ],
      importantConcepts: [
        {
          title: 'Advance-Fee & Task Scams',
          description:
            'Requiring upfront "security deposits", "ID verification fees", or "recharge top-ups" to earn wages—real employment pays you, never the reverse.',
          tag: 'Financial Trap',
        },
        {
          title: 'Overpayment / Fake Equipment Check',
          description:
            'Banks make check funds appear available temporarily before clearing fails days later—causing victims who wired "vendor fees" to owe the full loss.',
          tag: 'Check Fraud',
        },
        {
          title: 'Official Career Portal Verification',
          description:
            'Looking up the company’s official `.com`/careers page directly and checking the recruiter’s email domain stops impersonators cold.',
          tag: 'Verification',
        },
      ],
      practicalExamples: [
        {
          title: 'The "No-Interview Instant Offer" Red Flag',
          detail:
            'Receiving an instant offer letter via Telegram/WhatsApp promising $400/day for clicking product listings after paying a $50 starter tier.',
          defensiveTakeaway:
            'Any "job" requiring personal deposits to unlock tasks or commissions is a task-scam fraud.',
        },
        {
          title: 'Protecting Identity Documents Early',
          detail:
            'Refusing to upload passport scans, tax IDs, or bank routing info before verifying a legitimate offer and HR portal.',
          defensiveTakeaway:
            'Many fake job postings exist solely to harvest government IDs for identity theft.',
        },
      ],
      fictionalScenario: {
        title: 'The Lookalike HR Email Offer',
        context:
          'In a fictional scenario, a recent graduate receives an unsolicited message offering a remote analyst role at a recognizable cloud brand, sent from `talent-team@brand-careers-global.example`.',
        whatHappened:
          'After a 10-minute text chat, the "recruiter" sends a congratulatory offer requesting a refundable $150 background-check fee via instant gift card or payment app.',
        resolution:
          'The graduate checks the real company’s official careers site, sees no matching requisition and an explicit warning that they never charge fees or interview over gift-card requests, and blocks the sender.',
      },
      defensivePractices: [
        'Never pay registration, training, equipment, or "account recharge" fees to get or keep a job.',
        'Verify recruiter email domains against the official company website and careers portal.',
        'Beware of text-only chat interviews offering unrealistically high pay for simple repetitive clicks.',
        'Guard government IDs and bank details until you have verified the employer independently.',
      ],
      keyTakeaways: [
        'Real employers pay employees—any request to pay fees upfront or recharge a work portal is a scam.',
        'Check-clearing rules mean temporary bank balance credits can reverse days later.',
        'Independent domain and careers-portal verification catches recruiter impersonation immediately.',
      ],
      knowledgeCheck: [
        {
          id: 'job-q1',
          question: 'Which request is the clearest indicator of a recruitment or job scam?',
          topic: 'Red Flags',
          options: [
            { id: 'A', text: 'Scheduling a live technical interview via the company’s official corporate email domain' },
            { id: 'B', text: 'Asking you to pay an upfront "onboarding fee", "deposit", or "task recharge" to start earning or withdraw wages' },
            { id: 'C', text: 'Listing specific skills required on their official careers page' },
            { id: 'D', text: 'Checking two professional references after final interviews' },
          ],
          correctOptionId: 'B',
          explanation: 'Legitimate companies never require job candidates to pay upfront fees or deposit money to unlock salaries.',
          whyItMatters: 'Refusing all upfront job fees eliminates both advance-fee and task-scam traps.',
        },
        {
          id: 'job-q2',
          question: 'Why is the "remote equipment check" scam (where they send a check and ask you to wire money to a laptop vendor) so dangerous?',
          topic: 'Check Clearing',
          options: [
            { id: 'A', text: 'Banks initially display check funds before clearing fails days later—leaving you personally liable for the money you wired away' },
            { id: 'B', text: 'Laptops cannot ship internationally' },
            { id: 'C', text: 'Checks convert automatically to HTTPS' },
            { id: 'D', text: 'It only affects desktop browsers' },
          ],
          correctOptionId: 'A',
          explanation: 'Available funds do not mean cleared funds; when the fraudulent check bounces, the bank deducts the full amount from your account.',
          whyItMatters: 'Never accept a check and send part of it elsewhere.',
        },
        {
          id: 'job-q3',
          question: 'How should you verify an unsolicited recruiter claiming to represent a well-known company?',
          topic: 'Verification',
          options: [
            { id: 'A', text: 'Trust the logo pasted inside their PDF attachment' },
            { id: 'B', text: 'Visit the company’s official website independently, check their official careers portal, and confirm the recruiter’s true email domain' },
            { id: 'C', text: 'Send your passport photo first to see if they respond' },
            { id: 'D', text: 'Install their remote desktop app for an interview' },
          ],
          correctOptionId: 'B',
          explanation: 'Logos and PDFs are trivially copied; independent domain and careers-page verification confirms authenticity.',
          whyItMatters: 'Takes two minutes and protects both your wallet and identity documents.',
        },
        {
          id: 'job-q4',
          question: 'How do modern "task scams" hook victims before demanding large deposits?',
          topic: 'Task Scams',
          options: [
            { id: 'A', text: 'They pay out a tiny initial reward for trivial clicks to build false trust, then demand escalating deposits to unlock larger "combo tasks"' },
            { id: 'B', text: 'They install Linux updates' },
            { id: 'C', text: 'They require 5 years of coding tests' },
            { id: 'D', text: 'They use hardware security keys' },
          ],
          correctOptionId: 'A',
          explanation: 'Small initial payouts bait victims into believing the fake platform is legitimate before locking larger sums behind impossible deposit tiers.',
          whyItMatters: 'Never pay personal money into a work dashboard to withdraw earnings.',
        },
        {
          id: 'job-q5',
          question: 'Why do scammers sometimes run fake job ads without asking for money at all?',
          topic: 'Identity Theft',
          options: [
            { id: 'A', text: 'To harvest resumes, home addresses, bank details, and government ID scans for identity theft and account opening' },
            { id: 'B', text: 'To teach SQL parameterization' },
            { id: 'C', text: 'To improve search engine sitemaps' },
            { id: 'D', text: 'To test Wi-Fi passwords' },
          ],
          correctOptionId: 'A',
          explanation: 'Fraudulent onboarding forms collect sensitive identity documents that can be abused for financial fraud.',
          whyItMatters: 'Withhold government IDs and banking info until employer legitimacy is confirmed.',
        },
      ],
      relatedTools: [
        {
          title: 'Fake Job Scams Deep-Dive',
          href: '/scam-awareness/types/job',
          description: 'Explore warning patterns and recovery guidance for employment scams.',
        },
      ],
      relatedTopics: [
        { title: 'Scam Spotter Red Flags', href: '/scam-awareness/red-flags' },
      ],
    },
    {
      lessonId: 'online-shopping-fraud',
      lessonSlug: 'online-shopping-fraud',
      pathId: 'phishing-and-scam-awareness',
      order: 4,
      title: 'Online Shopping Fraud',
      estimatedMinutes: 25,
      summary:
        'Spot counterfeit e-commerce storefronts, deep-discount social ad traps, off-platform payment requests, and non-delivery scams.',
      learningObjectives: [
        'Inspect unfamiliar online stores for domain age, policy plagiarism, contact verification, and payment protections.',
        'Explain why off-platform wire transfers, gift cards, and crypto eliminate buyer dispute protection.',
        'Use virtual cards and official marketplace checkout channels safely.',
      ],
      theoryParagraphs: [
        'Fraudulent online shops often advertise heavily on social media feeds with polished product photos stolen from real designers and unrealistically steep discounts ("80% off luxury electronics—today only!"). When buyers pay, either nothing arrives, a cheap counterfeit trinket ships to generate a fake tracking number, or payment card details are harvested.',
        'Inspecting an unfamiliar store takes under a minute: check the exact domain spelling (avoid lookalikes), inspect "About Us" and "Return Policy" pages for awkward copy-pasted text mentioning different store names, confirm a verifiable physical address and real customer support, and search independent reviews outside the store’s own website.',
        'How you pay matters just as much as where you buy. Staying inside protected marketplace checkouts using credit cards or regulated payment processors preserves chargeback dispute rights if goods never arrive. Scammers routinely push buyers off-platform ("Pay by direct bank transfer, gift card, or crypto for extra 15% discount") specifically because those methods are irreversible.',
      ],
      importantConcepts: [
        {
          title: 'Too-Good-To-Be-True Pricing',
          description:
            'Authentic high-demand electronics or branded goods rarely sell new at 70–90% below market value on obscure newly registered domains.',
          tag: 'Pricing Red Flag',
        },
        {
          title: 'Off-Platform Payment Trap',
          description:
            'Moving conversations or payments off official shopping platforms strips away buyer protection and escrow guarantees.',
          tag: 'Payment Protection',
        },
        {
          title: 'Virtual Cards & Spending Caps',
          description:
            'Using single-use or merchant-locked virtual cards limits exposure if a small merchant’s checkout is ever compromised.',
          tag: 'Defense',
        },
      ],
      practicalExamples: [
        {
          title: 'Inspecting Storefront Legitimacy',
          detail:
            'Checking whether an ad-promoted store has real customer reviews on independent forums, coherent contact info, and normal shipping timelines.',
          defensiveTakeaway:
            'Never trust testimonials hosted exclusively on the store’s own product page.',
        },
        {
          title: 'Refusing Off-Platform Marketplace Wires',
          detail:
            'A marketplace seller insists you pay via direct bank transfer outside the app to "save platform fees."',
          defensiveTakeaway:
            'Insisting on off-app payment is a classic sign the seller intends to vanish after payment.',
        },
      ],
      fictionalScenario: {
        title: 'The Flash-Sale Sneaker Ad',
        context:
          'In a fictional scenario, a shopper clicks a social ad offering limited-edition headphones at 85% off on `audio-outlet-clearance.example`.',
        whatHappened:
          'Before checking out, the shopper checks the URL and notices the store was created days ago, has no valid phone line, and offers an extra discount only for direct instant bank transfers.',
        resolution:
          'The shopper closes the tab, buys through an authorized retailer using a virtual card with transaction alerts, and reports the fraudulent ad.',
      },
      defensivePractices: [
        'Inspect exact URL domains rather than clicking straight into impulse checkout from social feeds.',
        'Pay with protected credit/virtual cards inside official platform checkouts—never gift cards, crypto, or direct transfers for unknown sellers.',
        'Search the store domain name + "reviews" or "scam" before entering payment details.',
      ],
      keyTakeaways: [
        'Professional design and HTTPS padlocks do NOT make a pop-up storefront trustworthy.',
        'Keep every message and payment inside protected checkout systems with clear dispute rights.',
        'Virtual cards and instant transaction alerts limit damage if a merchant leaks card data.',
      ],
      knowledgeCheck: [
        {
          id: 'shop-q1',
          question: 'Why do fraudulent e-commerce sellers ask buyers to pay outside the official marketplace via gift cards or instant bank transfer?',
          topic: 'Payment Protection',
          options: [
            { id: 'A', text: 'Those payment methods are irreversible and bypass official marketplace buyer-protection and chargeback disputes' },
            { id: 'B', text: 'Credit cards do not work over HTTPS' },
            { id: 'C', text: 'Gift cards speed up postal delivery' },
            { id: 'D', text: 'Direct transfers add automatic warranty coverage' },
          ],
          correctOptionId: 'A',
          explanation: 'Irreversible transfers leave buyers with virtually no recourse once the seller disappears.',
          whyItMatters: 'Always keep payments on reversible, dispute-protected checkout rails.',
        },
        {
          id: 'shop-q2',
          question: 'Which combination is a strong warning sign of a fake pop-up shopping website?',
          topic: 'Storefront Inspection',
          options: [
            { id: 'A', text: '85% off brand-new flagship electronics + countdown timer + no verifiable phone/address + copy-pasted policy text' },
            { id: 'B', text: 'Standard retail pricing + transparent return address + verified marketplace checkout' },
            { id: 'C', text: 'Working search filter + clear FAQ page' },
            { id: 'D', text: 'HTTPS encryption on the official manufacturer domain' },
          ],
          correctOptionId: 'A',
          explanation: 'Impossible discounts paired with fake urgency timers and sloppy policy pages characterize disposable scam storefronts.',
          whyItMatters: 'Pausing for 30 seconds of inspection saves hours of dispute trouble.',
        },
        {
          id: 'shop-q3',
          question: 'How does using a merchant-locked or single-use virtual card protect online shoppers?',
          topic: 'Virtual Cards',
          options: [
            { id: 'A', text: 'Even if the store’s database leaks later, the single-use or locked card number cannot be charged elsewhere' },
            { id: 'B', text: 'It hides shipping addresses from postal carriers' },
            { id: 'C', text: 'It repairs cracked phone screens' },
            { id: 'D', text: 'It removes sales tax' },
          ],
          correctOptionId: 'A',
          explanation: 'Single-use or merchant-locked virtual cards isolate card numbers per merchant.',
          whyItMatters: 'Prevents leaked store card dumps from harming your primary bank account.',
        },
        {
          id: 'shop-q4',
          question: 'Are 5-star product reviews displayed directly on an unknown website’s own homepage reliable proof of legitimacy?',
          topic: 'Review Verification',
          options: [
            { id: 'A', text: 'No—scam site operators easily write or fabricate fake testimonials on their own site; check independent sources' },
            { id: 'B', text: 'Yes, browsers verify every review automatically' },
            { id: 'C', text: 'Yes, if there are star icons' },
            { id: 'D', text: 'Only when sorted newest first' },
          ],
          correctOptionId: 'A',
          explanation: 'Site owners have total control over text displayed on their own pages.',
          whyItMatters: 'Independent external reviews and merchant history provide far stronger verification.',
        },
        {
          id: 'shop-q5',
          question: 'What should you check after clicking a shopping ad before entering payment details?',
          topic: 'Domain Check',
          options: [
            { id: 'A', text: 'That the browser address bar shows the real trusted brand domain—not a lookalike variation' },
            { id: 'B', text: 'That the page background is dark' },
            { id: 'C', text: 'That the font size is 16px' },
            { id: 'D', text: 'That cookies are blocked globally' },
          ],
          correctOptionId: 'A',
          explanation: 'Ad networks sometimes fail to catch lookalike domains impersonating famous brands.',
          whyItMatters: 'Verifying the address bar catches spoofed storefronts immediately.',
        },
      ],
      relatedTools: [
        {
          title: 'URL Structure Explainer',
          href: '/tools/url-explainer',
          description: 'Check unfamiliar shopping domain structures safely.',
        },
        {
          title: 'Fake Website Warning Signs',
          href: '/blog/fake-website-warning-signs',
          description: 'Read our visual checklist for spotting fraudulent storefronts.',
        },
      ],
      relatedTopics: [
        { title: 'Online Shopping & Scam Directory', href: '/scam-awareness/types' },
      ],
    },
    {
      lessonId: 'social-engineering',
      lessonSlug: 'social-engineering',
      pathId: 'phishing-and-scam-awareness',
      order: 5,
      title: 'Social Engineering',
      estimatedMinutes: 30,
      summary:
        'Understand psychological manipulation—authority, urgency, reciprocity, and AI voice/video pretexting—and build calm verification reflexes.',
      learningObjectives: [
        'Identify the core psychological levers used in social engineering (authority, urgency, fear, scarcity, helpfulness).',
        'Explain pretexting and modern AI-assisted impersonation (voice cloning / deepfake executive requests).',
        'Practice independent callback verification and family/team safe-word protocols.',
      ],
      theoryParagraphs: [
        'Social engineering is the art of manipulating human psychology rather than breaking cryptographic algorithms. Whether over email, phone call, chat, or in person, a social engineer constructs a believable story ("pretext") designed to trigger an emotional reaction—fear of trouble, eagerness to help a boss, excitement over windfall rewards, or time panic—so the target bypasses standard verification checks.',
        'With modern generative AI, attackers can now clone short samples of a person’s voice from public social media clips or mimic writing styles convincingly in business email compromise (BEC) and "grandparent/family emergency" call scams. Caller ID numbers are also trivially spoofed over VoIP networks, meaning seeing a bank’s or family member’s name on Caller ID proves nothing by itself.',
        'The universal antidote to social engineering is **friction + out-of-band confirmation**: hang up or pause the chat, contact the person or organization using a previously trusted phone number or official channel you initiate yourself, and never move money, share MFA codes, or bypass policy based on urgency alone.',
      ],
      importantConcepts: [
        {
          title: 'Pretexting & Authority Impersonation',
          description:
            'Posing as an IT admin, bank investigator, CEO, or government agent demanding confidential compliance ("Keep this confidential—wire immediately").',
          tag: 'Manipulation',
        },
        {
          title: 'Caller ID Spoofing & AI Voice Cloning',
          description:
            'Caller ID displays and realistic voices can both be fabricated; identity on urgent phone calls must be verified independently.',
          tag: 'Modern Vector',
        },
        {
          title: 'Out-of-Band Verification & Safe Words',
          description:
            'Hanging up and dialing an independently known number—or checking a pre-agreed family/team verification question—breaks the attacker’s channel.',
          tag: 'Countermeasure',
        },
      ],
      practicalExamples: [
        {
          title: 'Defeating Fake Bank Fraud Calls',
          detail:
            'A caller matching your bank’s displayed Caller ID asks you to read an incoming 6-digit SMS code to "cancel a fraud charge."',
          defensiveTakeaway:
            'Hang up immediately and call the official number printed on the back of your debit/credit card.',
        },
        {
          title: 'Dual-Control Financial Approvals',
          detail:
            'Organizations require verbal confirmation via a pre-registered directory phone number before executing urgent wire transfers or bank-account updates.',
          defensiveTakeaway:
            'Never confirm a payment change using a phone number printed inside the suspicious email itself.',
        },
      ],
      fictionalScenario: {
        title: 'The AI-Cloned Voice Emergency Call',
        context:
          'In a fictional scenario, a parent receives a panicked call sounding remarkably like their college-aged son claiming he had a minor car accident and needs an immediate instant transfer for tow release.',
        whatHappened:
          'Instead of wiring funds immediately under panic, the parent remembers their family safe-word rule, hangs up, and calls their son’s direct saved mobile number.',
        resolution:
          'The son answers calmly from his dorm library—completely safe—exposing the call as an AI-voiced impersonation attempt.',
      },
      defensivePractices: [
        'Treat extreme urgency + secrecy ("do not tell anyone, pay right now") as an immediate verification trigger.',
        'Never verify a suspicious message using contact details included inside that same message—use pre-saved numbers or official cards.',
        'Establish a private family safe word or dual-approval rule at work for high-risk money/credential actions.',
        'Remember: legitimate banks and IT teams NEVER need your password or 6-digit MFA approval codes.',
      ],
      keyTakeaways: [
        'Social engineers hack human stress and helpfulness rather than software encryption.',
        'Caller ID and realistic voices no longer guarantee speaker identity in an era of VoIP spoofing and AI audio.',
        'Pausing and verifying out-of-band neutralizes almost every pretext attack.',
      ],
      knowledgeCheck: [
        {
          id: 'soc-q1',
          question: 'Why does seeing your bank’s official phone number on your phone’s Caller ID screen NOT guarantee the bank is calling?',
          topic: 'Caller ID Spoofing',
          options: [
            { id: 'A', text: 'Scammers easily spoof outgoing Caller ID numbers; always hang up and dial the trusted number from the back of your card' },
            { id: 'B', text: 'Banks never have phone numbers' },
            { id: 'C', text: 'Mobile carriers block all bank calls' },
            { id: 'D', text: 'HTTPS encrypts phone screens' },
          ],
          correctOptionId: 'A',
          explanation: 'VoIP spoofing lets callers display any number they choose on incoming Caller ID.',
          whyItMatters: 'Initiating the call yourself ensures you reach the authentic institution.',
        },
        {
          id: 'soc-q2',
          question: 'What is "pretexting" in social engineering?',
          topic: 'Pretexting',
          options: [
            { id: 'A', text: 'Inventing a believable persona or scenario (e.g., IT auditor or distressed executive) to persuade targets to break rules or share secrets' },
            { id: 'B', text: 'Testing CSS font sizes before launch' },
            { id: 'C', text: 'Backing up files to an external SSD' },
            { id: 'D', text: 'Encrypting DNS traffic' },
          ],
          correctOptionId: 'A',
          explanation: 'Pretexting creates false authority or trust contexts to extract sensitive information or approvals.',
          whyItMatters: 'Recognizing the script helps you pause and verify independently.',
        },
        {
          id: 'soc-q3',
          question: 'A "CEO" emails Finance asking for an urgent confidential vendor wire change and lists a new mobile number to call if questions arise. How should Finance verify?',
          topic: 'Out-of-Band Verification',
          options: [
            { id: 'A', text: 'Call the mobile number written inside the email' },
            { id: 'B', text: 'Verify directly with the CEO or vendor via a previously known internal directory number or in-person/verified channel' },
            { id: 'C', text: 'Send the wire first and verify next week' },
            { id: 'D', text: 'Share the bank password by reply email' },
          ],
          correctOptionId: 'B',
          explanation: 'Numbers inside a suspicious email route directly back to the attacker.',
          whyItMatters: 'Always use pre-established directory contacts for out-of-band confirmation.',
        },
        {
          id: 'soc-q4',
          question: 'If a caller claims to be from IT support and asks you to read out the 6-digit authenticator code on your phone to "sync your account", what should you do?',
          topic: 'OTP Protection',
          options: [
            { id: 'A', text: 'Read the code quickly so IT can help' },
            { id: 'B', text: 'Refuse—legitimate IT and support teams never ask for your password or MFA codes; end the call and report it' },
            { id: 'C', text: 'Send a screenshot of your vault' },
            { id: 'D', text: 'Disable MFA temporarily' },
          ],
          correctOptionId: 'B',
          explanation: 'Attackers request live MFA codes when actively trying to log into your account.',
          whyItMatters: 'Never read or forward MFA codes or click Approve on unsolicited prompts.',
        },
        {
          id: 'soc-q5',
          question: 'Why are family "safe words" useful today alongside technical security tools?',
          topic: 'AI Impersonation Defense',
          options: [
            { id: 'A', text: 'Even if AI clones a relative’s voice from online clips, the impersonator cannot know a private offline safe word' },
            { id: 'B', text: 'They encrypt SMS carriers' },
            { id: 'C', text: 'They speed up browser tabs' },
            { id: 'D', text: 'They patch router firmware' },
          ],
          correctOptionId: 'A',
          explanation: 'Shared offline knowledge foils realistic AI audio impersonation during panic calls.',
          whyItMatters: 'Simple human verification protocols counter modern AI voice cloning.',
        },
      ],
      relatedTools: [
        {
          title: 'Scam Detection Sandbox',
          href: '/scam-awareness/simulator',
          description: 'Analyze simulated phishing and social engineering scenarios.',
        },
        {
          title: 'Scam IQ Challenge',
          href: '/scam-awareness/challenge',
          description: 'Test your instincts across realistic fraud scenarios.',
        },
      ],
      relatedTopics: [
        { title: 'AI Scams & Deepfake Defense', href: '/blog/ai-scams' },
        { title: 'Social Engineering Guide', href: '/blog/social-engineering' },
      ],
    },
  ],
};
