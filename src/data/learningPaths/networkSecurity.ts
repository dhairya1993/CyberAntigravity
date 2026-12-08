import type { LearningPathDefinition } from '../../types/learningPaths';

export const NETWORK_SECURITY_PATH: LearningPathDefinition = {
  pathId: 'network-security',
  pathSlug: 'network-security',
  title: 'Network Security',
  shortDescription:
    'Understand how data travels across networks and how defenders protect traffic: addressing, TCP/IP, DNS, firewalls, network attacks, and secure wireless practices.',
  difficulty: 'Intermediate',
  estimatedDuration: '3 hrs',
  accentColor: 'sky',
  iconName: 'Network',
  prerequisites: [
    'Completion of Cybersecurity Fundamentals or familiarity with basic internet concepts.',
  ],
  learningObjectives: [
    'Explain how packets move between local devices, routers, and remote servers.',
    'Trace TCP/IP ports, protocols, and DNS name resolution security risks.',
    'Configure defensive firewall rules and network segmentation boundaries.',
    'Identify common network-layer threats including MitM, ARP spoofing, and DDoS.',
    'Harden home Wi-Fi routers, encrypted DNS, and public-network habits.',
  ],
  lessons: [
    {
      lessonId: 'networking-fundamentals',
      lessonSlug: 'networking-fundamentals',
      pathId: 'network-security',
      order: 1,
      title: 'Networking Fundamentals',
      estimatedMinutes: 30,
      summary:
        'See how LANs, routers, MAC addresses, IP addresses, and packet encapsulation move data from your screen across the internet.',
      learningObjectives: [
        'Distinguish private local IP addresses from public internet IP addresses and hardware MAC addresses.',
        'Describe how switches and routers forward data frames and packets.',
        'Explain why visibility into traffic boundaries matters for network defense.',
      ],
      theoryParagraphs: [
        'Every web request, chat message, and software update breaks down into small packets routed across local networks and global autonomous systems. Understanding this journey helps defenders spot where eavesdropping, spoofing, or unauthorized lateral movement can occur.',
        'Inside a Local Area Network (LAN)—such as your home Wi-Fi or campus office—devices communicate locally via hardware MAC addresses managed by switches/access points and receive local private IPv4 addresses (like `192.168.1.x` or `10.x.x.x`) via DHCP. Your router performs Network Address Translation (NAT) to connect those private devices to a single public IP address on the wider internet.',
        'Because devices sharing a flat local network can often reach one another directly unless segmented, isolating untrusted smart-home gadgets (cameras, smart bulbs) onto a separate Guest or IoT VLAN prevents a compromised gadget from probing laptops on the main network.',
      ],
      importantConcepts: [
        {
          title: 'MAC vs IP Address',
          description:
            'MAC addresses identify network interfaces on the immediate local link; IP addresses provide logical routing across interconnected networks.',
          tag: 'Addressing',
        },
        {
          title: 'Private LAN vs Public WAN',
          description:
            'Internal devices typically sit behind NAT with private IP ranges, while routers mediate traffic crossing to/from the public internet.',
          tag: 'Topology',
        },
        {
          title: 'Network Segmentation (VLANs)',
          description:
            'Splitting trusted laptops, guest devices, and IoT sensors into separate logical segments limits lateral movement if one device is compromised.',
          tag: 'Architecture',
        },
      ],
      practicalExamples: [
        {
          title: 'Guest Network Isolation',
          detail:
            'Placing visiting guests and smart TVs on a router’s isolated Guest SSID with "Client Isolation" enabled.',
          defensiveTakeaway:
            'Even if a visitor’s phone carries malware, it cannot discover or probe your primary work computer.',
        },
        {
          title: 'Closing Unnecessary Router Exposure',
          detail:
            'Disabling UPnP (Universal Plug and Play) and Remote WAN Administration prevents random apps from silently opening ports to the internet.',
          defensiveTakeaway:
            'Keep router management strictly reachable from the trusted internal network.',
        },
      ],
      fictionalScenario: {
        title: 'The Chatty Smart Printer on a Flat Network',
        context:
          'In a fictional scenario, a co-working office connects staff laptops, guest phones, and an old network printer onto one unsegmented Wi-Fi network.',
        whatHappened:
          'A visitor’s infected laptop scans the local subnet (`192.168.1.0/24`) and discovers shared folders left open on an unpatched workstation.',
        resolution:
          'The office configures separate Staff, Printer, and Guest VLANs with firewall isolation rules so guests only reach the internet.',
      },
      defensivePractices: [
        'Enable Guest Wi-Fi isolation for visitors and untrusted IoT gadgets.',
        'Disable UPnP and external Remote Management on home and small-office routers.',
        'Replace default router admin passwords and install router firmware updates regularly.',
      ],
      keyTakeaways: [
        'Local network trust is risky—flat LANs let compromised devices probe neighbors directly.',
        'Segmentation separates high-trust work/study devices from visitors and IoT hardware.',
        'Router hygiene controls the gateway protecting every device inside your network.',
      ],
      knowledgeCheck: [
        {
          id: 'net1-q1',
          question: 'Why does separating smart-home devices onto an isolated Guest/IoT Wi-Fi network improve security?',
          topic: 'Segmentation',
          options: [
            { id: 'A', text: 'It doubles ISP internet speeds' },
            { id: 'B', text: 'It prevents an unpatched or compromised gadget from probing laptops and phones on your primary LAN' },
            { id: 'C', text: 'It removes the need for website HTTPS' },
            { id: 'D', text: 'It stops batteries from draining' },
          ],
          correctOptionId: 'B',
          explanation: 'Network isolation blocks direct local peer-to-peer traffic from untrusted devices to sensitive workstations.',
          whyItMatters: 'Containment stops lateral movement inside local networks.',
        },
        {
          id: 'net1-q2',
          question: 'Which address type is normally used inside a home LAN before the router translates traffic for the internet?',
          topic: 'IP Addressing',
          options: [
            { id: 'A', text: 'Private IPv4 space such as 192.168.x.x or 10.x.x.x' },
            { id: 'B', text: 'Public DNS TXT record' },
            { id: 'C', text: 'SHA-256 checksum' },
            { id: 'D', text: 'TLS session key' },
          ],
          correctOptionId: 'A',
          explanation: 'RFC 1918 private addresses are reserved for internal local networks behind NAT routers.',
          whyItMatters: 'Distinguishing local vs public addresses helps diagnose exposure accurately.',
        },
        {
          id: 'net1-q3',
          question: 'Why should UPnP (Universal Plug and Play) generally be disabled on security-conscious home routers?',
          topic: 'Router Hardening',
          options: [
            { id: 'A', text: 'It blocks web browsers from loading images' },
            { id: 'B', text: 'It allows any local app or device to automatically open inbound ports from the internet without confirmation' },
            { id: 'C', text: 'It deletes Wi-Fi passwords' },
            { id: 'D', text: 'It disables TLS certificates' },
          ],
          correctOptionId: 'B',
          explanation: 'UPnP lets internal software punch firewall holes automatically, potentially exposing local services publicly.',
          whyItMatters: 'Manual explicit port rules prevent silent unintended exposure.',
        },
        {
          id: 'net1-q4',
          question: 'What happens if you leave Remote Administration enabled on a router’s WAN interface with a default password?',
          topic: 'Router Exposure',
          options: [
            { id: 'A', text: 'Anyone on the public internet can attempt to log into your router settings and hijack DNS or traffic' },
            { id: 'B', text: 'Local printing works faster' },
            { id: 'C', text: 'WPA3 encryption turns on automatically' },
            { id: 'D', text: 'Browser cookies become HttpOnly' },
          ],
          correctOptionId: 'A',
          explanation: 'Publicly reachable router login pages with default credentials are heavily targeted by botnets.',
          whyItMatters: 'Admin interfaces belong strictly behind internal access and strong unique passphrases.',
        },
        {
          id: 'net1-q5',
          question: 'What is the primary role of a router connecting a LAN to the internet?',
          topic: 'Routing',
          options: [
            { id: 'A', text: 'Forwarding IP packets between separate networks and enforcing boundary rules' },
            { id: 'B', text: 'Encrypting files inside USB flash drives' },
            { id: 'C', text: 'Rendering HTML pages into pixels' },
            { id: 'D', text: 'Compiling TypeScript code' },
          ],
          correctOptionId: 'A',
          explanation: 'Routers connect distinct IP networks and determine where packets travel across network boundaries.',
          whyItMatters: 'Routers serve as primary enforcement points for perimeter security.',
        },
      ],
      relatedTools: [
        {
          title: 'Cyber Hygiene Checklist',
          href: '/tools/cyber-hygiene',
          description: 'Verify home router and network hygiene items.',
        },
      ],
      relatedTopics: [
        { title: 'Cyber Safety Hub', href: '/cyber-safety' },
        { title: 'Practical Browser Hardening', href: '/blog/practical-browser-hardening' },
      ],
    },
    {
      lessonId: 'tcp-ip-and-dns',
      lessonSlug: 'tcp-ip-and-dns',
      pathId: 'network-security',
      order: 2,
      title: 'TCP/IP and DNS',
      estimatedMinutes: 35,
      summary:
        'Learn how TCP handshakes, UDP, service ports, and DNS resolution power the internet—and how DNS spoofing or unencrypted lookups create risk.',
      learningObjectives: [
        'Contrast connection-oriented TCP with lightweight UDP and recognize common service ports (80, 443, 22, 53).',
        'Trace how DNS translates human domain names into IP addresses.',
        'Explain how DNS-over-HTTPS (DoH) / DNS-over-TLS (DoT) and DNSSEC protect lookup confidentiality and integrity.',
      ],
      theoryParagraphs: [
        'At the transport layer, applications rely primarily on two protocols: TCP (Transmission Control Protocol), which performs a three-way handshake (`SYN`, `SYN-ACK`, `ACK`), guarantees ordered delivery, and powers HTTPS web browsing and SSH; and UDP (User Datagram Protocol), which sends fast datagrams without handshake overhead for DNS queries, streaming, and voice calls.',
        'Network ports (numbered `0` through `65535`) act like apartment numbers on a server’s IP address so multiple services can share one machine: port `443` handles HTTPS, `80` handles unencrypted HTTP, `22` handles SSH, and `53` handles classic DNS.',
        'DNS (Domain Name System) serves as the internet’s phonebook, turning `cyberantigravity.vercel.app` into a routable IP address. Classic DNS queries travel in unencrypted plaintext, letting local Wi-Fi operators or attackers spy on visited domains or inject forged responses (DNS spoofing). Encrypted DNS (DoH / DoT) protects query privacy in transit, while DNSSEC cryptographically signs DNS records to verify authenticity.',
      ],
      importantConcepts: [
        {
          title: 'TCP vs UDP & Ports',
          description:
            'TCP ensures reliable ordered streams (HTTPS: 443, SSH: 22); UDP prioritizes low latency (DNS: 53, QUIC/HTTP3: 443).',
          tag: 'Transport',
        },
        {
          title: 'Plaintext DNS Exposure',
          description:
            'Unencrypted DNS reveals every domain a device looks up to anyone observing the local network path.',
          tag: 'Privacy Risk',
        },
        {
          title: 'DoH / DoT & DNSSEC',
          description:
            'DNS-over-HTTPS and DNS-over-TLS encrypt queries between your device and resolver; DNSSEC adds cryptographic signatures to verify answers.',
          tag: 'DNS Defense',
        },
      ],
      practicalExamples: [
        {
          title: 'Enabling Encrypted DNS in Browsers & OS',
          detail:
            'Turning on DNS-over-HTTPS inside browser privacy settings prevents local coffee-shop Wi-Fi sniffers from seeing DNS lookup names.',
          defensiveTakeaway:
            'Encrypted DNS prevents both passive domain profiling and local DNS tampering.',
        },
        {
          title: 'Closing Unneeded Listening Ports',
          detail:
            'Running `ss` / firewall audits confirms a web server exposes only port `443` publicly rather than leaving database ports (`5432` or `3306`) open worldwide.',
          defensiveTakeaway:
            'Databases should never listen on public internet interfaces.',
        },
      ],
      fictionalScenario: {
        title: 'The Rogue Cafe DNS Redirect',
        context:
          'In a fictional scenario, a traveler connects to an unencrypted public Wi-Fi hotspot where a misconfigured or malicious router intercepts plaintext port 53 DNS lookups.',
        whatHappened:
          'Plaintext requests for a bank domain risk returning a spoofed IP address if the browser falls back to HTTP.',
        resolution:
          'Because the traveler has DNS-over-HTTPS enabled and enforces HTTPS-Only Mode, forged DNS cannot redirect seamlessly, and mismatched TLS certificates trigger an immediate browser warning.',
      },
      defensivePractices: [
        'Enable DNS-over-HTTPS (DoH) or DNS-over-TLS (DoT) in your browser and OS settings.',
        'Keep strict HTTPS-Only Mode enabled so browsers refuse silent downgrades to unencrypted port 80.',
        'Verify servers never expose internal database or admin ports to the public internet.',
      ],
      keyTakeaways: [
        'Ports multiplex services on an IP address; closing unnecessary ports shrinks exposed services.',
        'Classic DNS is unencrypted—use DoH/DoT to protect lookup privacy on untrusted networks.',
        'HTTPS + DNSSEC work together to resist spoofing and tampered redirection.',
      ],
      knowledgeCheck: [
        {
          id: 'tcp-q1',
          question: 'Which standard TCP port is used by encrypted HTTPS web traffic?',
          topic: 'Service Ports',
          options: [
            { id: 'A', text: 'Port 21' },
            { id: 'B', text: 'Port 80' },
            { id: 'C', text: 'Port 443' },
            { id: 'D', text: 'Port 25' },
          ],
          correctOptionId: 'C',
          explanation: 'HTTPS uses port 443 by default (while unencrypted HTTP uses port 80).',
          whyItMatters: 'Recognizing standard ports helps defenders spot unexpected open services.',
        },
        {
          id: 'tcp-q2',
          question: 'What privacy and integrity weakness exists with traditional unencrypted DNS queries on port 53?',
          topic: 'DNS Security',
          options: [
            { id: 'A', text: 'Anyone along the local network path can inspect requested domain names or spoof replies' },
            { id: 'B', text: 'Images cannot load over Wi-Fi' },
            { id: 'C', text: 'DNS deletes local cookies' },
            { id: 'D', text: 'It enforces strong passkeys automatically' },
          ],
          correctOptionId: 'A',
          explanation: 'Traditional DNS sends domain lookups in cleartext, allowing passive observation or local response tampering.',
          whyItMatters: 'DoH and DoT encrypt DNS queries between device and resolver.',
        },
        {
          id: 'tcp-q3',
          question: 'What does DNS-over-HTTPS (DoH) accomplish?',
          topic: 'Encrypted DNS',
          options: [
            { id: 'A', text: 'Replaces your operating system password' },
            { id: 'B', text: 'Encrypts DNS domain lookups inside HTTPS connections to prevent local sniffing and tampering' },
            { id: 'C', text: 'Turns off firewalls globally' },
            { id: 'D', text: 'Generates random passwords' },
          ],
          correctOptionId: 'B',
          explanation: 'DoH wraps DNS queries inside encrypted TLS/HTTPS transport.',
          whyItMatters: 'Prevents local hotspot operators from reading or injecting fake DNS lookups.',
        },
        {
          id: 'tcp-q4',
          question: 'How does TCP establish a reliable connection before exchanging application data?',
          topic: 'TCP Handshake',
          options: [
            { id: 'A', text: 'A three-way handshake (SYN, SYN-ACK, ACK)' },
            { id: 'B', text: 'A single blind broadcast packet with no acknowledgment' },
            { id: 'C', text: 'Uploading a screenshot' },
            { id: 'D', text: 'Sending an SMS OTP' },
          ],
          correctOptionId: 'A',
          explanation: 'TCP uses SYN, SYN-ACK, and ACK to synchronize sequence numbers and establish reliable delivery.',
          whyItMatters: 'Understanding TCP state explains how stateful firewalls track legitimate sessions.',
        },
        {
          id: 'tcp-q5',
          question: 'Why should database ports (like PostgreSQL 5432 or MySQL 3306) generally be blocked from public internet access?',
          topic: 'Port Exposure',
          options: [
            { id: 'A', text: 'Public database ports attract nonstop brute-force attacks and CVE probing from automated scanners' },
            { id: 'B', text: 'Databases stop working over TLS' },
            { id: 'C', text: 'Browsers display databases directly' },
            { id: 'D', text: 'It slows down CSS grids' },
          ],
          correctOptionId: 'A',
          explanation: 'Databases belong behind private VPC/internal networks reachable only by authorized backend services.',
          whyItMatters: 'Eliminating public database exposure prevents direct credential or exploit targeting.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'See how HSTS prevents protocol downgrades to unencrypted HTTP port 80.',
        },
      ],
      relatedTopics: [
        { title: 'HTTPS & Padlock Explained', href: '/blog/https-explained' },
        { title: 'Practical Browser Hardening', href: '/blog/practical-browser-hardening' },
      ],
    },
    {
      lessonId: 'firewalls',
      lessonSlug: 'firewalls',
      pathId: 'network-security',
      order: 3,
      title: 'Firewalls',
      estimatedMinutes: 30,
      summary:
        'Understand how host firewalls, network firewalls, and Web Application Firewalls (WAFs) filter traffic using allowlists and default-deny policies.',
      learningObjectives: [
        'Explain stateful packet filtering and the Default-Deny (Fail-Safe) firewall rule philosophy.',
        'Compare host-based OS firewalls, perimeter network firewalls, and Web Application Firewalls (WAFs).',
        'Recognize what firewalls cannot catch—such as malicious payloads allowed inside normal HTTPS traffic.',
      ],
      theoryParagraphs: [
        'A firewall enforces traffic rules between zones of different trust—for instance, blocking unsolicited inbound internet connections from reaching your laptop while allowing responses to web requests you initiated. Modern OS firewalls (Windows Defender Firewall, macOS Firewall, Linux `ufw`/`nftables`) and cloud security groups use stateful inspection: they remember active outbound connections so legitimate return packets pass smoothly while unsolicited probes drop.',
        'The golden rule of firewall design is Default-Deny (Allowlisting): block all unsolicited inbound traffic by default, and open only specific, documented ports required by essential services. Opening wide port ranges "just in case" invites automated scans.',
        'Traditional L3/L4 firewalls inspect IP addresses and ports, whereas a Web Application Firewall (WAF) operates at Layer 7 (HTTP/HTTPS) to inspect web request patterns for automated SQL injection probes, credential stuffing bursts, and malicious bot traffic. Crucially, no firewall replaces clean application code or phishing awareness.',
      ],
      importantConcepts: [
        {
          title: 'Default-Deny Policy',
          description:
            'Blocking everything unsolicited by default and explicitly permitting only required ports/IPs ensures forgotten services stay unreachable.',
          tag: 'Core Principle',
        },
        {
          title: 'Stateful Inspection',
          description:
            'Tracking connection state tables so replies to outbound requests you started are allowed without permanently opening inbound ports.',
          tag: 'Mechanism',
        },
        {
          title: 'Host Firewall vs Network Firewall vs WAF',
          description:
            'Host firewalls protect individual endpoints (critical on public Wi-Fi); perimeter firewalls guard subnets; WAFs inspect Layer 7 HTTP patterns.',
          tag: 'Layers',
        },
      ],
      practicalExamples: [
        {
          title: 'Public Wi-Fi Host Firewall Protection',
          detail:
            'Setting a laptop’s Wi-Fi profile to "Public Network" activates strict host firewall rules blocking file-sharing and discovery ports.',
          defensiveTakeaway:
            'Host firewalls protect you even when the router itself is untrusted.',
        },
        {
          title: 'Restricting Admin SSH Access by IP',
          detail:
            'Allowing port `22` (SSH) strictly from an organization VPN IP instead of `0.0.0.0/0` (entire internet).',
          defensiveTakeaway:
            'Narrow source-IP allowlists eliminate internet-wide brute-force noise.',
        },
      ],
      fictionalScenario: {
        title: 'The "Public" vs "Private" Wi-Fi Profile Prompt',
        context:
          'In a fictional scenario, a student connects their Windows laptop to an airport hotspot for the first time and sees a prompt asking whether the network is Public or Private.',
        whatHappened:
          'Selecting "Public" keeps local network file sharing disabled and instructs the host firewall to drop inbound discovery probes from other travelers on the same hotspot.',
        resolution:
          'Even as neighboring devices run background network discovery broadcasts, the student’s laptop remains silent and unexposed.',
      },
      defensivePractices: [
        'Keep your operating system’s built-in host firewall enabled at all times.',
        'Always classify unfamiliar, cafe, hotel, and campus Wi-Fi networks as "Public" (not "Private/Trusted").',
        'Follow Default-Deny inbound rules on cloud servers and home routers.',
        'Never treat a WAF as an excuse for insecure backend code—fix root flaws in the application too.',
      ],
      keyTakeaways: [
        'Default-Deny + explicit minimal allowlists keep attack surfaces narrow.',
        'Host firewalls remain essential even behind routers because neighboring LAN devices can be untrusted.',
        'Firewalls filter traffic boundaries; they complement—rather than replace—patching, TLS, and secure code.',
      ],
      knowledgeCheck: [
        {
          id: 'fw-q1',
          question: 'What does a "Default-Deny" inbound firewall policy mean?',
          topic: 'Firewall Policy',
          options: [
            { id: 'A', text: 'Block all outbound web browsing permanently' },
            { id: 'B', text: 'Block all unsolicited inbound traffic unless explicitly matched by an allow rule' },
            { id: 'C', text: 'Allow every port except port 80' },
            { id: 'D', text: 'Disable encryption for faster speed' },
          ],
          correctOptionId: 'B',
          explanation: 'Default-Deny ensures only explicitly intended services receive inbound traffic.',
          whyItMatters: 'If a new service starts accidentally, Default-Deny keeps it unexposed.',
        },
        {
          id: 'fw-q2',
          question: 'Why should you choose the "Public Network" profile when connecting to airport or cafe Wi-Fi?',
          topic: 'Host Firewalls',
          options: [
            { id: 'A', text: 'It turns off device discovery and enforces stricter inbound host firewall rules against neighbors' },
            { id: 'B', text: 'It makes downloads free' },
            { id: 'C', text: 'It shares your folders with everyone nearby' },
            { id: 'D', text: 'It turns off MFA prompts' },
          ],
          correctOptionId: 'A',
          explanation: 'Public profiles assume neighboring devices on the hotspot may be hostile and block local discovery/sharing.',
          whyItMatters: 'Host firewalls protect laptops when perimeter routers cannot be trusted.',
        },
        {
          id: 'fw-q3',
          question: 'What distinguishes a Web Application Firewall (WAF) from a basic IP/port firewall?',
          topic: 'WAF vs L4 Firewall',
          options: [
            { id: 'A', text: 'A WAF inspects Layer 7 HTTP/HTTPS request structure (headers, paths, payloads) rather than only IP/port' },
            { id: 'B', text: 'A WAF manages monitor brightness' },
            { id: 'C', text: 'A WAF only works over Bluetooth' },
            { id: 'D', text: 'A WAF removes TLS certificates' },
          ],
          correctOptionId: 'A',
          explanation: 'WAFs analyze HTTP traffic to catch web-layer attacks like automated injection probes and rate abuse.',
          whyItMatters: 'Port 443 must stay open for websites, so Layer 7 inspection adds valuable defensive filtering.',
        },
        {
          id: 'fw-q4',
          question: 'Why is a firewall alone NOT sufficient to protect against a phishing email?',
          topic: 'Firewall Limits',
          options: [
            { id: 'A', text: 'Phishing arrives through permitted email/HTTPS channels and tricks the human user into submitting credentials' },
            { id: 'B', text: 'Firewalls only work on Sundays' },
            { id: 'C', text: 'Emails bypass TCP/IP completely' },
            { id: 'D', text: 'Firewalls delete passwords automatically' },
          ],
          correctOptionId: 'A',
          explanation: 'Firewalls permit legitimate HTTPS outbound web traffic—if a user opens a phishing site and enters credentials, packet filters cannot judge intent.',
          whyItMatters: 'Defense-in-Depth combines firewalls with MFA, link awareness, and email filtering.',
        },
        {
          id: 'fw-q5',
          question: 'How does a stateful firewall allow you to browse HTTPS websites while still blocking unsolicited inbound probes?',
          topic: 'Stateful Filtering',
          options: [
            { id: 'A', text: 'It tracks outbound connections you initiated and allows matching return packets from those sessions' },
            { id: 'B', text: 'It asks you to type a CAPTCHA for every packet' },
            { id: 'C', text: 'It opens all 65,535 inbound ports temporarily' },
            { id: 'D', text: 'It blocks port 443 completely' },
          ],
          correctOptionId: 'A',
          explanation: 'Connection-state tables distinguish requested responses from unsolicited inbound traffic.',
          whyItMatters: 'Allows safe everyday browsing without leaving your machine exposed.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'Explore Layer 7 HTTP defenses complementing WAFs and firewalls.',
        },
      ],
      relatedTopics: [
        { title: 'Web Application Security Path', href: '/learning-paths/web-application-security' },
      ],
    },
    {
      lessonId: 'network-threats',
      lessonSlug: 'network-threats',
      pathId: 'network-security',
      order: 4,
      title: 'Network Threats',
      estimatedMinutes: 35,
      summary:
        'Recognize Man-in-the-Middle (MitM) interception, Evil Twin Wi-Fi hotspots, ARP/DNS spoofing, and DDoS availability attacks.',
      learningObjectives: [
        'Explain how Man-in-the-Middle (MitM) and Evil Twin hotspots intercept unencrypted network traffic.',
        'Understand why TLS certificate warnings must NEVER be clicked through on untrusted Wi-Fi.',
        'Describe how Denial-of-Service (DoS/DDoS) attacks degrade service Availability.',
      ],
      theoryParagraphs: [
        'When traffic crosses shared wired or wireless networks, attackers positioned on the local link or upstream path attempt three classic threat patterns: eavesdropping/interception (reading unencrypted traffic), spoofing/tampering (redirecting traffic via fake Wi-Fi access points, ARP spoofing, or DNS poisoning), and flooding (DoS/DDoS resource exhaustion).',
        'An "Evil Twin" attack occurs when someone sets up a rogue wireless access point mimicking a real venue name—such as "Airport_Free_WiFi"—to lure nearby travelers onto an attacker-controlled router. If a user submits logins over unencrypted HTTP or clicks past a TLS "Your connection is not private" certificate mismatch warning, the rogue router can observe or modify traffic.',
        'Distributed Denial-of-Service (DDoS) attacks harness thousands of compromised botnet devices to overwhelm target bandwidth, firewall state tables, or application servers—disrupting Availability even when data remains encrypted.',
      ],
      importantConcepts: [
        {
          title: 'Man-in-the-Middle (MitM)',
          description:
            'An attacker sitting silently between client and server to inspect or alter unencrypted packets.',
          tag: 'Interception',
        },
        {
          title: 'Evil Twin Access Point',
          description:
            'A deceptive Wi-Fi hotspot named after a trusted coffee shop, hotel, or airport to intercept unsuspecting visitors.',
          tag: 'Wireless Threat',
        },
        {
          title: 'Denial of Service (DoS / DDoS)',
          description:
            'Flooding servers or network links with junk traffic to block legitimate users from reaching services.',
          tag: 'Availability Threat',
        },
      ],
      practicalExamples: [
        {
          title: 'Respecting TLS Certificate Warnings',
          detail:
            'A browser displays `NET::ERR_CERT_AUTHORITY_INVALID` on a bank login page while connected to public Wi-Fi.',
          defensiveTakeaway:
            'Do NOT click "Proceed anyway"—disconnect from that Wi-Fi immediately, as traffic may be intercepted or a captive portal may be interfering.',
        },
        {
          title: 'Verifying Hotspot SSIDs with Staff',
          detail:
            'Confirming the official venue Wi-Fi name before connecting, or preferring mobile cellular tethering for banking.',
          defensiveTakeaway:
            'Cellular tethering avoids shared untrusted hotspot links altogether.',
        },
      ],
      fictionalScenario: {
        title: 'The Duplicate Hotel Wi-Fi Trap',
        context:
          'In a fictional scenario, a business traveler sees two similar networks in a hotel lobby: "GrandHotel_Guest" (password required from front desk) and "GrandHotel_Free_Open" (no password).',
        whatHappened:
          'Recognizing the open hotspot as a likely Evil Twin lure, the traveler skips it, uses mobile hotspot tethering for work logins, and alerts the front desk.',
        resolution:
          'Work email and banking remain completely isolated from the rogue open wireless network.',
      },
      defensivePractices: [
        'Never ignore or bypass browser HTTPS certificate mismatch warnings on public networks.',
        'Use cellular data / mobile hotspot (or a reputable VPN) rather than unverified open Wi-Fi for sensitive logins.',
        'Turn off "Auto-Join" for open public Wi-Fi SSIDs on phones and laptops.',
      ],
      keyTakeaways: [
        'Unencrypted Wi-Fi traffic is trivial for nearby actors to observe—rely on end-to-end TLS (HTTPS).',
        'TLS certificate errors are critical security alarms, never trivial UI pop-ups.',
        'Disabling Wi-Fi Auto-Join prevents devices from silently connecting to spoofed network names.',
      ],
      knowledgeCheck: [
        {
          id: 'nt-q1',
          question: 'What is an "Evil Twin" Wi-Fi attack?',
          topic: 'Wireless Threats',
          options: [
            { id: 'A', text: 'Two routers running WPA3 properly in the same home' },
            { id: 'B', text: 'A rogue wireless hotspot configured with a familiar public SSID name to intercept nearby users’ traffic' },
            { id: 'C', text: 'A dual-band 2.4GHz and 5GHz home router' },
            { id: 'D', text: 'A browser dark-mode extension' },
          ],
          correctOptionId: 'B',
          explanation: 'Evil Twins impersonate familiar hotspot names so devices connect to an attacker-controlled gateway.',
          whyItMatters: 'Verifying network names and disabling auto-join stops silent Evil Twin connections.',
        },
        {
          id: 'nt-q2',
          question: 'While on public Wi-Fi, your browser displays a full-screen TLS warning ("Attackers might be trying to steal your information") for your email provider. What should you do?',
          topic: 'MitM Defense',
          options: [
            { id: 'A', text: 'Click Advanced -> Proceed anyway to log in quickly' },
            { id: 'B', text: 'Stop immediately, do NOT bypass the warning, and switch to a trusted network or cellular connection' },
            { id: 'C', text: 'Switch from HTTPS to plain HTTP' },
            { id: 'D', text: 'Clear your password manager' },
          ],
          correctOptionId: 'B',
          explanation: 'An invalid certificate on a major site often signals active MitM interception or captive-portal hijacking.',
          whyItMatters: 'HTTPS only protects you if you refuse to override invalid certificates.',
        },
        {
          id: 'nt-q3',
          question: 'Why does disabling "Auto-Join" for open public Wi-Fi networks reduce risk?',
          topic: 'Device Settings',
          options: [
            { id: 'A', text: 'It prevents your phone or laptop from automatically connecting to any rogue hotspot reusing an old SSID name' },
            { id: 'B', text: 'It increases screen brightness' },
            { id: 'C', text: 'It disables cellular 5G' },
            { id: 'D', text: 'It turns off disk encryption' },
          ],
          correctOptionId: 'A',
          explanation: 'Phones with Auto-Join enabled automatically connect if a rogue router broadcasts a previously used open SSID like "Free_WiFi".',
          whyItMatters: 'Explicit connection choice keeps devices off unverified networks.',
        },
        {
          id: 'nt-q4',
          question: 'Which CIA Triad pillar is the primary target of a Distributed Denial-of-Service (DDoS) flood?',
          topic: 'DDoS',
          options: [
            { id: 'A', text: 'Availability' },
            { id: 'B', text: 'Confidentiality of local offline files' },
            { id: 'C', text: 'Password length' },
            { id: 'D', text: 'Font rendering' },
          ],
          correctOptionId: 'A',
          explanation: 'DDoS floods exhaust bandwidth or server capacity to make legitimate services unreachable.',
          whyItMatters: 'Defenders mitigate DDoS with CDNs, rate limiting, and upstream scrubbing.',
        },
        {
          id: 'nt-q5',
          question: 'When traveling without a trusted private network, what is generally safest for accessing banking or payroll portals?',
          topic: 'Mobile Security',
          options: [
            { id: 'A', text: 'An unencrypted open lobby hotspot with no password' },
            { id: 'B', text: 'Your phone’s encrypted cellular connection (or personal cellular hotspot) with HTTPS' },
            { id: 'C', text: 'A shared hotel lobby computer' },
            { id: 'D', text: 'Plain HTTP over cafe Wi-Fi' },
          ],
          correctOptionId: 'B',
          explanation: 'Cellular connections avoid shared local Wi-Fi links and neighbor-device probing.',
          whyItMatters: 'Reducing exposure on untrusted local links eliminates most public hotspot threats.',
        },
      ],
      relatedTools: [
        {
          title: 'Security Headers Educator',
          href: '/tools/security-headers',
          description: 'Understand how HSTS stops MitM downgrade attempts.',
        },
      ],
      relatedTopics: [
        { title: 'HTTPS & Padlock Explained', href: '/blog/https-explained' },
        { title: 'Digital Privacy & Personal Security Path', href: '/learning-paths/digital-privacy-and-personal-security' },
      ],
    },
    {
      lessonId: 'secure-network-practices',
      lessonSlug: 'secure-network-practices',
      pathId: 'network-security',
      order: 5,
      title: 'Secure Network Practices',
      estimatedMinutes: 30,
      summary:
        'Apply practical network hardening: WPA3 wireless encryption, trustworthy VPN vs TLS expectations, router hygiene, and encrypted transport.',
      learningObjectives: [
        'Compare WPA3 vs WPA2 vs deprecated WEP/open Wi-Fi security standards.',
        'Understand honestly what a VPN protects—and what it does NOT protect against.',
        'Complete a practical home and travel network hardening checklist.',
      ],
      theoryParagraphs: [
        'Securing wireless and home networks starts with modern encryption standards. Never use open Wi-Fi or legacy WEP/TKIP encryption—both are trivially broken. Use WPA3-Personal (SAE) wherever devices support it, or WPA2-AES (CCMP) with a long, random 16+ character Wi-Fi passphrase—and disable WPS (Wi-Fi Protected Setup), whose PIN mechanism has longstanding brute-force weaknesses.',
        'Many advertisements exaggerate what commercial VPNs do. A trustworthy VPN creates an encrypted tunnel between your device and the VPN server, hiding traffic contents and DNS requests from your local cafe router or ISP. However, a VPN does NOT make you immune to phishing links, infostealer downloads, browser fingerprinting, or cookie tracking—and requires trusting the VPN provider instead of your ISP.',
        'Combining WPA3/WPA2-AES wireless encryption, updated router firmware, isolated Guest/IoT VLANs, DoH/DoT encrypted DNS, and end-to-end HTTPS covers both local network safety and end-to-end application confidentiality.',
      ],
      importantConcepts: [
        {
          title: 'WPA3 & WPA2-AES (Not WEP/WPS)',
          description:
            'WPA3 protects against offline dictionary guessing on Wi-Fi handshakes; disabling WPS closes PIN brute-force flaws.',
          tag: 'Wireless Standard',
        },
        {
          title: 'Honest VPN Threat Model',
          description:
            'A VPN encrypts the hop from your device to the VPN exit server (great on untrusted hotel Wi-Fi), but HTTPS already encrypts end-to-end web content and VPNs cannot stop malware or phishing.',
          tag: 'Clarity',
        },
        {
          title: 'Router Maintenance Lifecycle',
          description:
            'Routers run mini Linux operating systems; enabling automatic security firmware updates patches perimeter flaws.',
          tag: 'Maintenance',
        },
      ],
      practicalExamples: [
        {
          title: 'Home Router 10-Minute Hardening',
          detail:
            'Changing the admin password, disabling WPS and UPnP, enabling WPA3/WPA2-AES, turning on auto-updates, and creating a separate Guest SSID.',
          defensiveTakeaway:
            'Five minutes of router configuration protects every phone, laptop, and smart TV in the home.',
        },
        {
          title: 'Evaluating VPN Claims Critically',
          detail:
            'Recognizing that a VPN protects public Wi-Fi transport confidentiality, while MFA + password managers + safe downloads protect account security.',
          defensiveTakeaway:
            'Never rely on a VPN as a substitute for phishing awareness or endpoint hygiene.',
        },
      ],
      fictionalScenario: {
        title: 'The Retired Router Without Security Updates',
        context:
          'In a fictional scenario, a household uses an 8-year-old Wi-Fi router that stopped receiving vendor security patches years ago.',
        whatHappened:
          'During a home network hygiene review, they discover the router still uses legacy WPA2-TKIP and has unpatched UPnP enabled.',
        resolution:
          'They upgrade to a supported router with WPA3-Personal, automatic firmware updates, disabled WPS/UPnP, and a dedicated IoT guest network.',
      },
      defensivePractices: [
        'Configure home Wi-Fi for WPA3-Personal (or WPA2/WPA3 transition AES) with a long unique passphrase.',
        'Disable WPS (Wi-Fi Protected Setup), UPnP, and Remote WAN Management on routers.',
        'Replace end-of-life routers that no longer receive security firmware updates.',
        'Understand VPN limits: use HTTPS everywhere, MFA, and safe software habits alongside or regardless of VPN usage.',
      ],
      keyTakeaways: [
        'Modern wireless defense means WPA3/WPA2-AES, disabled WPS/UPnP, unique router admin credentials, and firmware patches.',
        'VPNs secure the network tunnel to the VPN server, not against phishing, tracking, or malware.',
        'End-to-end HTTPS remains the foundational encryption layer on the modern web.',
      ],
      knowledgeCheck: [
        {
          id: 'snp-q1',
          question: 'Which Wi-Fi security standard offers the strongest modern protection for home networks?',
          topic: 'Wireless Security',
          options: [
            { id: 'A', text: 'WEP 64-bit' },
            { id: 'B', text: 'Open Wi-Fi with MAC filtering only' },
            { id: 'C', text: 'WPA3-Personal (with SAE handshake protection)' },
            { id: 'D', text: 'WPA1-TKIP' },
          ],
          correctOptionId: 'C',
          explanation: 'WPA3 uses Simultaneous Authentication of Equals (SAE) to defend against offline password guessing and strengthens forward secrecy.',
          whyItMatters: 'Upgrading away from WEP/TKIP stops effortless wireless eavesdropping and cracking.',
        },
        {
          id: 'snp-q2',
          question: 'Why should WPS (Wi-Fi Protected Setup) usually be disabled in router settings?',
          topic: 'Router Hardening',
          options: [
            { id: 'A', text: 'Its 8-digit PIN mechanism has well-known brute-force design weaknesses' },
            { id: 'B', text: 'It blocks HTTPS websites' },
            { id: 'C', text: 'It deletes DNS records' },
            { id: 'D', text: 'It slows down wired Ethernet' },
          ],
          correctOptionId: 'A',
          explanation: 'WPS PIN validation flaws allow attackers within radio range to recover the Wi-Fi passphrase quickly on vulnerable routers.',
          whyItMatters: 'Disabling WPS closes an unnecessary bypass around strong Wi-Fi passphrases.',
        },
        {
          id: 'snp-q3',
          question: 'Which statement accurately describes what a commercial VPN does—and does NOT do?',
          topic: 'VPN Threat Model',
          options: [
            { id: 'A', text: 'A VPN makes you 100% immune to phishing links and trojans' },
            { id: 'B', text: 'A VPN encrypts traffic between your device and the VPN server (protecting against local Wi-Fi sniffing), but does NOT block phishing or malware' },
            { id: 'C', text: 'A VPN replaces the need for unique passwords and MFA' },
            { id: 'D', text: 'A VPN automatically patches OS CVEs' },
          ],
          correctOptionId: 'B',
          explanation: 'A VPN secures the tunnel to the VPN provider; it cannot stop you from typing credentials into a spoofed website or running malware.',
          whyItMatters: 'Accurate mental models prevent false security overconfidence.',
        },
        {
          id: 'snp-q4',
          question: 'Why is keeping router firmware up to date essential even if your laptop and phone are patched?',
          topic: 'Firmware Updates',
          options: [
            { id: 'A', text: 'The router sits at your network perimeter and runs software that can have exploitable CVEs if left unpatched' },
            { id: 'B', text: 'Router updates recharge smartphone batteries' },
            { id: 'C', text: 'Routers store your email inbox' },
            { id: 'D', text: 'Firmware updates turn off WPA3' },
          ],
          correctOptionId: 'A',
          explanation: 'Unpatched routers can be hijacked to redirect DNS or join botnets.',
          whyItMatters: 'Supported, patched hardware keeps your network gateway trustworthy.',
        },
        {
          id: 'snp-q5',
          question: 'Which combination best secures a small-office or home Wi-Fi setup?',
          topic: 'Checklist',
          options: [
            { id: 'A', text: 'Default admin password + WEP + WPS enabled' },
            { id: 'B', text: 'Unique router admin passphrase + WPA3/WPA2-AES + WPS & UPnP disabled + isolated Guest SSID + firmware updates' },
            { id: 'C', text: 'Open network + Remote WAN admin enabled' },
            { id: 'D', text: 'Sharing the main admin password on a public window' },
          ],
          correctOptionId: 'B',
          explanation: 'Combining strong Wi-Fi encryption, disabled risky convenience features, segmentation, and updates protects every connected client.',
          whyItMatters: 'Simple checklist steps lock down the entire local network perimeter.',
        },
      ],
      relatedTools: [
        {
          title: 'Cyber Hygiene Checklist',
          href: '/tools/cyber-hygiene',
          description: 'Run through network, device, and backup readiness checks.',
        },
        {
          title: 'Password Generator',
          href: '/tools/password-generator',
          description: 'Generate a strong 20-character WPA3 Wi-Fi passphrase locally.',
        },
      ],
      relatedTopics: [
        { title: 'Cyber Safety Hub', href: '/cyber-safety' },
        { title: 'Web Application Security Path', href: '/learning-paths/web-application-security' },
      ],
    },
  ],
};
