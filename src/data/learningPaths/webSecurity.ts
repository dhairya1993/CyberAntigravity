import type { LearningPathDefinition } from '../../types/learningPaths';

export const WEB_APPLICATION_SECURITY_PATH: LearningPathDefinition = {
  pathId: 'web-application-security',
  pathSlug: 'web-application-security',
  title: 'Web Application Security',
  shortDescription:
    'Master how modern web apps work and defend against the most critical web risks: HTTP/HTTPS transport, OWASP Top 10 concepts, SQL injection, XSS, and secure session design.',
  difficulty: 'Intermediate/Advanced',
  estimatedDuration: '3.5 hrs',
  accentColor: 'purple',
  iconName: 'Code2',
  prerequisites: [
    'Basic familiarity with web URLs, forms, and Cybersecurity Fundamentals / Network Security concepts.',
  ],
  learningObjectives: [
    'Trace HTTP requests, TLS/HTTPS handshakes, and defensive security response headers.',
    'Explain key OWASP Top 10 risk categories including Broken Access Control and Injection.',
    'Prevent SQL Injection defensively using parameterized queries rather than fragile string sanitization.',
    'Defend against Cross-Site Scripting (XSS) through context-aware output encoding and Content Security Policy (CSP).',
    'Design resilient authentication, password hashing, and `HttpOnly`/`Secure`/`SameSite` cookie sessions.',
  ],
  lessons: [
    {
      lessonId: 'http-and-https',
      lessonSlug: 'http-and-https',
      pathId: 'web-application-security',
      order: 1,
      title: 'HTTP and HTTPS',
      estimatedMinutes: 35,
      summary:
        'Understand HTTP request/response anatomy, how TLS certificates authenticate servers and encrypt traffic, and how HSTS prevents protocol downgrades.',
      learningObjectives: [
        'Explain what TLS (HTTPS) guarantees—confidentiality, integrity, and server identity—and what it does NOT guarantee (site trustworthiness).',
        'Inspect key HTTP security headers including HSTS and Referrer-Policy.',
        'Debunk the common myth that a browser padlock means a website is safe from phishing.',
      ],
      theoryParagraphs: [
        'Every time a browser opens a web page or submits a form, it exchanges HTTP messages containing a method (`GET`, `POST`), path, headers, and optional body. Plain HTTP sends all of those headers, form passwords, and session cookies in cleartext—readable by anyone along the network path.',
        'HTTPS wraps HTTP inside TLS (Transport Layer Security). During the TLS handshake, the server presents a cryptographic certificate signed by a trusted Certificate Authority (CA) proving it controls the domain name you typed, and client and server negotiate ephemeral encryption keys. This guarantees confidentiality and integrity in transit.',
        'Crucially, however, HTTPS only proves your connection to that domain is encrypted—it does NOT verify that the domain owner is honest! Phishing sites routinely obtain free automated TLS certificates in seconds so their spoofed login pages show a valid HTTPS connection. Meanwhile, the `Strict-Transport-Security` (HSTS) response header instructs browsers to refuse plain HTTP downgrades on future visits.',
      ],
      importantConcepts: [
        {
          title: 'TLS Confidentiality, Integrity & Server Auth',
          description:
            'TLS prevents third parties on Wi-Fi or ISPs from reading or tampering with traffic between your browser and the domain.',
          tag: 'Transport',
        },
        {
          title: 'The HTTPS Phishing Myth',
          description:
            'A valid TLS connection means traffic to that server is encrypted—not that the domain belongs to a legitimate bank or brand.',
          tag: 'Critical Distinction',
        },
        {
          title: 'HSTS (Strict-Transport-Security)',
          description:
            'An HTTP response header forcing browsers to use HTTPS automatically, blocking insecure HTTP downgrade attempts.',
          tag: 'Header Defense',
        },
      ],
      practicalExamples: [
        {
          title: 'Checking Domain Spelling Despite HTTPS',
          detail:
            'Seeing HTTPS on `https://account-verify-paypa1.com` proves encryption to the attacker’s server—always inspect the registered domain itself.',
          defensiveTakeaway:
            'HTTPS protects the pipe; domain verification protects who is on the other end.',
        },
        {
          title: 'Enforcing HSTS with Preload',
          detail:
            'Setting `Strict-Transport-Security: max-age=31536000; includeSubDomains` prevents first-hop HTTP cookie interception.',
          defensiveTakeaway:
            'Serve web apps strictly over TLS 1.2/1.3 with HSTS.',
        },
      ],
      fictionalScenario: {
        title: 'The Misleading Padlock on a Lookalike Store',
        context:
          'In a fictional scenario, a shopper clicks an ad link to `https://deals-brand-outlet.example` and notices the site runs over HTTPS.',
        whatHappened:
          'Assuming "HTTPS = official verified business", the shopper enters card details before double-checking the domain or payment reputation.',
        resolution:
          'Later learning that anyone can obtain a free TLS certificate for a deceptive domain, the shopper enables browser domain-inspection habits and virtual card limits.',
      },
      defensivePractices: [
        'Always verify the exact registered domain name—never treat HTTPS alone as proof of site legitimacy.',
        'Configure production websites to redirect all HTTP port 80 requests to HTTPS and emit `Strict-Transport-Security` (HSTS).',
        'Enable HTTPS-Only Mode in your browser privacy settings.',
      ],
      keyTakeaways: [
        'HTTPS encrypts data in transit and verifies domain ownership via TLS certificates.',
        'Phishing sites use HTTPS too—domain inspection remains mandatory.',
        'HSTS stops protocol-downgrade interception automatically in modern browsers.',
      ],
      knowledgeCheck: [
        {
          id: 'http-q1',
          question: 'Does a valid HTTPS / TLS certificate guarantee that a website is legitimate and not a phishing site?',
          topic: 'HTTPS Myth',
          options: [
            { id: 'A', text: 'Yes—only verified banks can obtain TLS certificates' },
            { id: 'B', text: 'No—it only guarantees encrypted transit to that specific domain; attackers can get valid TLS certs for deceptive lookalike domains' },
            { id: 'C', text: 'Yes—TLS checks company tax records' },
            { id: 'D', text: 'Yes—it blocks all malware' },
          ],
          correctOptionId: 'B',
          explanation: 'Free automated Certificate Authorities verify domain control, not business honesty, so phishing domains also use HTTPS.',
          whyItMatters: 'You must inspect the domain name itself rather than relying on the padlock/HTTPS alone.',
        },
        {
          id: 'http-q2',
          question: 'What does the `Strict-Transport-Security` (HSTS) HTTP header instruct a browser to do?',
          topic: 'HSTS',
          options: [
            { id: 'A', text: 'Disable JavaScript on the page' },
            { id: 'B', text: 'Automatically upgrade and enforce HTTPS connections for that domain, blocking insecure HTTP downgrades' },
            { id: 'C', text: 'Share cookies across third-party domains' },
            { id: 'D', text: 'Bypass TLS errors silently' },
          ],
          correctOptionId: 'B',
          explanation: 'HSTS tells browsers never to communicate with the domain over plain HTTP for the specified duration.',
          whyItMatters: 'Prevents SSL-stripping downgrade attacks on public Wi-Fi.',
        },
        {
          id: 'http-q3',
          question: 'What risk occurs if an authenticated session cookie is sent over plain HTTP?',
          topic: 'Cleartext HTTP',
          options: [
            { id: 'A', text: 'Anyone intercepting traffic along the path can steal the cookie and hijack the session' },
            { id: 'B', text: 'CSS colors invert' },
            { id: 'C', text: 'The database automatically runs faster' },
            { id: 'D', text: 'The browser disables bookmarks' },
          ],
          correctOptionId: 'A',
          explanation: 'HTTP carries headers and cookies in plaintext, making session hijacking trivial on shared networks.',
          whyItMatters: 'Authentication cookies should always use HTTPS and the `Secure` attribute.',
        },
        {
          id: 'http-q4',
          question: 'Which three protections does TLS provide for a legitimate web session?',
          topic: 'TLS Guarantees',
          options: [
            { id: 'A', text: 'Confidentiality, Data Integrity in transit, and Cryptographic Domain Identity verification' },
            { id: 'B', text: 'Password generation, DDoS immunity, and physical theft insurance' },
            { id: 'C', text: 'SQL injection immunity and virus removal' },
            { id: 'D', text: 'Anonymous registration and zero-day immunity' },
          ],
          correctOptionId: 'A',
          explanation: 'TLS encrypts content, detects tampering via authenticated encryption, and checks the server’s certificate against trusted CAs.',
          whyItMatters: 'Knowing exact TLS boundaries prevents misapplying transport security to backend flaws.',
        },
        {
          id: 'http-q5',
          question: 'Why should developers treat `GET` requests as read-only and keep secrets out of URL query strings?',
          topic: 'HTTP Methods',
          options: [
            { id: 'A', text: 'Query string parameters appear in browser history, server access logs, and Referer headers' },
            { id: 'B', text: 'GET requests cannot send JSON' },
            { id: 'C', text: 'Browsers block GET requests over HTTPS' },
            { id: 'D', text: 'GET deletes cookies' },
          ],
          correctOptionId: 'A',
          explanation: 'Sensitive tokens or passwords placed in URLs leak into logs, bookmarks, and browser history.',
          whyItMatters: 'Sensitive data belongs in encrypted `POST` bodies or secure headers/cookies—never URLs.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'Inspect how HSTS, CSP, and X-Frame-Options harden HTTP responses.',
        },
        {
          title: 'URL Structure Explainer',
          href: '/tools/url-explainer',
          description: 'See how URL schemes, hostnames, and query parameters expose or hide data.',
        },
      ],
      relatedTopics: [
        { title: 'HTTPS & Padlock Explained', href: '/blog/https-explained' },
        { title: 'Network Security Path', href: '/learning-paths/network-security' },
      ],
    },
    {
      lessonId: 'owasp-top-10-concepts',
      lessonSlug: 'owasp-top-10-concepts',
      pathId: 'web-application-security',
      order: 2,
      title: 'OWASP Top 10 Concepts',
      estimatedMinutes: 40,
      summary:
        'Survey the OWASP Top 10 web application security risks—especially Broken Access Control, Injection, Misconfigurations, and Vulnerable Components.',
      learningObjectives: [
        'Explain what the OWASP Top 10 represents and why Broken Access Control ranks #1.',
        'Identify server-side enforcement principles so client-side UI hiding is never mistaken for authorization.',
        'Recognize Cryptographic Failures, Security Misconfigurations, and SSRF at a conceptual level.',
      ],
      theoryParagraphs: [
        'The OWASP Top 10 is a globally respected awareness document maintained by the Open Worldwide Application Security Project summarizing the most critical security risks facing web applications. For developers and security analysts, it acts as a shared checklist of common design mistakes.',
        'Broken Access Control consistently sits at the very top of web risk lists. It occurs when an application checks permissions in the browser UI (like hiding an "Admin" button) or forgets to verify resource ownership on the server API—allowing a signed-in user to manipulate an ID parameter (`/api/orders/1002`) and access someone else’s private records (IDOR / BOLA).',
        'Other high-impact OWASP categories include Cryptographic Failures (storing plaintext passwords or weak hashes instead of Argon2/bcrypt, or transmitting secrets without TLS), Injection (untrusted input interpreted as SQL/command syntax), Security Misconfiguration (default admin credentials, verbose stack traces, overly open CORS/storage permissions), and Vulnerable/Outdated Components.',
      ],
      importantConcepts: [
        {
          title: 'Broken Access Control (IDOR / BOLA)',
          description:
            'Failing to verify server-side on every request that the authenticated caller owns or is permitted to act on the requested resource ID.',
          tag: 'OWASP A01',
        },
        {
          title: 'Server-Side Enforcement',
          description:
            'Client-side UI hiding or JavaScript validation improves UX, NEVER security—all authorization and input checks must execute on the server.',
          tag: 'Core Rule',
        },
        {
          title: 'Security Misconfiguration & Outdated Components',
          description:
            'Leaving debug modes enabled, public cloud buckets writable, or unpatched framework packages creates avoidable high-severity openings.',
          tag: 'OWASP A05/A06',
        },
      ],
      practicalExamples: [
        {
          title: 'Fixing IDOR with Ownership Scoping',
          detail:
            'Querying `WHERE id = $1 AND user_id = $2` (using the server-verified session user ID) rather than `WHERE id = $1` alone.',
          defensiveTakeaway:
            'Bind every database lookup to the authenticated identity from the server session.',
        },
        {
          title: 'Strong Password Storage (Argon2id / bcrypt)',
          detail:
            'Never storing reversible encrypted passwords or bare SHA-256 hashes—always using slow, salted adaptive password hashing (`Argon2id`, `bcrypt`, or `scrypt`).',
          defensiveTakeaway:
            'Even if a database backup leaks, slow salted hashes resist offline GPU cracking.',
        },
      ],
      fictionalScenario: {
        title: 'The Hidden React Button That Was Not Authorization',
        context:
          'In a fictional scenario, a student event app hides the "Export Attendee List" button from regular members in the frontend UI while leaving the underlying `/api/export` endpoint checking only whether the caller is logged in.',
        whatHappened:
          'During an authorized pre-launch code review, a teammate calls `/api/export` directly as a regular attendee and receives the CSV.',
        resolution:
          'Developers add strict server-side `if (session.role !== "organizer") return 403` enforcement inside the API route and add automated authorization regression tests.',
      },
      defensivePractices: [
        'Enforce authentication and resource-ownership authorization on every server route—never rely on hidden UI buttons.',
        'Hash stored user passwords exclusively with modern salted memory-hard KDFs (`Argon2id`, `scrypt`, or `bcrypt`).',
        'Audit dependencies regularly and disable debug flags/stack traces in production.',
        'Lock down CORS origins and cloud storage ACLs using Least Privilege.',
      ],
      keyTakeaways: [
        'Broken Access Control happens whenever servers trust user-supplied IDs or client-only checks.',
        'Never trust data coming from the browser—verify identity, role, and input structure on the server.',
        'OWASP Top 10 habits catch entire families of vulnerabilities during design rather than patching one bug at a time.',
      ],
      knowledgeCheck: [
        {
          id: 'owasp-q1',
          question: 'A web app hides the "Delete Account" admin button in React for non-admins, but its backend `DELETE /api/users/[id]` route checks only if a user is logged in. What OWASP risk is this?',
          topic: 'Broken Access Control',
          options: [
            { id: 'A', text: 'Broken Access Control—authorization was only enforced in client UI, not on the server API' },
            { id: 'B', text: 'Weak CSS Contrast' },
            { id: 'C', text: 'ARP Spoofing' },
            { id: 'D', text: 'Hardware Failure' },
          ],
          correctOptionId: 'A',
          explanation: 'Anyone can send HTTP requests directly to an API bypassing frontend UI checks; servers must enforce role/ownership rules.',
          whyItMatters: 'Server-side authorization prevents trivial privilege escalation.',
        },
        {
          id: 'owasp-q2',
          question: 'What is Insecure Direct Object Reference (IDOR / BOLA)?',
          topic: 'Authorization Flaws',
          options: [
            { id: 'A', text: 'Changing a resource ID (like `?invoiceId=105`) lets User A read or modify User B’s private object because the server does not verify ownership' },
            { id: 'B', text: 'Compressing JavaScript bundles' },
            { id: 'C', text: 'Using HTTPS on localhost' },
            { id: 'D', text: 'Rotating API keys monthly' },
          ],
          correctOptionId: 'A',
          explanation: 'IDOR occurs when endpoints look up objects by user-supplied ID without confirming the authenticated caller owns that object.',
          whyItMatters: 'Always scope queries to the server-authenticated user ID or permission table.',
        },
        {
          id: 'owasp-q3',
          question: 'Which algorithm family is appropriate for storing user passwords in a server database?',
          topic: 'Cryptographic Failures',
          options: [
            { id: 'A', text: 'Plaintext or Base64 encoding' },
            { id: 'B', text: 'Unsalted MD5 or fast SHA-256' },
            { id: 'C', text: 'Slow, salted adaptive KDFs such as Argon2id, scrypt, or bcrypt' },
            { id: 'D', text: 'ROT13 substitution' },
          ],
          correctOptionId: 'C',
          explanation: 'Adaptive KDFs add unique salts and deliberate memory/CPU cost so leaked password hashes resist GPU cracking.',
          whyItMatters: 'Fast hashes like MD5/SHA-256 can be guessed billions of times per second on GPUs.',
        },
        {
          id: 'owasp-q4',
          question: 'Leaving default `admin/admin` credentials active on a cloud dashboard or CMS falls under which OWASP category?',
          topic: 'Misconfiguration',
          options: [
            { id: 'A', text: 'Security Misconfiguration' },
            { id: 'B', text: 'Cross-Site Scripting' },
            { id: 'C', text: 'TLS Certificate Pinning' },
            { id: 'D', text: 'Buffer Overflow' },
          ],
          correctOptionId: 'A',
          explanation: 'Default credentials, unnecessary open services, and exposed debug settings are classic Security Misconfigurations.',
          whyItMatters: 'Secure deployment checklists eliminate easy misconfiguration wins.',
        },
        {
          id: 'owasp-q5',
          question: 'Why must all input validation and permission checks occur on the server even when implemented in browser JavaScript?',
          topic: 'Trust Boundary',
          options: [
            { id: 'A', text: 'Attackers can use curl, scripts, or browser DevTools to send arbitrary requests directly to your server bypassing client code' },
            { id: 'B', text: 'JavaScript cannot validate strings' },
            { id: 'C', text: 'HTTPS strips client validation' },
            { id: 'D', text: 'Browsers run SQL natively' },
          ],
          correctOptionId: 'A',
          explanation: 'Anything running on a user’s browser is under the caller’s control; only server execution represents a trusted boundary.',
          whyItMatters: 'Never trust client-only security logic.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'Review HTTP headers that reduce misconfigurations and client-side exposure.',
        },
      ],
      relatedTopics: [
        { title: 'Ethical Hacking Fundamentals Path', href: '/learning-paths/ethical-hacking-fundamentals' },
      ],
    },
    {
      lessonId: 'sql-injection-prevention',
      lessonSlug: 'sql-injection-prevention',
      pathId: 'web-application-security',
      order: 3,
      title: 'SQL Injection Prevention',
      estimatedMinutes: 35,
      summary:
        'Understand why string-concatenated SQL queries break security boundaries and how parameterized queries (prepared statements) eliminate SQL injection.',
      learningObjectives: [
        'Explain the root cause of SQL Injection: mixing code structure with untrusted user data.',
        'Contrast unsafe string concatenation against safe parameterized queries (prepared statements).',
        'Identify supporting defense-in-depth database controls such as Least Privilege DB accounts.',
      ],
      theoryParagraphs: [
        'SQL Injection (SQLi) occurs when an application builds a database query by concatenating untrusted user input directly into a SQL command string. Because the database parser sees one combined string, crafted input containing quotes or SQL keywords can break out of the intended data field and alter the query’s logic.',
        'Why do naive "blacklists" (stripping words like `SELECT` or `OR`) fail? Because attackers find alternate encodings, case variations, comments, or nested patterns that bypass brittle filters—while legitimate users whose names contain apostrophes (like `O’Connor`) get wrongly blocked!',
        'The universal, rock-solid cure for SQL Injection is separating code from data using **Parameterized Queries (Prepared Statements)**. With parameterized queries (`SELECT id, name FROM users WHERE email = $1`), the database compiles the SQL query structure first and treats the user’s supplied value strictly as a bound data literal—never as executable SQL syntax. Supporting layers include ORM query builders used safely, strict input schema validation (e.g., Zod), and giving the app database user least-privilege table access.',
      ],
      importantConcepts: [
        {
          title: 'Code vs Data Separation',
          description:
            'SQL injection disappears when the database receives the query template separately from bound parameter values.',
          tag: 'Root Fix',
        },
        {
          title: 'Parameterized Queries (Prepared Statements)',
          description:
            'Using placeholders (`$1`, `?`, `:param`) ensures user strings—even with quotes or SQL words—remain harmless literal data.',
          tag: 'Best Practice',
        },
        {
          title: 'Least-Privilege Database Roles',
          description:
            'Running the web app as a restricted DB role (no `SUPERUSER`, no `DROP TABLE` if unnecessary) reduces worst-case impact.',
          tag: 'Defense-in-Depth',
        },
      ],
      practicalExamples: [
        {
          title: 'Unsafe Concatenation vs Parameterized Query',
          detail:
            'Replacing `SELECT * FROM posts WHERE slug = \'${slug}\'` with `db.query("SELECT * FROM posts WHERE slug = $1", [slug])`.',
          defensiveTakeaway:
            'Prepared statements work cleanly for legitimate apostrophes while blocking injection completely.',
        },
        {
          title: 'Allowlisting Sort Columns Safely',
          detail:
            'Because SQL `ORDER BY` column names cannot use value parameters, map user sort keys through a strict allowlist (`const SORT_MAP = { newest: "created_at DESC", title: "title ASC" }`).',
          defensiveTakeaway:
            'Use explicit static allowlists wherever structural identifiers cannot be parameterized.',
        },
      ],
      fictionalScenario: {
        title: 'The Legacy Search Box String Builder',
        context:
          'In a fictional scenario, a developer builds an internal library book search route by interpolating the search box string directly into a SQL `LIKE` query.',
        whatHappened:
          'During static code review before launch, a peer spots a search for `"Don’t"` crashing with a SQL syntax error—a classic indicator of unparameterized string interpolation.',
        resolution:
          'The developer rewrites the query to pass `%${term}%` as a bound parameter `$1`, adds an allowlisted sort field map, and adds unit tests with apostrophes and special characters.',
      },
      defensivePractices: [
        'Use parameterized queries / prepared statements for every database query without exception.',
        'Where dynamic sorting or column names are needed, map user choices against a strict static allowlist.',
        'Never rely on keyword-stripping blacklists alone to prevent SQL injection.',
        'Grant the application database user only the minimal permissions required.',
      ],
      keyTakeaways: [
        'SQL injection stems from mixing SQL command syntax with untrusted user data.',
        'Parameterized queries (prepared statements) solve SQL injection cleanly at the architectural level.',
        'Dynamic identifiers (`ORDER BY`, table names) require strict allowlists because value placeholders do not bind identifiers.',
      ],
      knowledgeCheck: [
        {
          id: 'sqli-q1',
          question: 'What is the fundamental cause of SQL Injection vulnerabilities?',
          topic: 'Root Cause',
          options: [
            { id: 'A', text: 'Using HTTPS on port 443' },
            { id: 'B', text: 'Interpolating untrusted user input directly into SQL command strings so data can be parsed as SQL syntax' },
            { id: 'C', text: 'Storing too many rows in a table' },
            { id: 'D', text: 'Using UTF-8 character encoding' },
          ],
          correctOptionId: 'B',
          explanation: 'Direct string concatenation lets untrusted characters escape the data slot and alter the SQL statement structure.',
          whyItMatters: 'Understanding code-vs-data separation guides secure coding across SQL, shells, and templates.',
        },
        {
          id: 'sqli-q2',
          question: 'What is the primary, industry-standard defense against SQL Injection?',
          topic: 'Parameterized Queries',
          options: [
            { id: 'A', text: 'Blocking users whose last name has an apostrophe' },
            { id: 'B', text: 'Parameterized queries (prepared statements) that bind input strictly as data values' },
            { id: 'C', text: 'Hiding database forms inside CSS modals' },
            { id: 'D', text: 'Converting SQL queries to Base64 in JavaScript' },
          ],
          correctOptionId: 'B',
          explanation: 'Prepared statements compile the query plan separately from bound parameters, preventing user input from altering syntax.',
          whyItMatters: 'Parameterized queries work universally without corrupting valid user inputs.',
        },
        {
          id: 'sqli-q3',
          question: 'If a user chooses a sort column (`?sort=price`) and SQL placeholders cannot bind column identifiers, how should you handle it safely?',
          topic: 'Allowlisting',
          options: [
            { id: 'A', text: 'Concatenate `req.query.sort` directly into `ORDER BY`' },
            { id: 'B', text: 'Map the input against an explicit static allowlist dictionary (e.g., `price -> "price ASC"`) and reject unknown values' },
            { id: 'C', text: 'Remove spaces only' },
            { id: 'D', text: 'Run it inside a client-side cookie' },
          ],
          correctOptionId: 'B',
          explanation: 'Allowlists ensure only known safe static column names ever reach the query.',
          whyItMatters: 'Prepared statements cover values; strict allowlists cover dynamic identifiers.',
        },
        {
          id: 'sqli-q4',
          question: 'Why are simple string blacklists (e.g., stripping `SELECT` or `OR`) considered weak defenses against SQLi?',
          topic: 'Blacklist Flaws',
          options: [
            { id: 'A', text: 'Attackers bypass brittle filters with encodings, comments, or nested patterns, while valid inputs get broken' },
            { id: 'B', text: 'Databases ignore WHERE clauses' },
            { id: 'C', text: 'Blacklists encrypt passwords too slowly' },
            { id: 'D', text: 'Prepared statements use blacklists internally' },
          ],
          correctOptionId: 'A',
          explanation: 'Filter bypasses are notoriously easy when the underlying concatenation flaw remains.',
          whyItMatters: 'Fix the architecture with parameterization rather than playing cat-and-mouse with filters.',
        },
        {
          id: 'sqli-q5',
          question: 'How does running the application database connection with a least-privilege role support Defense-in-Depth?',
          topic: 'DB Least Privilege',
          options: [
            { id: 'A', text: 'Even if a flaw occurs, the app cannot drop schemas, read unrelated system tables, or abuse admin functions' },
            { id: 'B', text: 'It lets developers skip parameterized queries' },
            { id: 'C', text: 'It turns off TLS between app and DB' },
            { id: 'D', text: 'It automatically fixes XSS in HTML' },
          ],
          correctOptionId: 'A',
          explanation: 'Restricting database privileges limits what an attacker can accomplish if a query vulnerability appears.',
          whyItMatters: 'Containment complements parameterized code.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'Pair backend query safety with strict HTTP defensive headers.',
        },
      ],
      relatedTopics: [
        { title: 'OWASP Top 10 Concepts Lesson', href: '/learning-paths/web-application-security/owasp-top-10-concepts' },
      ],
    },
    {
      lessonId: 'xss-prevention',
      lessonSlug: 'xss-prevention',
      pathId: 'web-application-security',
      order: 4,
      title: 'Cross-Site Scripting Prevention',
      estimatedMinutes: 35,
      summary:
        'Understand Stored, Reflected, and DOM XSS—and prevent malicious script injection using safe framework rendering, context-aware encoding, and CSP.',
      learningObjectives: [
        'Compare Stored, Reflected, and DOM-based Cross-Site Scripting (XSS).',
        'Use context-aware output encoding and safe React/DOM text APIs instead of raw HTML sinks.',
        'Explain how Content Security Policy (CSP) and `HttpOnly` cookies limit XSS impact.',
      ],
      theoryParagraphs: [
        'Cross-Site Scripting (XSS) occurs when an application includes untrusted user input inside a web page without proper escaping or sanitization, causing the victim’s browser to execute unintended JavaScript inside that site’s trusted origin. Unlike SQL injection (which targets the server database), XSS executes inside visitors’ browsers—allowing scripts to read non-HttpOnly data, perform actions as the logged-in user, or display fake login overlays.',
        'XSS appears in three classic patterns: Stored XSS (malicious input saved in a database comment or profile bio and rendered to every visitor), Reflected XSS (payload echoed from a URL query parameter in the server response), and DOM XSS (client-side JavaScript copying untrusted `location.search` or hash data into `innerHTML`).',
        'Preventing XSS starts with **context-aware output encoding** and auto-escaping UI frameworks (like React JSX `{value}` text rendering). Never pass untrusted text into `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or unvalidated `href="javascript:..."` URLs (always verify URL schemes are `https:`/`http:`!). Adding a strong **Content Security Policy (CSP)** header and marking session cookies `HttpOnly` provide vital Defense-in-Depth.',
      ],
      importantConcepts: [
        {
          title: 'Context-Aware Output Encoding',
          description:
            'Escaping `<`, `>`, `&`, `"`, and `\'` in HTML bodies—and validating URL schemes (`http:`/`https:`) in links—ensures text stays data, not script.',
          tag: 'Primary Fix',
        },
        {
          title: 'Avoiding Raw HTML Sinks',
          description:
            'Prefer `.textContent` and JSX interpolation over `.innerHTML` / `dangerouslySetInnerHTML`. Use strict allowlist sanitizers if rich HTML is unavoidable.',
          tag: 'DOM Safety',
        },
        {
          title: 'Content Security Policy (CSP) & HttpOnly',
          description:
            'CSP restricts where scripts can load/execute from; `HttpOnly` prevents any JavaScript from reading sensitive session cookies via `document.cookie`.',
          tag: 'Defense-in-Depth',
        },
      ],
      practicalExamples: [
        {
          title: 'Validating User-Supplied Profile Links',
          detail:
            'Rejecting `javascript:...` URLs in user bio "Website" fields by parsing with `new URL()` and permitting only `protocol === "https:" || protocol === "http:"`.',
          defensiveTakeaway:
            'HTML escaping alone does not neutralize `href="javascript:..."`—URL scheme validation is required.',
        },
        {
          title: 'SVG Export Escaping (Like CyberAntigravity Badges!)',
          detail:
            'Escaping all five XML entities and stripping control characters before inserting recipient names into downloadable SVG templates.',
          defensiveTakeaway:
            'SVG files are active XML documents—always escape user inputs rendered inside SVG.',
        },
      ],
      fictionalScenario: {
        title: 'The Custom Badge Name Script Tag',
        context:
          'In a fictional scenario, an educational platform lets learners enter a display name to render on a downloadable certificate SVG.',
        whatHappened:
          'During a security audit, a reviewer notices an input containing `<script>` or quotes could corrupt the XML structure if inserted raw.',
        resolution:
          'Engineers enforce strict 32-character bounds, strip non-printable control characters, XML-escape `& < > " \'`, and verify it with automated unit tests.',
      },
      defensivePractices: [
        'Use framework auto-escaping (`{text}` in React, `.textContent` in vanilla DOM) by default.',
        'Validate any user-supplied URL rendered in `<a href>` strictly for `http:` or `https:` schemes.',
        'Mark authentication cookies `HttpOnly` so script execution cannot steal cookie values.',
        'Deploy a strict Content Security Policy (CSP) banning unsafe inline scripts where feasible.',
      ],
      keyTakeaways: [
        'XSS turns untrusted input into executable browser JavaScript inside your site’s origin.',
        'Different HTML contexts (body text, attributes, URLs, SVGs) require appropriate escaping and scheme checks.',
        'CSP and `HttpOnly` cookies reduce blast radius if an injection bug slips through.',
      ],
      knowledgeCheck: [
        {
          id: 'xss-q1',
          question: 'Why does React JSX `{userInput}` normally prevent basic HTML tag injection while `dangerouslySetInnerHTML` can introduce XSS?',
          topic: 'Output Encoding',
          options: [
            { id: 'A', text: 'JSX automatically escapes text nodes before inserting into the DOM, whereas `dangerouslySetInnerHTML` injects raw HTML markup' },
            { id: 'B', text: 'React disables TCP/IP' },
            { id: 'C', text: 'JSX converts text into SQL' },
            { id: 'D', text: 'Browsers block React over HTTPS' },
          ],
          correctOptionId: 'A',
          explanation: 'Text interpolation encodes `<` and `>` safely as text characters instead of parsing HTML tags.',
          whyItMatters: 'Avoid raw HTML sinks unless sanitized with a strict allowlist library.',
        },
        {
          id: 'xss-q2',
          question: 'Even with HTML character escaping, why is `<a href={userWebsite}>Profile</a>` unsafe if `userWebsite` is unvalidated?',
          topic: 'URL Context XSS',
          options: [
            { id: 'A', text: 'A user could submit a `javascript:` URI that executes script when clicked' },
            { id: 'B', text: 'Links break CSS flexbox' },
            { id: 'C', text: 'Browsers reject HTTPS links' },
            { id: 'D', text: 'Cookies become encrypted' },
          ],
          correctOptionId: 'A',
          explanation: 'A `javascript:` URI contains no `<` or `>` characters, so HTML escaping alone won’t stop it—protocol allowlisting (`https:`/`http:`) is required.',
          whyItMatters: 'Security controls must match the exact output context (HTML vs URL vs SVG).',
        },
        {
          id: 'xss-q3',
          question: 'What does the `HttpOnly` flag on a session cookie protect against if XSS occurs?',
          topic: 'Cookie Protection',
          options: [
            { id: 'A', text: 'It blocks client-side JavaScript (`document.cookie`) from reading the session cookie directly' },
            { id: 'B', text: 'It blocks HTTPS requests' },
            { id: 'C', text: 'It automatically deletes user comments' },
            { id: 'D', text: 'It prevents SQL injection' },
          ],
          correctOptionId: 'A',
          explanation: '`HttpOnly` tells browsers to attach the cookie only to HTTP requests and hide it from JavaScript.',
          whyItMatters: 'Limits session token theft even if a script runs on the page.',
        },
        {
          id: 'xss-q4',
          question: 'Which XSS type occurs when a malicious payload is saved in a database comment field and executes for subsequent readers?',
          topic: 'XSS Categories',
          options: [
            { id: 'A', text: 'Stored (Persistent) XSS' },
            { id: 'B', text: 'ARP Spoofing' },
            { id: 'C', text: 'Port Scanning' },
            { id: 'D', text: 'BGP Hijacking' },
          ],
          correctOptionId: 'A',
          explanation: 'Stored XSS persists in server storage and triggers whenever other users view the rendered record.',
          whyItMatters: 'Every persisted user field must be safely encoded when rendered.',
        },
        {
          id: 'xss-q5',
          question: 'How does Content Security Policy (CSP) help mitigate XSS?',
          topic: 'CSP',
          options: [
            { id: 'A', text: 'It instructs browsers which script origins are permitted to execute and can block unauthorized inline or external scripts' },
            { id: 'B', text: 'It hides URLs from DNS' },
            { id: 'C', text: 'It hashes passwords on disk' },
            { id: 'D', text: 'It replaces parameterized SQL queries' },
          ],
          correctOptionId: 'A',
          explanation: 'CSP acts as a browser-enforced allowlist limiting script sources.',
          whyItMatters: 'Provides an additional runtime barrier against injected scripts.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'Explore Content-Security-Policy (CSP) directives interactively.',
        },
      ],
      relatedTopics: [
        { title: 'SQL Injection Prevention Lesson', href: '/learning-paths/web-application-security/sql-injection-prevention' },
      ],
    },
    {
      lessonId: 'secure-auth-and-sessions',
      lessonSlug: 'secure-auth-and-sessions',
      pathId: 'web-application-security',
      order: 5,
      title: 'Secure Authentication and Session Management',
      estimatedMinutes: 35,
      summary:
        'Design resilient web login flows: cryptographic session tokens, `HttpOnly`/`Secure`/`SameSite` cookies, CSRF protection, and login rate limiting.',
      learningObjectives: [
        'Configure session cookies safely using `HttpOnly`, `Secure`, and `SameSite` flags.',
        'Explain Cross-Site Request Forgery (CSRF) and how `SameSite` + anti-CSRF tokens stop it.',
        'Identify defensive protections for login endpoints: rate limiting, uniform error messages, and session rotation on logout/login.',
      ],
      theoryParagraphs: [
        'Once a user authenticates with a password, MFA, or passkey, HTTP—which is stateless by default—needs a secure way to remember who they are on subsequent clicks. Web applications typically store a high-entropy random session ID or cryptographically signed token (such as HMAC-SHA256) inside an HTTP cookie.',
        'Cookie flags determine whether that session survives common attacks. Setting `HttpOnly` hides the cookie from JavaScript (`document.cookie`); setting `Secure` restricts transmission strictly to encrypted HTTPS connections; and setting `SameSite=Lax` or `SameSite=Strict` prevents browsers from attaching the session cookie blindly on cross-site malicious form submissions—neutralizing most Cross-Site Request Forgery (CSRF) vectors alongside anti-CSRF tokens.',
        'Equally vital are login lifecycle defenses: rotating session identifiers on privilege changes, invalidating server session state on logout, rate-limiting login and password-reset endpoints against brute-force guessing, and returning uniform login failure messages ("Invalid email or password") so attackers cannot enumerate registered user emails.',
      ],
      importantConcepts: [
        {
          title: 'HttpOnly + Secure + SameSite Cookies',
          description:
            'The essential trio for browser session cookies: unreadable by JS (`HttpOnly`), HTTPS-only (`Secure`), and cross-site protected (`SameSite`).',
          tag: 'Cookie Security',
        },
        {
          title: 'Cross-Site Request Forgery (CSRF)',
          description:
            'Tricking an authenticated user’s browser into firing a state-changing request from another origin—blocked by `SameSite` cookies, Origin checks, and CSRF tokens.',
          tag: 'Session Attack',
        },
        {
          title: 'Rate Limiting & Uniform Errors',
          description:
            'Throttling repeated failed logins and avoiding "Email not found" vs "Wrong password" leaks protects accounts from credential brute force and enumeration.',
          tag: 'Auth Hardening',
        },
      ],
      practicalExamples: [
        {
          title: 'Session Rotation on Password Reset',
          detail:
            'After a user resets their password, revoking all prior active session tokens forces any stolen device session out immediately.',
          defensiveTakeaway:
            'Password changes must terminate old sessions to lock out attackers.',
        },
        {
          title: 'Protecting LocalStorage vs HttpOnly Cookies',
          detail:
            'Storing long-lived authentication secrets in `HttpOnly` cookies rather than `localStorage` prevents any third-party script or XSS bug from reading the token directly.',
          defensiveTakeaway:
            'Never store sensitive auth secrets in browser `localStorage`.',
        },
      ],
      fictionalScenario: {
        title: 'The Forgotten Active Session After Password Change',
        context:
          'In a fictional scenario, a user suspects an unfamiliar login on their campus portal, updates their password, and logs back in.',
        whatHappened:
          'Because the portal rotates session IDs and clears old server-side session records on password change, the old browser session on the untrusted device is rejected immediately on its next request.',
        resolution:
          'The user confirms only their current device appears under Active Sessions and enables MFA.',
      },
      defensivePractices: [
        'Store auth tokens in `HttpOnly`, `Secure`, `SameSite=Lax/Strict` cookies—never in `localStorage`.',
        'Enforce rate limiting and exponential backoff on login, OTP, and password-reset endpoints.',
        'Invalidate old sessions on logout and password change.',
        'Use generic failure messages during login/recovery to prevent user enumeration.',
      ],
      keyTakeaways: [
        'Proper cookie flags (`HttpOnly`, `Secure`, `SameSite`) eliminate entire classes of session hijacking and CSRF.',
        'Authentication security covers the full lifecycle: login throttling, uniform errors, session rotation, and revocation.',
        'Combining strong backend session design with client-side security headers builds resilient web applications.',
      ],
      knowledgeCheck: [
        {
          id: 'sess-q1',
          question: 'Which three cookie attributes form the standard defense for browser authentication cookies?',
          topic: 'Cookie Flags',
          options: [
            { id: 'A', text: 'HttpOnly, Secure, and SameSite' },
            { id: 'B', text: 'Public, Cleartext, and Infinite' },
            { id: 'C', text: 'Inline, Eval, and Wildcard' },
            { id: 'D', text: 'Base64, Plain, and Shared' },
          ],
          correctOptionId: 'A',
          explanation: '`HttpOnly` blocks JS access, `Secure` enforces HTTPS, and `SameSite` restricts cross-site request attachment.',
          whyItMatters: 'All three flags work together to protect active sessions.',
        },
        {
          id: 'sess-q2',
          question: 'Why are `HttpOnly` cookies generally preferred over browser `localStorage` for storing authentication session tokens?',
          topic: 'Token Storage',
          options: [
            { id: 'A', text: '`localStorage` is readable by any JavaScript running on the origin (including XSS), whereas `HttpOnly` cookies are hidden from JS' },
            { id: 'B', text: '`localStorage` only stores numbers' },
            { id: 'C', text: 'Cookies cannot expire' },
            { id: 'D', text: '`localStorage` disables HTTPS' },
          ],
          correctOptionId: 'A',
          explanation: 'Any script on the page can read `window.localStorage`, making tokens stored there vulnerable to script-based exfiltration.',
          whyItMatters: 'Protecting session credentials from JavaScript reduces XSS impact.',
        },
        {
          id: 'sess-q3',
          question: 'What happens if a login endpoint responds "Email not registered" vs "Incorrect password"?',
          topic: 'Account Enumeration',
          options: [
            { id: 'A', text: 'Attackers can enumerate which email addresses have accounts on the platform' },
            { id: 'B', text: 'Sessions become faster' },
            { id: 'C', text: 'Passwords become stronger' },
            { id: 'D', text: 'CSRF tokens rotate faster' },
          ],
          correctOptionId: 'A',
          explanation: 'Distinct error responses let attackers build lists of valid user emails for targeted phishing or credential stuffing.',
          whyItMatters: 'Return uniform messages such as "Invalid email or password".',
        },
        {
          id: 'sess-q4',
          question: 'Why should an application invalidate all existing session tokens when a user resets or changes their password?',
          topic: 'Session Lifecycle',
          options: [
            { id: 'A', text: 'To kick out any previously compromised or forgotten active sessions immediately' },
            { id: 'B', text: 'To delete browser bookmarks' },
            { id: 'C', text: 'To downgrade TLS 1.3 to 1.0' },
            { id: 'D', text: 'To reset DNS TTLs' },
          ],
          correctOptionId: 'A',
          explanation: 'Changing a password accomplishes little if an attacker’s active session cookie stays valid afterward.',
          whyItMatters: 'Immediate revocation completes account recovery safely.',
        },
        {
          id: 'sess-q5',
          question: 'Which attack tricks a signed-in user’s browser into submitting an unintended state-changing request from another website?',
          topic: 'CSRF',
          options: [
            { id: 'A', text: 'Cross-Site Request Forgery (CSRF)' },
            { id: 'B', text: 'Evil Twin Wi-Fi' },
            { id: 'C', text: 'DNSSEC Signing' },
            { id: 'D', text: 'Full-Disk Encryption' },
          ],
          correctOptionId: 'A',
          explanation: 'CSRF exploits browsers automatically attaching cookies to cross-site requests unless mitigated by `SameSite`, Origin checks, and CSRF tokens.',
          whyItMatters: 'State-changing endpoints must verify request intent and origin.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'See how HTTP headers safeguard web application sessions.',
        },
        {
          title: 'Password Strength Educator',
          href: '/tools/password-strength',
          description: 'Compare client-side password entropy and KDF attack costs.',
        },
      ],
      relatedTopics: [
        { title: 'Passkeys vs Passwords Guide', href: '/blog/passkeys-vs-passwords-guide' },
        { title: 'Digital Privacy & Personal Security Path', href: '/learning-paths/digital-privacy-and-personal-security' },
      ],
    },
  ],
};
