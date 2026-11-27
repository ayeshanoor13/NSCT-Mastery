import type { SyllabusSubject } from '../../types/nsct';
import { docLink, ytSearch } from './helpers';

const SID = 'networks-cloud';

export const networksCloudSubject: SyllabusSubject = {
  id: SID,
  code: 'NSCT-10',
  name: 'Computer Networks and Cloud Computing',
  shortName: 'Networks & Cloud',
  weightage: 10,
  mockQuestionCount: 10,
  description:
    'Data communication, OSI & TCP/IP layers, IPv4/IPv6 addressing & CIDR subnetting calculations, routing/switching, TCP vs UDP, DNS/DHCP/HTTP/SMTP, wireless networks, cloud models (IaaS/PaaS/SaaS), containers, and SDN/edge.',
  focusNote:
    'Accounts for 10% of the NSCT blueprint. High yield on CIDR subnetting numericals (network ID, broadcast, usable hosts), OSI vs TCP/IP protocol layers, TCP handshake/congestion, and Cloud service models.',
  topics: [
    {
      id: 'net-01',
      subjectId: SID,
      order: 1,
      title: 'Data Communication',
      subtopics: ['Simplex, Half-Duplex, Full-Duplex', 'Bandwidth, Throughput & Latency', 'Transmission Media & Multiplexing (FDM, TDM, WDM)', 'Nyquist & Shannon Capacity'],
      studyContent: {
        summary:
          'Data communication transmits signals reliably over guided (twisted pair, coaxial, fiber) and unguided wireless media, bounded by bandwidth, noise, and propagation delay.',
        definitions: [
          { term: 'Propagation Delay vs Transmission Delay', definition: 'Propagation = Distance / Propagation Speed; Transmission = Packet Size (bits) / Bandwidth (bps).' },
          { term: 'Duplex Modes', definition: 'Simplex (1-way only: TV broadcast), Half-Duplex (both ways, one at a time: walkie-talkie), Full-Duplex (both ways simultaneously: switched Ethernet).' },
        ],
        coreConcepts: [
          'Nyquist Theorem (noiseless channel): Max Bitrate = 2 * B * log2(L).',
          'Shannon Capacity (noisy channel): Max Capacity C = B * log2(1 + SNR).',
          'Fiber optics offers highest bandwidth, immunity to electromagnetic interference (EMI), and minimal attenuation over long distances.',
        ],
        advancedConcepts: [
          'Bandwidth-Delay Product (B * RTT) measures bits "in flight" on the wire at once.',
        ],
        practicalExample: {
          title: 'Calculating Transmission vs Propagation Delay',
          description: 'Sending a 10,000-bit packet on a 1 Mbps link takes 10ms transmission delay; traveling 2,000 km at 2x10^8 m/s adds 10ms propagation delay.',
        },
        formulasAndDetails: [
          'Transmission delay = L / R | Propagation delay = d / s',
          'Shannon: C = B * log2(1 + S/N) | Nyquist: 2 * B * log2(L)',
        ],
        commonMisconceptions: [
          'Confusing Transmission Delay (how fast bits enter the wire) with Propagation Delay (how fast a bit travels along the wire).',
        ],
        examKeyPoints: [
          'Know Shannon vs Nyquist formulas, Transmission vs Propagation delay, and Simplex/Half/Full duplex.',
        ],
        studyOrder: {
          studyFirst: 'Simplex/Half/Full duplex and Delay components',
          dependencies: 'Foundation for Physical & Data Link Layers',
          memorize: 'L/R vs d/s; Shannon & Nyquist formulas',
          understandPractically: 'Calculating total end-to-end packet latency',
          frequentlyConfused: 'Bandwidth (capacity in bps) vs Latency (delay in ms)',
          numericalPractice: 'Transmission + propagation delay and Shannon capacity math',
        },
      },
      resources: [
        ytSearch('net01-v1', SID, 'net-01', 'Data Communication, Delays & Shannon Capacity', 'Neso Academy', 'Beginner', 'Neso Academy data communication transmission propagation delay Shannon'),
        docLink('net01-d1', SID, 'net-01', 'Data Communication Fundamentals', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/data-communication-definition-components-types-channels/'),
      ],
    },
    {
      id: 'net-02',
      subjectId: SID,
      order: 2,
      title: 'Computer Networks',
      subtopics: ['Network Topologies (Mesh, Star, Bus, Ring)', 'LAN, MAN, WAN', 'OSI 7-Layer Model', 'TCP/IP 4/5-Layer Model'],
      studyContent: {
        summary:
          'Computer networks organize devices across LAN/MAN/WAN scopes and physical/logical topologies, standardized via the 7-layer OSI and 4-layer TCP/IP reference models.',
        definitions: [
          { term: 'OSI 7 Layers (Bottom to Top)', definition: '1. Physical (bits), 2. Data Link (frames/MAC), 3. Network (packets/IP), 4. Transport (segments/TCP-UDP), 5. Session, 6. Presentation (encryption/compression), 7. Application.' },
        ],
        coreConcepts: [
          'Full Mesh topology with n nodes requires n(n - 1) / 2 bidirectional links (highest fault tolerance, highest cabling cost); Star has single point of failure at central switch/hub.',
          'PDU names: Physical = Bits, Data Link = Frames, Network = Packets, Transport = Segments (TCP) / Datagrams (UDP).',
          'Hardware per layer: Hub/Repeater = Layer 1; Switch/Bridge = Layer 2; Router = Layer 3.',
        ],
        advancedConcepts: [
          'Encapsulation wraps data downward (adding headers + L2 trailer) at sender; Decapsulation strips headers upward at receiver.',
        ],
        diagramType: 'osi',
        practicalExample: {
          title: 'Mesh Link Count',
          description: '6 routers in a full mesh require 6 * 5 / 2 = 15 point-to-point links.',
        },
        formulasAndDetails: [
          'Full Mesh links = n(n - 1) / 2 | Star links = n',
          'Devices: Hub (L1), Switch (L2), Router (L3)',
        ],
        comparisonTable: {
          title: 'OSI Layers, PDUs, Devices & Protocols',
          headers: ['Layer', 'PDU', 'Device', 'Protocols'],
          rows: [
            ['7. Application', 'Data/Message', 'Gateway/WAF', 'HTTP, DNS, SMTP, FTP, DHCP'],
            ['6. Presentation', 'Data', '—', 'TLS/SSL encoding, JPEG'],
            ['5. Session', 'Data', '—', 'RPC, NetBIOS'],
            ['4. Transport', 'Segment/Datagram', 'Firewall', 'TCP, UDP'],
            ['3. Network', 'Packet', 'Router', 'IPv4, IPv6, ICMP, OSPF'],
            ['2. Data Link', 'Frame', 'Switch/Bridge', 'Ethernet (802.3), ARP, Wi-Fi (802.11)'],
            ['1. Physical', 'Bit', 'Hub/Repeater', 'RJ45, Fiber, RF Signals'],
          ],
        },
        commonMisconceptions: [
          'Placing Switches at Layer 1 (Hubs are L1; Switches inspect MAC addresses at Layer 2) or Routers at Layer 2 (Routers operate at Layer 3!).',
        ],
        examKeyPoints: [
          'Memorize every OSI layer name, PDU, device (Hub/Switch/Router), and protocol mapping, plus `n(n-1)/2` mesh links!',
        ],
        studyOrder: {
          studyFirst: 'Topologies and the complete OSI 7-Layer reference table',
          dependencies: 'Roadmap for Layers 2, 3, 4, and 7 topics',
          memorize: 'All 7 OSI layers, PDUs, devices, and n(n-1)/2 mesh formula',
          understandPractically: 'Tracing packet encapsulation down the stack',
          frequentlyConfused: 'Hub (L1 broadcast) vs Switch (L2 MAC unicast) vs Router (L3 IP)',
          numericalPractice: 'Full mesh link count and overhead header sizing',
        },
      },
      resources: [
        ytSearch('net02-v1', SID, 'net-02', 'OSI Model, TCP/IP & Network Topologies', 'Neso Academy', 'Beginner', 'Neso Academy OSI model TCP IP topologies'),
        docLink('net02-d1', SID, 'net-02', 'OSI Model 7 Layers Explained', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/open-systems-interconnection-model-osi/'),
      ],
    },
    {
      id: 'net-03',
      subjectId: SID,
      order: 3,
      title: 'Data Link Layer',
      subtopics: ['Framing & MAC Addressing (48-bit)', 'Error Detection (Parity, Checksum, CRC)', 'CSMA/CD vs CSMA/CA', 'ARP & Ethernet Switching'],
      studyContent: {
        summary:
          'The Data Link layer provides node-to-node framing across a local link using 48-bit MAC addresses, CRC error detection, and medium access control.',
        definitions: [
          { term: 'MAC Address', definition: '48-bit (6-byte) physical hardware address burned into NICs (`AA:BB:CC:DD:EE:FF`), scoped locally within a LAN.' },
          { term: 'ARP (Address Resolution Protocol)', definition: 'Resolves a known Layer 3 IPv4 address into its unknown Layer 2 MAC address using a local LAN broadcast request.' },
        ],
        coreConcepts: [
          'CRC (Cyclic Redundancy Check) uses polynomial binary division (XOR) and detects burst errors far more reliably than simple parity bits.',
          'CSMA/CD (Ethernet collisions—detected while transmitting) vs CSMA/CA (Wi-Fi—avoids collisions via RTS/CTS & ACK because wireless radios cannot easily listen while transmitting!).',
          'Switches isolate collision domains per port (unlike Hubs where all ports share 1 collision domain), while Routers isolate broadcast domains!',
        ],
        advancedConcepts: [
          'ARP Spoofing / Poisoning sends forged ARP replies mapping the gateway IP to an attacker’s MAC address.',
        ],
        practicalExample: {
          title: 'Collision vs Broadcast Domains',
          description: 'A 16-port Switch connected to 16 PCs creates 16 Collision Domains and 1 Broadcast Domain; replacing it with a Router creates 16 Broadcast Domains.',
        },
        formulasAndDetails: [
          'MAC = 48 bits | Parity detects odd-bit errors | CRC detects burst errors via modulo-2 XOR',
        ],
        commonMisconceptions: [
          'Thinking Switches separate broadcast domains (only Routers/VLANs separate broadcast domains!).',
        ],
        examKeyPoints: [
          'Know Collision vs Broadcast domains for Hubs/Switches/Routers, CSMA/CD vs CSMA/CA, and ARP direction (IP -> MAC).',
        ],
        studyOrder: {
          studyFirst: 'MAC vs IP roles, ARP, and Collision/Broadcast domains',
          dependencies: 'Leads into Network Layer IP & Routing',
          memorize: 'MAC=48-bit; Switch separates collision domains; Router separates broadcast domains',
          understandPractically: 'Tracing how MAC addresses change hop-by-hop while IP stays end-to-end',
          frequentlyConfused: 'CSMA/CD (wired Ethernet) vs CSMA/CA (wireless Wi-Fi)',
          numericalPractice: 'Counting collision/broadcast domains and simple CRC XOR remainders',
        },
      },
      resources: [
        ytSearch('net03-v1', SID, 'net-03', 'Data Link Layer, CRC, ARP & CSMA/CD vs CA', 'Gate Smashers', 'Intermediate', 'Gate Smashers data link layer CRC ARP CSMA CD CA'),
        docLink('net03-d1', SID, 'net-03', 'Data Link Layer & Error Detection', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/data-link-layer/'),
      ],
    },
    {
      id: 'net-04',
      subjectId: SID,
      order: 4,
      title: 'Network Layer',
      subtopics: ['IPv4 vs IPv6 Addressing', 'CIDR Subnetting & VLSM Calculations', 'NAT, ICMP (ping/traceroute)', 'Routing Protocols (OSPF Link-State, RIP Distance-Vector, BGP)'],
      studyContent: {
        summary:
          'The Network layer enables global end-to-end packet delivery across interconnected networks using IPv4/IPv6 addressing, CIDR subnetting, and dynamic routing.',
        definitions: [
          { term: 'CIDR Subnetting (/n)', definition: 'Classless Inter-Domain Routing: `n` network bits + `(32 - n)` host bits; usable hosts = `2^(32 - n) - 2` (reserving Network ID and Broadcast).' },
          { term: 'Private IPv4 Ranges (RFC 1918)', definition: '10.0.0.0/8, 172.16.0.0/12 (172.16–172.31), 192.168.0.0/16.' },
        ],
        coreConcepts: [
          'IPv4 = 32-bit dotted decimal; IPv6 = 128-bit hexadecimal (no broadcast—uses multicast/anycast; fixed 40-byte header).',
          'Subnetting fast math: Block size in interesting octet = `256 - subnetMaskOctet` (or `2^(remaining host bits)`).',
          'ICMP powers `ping` (Echo Request/Reply) and `traceroute` (incrementing IP TTL=1,2,3... triggering Time Exceeded replies).',
          'Routing: RIP (Distance-Vector, Bellman-Ford, hop count max 15), OSPF (Link-State, Dijkstra, fast convergence), BGP (Path-Vector inter-AS internet routing).',
        ],
        advancedConcepts: [
          'Longest Prefix Match (LPM) governs router forwarding table lookups when multiple CIDR routes overlap.',
        ],
        practicalExample: {
          title: 'Subnetting 192.168.10.75/26',
          description: '/26 mask = 255.255.255.192 (6 host bits). Block size = 64. Subnets: .0, .64, .128, .192. IP .75 falls in .64 -> Network: 192.168.10.64, Broadcast: 192.168.10.127, Usable: .65 to .126 (62 hosts).',
        },
        formulasAndDetails: [
          'Usable IPv4 hosts in /n = 2^(32 - n) - 2 (for n <= 30)',
          'Block size = 256 - mask_octet',
          'RIP = Distance Vector (Bellman-Ford, max 15 hops) | OSPF = Link State (Dijkstra) | BGP = Path Vector',
        ],
        commonMisconceptions: [
          'Forgetting to subtract 2 (network & broadcast addresses) when counting usable host IPs in a subnet.',
          'Thinking 172.32.0.1 is a private RFC 1918 IP (private range ends at 172.31.255.255!).',
        ],
        examKeyPoints: [
          'SUBNETTING CALCULATIONS ARE HIGH-YIELD! Practice finding Network ID, Broadcast, First/Last Usable IP, and Subnet Mask for any `/n` CIDR block.',
        ],
        studyOrder: {
          studyFirst: 'IPv4 CIDR subnetting math and RFC 1918 private ranges',
          dependencies: 'Essential for Transport/Application Layers & Cloud VPCs',
          memorize: 'Usable hosts = 2^(32-n)-2; RFC 1918 ranges; RIP/OSPF/BGP algorithms',
          understandPractically: 'Computing subnet ranges in <30 seconds using block-size method',
          frequentlyConfused: 'OSPF (Dijkstra/Intra-AS) vs BGP (Path-Vector/Inter-AS); /26 vs /27 masks',
          numericalPractice: '10+ CIDR subnetting & VLSM allocation problems',
        },
      },
      resources: [
        ytSearch('net04-v1', SID, 'net-04', 'IPv4 CIDR Subnetting & Routing Protocols', 'Neso Academy', 'Intermediate', 'IPv4 subnetting CIDR VLSM OSPF RIP BGP'),
        docLink('net04-d1', SID, 'net-04', 'IPv4 Subnetting & Routing', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/introduction-of-classful-ip-addressing/'),
      ],
    },
    {
      id: 'net-05',
      subjectId: SID,
      order: 5,
      title: 'Transport Layer',
      subtopics: ['TCP vs UDP Comparison', 'TCP 3-Way Handshake & Teardown', 'Flow Control (Sliding Window) vs Congestion Control (AIMD)', 'Port Numbers'],
      studyContent: {
        summary:
          'The Transport layer provides process-to-process multiplexing via ports, choosing either reliable ordered byte-stream delivery (TCP) or minimal-latency datagrams (UDP).',
        definitions: [
          { term: 'TCP 3-Way Handshake', definition: 'SYN (client seq=x) -> SYN-ACK (server seq=y, ack=x+1) -> ACK (client ack=y+1) establishing reliable bidirectional sequence numbers.' },
          { term: 'Flow vs Congestion Control', definition: 'Flow Control protects the RECEIVER buffer (`rwnd`); Congestion Control protects the NETWORK routers (`cwnd` via Slow Start + AIMD).' },
        ],
        coreConcepts: [
          'TCP: connection-oriented, ordered, reliable (ACKs + retransmissions), flow & congestion control, 20-byte base header. Used by HTTP/1-2, HTTPS, SMTP, FTP, SSH.',
          'UDP: connectionless, best-effort, no handshake/ordering/retransmissions, lightweight 8-byte header. Used by DNS queries, DHCP, VoIP, video streaming, HTTP/3 (QUIC).',
          'TCP Congestion Control: Slow Start doubles `cwnd` exponentially per RTT until `ssthresh`, then Congestion Avoidance grows linearly (+1 MSS/RTT).',
        ],
        advancedConcepts: [
          'Effective TCP send window = `min(cwnd, rwnd)`. Fast Retransmit triggers after 3 duplicate ACKs without waiting for full RTO timeout.',
        ],
        practicalExample: {
          title: 'TCP vs UDP Selection',
          description: 'Live voice call (VoIP) prefers UDP because retransmitting late audio packets causes worse jitter than dropping a tiny frame.',
        },
        formulasAndDetails: [
          'TCP header = 20 bytes (min) | UDP header = 8 bytes',
          'Well-known ports (0–1023): FTP 20/21, SSH 22, SMTP 25, DNS 53, HTTP 80, POP3 110, IMAP 143, HTTPS 443',
        ],
        commonMisconceptions: [
          'Confusing Flow Control (`rwnd`, receiver-driven) with Congestion Control (`cwnd`, network-driven).',
        ],
        examKeyPoints: [
          'Memorize standard port numbers, TCP 3-way handshake sequence/ack numbers, and Flow vs Congestion Control.',
        ],
        studyOrder: {
          studyFirst: 'TCP vs UDP, 3-way handshake, and well-known ports',
          dependencies: 'Directly supports Application Layer & Web Protocols',
          memorize: 'Port numbers (21, 22, 25, 53, 80, 110, 143, 443); TCP=20B, UDP=8B',
          understandPractically: 'Tracing seq/ack numbers through SYN -> SYN-ACK -> ACK -> Data',
          frequentlyConfused: 'Flow control (receiver buffer) vs Congestion control (network links)',
          numericalPractice: 'TCP sequence/ACK numbering and Slow Start `cwnd` growth',
        },
      },
      resources: [
        ytSearch('net05-v1', SID, 'net-05', 'TCP 3-Way Handshake, Flow & Congestion Control', 'Gate Smashers', 'Intermediate', 'Gate Smashers TCP vs UDP 3 way handshake congestion control'),
        docLink('net05-d1', SID, 'net-05', 'TCP vs UDP Protocols', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/differences-between-tcp-and-udp/'),
      ],
    },
    {
      id: 'net-06',
      subjectId: SID,
      order: 6,
      title: 'Application Layer',
      subtopics: ['DNS Resolution (Recursive & Iterative)', 'DHCP (DORA) Automatic Addressing', 'HTTP / HTTPS & FTP', 'Email Protocols (SMTP, POP3, IMAP)'],
      studyContent: {
        summary:
          'Application-layer protocols power user-facing network services: domain name resolution (DNS), IP leasing (DHCP), web transfer (HTTP/S), file transfer (FTP), and email delivery/retrieval (SMTP, POP3, IMAP).',
        definitions: [
          { term: 'DHCP DORA', definition: 'Discover (broadcast) -> Offer -> Request -> Acknowledge (UDP ports 67/68) assigning IP, subnet mask, gateway, and DNS automatically.' },
          { term: 'SMTP vs POP3 vs IMAP', definition: 'SMTP (port 25/587) PUSHES/sends mail client-to-server and server-to-server; POP3 (110) downloads & typically deletes from server; IMAP (143) syncs folders across multiple devices on the server.' },
        ],
        coreConcepts: [
          'DNS hierarchy: Root (`.`) -> TLD (`.pk`, `.edu`, `.com`) -> Authoritative DNS server; uses UDP 53 for fast queries (TCP 53 for zone transfers / large DNSSEC replies).',
          'FTP uses TWO TCP connections: Control connection (port 21) and Data connection (port 20).',
        ],
        advancedConcepts: [
          'Persistent HTTP keeps TCP open across multiple objects, whereas Non-Persistent HTTP opens a new TCP handshake per resource.',
        ],
        practicalExample: {
          title: 'Email Sending vs Syncing',
          description: 'Sending an email from phone to Gmail server uses SMTP; reading synced folders on both laptop and phone uses IMAP.',
        },
        formulasAndDetails: [
          'DHCP = DORA | FTP = 21 (Control) & 20 (Data) | SMTP = Push (25) | IMAP/POP3 = Pull (143/110)',
        ],
        commonMisconceptions: [
          'Thinking SMTP is used to download emails into your inbox client (SMTP sends/relays; IMAP/POP3 retrieve!).',
        ],
        examKeyPoints: [
          'Memorize protocol-to-port and protocol-to-role mappings (especially SMTP vs POP3 vs IMAP, DHCP DORA, and DNS UDP/TCP 53).',
        ],
        studyOrder: {
          studyFirst: 'DNS, DHCP DORA, HTTP/S, FTP, SMTP/POP3/IMAP',
          dependencies: 'Completes the TCP/IP Stack',
          memorize: 'All standard ports and protocol roles',
          understandPractically: 'Tracing everything that happens when typing a URL into a browser',
          frequentlyConfused: 'POP3 (local download/single device) vs IMAP (server-synced/multi-device)',
          numericalPractice: 'Total RTTs for iterative DNS + TCP + HTTP object fetches',
        },
      },
      resources: [
        ytSearch('net06-v1', SID, 'net-06', 'DNS, DHCP, FTP, SMTP, POP3 & IMAP', 'Neso Academy', 'Beginner', 'DNS DHCP DORA SMTP POP3 IMAP FTP ports'),
        docLink('net06-d1', SID, 'net-06', 'Application Layer Protocols Overview', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/application-layer-in-osi-model/'),
      ],
    },
    {
      id: 'net-07',
      subjectId: SID,
      order: 7,
      title: 'Wireless Networks',
      subtopics: ['IEEE 802.11 Wi-Fi Standards', 'Hidden Terminal Problem & RTS/CTS', 'Bluetooth (802.15.1) & Cellular (4G/5G)', 'Mobile IP & Handover'],
      studyContent: {
        summary:
          'Wireless networks manage shared radio-frequency channels, mitigating hidden-terminal collisions via RTS/CTS and supporting seamless roaming handovers.',
        definitions: [
          { term: 'Hidden Terminal Problem', definition: 'Nodes A and C both reach Access Point B, but cannot hear each other due to range/obstacles, causing collisions at B; mitigated via RTS/CTS.' },
          { term: 'Exposed Terminal Problem', definition: 'Node B hears A transmitting to another neighbor and needlessly defers even though B’s transmission to D wouldn’t collide at A.' },
        ],
        coreConcepts: [
          '2.4 GHz Wi-Fi: longer range, better wall penetration, only 3 non-overlapping 20MHz channels (1, 6, 11), higher interference.',
          '5 GHz / 6 GHz Wi-Fi: higher throughput, many non-overlapping channels, shorter range.',
          'Bluetooth operates in 2.4 GHz ISM band using Frequency-Hopping Spread Spectrum (FHSS) for low-power WPANs.',
        ],
        advancedConcepts: [
          '5G introduces massive MIMO, millimeter wave (mmWave) ultra-high bandwidth, and network slicing for ultra-low-latency URLLC.',
        ],
        practicalExample: {
          title: 'How RTS/CTS Solves Hidden Terminal',
          description: 'A sends RTS -> B broadcasts CTS (heard by C too!) -> C sets its NAV timer silent while A transmits cleanly to B.',
        },
        formulasAndDetails: [
          '2.4 GHz non-overlapping channels: 1, 6, 11 | RTS/CTS sets NAV (Network Allocation Vector)',
        ],
        commonMisconceptions: [
          'Thinking 5 GHz Wi-Fi travels farther through concrete walls than 2.4 GHz (higher frequencies attenuate faster!).',
        ],
        examKeyPoints: [
          'Know Hidden vs Exposed Terminal, RTS/CTS solution, and 2.4 GHz vs 5 GHz trade-offs.',
        ],
        studyOrder: {
          studyFirst: 'Wi-Fi CSMA/CA, Hidden Terminal + RTS/CTS, and 2.4 vs 5 GHz',
          dependencies: 'Extends Data Link & Wireless Security',
          memorize: 'RTS/CTS solves Hidden Terminal; Channels 1, 6, 11; 802.11 (Wi-Fi) vs 802.15 (PAN)',
          understandPractically: 'Analyzing wireless interference and AP channel planning',
          frequentlyConfused: 'Hidden Terminal vs Exposed Terminal',
          numericalPractice: 'Wi-Fi channel bandwidth & non-overlapping band planning',
        },
      },
      resources: [
        ytSearch('net07-v1', SID, 'net-07', 'Wi-Fi Hidden Terminal, RTS/CTS & Bluetooth', 'Neso Academy', 'Intermediate', 'hidden terminal problem RTS CTS CSMA CA wireless networks'),
        docLink('net07-d1', SID, 'net-07', 'Hidden & Exposed Terminal Problems', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/hidden-terminal-problem-in-wireless-networks/'),
      ],
    },
    {
      id: 'net-08',
      subjectId: SID,
      order: 8,
      title: 'Cloud Computing',
      subtopics: ['NIST 5 Essential Characteristics', 'IaaS, PaaS, SaaS Service Models', 'Public, Private, Hybrid, Community Clouds', 'Virtualization, Containers (Docker) & Kubernetes'],
      studyContent: {
        summary:
          'Cloud computing delivers on-demand elastic compute, storage, and platforms over the network across IaaS, PaaS, and SaaS abstraction tiers.',
        definitions: [
          { term: 'IaaS vs PaaS vs SaaS', definition: 'IaaS provides virtualized raw hardware/VMs/networks (AWS EC2); PaaS provides managed runtime/deployment platforms (Cloud Run, Heroku); SaaS delivers finished end-user software (Gmail, Docs).' },
          { term: 'Containers vs VMs', definition: 'VMs virtualize hardware and boot full guest OS kernels via a Hypervisor; Containers package app + dependencies sharing the host OS kernel (faster startup, smaller footprint).' },
        ],
        coreConcepts: [
          'NIST 5 Essential Characteristics: On-demand self-service, Broad network access, Resource pooling (multi-tenancy), Rapid elasticity, Measured service (pay-per-use).',
          'Deployment models: Public Cloud (shared multi-tenant provider), Private Cloud (dedicated single-org), Hybrid Cloud (private sensitive core + public cloud burst).',
          'Horizontal scaling (scaling out: adding more servers behind a load balancer) vs Vertical scaling (scaling up: adding CPU/RAM to one machine).',
        ],
        advancedConcepts: [
          'Serverless / FaaS (Function as a Service) scales automatically to zero when idle and bills per execution millisecond.',
        ],
        practicalExample: {
          title: 'Mapping Cloud Examples',
          description: 'Provisioning Ubuntu VMs & VPC subnets = IaaS. Deploying Node.js app without managing OS patches = PaaS. Using Microsoft 365 = SaaS.',
        },
        formulasAndDetails: [
          'Abstraction ladder (most control -> least ops): On-Prem -> IaaS -> CaaS/PaaS -> FaaS -> SaaS',
        ],
        comparisonTable: {
          title: 'Cloud Service Models Management Split',
          headers: ['Model', 'Customer Manages', 'Provider Manages', 'Example'],
          rows: [
            ['IaaS', 'OS, Runtime, App, Data', 'Physical Servers, Hypervisor, Network', 'AWS EC2, GCP Compute Engine'],
            ['PaaS', 'App Code, Config, Data', 'OS, Runtime, Scaling, Servers', 'Google App Engine, Cloud Run'],
            ['SaaS', 'User Accounts, Data', 'Everything from Infra to UI', 'Google Workspace, Salesforce'],
          ],
        },
        commonMisconceptions: [
          'Confusing Vertical Scaling (bigger box) with Horizontal Scaling (more boxes) or thinking Containers include a full guest OS kernel.',
        ],
        examKeyPoints: [
          'Memorize IaaS vs PaaS vs SaaS, NIST 5 characteristics, VMs vs Containers, and Horizontal vs Vertical scaling.',
        ],
        studyOrder: {
          studyFirst: 'NIST characteristics, IaaS/PaaS/SaaS, and VMs vs Containers',
          dependencies: 'Connects OS Virtualization and Cloud Security',
          memorize: 'IaaS/PaaS/SaaS boundary table; VM vs Container architecture',
          understandPractically: 'Choosing IaaS vs PaaS vs Serverless for startup workloads',
          frequentlyConfused: 'PaaS vs SaaS; Horizontal scaling vs Vertical scaling',
          numericalPractice: 'Pay-per-use cost & elasticity capacity comparisons',
        },
      },
      resources: [
        ytSearch('net08-v1', SID, 'net-08', 'Cloud Computing: IaaS, PaaS, SaaS & Docker', 'freeCodeCamp', 'Beginner', 'cloud computing IaaS PaaS SaaS public private hybrid containers VM'),
        docLink('net08-d1', SID, 'net-08', 'NIST Definition of Cloud Computing', 'NIST', 'Beginner', 'https://csrc.nist.gov/publications/detail/sp/800-145/final'),
      ],
    },
    {
      id: 'net-09',
      subjectId: SID,
      order: 9,
      title: 'Network Security (Networks Perspective)',
      subtopics: ['Packet Filtering & Stateful Inspection', 'NAT Traversal & Bastion Hosts', 'DNSSEC, TLS & IPsec (Tunnel vs Transport)', 'DDoS Mitigation & BGP Hijacking'],
      studyContent: {
        summary:
          'From a networking perspective, securing packet paths involves cryptographic tunneling (IPsec/TLS), authenticating DNS/BGP control planes, and filtering anomalies at edge routers.',
        definitions: [
          { term: 'IPsec Tunnel vs Transport Mode', definition: 'Transport mode encrypts ONLY the IP payload (host-to-host); Tunnel mode encapsulates and encrypts the ENTIRE original IP packet inside a new IP header (site-to-site VPN gateways).' },
          { term: 'DNSSEC', definition: 'Cryptographically signs DNS resource records to prevent cache poisoning and forged DNS replies (provides integrity/authenticity, NOT DNS encryption—DoH/DoT encrypt DNS!).' },
        ],
        coreConcepts: [
          'BGP Hijacking occurs when a rogue AS announces more specific prefixes for IP blocks it doesn’t own; mitigated via RPKI (Resource Public Key Infrastructure).',
          'Egress filtering (BCP 38) blocks spoofed source IP packets leaving an internal network, curtailing reflection DDoS attacks.',
        ],
        advancedConcepts: [
          'TLS 1.3 reduces handshake overhead to 1-RTT (with 0-RTT resumption) and mandates Perfect Forward Secrecy (ephemeral ECDHE).',
        ],
        practicalExample: {
          title: 'DNSSEC vs DoH/DoT',
          description: 'DNSSEC stops forged DNS answers (Integrity); DNS over HTTPS (DoH) hides which domains you look up from ISP/Wi-Fi sniffers (Confidentiality).',
        },
        formulasAndDetails: [
          'IPsec Transport = encrypt payload | IPsec Tunnel = encrypt entire original IP packet',
        ],
        commonMisconceptions: [
          'Thinking DNSSEC encrypts DNS queries (it only signs them for integrity/authenticity!).',
        ],
        examKeyPoints: [
          'Know IPsec Tunnel vs Transport mode, DNSSEC vs DoH/DoT, and TLS 1.3 1-RTT + Forward Secrecy.',
        ],
        studyOrder: {
          studyFirst: 'IPsec modes, TLS handshake, and DNSSEC vs DoH',
          dependencies: 'Synthesizes Network Layer with Cyber Security',
          memorize: 'IPsec Tunnel vs Transport; DNSSEC (integrity) vs DoH (privacy)',
          understandPractically: 'Tracing VPN site-to-site encapsulation headers',
          frequentlyConfused: 'DNSSEC vs DoH/DoT; IPsec Tunnel vs Transport mode',
          numericalPractice: 'MTU overhead reduction caused by IPsec tunnel headers',
        },
      },
      resources: [
        ytSearch('net09-v1', SID, 'net-09', 'IPsec Tunnel vs Transport, DNSSEC & TLS 1.3', 'Professor Messer', 'Intermediate', 'IPsec tunnel vs transport mode DNSSEC TLS 1.3'),
        docLink('net09-d1', SID, 'net-09', 'Cloudflare Learning: What is DNSSEC & BGP?', 'Cloudflare Learning', 'Intermediate', 'https://www.cloudflare.com/learning/dns/dns-security/'),
      ],
    },
    {
      id: 'net-10',
      subjectId: SID,
      order: 10,
      title: 'Next Generation Networks',
      subtopics: ['Software-Defined Networking (SDN)', 'Network Functions Virtualization (NFV)', 'Edge & Fog Computing', 'IoT Networking (MQTT, CoAP) & 5G'],
      studyContent: {
        summary:
          'Next-generation networks decouple programmable control planes from hardware switches (SDN), virtualize appliances (NFV), and push compute to Edge/Fog nodes near IoT sensors.',
        definitions: [
          { term: 'SDN (Software-Defined Networking)', definition: 'Separates the centralized Control Plane (routing intelligence, e.g., OpenFlow controller) from the distributed Data/Forwarding Plane (switches forwarding packets).' },
          { term: 'Edge Computing', definition: 'Processing latency-sensitive data physically near data sources (factory gateways, autonomous vehicles) rather than round-tripping to distant cloud regions.' },
        ],
        coreConcepts: [
          'NFV replaces dedicated proprietary hardware boxes (hardware firewalls, load balancers) with software VMs/containers running on commodity servers.',
          'IoT lightweight protocols: MQTT (publish/subscribe over TCP, tiny 2-byte header) and CoAP (RESTful UDP for constrained sensors).',
          '5G Network Slicing creates isolated virtual end-to-end networks over shared physical infrastructure with tailored SLAs.',
        ],
        advancedConcepts: [
          'SDN Northbound APIs connect business apps to the SDN controller; Southbound APIs (OpenFlow) program physical/virtual switch flow tables.',
        ],
        practicalExample: {
          title: 'Edge Computing for Autonomous Braking',
          description: 'Round-trip to a cloud region (~80ms) is too slow for collision avoidance; local edge inference responds in <5ms and saves backhaul bandwidth.',
        },
        formulasAndDetails: [
          'SDN: Control Plane (Centralized Controller) separated from Data Plane (Forwarding Switches)',
        ],
        commonMisconceptions: [
          'Confusing SDN (separates Control & Data planes) with NFV (virtualizes network appliances like firewalls/routers onto standard servers).',
        ],
        examKeyPoints: [
          'Contrast SDN vs NFV, Control Plane vs Data Plane, Edge vs Cloud, and MQTT (pub/sub TCP) vs CoAP (UDP).',
        ],
        studyOrder: {
          studyFirst: 'SDN plane separation, NFV, and Edge/Fog computing',
          dependencies: 'Extends Networking & Cloud Computing to modern architectures',
          memorize: 'Control vs Data plane; SDN vs NFV; MQTT vs CoAP',
          understandPractically: 'Justifying Edge vs Central Cloud for latency/bandwidth workloads',
          frequentlyConfused: 'SDN (control/data plane split) vs NFV (virtualized network functions)',
          numericalPractice: 'Backhaul bandwidth savings from Edge aggregation',
        },
      },
      resources: [
        ytSearch('net10-v1', SID, 'net-10', 'SDN, NFV & Edge Computing Explained', 'IBM Technology', 'Intermediate', 'software defined networking SDN NFV edge computing MQTT'),
        docLink('net10-d1', SID, 'net-10', 'SDN & Edge Computing Overview', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/software-defined-networking-sdn/'),
      ],
    },
  ],
};
