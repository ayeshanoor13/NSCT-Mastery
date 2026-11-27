import type { SyllabusSubject } from '../../types/nsct';
import { docLink, ytSearch } from './helpers';

const SID = 'cyber-security';

export const cyberSubject: SyllabusSubject = {
  id: SID,
  code: 'NSCT-08',
  name: 'Cyber Security',
  shortName: 'Cyber Security',
  weightage: 5,
  mockQuestionCount: 5,
  description:
    'Information security principles covering the CIA triad, symmetric/asymmetric cryptography, PKI, network/OS/web security, malware & social engineering, access control, incident response, forensics, and zero-trust architecture.',
  focusNote:
    'Accounts for 5% of the NSCT blueprint. Focuses on attack-defense scenarios, cryptographic property distinctions (encryption vs hashing vs digital signatures), OWASP vulnerabilities, and incident lifecycle.',
  topics: [
    {
      id: 'sec-01',
      subjectId: SID,
      order: 1,
      title: 'Introduction to Cyber Security',
      subtopics: ['Threats, Vulnerabilities & Exploits', 'Risk Formula (Likelihood * Impact)', 'Attack Surfaces & Vectors', 'Defense-in-Depth'],
      studyContent: {
        summary:
          'Cyber security protects digital assets by minimizing attack surfaces, mitigating vulnerabilities before threats exploit them, and layering independent defensive controls.',
        definitions: [
          { term: 'Vulnerability vs Threat vs Risk', definition: 'Vulnerability is a weakness in a system; Threat is a potential danger exploiting it; Risk = Likelihood * Impact of a threat exploiting a vulnerability.' },
          { term: 'Zero-Day Vulnerability', definition: 'A newly discovered software flaw unknown to the vendor with no official patch available yet.' },
        ],
        coreConcepts: [
          'Defense-in-Depth layers perimeter, network, host, application, and data controls so one bypass does not cause total compromise.',
          'Threat actors: Nation-states (APTs), cybercriminals, hacktivists, and malicious/accidental insiders.',
        ],
        advancedConcepts: [
          'ALE (Annualized Loss Expectancy) = SLE (Single Loss Expectancy) * ARO (Annualized Rate of Occurrence).',
        ],
        practicalExample: {
          title: 'Threat vs Vulnerability Mapping',
          description: 'Unpatched Apache server (Vulnerability) + Ransomware group scanning port 443 (Threat) -> High Risk.',
        },
        formulasAndDetails: [
          'SLE = Asset Value * Exposure Factor | ALE = SLE * ARO',
        ],
        commonMisconceptions: [
          'Using "threat" and "vulnerability" interchangeably.',
        ],
        examKeyPoints: [
          'Know Vulnerability vs Threat vs Exploit vs Risk and ALE = SLE * ARO.',
        ],
        studyOrder: {
          studyFirst: 'Threat/Vulnerability/Risk definitions and Defense-in-Depth',
          dependencies: 'Foundation for all Cyber Security topics',
          memorize: 'Zero-day definition and ALE = SLE * ARO',
          understandPractically: 'Identifying attack vectors across an organization',
          frequentlyConfused: 'Vulnerability (weakness) vs Threat (actor/event) vs Exploit (tool/technique)',
          numericalPractice: 'Computing SLE and ALE risk values',
        },
      },
      resources: [
        ytSearch('sec01-v1', SID, 'sec-01', 'Cyber Security Threats, Vulnerabilities & Risk', 'freeCodeCamp', 'Beginner', 'cyber security vulnerability threat exploit risk ALE SLE'),
        docLink('sec01-d1', SID, 'sec-01', 'NIST Cybersecurity Framework', 'NIST', 'Beginner', 'https://www.nist.gov/cyberframework'),
      ],
    },
    {
      id: 'sec-02',
      subjectId: SID,
      order: 2,
      title: 'Security Fundamentals and Principles',
      subtopics: ['CIA Triad (Confidentiality, Integrity, Availability)', 'Non-Repudiation & AAA', 'Least Privilege & Separation of Duties', 'Fail-Safe Defaults'],
      studyContent: {
        summary:
          'Security design rests on the CIA Triad (Confidentiality, Integrity, Availability), Non-Repudiation, and Saltzer & Schroeder’s design principles.',
        definitions: [
          { term: 'CIA Triad', definition: 'Confidentiality (prevent unauthorized reading), Integrity (prevent unauthorized modification), Availability (timely reliable access for authorized users).' },
          { term: 'Non-Repudiation', definition: 'Cryptographic proof preventing a sender from falsely denying having authored or sent a message (achieved via Digital Signatures).' },
        ],
        coreConcepts: [
          'AAA Framework: Authentication (verify identity), Authorization (check permissions), Accounting/Auditing (log actions).',
          'Separation of Duties splits critical actions across two people so no single insider can commit fraud undetected.',
          'Fail-Safe Defaults: access is denied unless explicitly permitted (allowlist over denylist).',
        ],
        advancedConcepts: [
          'Security by Obscurity (hiding implementation details instead of cryptographic strength) is rejected by Kerckhoffs’s Principle.',
        ],
        diagramType: 'cia_triad',
        practicalExample: {
          title: 'Mapping Attacks to CIA Triad',
          description: 'Packet sniffing violates Confidentiality; Man-in-the-Middle tampering violates Integrity; DDoS flood violates Availability.',
        },
        formulasAndDetails: [
          'CIA = Confidentiality + Integrity + Availability | AAA = Authentication + Authorization + Accounting',
        ],
        commonMisconceptions: [
          'Confusing Integrity (detecting/preventing tampering) with Confidentiality (hiding content).',
        ],
        examKeyPoints: [
          'Map every attack/control accurately to C, I, A, or Non-Repudiation.',
        ],
        studyOrder: {
          studyFirst: 'CIA Triad, Non-Repudiation, and AAA',
          dependencies: 'Guides Cryptography, Access Control, and Network Security',
          memorize: 'C/I/A attack examples and Kerckhoffs’s Principle',
          understandPractically: 'Evaluating system controls against CIA requirements',
          frequentlyConfused: 'Authentication vs Authorization; Confidentiality vs Integrity',
          numericalPractice: 'Analyzing multi-control failure impact on CIA',
        },
      },
      resources: [
        ytSearch('sec02-v1', SID, 'sec-02', 'CIA Triad, Non-Repudiation & AAA', 'Neso Academy', 'Beginner', 'CIA triad non repudiation authentication authorization accounting'),
        docLink('sec02-d1', SID, 'sec-02', 'NIST Information Security Glossary', 'NIST CSRC', 'Beginner', 'https://csrc.nist.gov/glossary'),
      ],
    },
    {
      id: 'sec-03',
      subjectId: SID,
      order: 3,
      title: 'Cryptography Basics',
      subtopics: ['Symmetric Encryption (AES, ChaCha20)', 'Asymmetric Encryption (RSA, ECC)', 'Cryptographic Hashing (SHA-256) & HMAC', 'Digital Signatures & PKI / Certificates'],
      studyContent: {
        summary:
          'Cryptography provides Confidentiality (symmetric/asymmetric encryption), Integrity (hashes/HMAC), and Authentication/Non-Repudiation (digital signatures + PKI certificates).',
        definitions: [
          { term: 'Symmetric Encryption', definition: 'Uses ONE shared secret key for encryption and decryption (AES-128/256). Very fast for bulk data, but faces key-distribution challenge.' },
          { term: 'Asymmetric (Public-Key) Encryption', definition: 'Uses mathematically linked Public/Private key pair (RSA, ECC). Encrypt with recipient’s Public key -> only recipient’s Private key decrypts.' },
          { term: 'Digital Signature', definition: 'Encrypting/signing a message HASH with the sender’s PRIVATE key; anyone verifies authenticity and integrity using the sender’s PUBLIC key.' },
        ],
        coreConcepts: [
          'Hashing (SHA-256, SHA-3) is ONE-WAY (irreversible) and deterministic—used for integrity verification and salted password hashing (Argon2/bcrypt). MD5 and SHA-1 are cryptographically broken due to collisions!',
          'Hybrid Encryption (used by TLS/HTTPS): uses Asymmetric crypto (RSA/ECDH) to exchange a fast Symmetric session key (AES-GCM).',
          'PKI & Certificate Authorities (CAs) bind a domain/entity identity to its public key inside signed X.509 certificates.',
        ],
        advancedConcepts: [
          'RSA key count for n communicating pairs: asymmetric requires 2n keys total; pure symmetric pairwise requires n(n - 1) / 2 shared keys!',
        ],
        practicalExample: {
          title: 'Encryption vs Digital Signature Key Usage',
          description: 'Confidentiality to Bob: encrypt with Bob’s PUBLIC key. Digital Signature from Alice: sign hash with Alice’s PRIVATE key (verified with Alice’s PUBLIC key).',
        },
        formulasAndDetails: [
          'Pairwise symmetric keys for n users = n(n - 1) / 2',
          'Asymmetric keys for n users = 2n',
          'Diffie-Hellman shared secret: (g^a)^b mod p == (g^b)^a mod p',
        ],
        comparisonTable: {
          title: 'Cryptographic Primitives & Guarantees',
          headers: ['Mechanism', 'Key Used', 'Reversible?', 'Primary Security Goal'],
          rows: [
            ['AES (Symmetric)', 'Shared secret key', 'Yes', 'Bulk Confidentiality'],
            ['RSA Encryption', 'Recipient Public -> Private', 'Yes', 'Key exchange / small secrets'],
            ['SHA-256 (Hash)', 'None (or HMAC secret)', 'No (one-way)', 'Integrity / Commitment'],
            ['Digital Signature', 'Sender Private -> Public', 'Verifiable', 'Integrity + Auth + Non-Repudiation'],
          ],
        },
        commonMisconceptions: [
          'Thinking hashing is encryption (hashing has NO decryption inverse!) or signing with the recipient’s key instead of the sender’s private key.',
        ],
        examKeyPoints: [
          'Memorize which key (Alice/Bob, Public/Private) is used for Confidentiality vs Digital Signatures, and `n(n-1)/2` symmetric keys.',
        ],
        studyOrder: {
          studyFirst: 'Symmetric vs Asymmetric vs Hashing vs Digital Signatures',
          dependencies: 'Powers TLS/HTTPS, Auth, and Network Security',
          memorize: 'Key roles in encryption vs signing; n(n-1)/2; MD5/SHA-1 broken',
          understandPractically: 'Tracing a TLS hybrid handshake and signature verification',
          frequentlyConfused: 'Hashing vs Encryption; Asymmetric encryption vs Digital signing key order',
          numericalPractice: 'Pairwise symmetric key counts and simple Diffie-Hellman mod math',
        },
      },
      resources: [
        ytSearch('sec03-v1', SID, 'sec-03', 'Symmetric, Asymmetric, Hashing & Digital Signatures', 'Neso Academy', 'Intermediate', 'symmetric asymmetric cryptography digital signature PKI RSA'),
        docLink('sec03-d1', SID, 'sec-03', 'NIST Cryptographic Standards', 'NIST CSRC', 'Intermediate', 'https://csrc.nist.gov/projects/cryptographic-standards-and-guidelines'),
      ],
    },
    {
      id: 'sec-04',
      subjectId: SID,
      order: 4,
      title: 'Network Security',
      subtopics: ['Firewalls (Stateless, Stateful, WAF)', 'IDS vs IPS', 'VPNs (IPsec, WireGuard) & TLS', 'DoS/DDoS, ARP Spoofing & MitM'],
      studyContent: {
        summary:
          'Network security filters, inspects, and encrypts traffic across OSI/TCP-IP layers using firewalls, IDS/IPS, VPN tunnels, and protocol hardening.',
        definitions: [
          { term: 'IDS vs IPS', definition: 'Intrusion Detection System (passive, alerts on suspicious traffic out-of-band); Intrusion Prevention System (inline, actively drops/blocks malicious packets).' },
          { term: 'Stateful Firewall', definition: 'Tracks active TCP/UDP connection tables so legitimate return packets are permitted automatically, unlike stateless packet filters.' },
        ],
        coreConcepts: [
          'DMZ (Demilitarized Zone) isolates public-facing servers (web/mail) between an external firewall and an internal corporate LAN firewall.',
          'DDoS amplification (DNS/NTP reflection) sends small spoofed UDP requests that trigger huge replies toward the victim IP.',
          'TLS encrypts transport-layer application data (HTTPS); IPsec encrypts Layer 3 IP packets (site-to-site VPNs).',
        ],
        advancedConcepts: [
          'SYN Flood exhausts half-open TCP backlog queues; mitigated via SYN cookies.',
        ],
        practicalExample: {
          title: 'Signature vs Anomaly Detection',
          description: 'Signature-based IDS catches known CVEs with low false positives; Anomaly-based IDS detects unknown zero-day traffic spikes at higher false-positive risk.',
        },
        formulasAndDetails: [
          'Firewall placement: Internet -> Edge Firewall -> DMZ -> Internal Firewall -> Private LAN',
        ],
        commonMisconceptions: [
          'Thinking an IDS blocks packets automatically (that is an IPS; IDS only detects and alerts!).',
        ],
        examKeyPoints: [
          'Contrast Stateless vs Stateful vs WAF firewalls, IDS vs IPS, and SYN flood / ARP spoofing mitigations.',
        ],
        studyOrder: {
          studyFirst: 'Firewalls, DMZ, IDS vs IPS, and Network Attacks',
          dependencies: 'Connects directly to Computer Networks & Transport Security',
          memorize: 'IDS (detect/alert) vs IPS (inline block); Stateful vs Stateless firewall',
          understandPractically: 'Designing a DMZ topology and diagnosing SYN floods',
          frequentlyConfused: 'Network Firewall (ports/IPs) vs WAF (HTTP payloads/SQLi/XSS)',
          numericalPractice: 'DDoS amplification factor calculations',
        },
      },
      resources: [
        ytSearch('sec04-v1', SID, 'sec-04', 'Firewalls, IDS vs IPS, VPNs & Network Attacks', 'Professor Messer', 'Beginner', 'firewall stateful stateless IDS IPS DMZ VPN security'),
        docLink('sec04-d1', SID, 'sec-04', 'Network Security Fundamentals', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/network-security/'),
      ],
    },
    {
      id: 'sec-05',
      subjectId: SID,
      order: 5,
      title: 'Operating System Security',
      subtopics: ['Hardening & Patch Management', 'Privilege Escalation', 'Memory Protections (ASLR, DEP/NX)', 'Rootkits & Host Firewalls'],
      studyContent: {
        summary:
          'OS security hardens endpoints against privilege escalation and memory-corruption exploits using kernel mitigations, timely patching, and service minimization.',
        definitions: [
          { term: 'ASLR (Address Space Layout Randomization)', definition: 'Randomizes stack, heap, and library memory addresses at process start so hard-coded shellcode jump addresses fail.' },
          { term: 'DEP / NX Bit', definition: 'Marks stack/heap memory regions non-executable so injected data cannot run as CPU instructions.' },
        ],
        coreConcepts: [
          'OS Hardening: disable unused services/ports, enforce least privilege, apply security patches, enable host firewalls & full-disk encryption.',
          'Vertical privilege escalation (normal user -> root/SYSTEM) vs Horizontal privilege escalation (User A -> User B data).',
        ],
        advancedConcepts: [
          'Stack canaries detect buffer-overflow return-address overwrites before function `ret` executes.',
        ],
        practicalExample: {
          title: 'How DEP + ASLR Work Together',
          description: 'DEP prevents executing shellcode on the stack; ASLR defeats Return-Oriented Programming (ROP) guesses by shifting libc addresses.',
        },
        formulasAndDetails: [
          'Memory defenses: Stack Canaries + DEP/NX + ASLR',
        ],
        commonMisconceptions: [
          'Thinking antivirus alone compensates for unpatched OS vulnerabilities and overly permissive admin accounts.',
        ],
        examKeyPoints: [
          'Know ASLR, DEP/NX, Stack Canaries, and Horizontal vs Vertical privilege escalation.',
        ],
        studyOrder: {
          studyFirst: 'OS Hardening steps and Privilege Escalation',
          dependencies: 'Extends OS Protection & Memory Management',
          memorize: 'ASLR (randomizes addresses) vs DEP/NX (blocks data execution)',
          understandPractically: 'Auditing exposed services and misconfigured permissions',
          frequentlyConfused: 'Vertical vs Horizontal privilege escalation',
          numericalPractice: 'Entropy bits in 32-bit vs 64-bit ASLR',
        },
      },
      resources: [
        ytSearch('sec05-v1', SID, 'sec-05', 'OS Hardening, ASLR, DEP & Buffer Overflows', 'Computerphile', 'Intermediate', 'Computerphile buffer overflow ASLR DEP NX'),
        docLink('sec05-d1', SID, 'sec-05', 'NIST Guide to General Server Security', 'NIST', 'Intermediate', 'https://csrc.nist.gov/publications/detail/sp/800-123/final'),
      ],
    },
    {
      id: 'sec-06',
      subjectId: SID,
      order: 6,
      title: 'Web Application Security',
      subtopics: ['OWASP Top 10 Overview', 'Broken Access Control (IDOR)', 'Injection (SQLi, Command Injection)', 'XSS, CSRF & SSRF'],
      studyContent: {
        summary:
          'Web application security targets the OWASP Top 10—most critically Broken Access Control (IDOR), Injection, Cryptographic Failures, XSS, and SSRF.',
        definitions: [
          { term: 'IDOR (Insecure Direct Object Reference)', definition: 'Broken Access Control flaw where changing `/api/invoices/101` to `/102` returns another user’s record due to missing server-side ownership check.' },
          { term: 'SSRF (Server-Side Request Forgery)', definition: 'Tricking a server into making HTTP requests to internal metadata/intranet endpoints via user-supplied URLs.' },
        ],
        coreConcepts: [
          'Broken Access Control ranks #1 in the OWASP Top 10 (enforce authorization on EVERY backend route using authenticated user ID, never trust client-supplied userId).',
          'SQL Injection prevention: Parameterized queries/prepared statements (never string interpolation); input allowlisting as defense-in-depth.',
          'Command Injection happens when unsanitized user input passes into `exec()` / shell commands.',
        ],
        advancedConcepts: [
          'Stored XSS persists in the database and infects all viewers; Reflected XSS bounces via malicious links; DOM XSS executes solely via unsafe client-side JS sinks (`innerHTML`, `eval`).',
        ],
        practicalExample: {
          title: 'Fixing IDOR on Invoice Endpoint',
          description: 'Query `WHERE invoice_id = $1 AND owner_id = $2` using `req.user.uid` from the verified token.',
        },
        formulasAndDetails: [
          'OWASP #1: Broken Access Control | #2: Cryptographic Failures | #3: Injection',
        ],
        commonMisconceptions: [
          'Using a denylist (`replace("SELECT", "")`) to stop SQL injection (trivial to bypass with `SeLeCt` or `SESELECTLECT`!).',
        ],
        examKeyPoints: [
          'Recognize IDOR, SSRF, SQLi, Command Injection, and Stored vs Reflected vs DOM XSS.',
        ],
        studyOrder: {
          studyFirst: 'OWASP Top 10 (IDOR, Injection, XSS, SSRF)',
          dependencies: 'Reinforces Web Development Security',
          memorize: 'IDOR definition and why parameterized queries beat denylists',
          understandPractically: 'Auditing vulnerable API snippets for IDOR and SQLi',
          frequentlyConfused: 'CSRF (browser sends victim cookies) vs SSRF (server fetches attacker URL)',
          numericalPractice: 'Categorizing real CVE examples into OWASP Top 10',
        },
      },
      resources: [
        ytSearch('sec06-v1', SID, 'sec-06', 'OWASP Top 10 Vulnerabilities Explained', 'freeCodeCamp', 'Intermediate', 'OWASP Top 10 IDOR SQLi XSS SSRF explained'),
        docLink('sec06-d1', SID, 'sec-06', 'OWASP Top Ten Project', 'OWASP', 'Beginner', 'https://owasp.org/www-project-top-ten/'),
      ],
    },
    {
      id: 'sec-07',
      subjectId: SID,
      order: 7,
      title: 'Malware and Attack Techniques',
      subtopics: ['Viruses, Worms, Trojans & Ransomware', 'Spyware, Rootkits & Botnets', 'Phishing, Spear Phishing & Social Engineering', 'MITRE ATT&CK Kill Chain'],
      studyContent: {
        summary:
          'Attackers combine technical payloads (worms, ransomware, trojans, rootkits) with human social engineering (phishing, pretexting, tailgating) to compromise targets.',
        definitions: [
          { term: 'Virus vs Worm', definition: 'A Virus requires a host file and user execution to spread; a Worm is self-replicating across networks without user interaction.' },
          { term: 'Trojan Horse', definition: 'Malicious software disguised as legitimate useful software (does not self-replicate like a worm).' },
          { term: 'Ransomware', definition: 'Malware encrypting victim files/backups and demanding payment for decryption keys (often paired with data exfiltration extortion).' },
        ],
        coreConcepts: [
          'Social engineering exploits human trust: Phishing (broad email), Spear Phishing (targeted), Whaling (executives), Vishing (voice), Smishing (SMS), Pretexting (fabricated authority).',
          'Rootkits conceal attacker presence by hooking kernel/OS APIs.',
          'Immutable offline backups (3-2-1 rule: 3 copies, 2 media types, 1 offsite/air-gapped) are the primary recovery defense against ransomware.',
        ],
        advancedConcepts: [
          'Living-off-the-Land (LotL) attacks abuse built-in admin tools (PowerShell, WMI, curl) to evade signature-based malware scanners.',
        ],
        practicalExample: {
          title: 'Worm vs Trojan Distinction',
          description: 'WannaCry spread automatically over SMBv1 across unpatched LANs (Worm + Ransomware); a fake cracked PDF editor installing a backdoor is a Trojan.',
        },
        formulasAndDetails: [
          '3-2-1 Backup Rule: 3 total copies, 2 different storage media, 1 offsite/immutable',
        ],
        commonMisconceptions: [
          'Thinking Trojans self-replicate autonomously across networks (that defines Worms!).',
        ],
        examKeyPoints: [
          'Distinguish Virus vs Worm vs Trojan vs Rootkit and Phishing vs Spear Phishing vs Whaling.',
        ],
        studyOrder: {
          studyFirst: 'Malware taxonomy and Social Engineering variants',
          dependencies: 'Feeds into Incident Response and Security Monitoring',
          memorize: 'Virus (host file) vs Worm (self-propagating) vs Trojan (disguised)',
          understandPractically: 'Spotting phishing indicators and ransomware recovery planning',
          frequentlyConfused: 'Virus vs Worm vs Trojan; Spear Phishing vs Whaling',
          numericalPractice: 'Evaluating attack propagation speed of worms',
        },
      },
      resources: [
        ytSearch('sec07-v1', SID, 'sec-07', 'Malware Types & Social Engineering', 'Professor Messer', 'Beginner', 'virus worm trojan ransomware rootkit phishing social engineering'),
        docLink('sec07-d1', SID, 'sec-07', 'NIST Guide to Malware Incident Prevention', 'NIST', 'Beginner', 'https://csrc.nist.gov/publications/detail/sp/800-83/rev-1/final'),
      ],
    },
    {
      id: 'sec-08',
      subjectId: SID,
      order: 8,
      title: 'Authentication and Access Control',
      subtopics: ['Authentication Factors & MFA', 'DAC, MAC, RBAC & ABAC', 'OAuth 2.0 vs OIDC vs SAML', 'Password Policy & Credential Stuffing'],
      studyContent: {
        summary:
          'Strong authentication combines independent factor categories (MFA), while authorization models enforce least privilege via DAC, MAC, RBAC, or ABAC.',
        definitions: [
          { term: 'MFA Factors', definition: 'Something you KNOW (password/PIN), something you HAVE (hardware token/authenticator app), something you ARE (biometrics). Must span >= 2 DISTINCT categories!' },
          { term: 'RBAC vs ABAC', definition: 'Role-Based Access Control grants permissions to job roles (Admin, Student); Attribute-Based Access Control evaluates dynamic policies (role + time + location + clearance).' },
        ],
        coreConcepts: [
          'Password + Security Question is NOT MFA (both are "Something you KNOW"!).',
          'DAC (Discretionary: owner sets permissions, e.g., Unix files) vs MAC (Mandatory: centralized system labels/clearances override owners, e.g., military).',
          'Credential stuffing replays leaked username/password pairs across sites; stopped by unique passwords + MFA.',
          'OAuth 2.0 handles Authorization; OpenID Connect (OIDC) layers Identity Authentication on top of OAuth 2.0 via ID tokens.',
        ],
        advancedConcepts: [
          'FIDO2 / WebAuthn passkeys use origin-bound asymmetric keys, resisting phishing unlike SMS OTPs.',
        ],
        practicalExample: {
          title: 'True MFA Check',
          description: 'Password + TOTP Authenticator App = valid 2FA (Know + Have). Password + Mother’s Maiden Name = still 1FA (Know + Know)!',
        },
        formulasAndDetails: [
          '3 Factor Categories: Knowledge (Know) + Possession (Have) + Inherence (Are)',
        ],
        commonMisconceptions: [
          'Calling two questions from the same factor category "two-factor authentication".',
        ],
        examKeyPoints: [
          'Distinguish DAC, MAC, RBAC, ABAC; know the 3 MFA categories; and remember OAuth 2.0 (AuthZ) vs OIDC (AuthN).',
        ],
        studyOrder: {
          studyFirst: 'MFA factor categories and DAC/MAC/RBAC/ABAC models',
          dependencies: 'Extends OS Protection & Web Auth',
          memorize: 'DAC vs MAC vs RBAC vs ABAC; OAuth 2.0 vs OIDC',
          understandPractically: 'Designing RBAC + ABAC rules for multi-tenant apps',
          frequentlyConfused: 'Authentication (OIDC) vs Authorization (OAuth 2.0); RBAC vs ABAC',
          numericalPractice: 'Password entropy = L * log2(charset_size)',
        },
      },
      resources: [
        ytSearch('sec08-v1', SID, 'sec-08', 'MFA & Access Control Models (DAC, MAC, RBAC, ABAC)', 'Professor Messer', 'Intermediate', 'DAC MAC RBAC ABAC access control MFA OAuth OIDC'),
        docLink('sec08-d1', SID, 'sec-08', 'NIST Digital Identity Guidelines', 'NIST', 'Intermediate', 'https://pages.nist.gov/800-63-3/'),
      ],
    },
    {
      id: 'sec-09',
      subjectId: SID,
      order: 9,
      title: 'Secure Software Development',
      subtopics: ['Input Validation & Output Encoding', 'Memory Safety & Bounds Checking', 'Secrets Management', 'Dependency & Supply-Chain Hygiene'],
      studyContent: {
        summary:
          'Secure coding eliminates entire vulnerability classes at the source by validating inputs with strict schemas, encoding outputs, using memory-safe APIs, and isolating secrets.',
        definitions: [
          { term: 'Canonicalization', definition: 'Resolving encoded/relative paths (`%2e%2e/etc/passwd`) into canonical form BEFORE validation to defeat Path Traversal.' },
        ],
        coreConcepts: [
          'Prefer allowlist validation (explicitly permitted characters/ranges) over denylist filtering.',
          'Never use unsafe C functions like `gets()`, `strcpy()`, or `sprintf()`; use bounded `fgets()`, `snprintf()`, or memory-safe languages.',
          'Zero hardcoded API keys/DB passwords in source repositories—use secret managers or server environment variables.',
        ],
        advancedConcepts: [
          'Deserialization of untrusted payloads (Java `ObjectInputStream`, Python `pickle.loads()`) allows arbitrary Remote Code Execution—use safe data formats like JSON.',
        ],
        practicalExample: {
          title: 'Python pickle vs JSON Security',
          description: '`pickle.loads()` executes embedded opcode instructions during deserialization—never run it on untrusted user data; use `json.loads()`.',
        },
        formulasAndDetails: [
          'Secure defaults: Allowlist > Denylist | Parameterized SQL > String Concat | JSON > pickle/ObjectInputStream',
        ],
        commonMisconceptions: [
          'Using `strcpy` or `pickle.loads` safely by hoping users behave nicely.',
        ],
        examKeyPoints: [
          'Spot path traversal, unsafe deserialization (`pickle`), and buffer-overflow C functions (`gets`, `strcpy`).',
        ],
        studyOrder: {
          studyFirst: 'Input allowlisting, path canonicalization, and unsafe deserialization',
          dependencies: 'Complements SE Security Engineering & Web Security',
          memorize: 'Unsafe C functions (gets/strcpy) and unsafe Python pickle deserialization',
          understandPractically: 'Refactoring insecure file-download paths against `../` traversal',
          frequentlyConfused: 'Input Validation (reject bad input) vs Output Encoding (neutralize context syntax)',
          numericalPractice: 'Checking integer overflow in allocation size calculations',
        },
      },
      resources: [
        ytSearch('sec09-v1', SID, 'sec-09', 'Secure Coding Practices & OWASP ASVS', 'OWASP', 'Intermediate', 'secure coding practices input validation path traversal deserialization'),
        docLink('sec09-d1', SID, 'sec-09', 'OWASP Secure Coding Practices', 'OWASP', 'Intermediate', 'https://owasp.org/www-project-secure-coding-practices-quick-reference-guide/'),
      ],
    },
    {
      id: 'sec-10',
      subjectId: SID,
      order: 10,
      title: 'Wireless and Mobile Security',
      subtopics: ['WEP, WPA2 & WPA3 (SAE)', 'Evil Twin & Deauth Attacks', 'Bluetooth Security', 'Mobile App Storage & TLS Pinning'],
      studyContent: {
        summary:
          'Wireless and mobile security protects air-gapped RF channels against eavesdropping and Evil Twin rogue APs, while securing mobile endpoints.',
        definitions: [
          { term: 'WPA3-SAE', definition: 'Simultaneous Authentication of Equals (Dragonfly handshake) replacing WPA2 PSK to defeat offline dictionary cracking.' },
          { term: 'Evil Twin Attack', definition: 'Rogue Wi-Fi access point broadcasting the same SSID as a legitimate hotspot to intercept victim traffic.' },
        ],
        coreConcepts: [
          'Wi-Fi security evolution: WEP (broken RC4/short IV) -> WPA (TKIP) -> WPA2 (AES-CCMP, vulnerable to KRACK / offline PSK dictionary) -> WPA3 (SAE + Protected Management Frames + forward secrecy).',
          'WPA2/3-Enterprise uses 802.1X + RADIUS server for individual per-user credentials instead of a single shared password.',
          'Mobile security: store tokens in OS Keychain/Keystore (not plaintext prefs), enable TLS certificate verification/pinning.',
        ],
        advancedConcepts: [
          'Protected Management Frames (802.11w, mandatory in WPA3) prevent forged deauthentication frame floods.',
        ],
        practicalExample: {
          title: 'Why WPA3 Beats WPA2-Personal',
          description: 'Capturing a WPA2 4-way handshake lets attackers run offline GPU brute-force against the Wi-Fi password; WPA3-SAE allows only 1 guess per online interaction.',
        },
        formulasAndDetails: [
          'Wi-Fi Evolution: WEP (broken) < WPA (TKIP) < WPA2 (AES-CCMP) < WPA3 (SAE + 802.11w)',
        ],
        commonMisconceptions: [
          'Thinking hiding SSID broadcast or MAC filtering provides meaningful Wi-Fi security (both are trivially sniffed and spoofed!).',
        ],
        examKeyPoints: [
          'Know WEP -> WPA2 (AES-CCMP) -> WPA3 (SAE), 802.1X Enterprise auth, and why MAC filtering/hidden SSID are weak.',
        ],
        studyOrder: {
          studyFirst: 'Wi-Fi protocol evolution (WEP/WPA2/WPA3) and Evil Twin attacks',
          dependencies: 'Connects Cryptography & Wireless Networks',
          memorize: 'WPA2 = AES-CCMP; WPA3 = SAE; 802.1X = Enterprise RADIUS',
          understandPractically: 'Securing enterprise Wi-Fi and mobile credential storage',
          frequentlyConfused: 'WPA2-Personal (PSK) vs WPA2-Enterprise (802.1X/RADIUS)',
          numericalPractice: 'Comparing offline handshake crackability vs online rate limits',
        },
      },
      resources: [
        ytSearch('sec10-v1', SID, 'sec-10', 'Wi-Fi Security: WEP, WPA2, WPA3 & Evil Twin', 'Professor Messer', 'Beginner', 'WEP WPA2 WPA3 SAE evil twin 802.1X'),
        docLink('sec10-d1', SID, 'sec-10', 'OWASP Mobile Application Security', 'OWASP', 'Intermediate', 'https://mas.owasp.org/'),
      ],
    },
    {
      id: 'sec-11',
      subjectId: SID,
      order: 11,
      title: 'Cloud and Virtualization Security',
      subtopics: ['Shared Responsibility Model (IaaS/PaaS/SaaS)', 'IAM & Least Privilege Policies', 'Container & VM Isolation', 'Misconfigured Storage & Secrets'],
      studyContent: {
        summary:
          'Cloud security operates under the Shared Responsibility Model, splitting physical/platform security (cloud provider) from data, IAM, and configuration security (customer).',
        definitions: [
          { term: 'Shared Responsibility Model', definition: 'Provider secures security OF the cloud (physical servers, hypervisor); Customer secures security IN the cloud (data, IAM permissions, OS patches in IaaS).' },
        ],
        coreConcepts: [
          'Responsibility shifts across models: in IaaS customer patches guest OS & firewall; in PaaS provider patches OS/runtime; in SaaS provider manages nearly everything while customer still owns data governance and user IAM.',
          'Publicly exposed cloud storage buckets and over-privileged IAM wildcards (`*`) are top cloud breach causes.',
          'VM isolation uses hardware virtualization; Container isolation relies on Linux namespaces + cgroups + seccomp (always avoid running containers as `--privileged` root).',
        ],
        advancedConcepts: [
          'Cloud KMS envelope encryption encrypts data with a Data Encryption Key (DEK), then encrypts the DEK with a Key Encryption Key (KEK).',
        ],
        practicalExample: {
          title: 'Shared Responsibility Question',
          description: 'Customer data leaked via a public S3 bucket ACL is ALWAYS the Customer’s responsibility, even in PaaS/SaaS.',
        },
        formulasAndDetails: [
          'Always Customer-Owned across IaaS/PaaS/SaaS: Data + Classification + User Access/IAM',
        ],
        commonMisconceptions: [
          'Assuming moving to the cloud makes the cloud provider responsible for your data privacy and IAM permissions.',
        ],
        examKeyPoints: [
          'Know exact Shared Responsibility boundaries across IaaS, PaaS, and SaaS.',
        ],
        studyOrder: {
          studyFirst: 'Shared Responsibility Model across IaaS/PaaS/SaaS',
          dependencies: 'Connects Cloud Computing to Access Control',
          memorize: 'Customer always owns Data + IAM; Provider always owns Physical/Hypervisor',
          understandPractically: 'Auditing cloud IAM roles and bucket permissions',
          frequentlyConfused: 'Security OF the cloud (Provider) vs Security IN the cloud (Customer)',
          numericalPractice: 'Evaluating attack blast radius under scoped vs wildcard IAM',
        },
      },
      resources: [
        ytSearch('sec11-v1', SID, 'sec-11', 'Cloud Shared Responsibility Model & IAM Security', 'freeCodeCamp', 'Intermediate', 'cloud shared responsibility model IaaS PaaS SaaS IAM'),
        docLink('sec11-d1', SID, 'sec-11', 'NIST Cloud Computing Security', 'NIST', 'Intermediate', 'https://csrc.nist.gov/publications/detail/sp/800-144/final'),
      ],
    },
    {
      id: 'sec-12',
      subjectId: SID,
      order: 12,
      title: 'Digital Forensics',
      subtopics: ['Order of Volatility (RFC 3227)', 'Chain of Custody', 'Bit-Stream Disk Imaging & Hashing', 'Memory & Log Forensics'],
      studyContent: {
        summary:
          'Digital forensics preserves, acquires, and analyzes electronic evidence using strict Chain of Custody and cryptographic hashing so evidence remains court-admissible and unaltered.',
        definitions: [
          { term: 'Chain of Custody', definition: 'Chronological documented log recording who collected, accessed, transferred, and stored every piece of evidence.' },
          { term: 'Order of Volatility', definition: 'Acquiring the most transient evidence first: CPU Registers/Cache -> RAM/Network connections -> Swap/Disk -> Logs/Backups.' },
        ],
        coreConcepts: [
          'NEVER analyze a live suspect disk directly—use hardware write-blockers to create a bit-for-bit forensic image and verify identical SHA-256 hashes before/after.',
          'Powering off a compromised machine immediately destroys volatile RAM evidence (encryption keys, running malware, active network sockets).',
        ],
        advancedConcepts: [
          'MACB timestamps (Modified, Accessed, Created, Born) and file carving recover deleted files from unallocated disk clusters.',
        ],
        practicalExample: {
          title: 'First Step on Compromised Live Server',
          description: 'Capture RAM memory dump and live network connections BEFORE imaging disk or rebooting.',
        },
        formulasAndDetails: [
          'Volatility order: Registers/Cache -> RAM -> Live Network/Processes -> Disk -> Remote Logs/Backups',
        ],
        commonMisconceptions: [
          'Rebooting a hacked server immediately to "clean it" before capturing volatile RAM forensics.',
        ],
        examKeyPoints: [
          'Memorize Order of Volatility (RAM before Disk!), Write-Blockers + SHA-256 verification, and Chain of Custody.',
        ],
        studyOrder: {
          studyFirst: 'Order of Volatility, Write-Blockers, and Chain of Custody',
          dependencies: 'Leads directly into Incident Response',
          memorize: 'RAM before Disk; Write-Blocker + SHA-256 hash integrity',
          understandPractically: 'Sequencing forensic collection steps during a breach',
          frequentlyConfused: 'Logical file copy vs Bit-stream forensic image',
          numericalPractice: 'Verifying hash matches across acquisition stages',
        },
      },
      resources: [
        ytSearch('sec12-v1', SID, 'sec-12', 'Digital Forensics: Order of Volatility & Chain of Custody', 'Professor Messer', 'Intermediate', 'digital forensics order of volatility chain of custody write blocker'),
        docLink('sec12-d1', SID, 'sec-12', 'NIST Guide to Integrating Forensic Techniques', 'NIST', 'Intermediate', 'https://csrc.nist.gov/publications/detail/sp/800-86/final'),
      ],
    },
    {
      id: 'sec-13',
      subjectId: SID,
      order: 13,
      title: 'Incident Response and Management',
      subtopics: ['NIST Incident Response Lifecycle', 'Preparation & Detection', 'Containment, Eradication & Recovery', 'Post-Incident Lessons Learned'],
      studyContent: {
        summary:
          'Incident response follows a structured lifecycle (Preparation -> Detection & Analysis -> Containment, Eradication & Recovery -> Post-Incident Activity) to minimize breach damage.',
        definitions: [
          { term: 'NIST SP 800-61 Phases', definition: '1. Preparation, 2. Detection & Analysis, 3. Containment, Eradication & Recovery, 4. Post-Incident Activity (Lessons Learned).' },
        ],
        coreConcepts: [
          'Containment stops spread immediately (isolating compromised host from network) WITHOUT destroying forensic evidence prematurely.',
          'Eradication removes malware, backdoors, and compromised accounts and patches the root vulnerability; Recovery restores clean verified backups and monitors closely.',
          'BCP/DRP metrics: RPO (Recovery Point Objective = max tolerable data loss age) vs RTO (Recovery Time Objective = max tolerable downtime).',
        ],
        advancedConcepts: [
          'Tabletop exercises test playbooks and escalation trees before real emergencies happen.',
        ],
        practicalExample: {
          title: 'RTO vs RPO Distinction',
          description: 'Hourly backups give RPO <= 1 hour (at most 1h data lost). Bringing systems back online within 4 hours sets RTO = 4 hours.',
        },
        formulasAndDetails: [
          'NIST IR: Prepare -> Detect/Analyze -> Contain/Eradicate/Recover -> Lessons Learned',
          'RPO = max data loss time | RTO = max recovery downtime',
        ],
        commonMisconceptions: [
          'Swapping RPO (data loss tolerance) and RTO (downtime tolerance) or skipping Lessons Learned.',
        ],
        examKeyPoints: [
          'Know exact sequence of NIST IR lifecycle and RTO vs RPO.',
        ],
        studyOrder: {
          studyFirst: 'NIST 4-phase IR lifecycle and RTO vs RPO',
          dependencies: 'Connects Forensics and Security Monitoring',
          memorize: 'NIST IR phases in order; RPO vs RTO',
          understandPractically: 'Ordering response actions when ransomware hits a workstation',
          frequentlyConfused: 'Containment (isolate) vs Eradication (remove root cause); RPO vs RTO',
          numericalPractice: 'Selecting backup frequency to meet RPO SLA',
        },
      },
      resources: [
        ytSearch('sec13-v1', SID, 'sec-13', 'NIST Incident Response Lifecycle & RTO/RPO', 'Professor Messer', 'Beginner', 'NIST incident response lifecycle containment eradication recovery RTO RPO'),
        docLink('sec13-d1', SID, 'sec-13', 'NIST Computer Security Incident Handling Guide', 'NIST', 'Intermediate', 'https://csrc.nist.gov/publications/detail/sp/800-61/rev-2/final'),
      ],
    },
    {
      id: 'sec-14',
      subjectId: SID,
      order: 14,
      title: 'Security Monitoring and Auditing',
      subtopics: ['SIEM Log Aggregation & Correlation', 'SOAR Automation', 'Vulnerability Scanning vs Penetration Testing', 'False Positives vs False Negatives'],
      studyContent: {
        summary:
          'Continuous monitoring correlates logs across endpoints, firewalls, and IAM via SIEM platforms, complemented by proactive vulnerability scanning and penetration testing.',
        definitions: [
          { term: 'SIEM', definition: 'Security Information and Event Management: centralizes, normalizes, and correlates logs in real time to trigger alerts.' },
          { term: 'Vulnerability Scan vs Pen Test', definition: 'Vulnerability scans passively identify known flaws automatically; Penetration testing actively exploits flaws manually to prove real-world impact.' },
        ],
        coreConcepts: [
          'NTP clock synchronization across all servers is mandatory so SIEM timelines correlate accurately.',
          'Pen test scopes: Black-Box (zero prior knowledge), Gray-Box (partial credentials/docs), White-Box (full source/architecture access).',
        ],
        advancedConcepts: [
          'Indicators of Compromise (IoCs: malicious hashes, C2 IPs) vs Tactics, Techniques & Procedures (TTPs).',
        ],
        practicalExample: {
          title: 'SIEM Correlation Rule',
          description: '100 failed SSH logins from IP X followed by 1 successful root login and outbound data spike triggers a high-severity alert.',
        },
        formulasAndDetails: [
          'SIEM = Centralized Logs + Normalization + Correlation Rules',
        ],
        commonMisconceptions: [
          'Calling an automated Nessus/OpenVAS vulnerability scan a "penetration test".',
        ],
        examKeyPoints: [
          'Contrast SIEM vs SOAR, Vulnerability Scan vs Pen Test, and Black/Gray/White-Box testing.',
        ],
        studyOrder: {
          studyFirst: 'SIEM correlation and Vuln Scan vs Pen Test',
          dependencies: 'Feeds into Incident Response',
          memorize: 'SIEM vs SOAR; Black/Gray/White box pen test',
          understandPractically: 'Writing correlation rules for brute-force + lateral movement',
          frequentlyConfused: 'Vulnerability Assessment (breadth/listing) vs Penetration Testing (depth/exploitation)',
          numericalPractice: 'Alert triage false-positive/false-negative tradeoffs',
        },
      },
      resources: [
        ytSearch('sec14-v1', SID, 'sec-14', 'SIEM, SOAR & Penetration Testing Basics', 'Professor Messer', 'Beginner', 'SIEM SOAR vulnerability scanning penetration testing'),
        docLink('sec14-d1', SID, 'sec-14', 'NIST Guide to Computer Security Log Management', 'NIST', 'Intermediate', 'https://csrc.nist.gov/publications/detail/sp/800-92/final'),
      ],
    },
    {
      id: 'sec-15',
      subjectId: SID,
      order: 15,
      title: 'Cyber Laws and Ethics',
      subtopics: ['Pakistan PECA 2016 Overview', 'Data Privacy Principles (GDPR Basics)', 'Ethical Hacking & Responsible Disclosure', 'Intellectual Property & Licensing'],
      studyContent: {
        summary:
          'Computing professionals operate under legal frameworks (such as Pakistan’s Prevention of Electronic Crimes Act - PECA 2016 and international privacy norms) and strict ethical standards.',
        definitions: [
          { term: 'PECA 2016', definition: 'Pakistan’s Prevention of Electronic Crimes Act criminalizing unauthorized access, data tampering, cyberstalking, electronic forgery, and critical infrastructure attacks.' },
          { term: 'Responsible (Coordinated) Disclosure', definition: 'Reporting discovered vulnerabilities privately to the vendor with a remediation window before public disclosure.' },
        ],
        coreConcepts: [
          'Authorization boundary: scanning or exploiting a system without explicit written permission is illegal even with benign intent.',
          'Privacy principles: data minimization, purpose limitation, informed consent, and right to erasure.',
        ],
        advancedConcepts: [
          'Bug bounty programs provide legal safe harbor strictly within defined in-scope assets and rules of engagement.',
        ],
        practicalExample: {
          title: 'White-Hat vs Gray-Hat Ethics',
          description: 'Finding a SQLi bug on a bank site and testing it without authorization violates PECA; only authorized engagements or safe-harbor bug bounties are lawful.',
        },
        formulasAndDetails: [
          'Ethical engagement rule: Explicit Written Scope Authorization BEFORE testing',
        ],
        commonMisconceptions: [
          'Assuming "I didn’t steal any money" makes unauthorized port scanning or SQL probing legal.',
        ],
        examKeyPoints: [
          'Know PECA 2016 context, Responsible Disclosure, and Data Minimization principles.',
        ],
        studyOrder: {
          studyFirst: 'PECA 2016, written authorization, and Responsible Disclosure',
          dependencies: 'Applies across Security Testing & AI Privacy',
          memorize: 'PECA 2016 purpose; Coordinated Vulnerability Disclosure',
          understandPractically: 'Evaluating ethical compliance in vulnerability discovery scenarios',
          frequentlyConfused: 'White-Hat (authorized) vs Gray-Hat (unauthorized) testing',
          numericalPractice: 'Privacy retention & consent compliance audits',
        },
      },
      resources: [
        ytSearch('sec15-v1', SID, 'sec-15', 'Cyber Security Ethics & Responsible Disclosure', 'freeCodeCamp', 'Beginner', 'ethical hacking rules of engagement responsible disclosure privacy'),
        docLink('sec15-d1', SID, 'sec-15', 'OWASP Vulnerability Disclosure Cheat Sheet', 'OWASP', 'Beginner', 'https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html'),
      ],
    },
    {
      id: 'sec-16',
      subjectId: SID,
      order: 16,
      title: 'Emerging Trends in Cyber Security',
      subtopics: ['Zero-Trust Architecture (ZTA)', 'Post-Quantum Cryptography (PQC)', 'DevSecOps & Shift-Left', 'AI-Driven Threat Detection'],
      studyContent: {
        summary:
          'Modern security replaces outdated castle-and-moat network perimeters with Zero-Trust Architecture ("never trust, always verify") and prepares for quantum-resistant cryptography.',
        definitions: [
          { term: 'Zero-Trust Architecture', definition: 'Assumes breach and verifies every user, device, and workload explicitly per request regardless of network location (inside or outside VPN).' },
          { term: 'Post-Quantum Cryptography (PQC)', definition: 'Cryptographic algorithms (e.g., NIST ML-KEM / ML-DSA lattice schemes) resistant to Shor’s quantum factoring/discrete-log attacks.' },
        ],
        coreConcepts: [
          'Zero-Trust pillars: Explicit verification, Least-privilege JIT/JEA access, Micro-segmentation, Assume breach.',
          'Shor’s algorithm threatens RSA and ECC once fault-tolerant quantum computers scale; Grover’s algorithm halves symmetric key bit-strength (so AES-256 remains strong).',
        ],
        advancedConcepts: [
          '"Harvest Now, Decrypt Later" motivates deploying hybrid PQC key exchange today for long-lived secrets.',
        ],
        practicalExample: {
          title: 'Castle-and-Moat vs Zero Trust',
          description: 'In traditional VPNs, once inside the LAN an attacker moves laterally freely; Zero Trust requires mTLS and per-service authorization on every hop.',
        },
        formulasAndDetails: [
          'Shor’s algorithm breaks RSA/ECC | Grover’s algorithm: AES-256 -> ~128-bit quantum security',
        ],
        commonMisconceptions: [
          'Thinking Zero Trust is a single firewall appliance rather than an identity + micro-segmentation architecture.',
        ],
        examKeyPoints: [
          'Know Zero-Trust core motto ("never trust, always verify") and quantum impact (RSA/ECC vulnerable to Shor’s; AES-256 resists Grover’s).',
        ],
        studyOrder: {
          studyFirst: 'Zero-Trust principles and Post-Quantum impact',
          dependencies: 'Synthesizes Network, Cloud, and Cryptography',
          memorize: 'ZTA pillars; Shor (RSA/ECC) vs Grover (AES)',
          understandPractically: 'Eliminating implicit trust for internal LAN traffic',
          frequentlyConfused: 'Traditional perimeter VPN vs Zero-Trust micro-segmentation',
          numericalPractice: 'Effective bit-strength under Grover’s square-root speedup',
        },
      },
      resources: [
        ytSearch('sec16-v1', SID, 'sec-16', 'Zero Trust Architecture & Post-Quantum Crypto', 'IBM Technology', 'Intermediate', 'zero trust architecture NIST post quantum cryptography'),
        docLink('sec16-d1', SID, 'sec-16', 'NIST Zero Trust Architecture (SP 800-207)', 'NIST', 'Intermediate', 'https://csrc.nist.gov/publications/detail/sp/800-207/final'),
      ],
    },
  ],
};
