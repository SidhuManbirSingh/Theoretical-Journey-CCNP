# Theoretical Journey CCNP — Master Index & Page-Anchor Table (ENCOR 350-401 v1.2)

> **QA-Verified Production Content (`manifest.json` v2.1.0 — Strict ENCOR v1.2 Scope + ENARSI Bonus)** — Cross-referenced from `index.txt`, `CiscoPress-CCNP-and-CCIE-Enterprise-Core-ENCOR-350-401-Official-Cert-Guide.pdf` (1,149 PDF pages), `350-401-ENCORE-v1.2.pdf` (2025 Blueprint), and `CCNP_Advanced_Notes/`.

## Workspace Scope & Diagram Conventions
- **Verified PDF Page Offset**: In the OCG PDF, **PDF Page = Printed Book Page + 53** (e.g., Chapter 1 starts on Book Page `2` / PDF Page `55`).
- **Strict ENCOR v1.2 Core**: **24 active chapters** (`ch01.json`–`ch16.json`, `ch22.json`–`ch29.json`) totaling **102 subsections** (69 practical-eligible), **759 MCQs** (`542` uploaded ENCOR v8 + `217` v1.2-aligned generated), and **106 practical IOS-XE CLI labs**.
- **Legacy Wireless (OCG Ch 17–21 — Removed in v1.2)**: Consolidated into one concise Markdown overview at [`data/legacy_wireless_overview.md`](data/legacy_wireless_overview.md).
- **Bonus ENARSI Track**: **3 supplementary modules** (`9` subsections, 8 practical-eligible) in `data/bonus/` covering MPLS, Route Redistribution, and DMVPN from `CCNP_Advanced_Notes/`, with **59 MCQs** and **10 practical IOS-XE CLI labs**.
- **Dataset Totals (v2.1.0)**: **111 subsections** (`77` practical-eligible), **818 MCQs**, **116 practical labs**, **116,841** deep-dive words (min `950`, avg `1,053`), and **230** Mermaid diagrams.
- **Mermaid Diagram Standard**: Every subsection includes raw Mermaid diagrams (`flowchart LR`/`TD`, `sequenceDiagram`, `stateDiagram-v2`) using **`R`** (`R1`, `R2`), **`S`** (`S1`, `S2`), and **`PC`** (`PC1`, `PC2`) node conventions.

## How Each Chapter & Subsection Is Structured (Example: Chapter 1)
Every chapter JSON (`data/chapters/chXX.json` & `data/bonus/bonusXX_*.json`) organizes all nested `index.txt` topics into **3 clean components per subsection**:
1. **`overview` (Populated)**: `analogy` (vivid everyday non-networking analogy), `what_it_is`, `deep_dive_markdown` (CCIE-level theory ≥ 950 words + tables + CLI examples), `diagram_mermaid` / `additional_diagrams_mermaid`, `exam_traps` (≥ 4), and `key_takeaways` (≥ 5).
2. **`mcqs` (Populated — ≥ 6 per subsection)**: Uploaded ENCOR v8 + generated v1.2/ENARSI questions with `why_correct`, `why_others_fail` key parity, and verified `exhibit_image` paths.
3. **`practical` (Populated — 1–2 labs for practical-eligible subsections, `null` otherwise)**: IOS-XE CLI labs with raw `topology_mermaid` and complete `evaluation_rubric`.

---

## Stage 1 — Strict ENCOR 350-401 v1.2 Master Index (24 Active Chapters)

| Chapter ID | Chapter Title | Subsection ID | Subsection Title | Exact Page Range (Book / PDF) | Exam Blueprint Domain & Weight | Practical CLI Applicable? (Yes/No) |
|---|---|---|---|---|---|---|
| 1 | Packet Forwarding | 1.1 | Network Device Communication | Book `3-4` / PDF `56-57` | 3.0 Infrastructure (30%) — Foundational | No |
| 1 | Packet Forwarding | 1.2 | Layer 2 Forwarding | Book `4-18` / PDF `57-71` | 3.1.a Troubleshoot static and dynamic 802.1q trunking protocols | Yes |
| 1 | Packet Forwarding | 1.3 | Layer 3 Forwarding | Book `19-25` / PDF `72-78` | 3.0 Infrastructure (30%) — Foundational | Yes |
| 1 | Packet Forwarding | 1.4 | Forwarding Architectures | Book `26-32` / PDF `79-85` | 3.0 Infrastructure (30%) — Hardware/Software Switching | Yes |
| 2 | Spanning Tree Protocol | 2.1 | Spanning Tree Protocol Fundamentals | Book `38-40` / PDF `91-93` | 3.1.c STP/RSTP (30% Infrastructure) | No |
| 2 | Spanning Tree Protocol | 2.2 | Building the STP Topology | Book `41-48` / PDF `94-101` | 3.1.c STP/RSTP (30% Infrastructure) | Yes |
| 2 | Spanning Tree Protocol | 2.3 | STP Topology Changes | Book `49-52` / PDF `102-105` | 3.1.c STP/RSTP (30% Infrastructure) | No |
| 2 | Spanning Tree Protocol | 2.4 | Rapid Spanning Tree Protocol (RSTP) | Book `53-56` / PDF `106-109` | 3.1.c Configure and verify RSTP (30% Infrastructure) | Yes |
| 3 | Advanced STP Tuning | 3.1 | STP Topology Tuning | Book `59-66` / PDF `112-119` | 3.1.c Configure and verify STP enhancements | Yes |
| 3 | Advanced STP Tuning | 3.2 | Additional STP Protection Mechanisms | Book `67-72` / PDF `120-125` | 3.1.c Root Guard & BPDU Guard (30% Infrastructure) | Yes |
| 3 | Advanced STP Tuning | 3.3 | Problems with Unidirectional Links | Book `73-76` / PDF `126-129` | 3.1.c STP Loop Protection (30% Infrastructure) | Yes |
| 4 | Multiple Spanning Tree Protocol | 4.1 | MSTP Architecture & MST Instances (MSTIs) | Book `81-83` / PDF `134-136` | 3.1.c MST (30% Infrastructure) | No |
| 4 | Multiple Spanning Tree Protocol | 4.2 | MST Configuration & Verification | Book `84-86` / PDF `137-139` | 3.1.c Configure and verify MST | Yes |
| 4 | Multiple Spanning Tree Protocol | 4.3 | MST Tuning | Book `87-88` / PDF `140-141` | 3.1.c Configure and verify MST | Yes |
| 4 | Multiple Spanning Tree Protocol | 4.4 | Common MST Misconfigurations | Book `89-92` / PDF `142-145` | 3.1.c MST Troubleshooting | Yes |
| 5 | VLAN Trunks and EtherChannel Bundles | 5.1 | VLAN Trunking Protocol (VTP) | Book `96-100` / PDF `149-153` | 3.1.a 802.1q Trunking & VLAN Management | Yes |
| 5 | VLAN Trunks and EtherChannel Bundles | 5.2 | Dynamic Trunking Protocol (DTP) | Book `101-103` / PDF `154-156` | 3.1.a Troubleshoot static and dynamic 802.1q trunking protocols | Yes |
| 5 | VLAN Trunks and EtherChannel Bundles | 5.3 | EtherChannel Bundles & Dynamic Protocols | Book `104-113` / PDF `157-166` | 3.1.b Troubleshoot static and dynamic EtherChannels | Yes |
| 5 | VLAN Trunks and EtherChannel Bundles | 5.4 | Advanced LACP Configuration Options | Book `114-118` / PDF `167-171` | 3.1.b Troubleshoot static and dynamic EtherChannels | Yes |
| 5 | VLAN Trunks and EtherChannel Bundles | 5.5 | Troubleshooting & Load Balancing EtherChannel Bundles | Book `118-121` / PDF `171-174` | 3.1.b Troubleshoot static and dynamic EtherChannels | Yes |
| 6 | IP Routing Essentials | 6.1 | Routing Protocol Overview | Book `126-131` / PDF `179-184` | 3.2.a Compare routing concepts (30% Infrastructure) | No |
| 6 | IP Routing Essentials | 6.2 | Path Selection | Book `132-136` / PDF `185-189` | 3.2.a Routing Path Selection & Load Balancing | No |
| 6 | IP Routing Essentials | 6.3 | Static Routing | Book `137-145` / PDF `190-198` | 3.2 Layer 3 Routing Essentials | Yes |
| 6 | IP Routing Essentials | 6.4 | Policy-Based Routing (PBR) | Book `146-148` / PDF `199-201` | 3.2.d Describe policy-based routing | Yes |
| 6 | IP Routing Essentials | 6.5 | Virtual Routing and Forwarding (VRF) | Book `149-151` / PDF `202-204` | 2.2.a Configure and verify VRF (10% Virtualization) | Yes |
| 7 | EIGRP | 7.1 | EIGRP Fundamentals & DUAL | Book `156-160` / PDF `209-213` | 3.2.a Compare routing concepts of EIGRP and OSPF | Yes |
| 7 | EIGRP | 7.2 | Path Metric Calculation & Load Balancing | Book `160-163` / PDF `213-216` | 3.2.a EIGRP Metrics & Load Balancing | Yes |
| 7 | EIGRP | 7.3 | Failure Detection, Timers & Convergence | Book `164-165` / PDF `217-218` | 3.2.a EIGRP Path Operations & Convergence | Yes |
| 7 | EIGRP | 7.4 | EIGRP Route Summarization | Book `166-168` / PDF `219-221` | 3.2.a EIGRP Path Operations | Yes |
| 8 | OSPF | 8.1 | OSPF Fundamentals & DR/BDR | Book `172-177` / PDF `225-230` | 3.2.b OSPFv2 Neighbor Adjacency & DR/BDR | No |
| 8 | OSPF | 8.2 | OSPF Configuration & Verification | Book `178-186` / PDF `231-239` | 3.2.b Configure simple OSPFv2/v3 environments | Yes |
| 8 | OSPF | 8.3 | Default Route Advertisement | Book `187-188` / PDF `240-241` | 3.2.b Configure simple OSPFv2/v3 environments | Yes |
| 8 | OSPF | 8.4 | Common OSPF Optimizations | Book `188-193` / PDF `241-246` | 3.2.b Configure simple OSPFv2/v3 environments | Yes |
| 8 | OSPF | 8.5 | OSPF Network Types | Book `194-199` / PDF `247-252` | 3.2.b Point-to-point and broadcast network types | Yes |
| 9 | Advanced OSPF | 9.1 | OSPF Areas & Route Types | Book `204-208` / PDF `257-261` | 3.2.b Multiple normal areas | No |
| 9 | Advanced OSPF | 9.2 | Link-State Advertisements (LSAs) | Book `209-216` / PDF `262-269` | 3.2.a & 3.2.b OSPF LSAs & Area Types | No |
| 9 | Advanced OSPF | 9.3 | Discontiguous Networks & OSPF Path Selection | Book `217-220` / PDF `270-273` | 3.2.b Multiple normal areas & Path Selection | Yes |
| 9 | Advanced OSPF | 9.4 | Route Summarization | Book `220-223` / PDF `273-276` | 3.2.b OSPF Summarization | Yes |
| 9 | Advanced OSPF | 9.5 | OSPF Route Filtering | Book `224-227` / PDF `277-280` | 3.2.b OSPF Filtering | Yes |
| 10 | OSPFv3 | 10.1 | OSPFv3 Fundamentals, LSAs & Communication | Book `231-232` / PDF `284-285` | 3.2.b Configure simple OSPFv2/v3 environments | No |
| 10 | OSPFv3 | 10.2 | OSPFv3 Configuration, Verification & Tuning | Book `233-239` / PDF `286-292` | 3.2.b Configure simple OSPFv2/v3 environments | Yes |
| 10 | OSPFv3 | 10.3 | IPv4 Support in OSPFv3 (Address Families) | Book `240-242` / PDF `293-295` | 3.2.b Configure simple OSPFv2/v3 environments | Yes |
| 11 | BGP | 11.1 | BGP Fundamentals, Messages & Neighbor States | Book `246-255` / PDF `299-308` | 3.2.c eBGP neighbor relationships | No |
| 11 | BGP | 11.2 | Basic BGP Configuration, Verification & Route Advertisement | Book `255-267` / PDF `308-320` | 3.2.c Configure and verify eBGP between directly connected neighbors | Yes |
| 11 | BGP | 11.3 | IPv4 Route Summarization | Book `268-277` / PDF `321-330` | 3.2.c BGP Route Aggregation | Yes |
| 11 | BGP | 11.4 | Multiprotocol BGP for IPv6 | Book `278-285` / PDF `331-338` | 3.2.c Configure and verify eBGP (Dual Stack) | Yes |
| 12 | Advanced BGP | 12.1 | BGP Multihoming & Transit Design | Book `291-294` / PDF `344-347` | 3.2.c BGP Architecture & Transit Prevention | No |
| 12 | Advanced BGP | 12.2 | Conditional Matching (ACLs, Prefix Lists & Regex) | Book `295-300` / PDF `348-353` | 3.2.c BGP Filtering & Policy Matching | Yes |
| 12 | Advanced BGP | 12.3 | Route Maps | Book `301-305` / PDF `354-358` | 3.2.c BGP Policy Manipulation | Yes |
| 12 | Advanced BGP | 12.4 | BGP Route Filtering & Manipulation | Book `306-313` / PDF `359-366` | 3.2.c BGP Policy & Session Refresh | Yes |
| 12 | Advanced BGP | 12.5 | BGP Communities | Book `313-317` / PDF `366-370` | 3.2.c BGP Path Attributes | Yes |
| 12 | Advanced BGP | 12.6 | BGP Best Path Selection Algorithm | Book `318-331` / PDF `371-384` | 3.2.c BGP best path selection algorithm | Yes |
| 13 | Multicast | 13.1 | Multicast Fundamentals & L2/L3 Addressing | Book `337-342` / PDF `390-395` | 3.3.d Describe multicast protocols | No |
| 13 | Multicast | 13.2 | IGMP (v2/v3) & IGMP Snooping | Book `343-348` / PDF `396-401` | 3.3.d IGMP v2/v3 (30% Infrastructure) | Yes |
| 13 | Multicast | 13.3 | PIM Distribution Trees, Dense Mode, Sparse Mode & RPF | Book `349-362` / PDF `402-415` | 3.3.d RPF check, PIM SM, SSM, Bidir | Yes |
| 13 | Multicast | 13.4 | Rendezvous Points (Static, Auto-RP, BSR) & MSDP | Book `363-367` / PDF `416-420` | 3.3.d PIM SM & MSDP (30% Infrastructure) | Yes |
| 14 | Quality of Service (QoS) | 14.1 | The Need for QoS, QoS Models & MQC | Book `374-380` / PDF `427-433` | 1.4 Interpret QoS configurations | Yes |
| 14 | Quality of Service (QoS) | 14.2 | Classification & L2/L3 Marking | Book `381-386` / PDF `434-439` | 1.4 Interpret QoS configurations | Yes |
| 14 | Quality of Service (QoS) | 14.3 | DSCP Per-Hop Behaviors, Trust Boundaries & Marking Config | Book `387-393` / PDF `440-446` | 1.4 Interpret QoS configurations | Yes |
| 14 | Quality of Service (QoS) | 14.4 | Policing, Shaping & Token Bucket Algorithms | Book `394-405` / PDF `447-458` | 1.4 Interpret QoS configurations | Yes |
| 14 | Quality of Service (QoS) | 14.5 | Congestion Management & Avoidance | Book `406-415` / PDF `459-468` | 1.4 Interpret QoS configurations | Yes |
| 15 | IP Services | 15.1 | Time Synchronization: NTP & PTP | Book `420-428` / PDF `473-481` | 3.3.a Interpret NTP and PTP configurations | Yes |
| 15 | IP Services | 15.2 | First-Hop Redundancy Protocols (HSRP, VRRP, GLBP & Object Tracking) | Book `429-445` / PDF `482-498` | 3.3.c Configure FHRPs (HSRP, VRRP) & 1.1.b | Yes |
| 15 | IP Services | 15.3 | Network Address Translation (Static NAT, Pooled NAT & PAT) | Book `446-463` / PDF `499-516` | 3.3.b Configure NAT/PAT | Yes |
| 16 | Overlay Tunnels | 16.1 | GRE Tunnels & Recursive Routing | Book `469-474` / PDF `522-527` | 2.2.b Configure and verify GRE and IPsec tunneling | Yes |
| 16 | Overlay Tunnels | 16.2 | IPsec Fundamentals (AH, ESP, Transform Sets, IKEv1/v2) | Book `475-483` / PDF `528-536` | 2.2.b Configure and verify GRE and IPsec tunneling | Yes |
| 16 | Overlay Tunnels | 16.3 | IPsec VPN Topologies & Configurations | Book `484-494` / PDF `537-547` | 2.2.b Configure and verify GRE and IPsec tunneling | Yes |
| 16 | Overlay Tunnels | 16.4 | Cisco Locator/ID Separation Protocol (LISP) | Book `495-503` / PDF `548-556` | 2.3.a Describe LISP (10% Virtualization) | No |
| 16 | Overlay Tunnels | 16.5 | Virtual Extensible LAN (VXLAN) | Book `504-508` / PDF `557-561` | 2.3.b Describe VXLAN (10% Virtualization) | No |
| 22 | Enterprise Network Architecture | 22.1 | Hierarchical LAN Design Model | Book `624-628` / PDF `677-681` | 1.1.a High-level enterprise network design | No |
| 22 | Enterprise Network Architecture | 22.2 | High Availability Network Design | Book `629-631` / PDF `682-684` | 1.1.b High availability techniques (redundancy, FHRP, SSO) | No |
| 22 | Enterprise Network Architecture | 22.3 | Enterprise Network Architecture Options | Book `632-640` / PDF `685-693` | 1.1.a 2-tier, 3-tier, fabric, and cloud design | No |
| 23 | Fabric Technologies | 23.1 | Software-Defined Access (SD-Access) Architecture | Book `645-657` / PDF `698-710` | 1.3.a SD-Access control and data planes elements | No |
| 23 | Fabric Technologies | 23.2 | Cisco Catalyst Center (DNA) Workflows & Traditional Interop | Book `658-660` / PDF `711-713` | 1.3.b Traditional campus interoperating with SD-Access & 4.5 | No |
| 23 | Fabric Technologies | 23.3 | Cisco Catalyst SD-WAN Architecture & Planes | Book `661-664` / PDF `714-717` | 1.2.a SD-WAN control and data planes elements | No |
| 23 | Fabric Technologies | 23.4 | SD-WAN Policy, AAR, Cloud OnRamp & Trade-Offs | Book `664-670` / PDF `717-723` | 1.2.b Benefits and limitations of Catalyst SD-WAN solution | No |
| 24 | Network Assurance | 24.1 | Network Diagnostic Tools: ping, traceroute & Debugging | Book `675-694` / PDF `728-747` | 4.1 Diagnose network problems (debugs, conditional debugs, traceroute, ping) | Yes |
| 24 | Network Assurance | 24.2 | SNMP & syslog | Book `695-705` / PDF `748-758` | 4.1 SNMP and syslog (10% Network Assurance) | Yes |
| 24 | Network Assurance | 24.3 | NetFlow and Flexible NetFlow | Book `706-715` / PDF `759-768` | 4.2 Configure and verify Flexible NetFlow | Yes |
| 24 | Network Assurance | 24.4 | Switched Port Analyzer (SPAN) Technologies | Book `716-723` / PDF `769-776` | 4.3 Configure SPAN/RSPAN/ERSPAN | Yes |
| 24 | Network Assurance | 24.5 | IP Service Level Agreements (IP SLA) | Book `724-727` / PDF `777-780` | 4.4 Configure and verify IPSLA | Yes |
| 24 | Network Assurance | 24.6 | Cisco Catalyst Center (DNA Center) Assurance | Book `728-734` / PDF `781-787` | 4.5 Catalyst Center traditional and AI-powered workflows | No |
| 25 | Secure Network Access Control | 25.1 | Threat Defense & Cisco Security Portfolio | Book `738-757` / PDF `791-810` | 5.4.a Threat defense, 5.4.b Endpoint security, 5.4.c NGFW | No |
| 25 | Secure Network Access Control | 25.2 | Network Access Control (NAC) | Book `758-766` / PDF `811-819` | 5.4.b Endpoint & Access Control Architecture | Yes |
| 25 | Secure Network Access Control | 25.3 | Cisco TrustSec | Book `766-771` / PDF `819-824` | 5.4.d TrustSec and MACsec (20% Security) | Yes |
| 25 | Secure Network Access Control | 25.4 | MACsec (802.1AE) | Book `772-776` / PDF `825-829` | 5.4.d TrustSec and MACsec (20% Security) | Yes |
| 26 | Network Device Access Control and Infrastructure Security | 26.1 | Access Control Lists (ACLs) | Book `781-787` / PDF `834-840` | 5.2.a Configure and verify ACLs (20% Security) | Yes |
| 26 | Network Device Access Control and Infrastructure Security | 26.2 | Terminal Lines, Passwords, RBAC & VTY Hardening | Book `788-802` / PDF `841-855` | 5.1.a Configure and verify lines and local user authentication | Yes |
| 26 | Network Device Access Control and Infrastructure Security | 26.3 | Authentication, Authorization, and Accounting (AAA) | Book `803-809` / PDF `856-862` | 5.1.b Configure and verify authentication and authorization using AAA | Yes |
| 26 | Network Device Access Control and Infrastructure Security | 26.4 | Zone-Based Firewall (ZBFW) | Book `809-816` / PDF `862-869` | 5.2 Infrastructure Security & Stateful Inspection | Yes |
| 26 | Network Device Access Control and Infrastructure Security | 26.5 | Control Plane Policing (CoPP) & Device Hardening | Book `817-823` / PDF `870-876` | 5.2.b Configure and verify CoPP (20% Security) | Yes |
| 27 | Virtualization | 27.1 | Server Virtualization: Hypervisors, VMs, Containers & Virtual Switching | Book `828-832` / PDF `881-885` | 2.1.a Hypervisor type 1 & 2, 2.1.b VM, 2.1.c Virtual switching | No |
| 27 | Virtualization | 27.2 | Network Functions Virtualization (NFV) & Performance | Book `833-841` / PDF `886-894` | 2.1 Device Virtualization & NFV | No |
| 27 | Virtualization | 27.3 | Cisco Enterprise Network Functions Virtualization (ENFV) | Book `842-848` / PDF `895-901` | 2.1 Device Virtualization & Branch NFV | No |
| 28 | Foundational Network Programmability Concepts | 28.1 | CLI vs. APIs, REST & REST API Security | Book `854-859` / PDF `907-912` | 5.3 Describe REST API security & 6.4/6.5 APIs | No |
| 28 | Foundational Network Programmability Concepts | 28.2 | Data Formats: XML & JSON | Book `860-861` / PDF `913-914` | 6.2 Construct valid JSON-encoded files | No |
| 28 | Foundational Network Programmability Concepts | 28.3 | Cisco Catalyst Center (DNA) & SD-WAN Manager APIs | Book `862-869` / PDF `915-922` | 6.4 APIs for Catalyst Center & SD-WAN Manager, 6.5 Response Codes | No |
| 28 | Foundational Network Programmability Concepts | 28.4 | YANG Data Models, NETCONF & RESTCONF | Book `870-876` / PDF `923-929` | 4.6 Configure & verify NETCONF/RESTCONF, 6.3 YANG | Yes |
| 28 | Foundational Network Programmability Concepts | 28.5 | Cisco DevNet, GitHub & Basic Python Components | Book `877-890` / PDF `930-943` | 6.1 Interpret basic Python components and scripts | No |
| 29 | Introduction to Automation Tools | 29.1 | Embedded Event Manager (EEM) | Book `894-901` / PDF `947-954` | 6.6 Construct an EEM applet | Yes |
| 29 | Introduction to Automation Tools | 29.2 | Agent-Based Automation Tools (Puppet, Chef, SaltStack) | Book `902-911` / PDF `955-964` | 6.7 Compare agent vs. agentless orchestration tools | No |
| 29 | Introduction to Automation Tools | 29.3 | Agentless Automation Tools (Ansible, Puppet Bolt, SaltStack SSH) | Book `912-925` / PDF `965-978` | 6.7 Compare agent vs. agentless orchestration tools | No |

---

## Consolidated Legacy Reference (Removed in ENCOR v1.2)

- **Chapters 17–21 (Wireless Signals, Infrastructure, Roaming, Auth, Troubleshooting)**: Consolidated into [`data/legacy_wireless_overview.md`](data/legacy_wireless_overview.md) (Book pages `510-621` / PDF `563-674`).

---

## Bonus Modules — ENARSI Track (`data/bonus/`)

| Module ID | Module Title | Subsection ID | Subsection Title | Source Notes PDF | Practical CLI Applicable? (Yes/No) |
|---|---|---|---|---|---|
| B1 | MPLS Architecture & Label Switching | B1.1 | MPLS Fundamentals & Architecture | `CCNP_Advanced_Notes/Chapter8_MPLS.pdf` | No |
| B1 | MPLS Architecture & Label Switching | B1.2 | LDP, LIB/LFIB & Label Stack Operations | `CCNP_Advanced_Notes/Chapter8_MPLS.pdf` | Yes |
| B1 | MPLS Architecture & Label Switching | B1.3 | Reserved Labels, Penultimate Hop Popping (PHP), MPLS TTL & MTU | `CCNP_Advanced_Notes/Chapter8_MPLS.pdf` | Yes |
| B2 | Route Redistribution | B2.1 | Route Redistribution Fundamentals & Seed Metrics | `CCNP_Advanced_Notes/Chapter18_Redistribution.pdf` | Yes |
| B2 | Route Redistribution | B2.2 | Multi-Point Redistribution Loops & Suboptimal Routing | `CCNP_Advanced_Notes/Chapter18_Redistribution.pdf` | Yes |
| B2 | Route Redistribution | B2.3 | Selective Redistribution with Route-Maps & Prefix-Lists | `CCNP_Advanced_Notes/Chapter18_Redistribution.pdf` | Yes |
| B3 | Dynamic Multipoint VPN (DMVPN) | B3.1 | DMVPN Architecture: mGRE & NHRP Mechanics | `CCNP_Advanced_Notes/Chapter20_VPN.pdf` | Yes |
| B3 | Dynamic Multipoint VPN (DMVPN) | B3.2 | DMVPN Phases 1, 2, and 3 Control & Data-Plane Evolution | `CCNP_Advanced_Notes/Chapter20_VPN.pdf` | Yes |
| B3 | Dynamic Multipoint VPN (DMVPN) | B3.3 | Routing Protocols & IPsec Protection over DMVPN | `CCNP_Advanced_Notes/Chapter20_VPN.pdf` | Yes |

---

## Cross-Reference: `CCNP_Advanced_Notes` PDFs vs. Study Modules

| Notes PDF Filename | Pages | Maps to Module(s) | ENCOR v1.2 Status |
|---|---|---|---|
| `Chapter1_Packet&Frame_Forwarding.pdf` | 34 | Ch 1 | Core ENCOR v1.2 |
| `Chapter2_VTP&EtherChannels.pdf` | 26 | Ch 5 | Core ENCOR v1.2 |
| `Chapter3_STP_RSTP_MSTP.pdf` | 60 | Ch 2, Ch 3 | Core ENCOR v1.2 |
| `Chapter3_PartC_MSTP.pdf` | 12 | Ch 4 | Core ENCOR v1.2 |
| `Chapter4_Routing_Protocols.pdf` | 7 | Ch 6 | Core ENCOR v1.2 |
| `Chapter5_OSPF.pdf` | 74 | Ch 8, Ch 9, Ch 10 | Core ENCOR v1.2 |
| `Chapter6_EIGRP.pdf` | 48 | Ch 7 | Core ENCOR v1.2 |
| `Chapter7_BGP.pdf` | 132 | Ch 11, Ch 12 | Core ENCOR v1.2 |
| `Chapter8_MPLS.pdf` | 41 | `bonus01_mpls.json` (B1) | Bonus ENARSI Track |
| `Chapter9_MultiCast_Comm.pdf` | 37 | Ch 13 | Core ENCOR v1.2 |
| `Chapter10_High_Avail_Techniques.pdf` | 27 | Ch 15, Ch 22 | Core ENCOR v1.2 |
| `Chapter11_Network_Design_Tech.pdf` | 20 | Ch 22 | Core ENCOR v1.2 |
| `Chapter12_QoS.pdf` | 22 | Ch 14 | Core ENCOR v1.2 |
| `Chapter13_Software_Defined_WAN.pdf` | 21 | Ch 23 | Core ENCOR v1.2 |
| `Chapter14_Wireless_Networking.pdf` | 68 | `legacy_wireless_overview.md` | Removed in v1.2 (Consolidated MD) |
| `Chapter15_Network_Security.pdf` | 72 | Ch 25, Ch 26 | Core ENCOR v1.2 |
| `Chapter17_Automation_Programmablity.pdf` | 113 | Ch 28, Ch 29 | Core ENCOR v1.2 (Ch 16 in Notes Index) |
| `Chapter17_Network_Assurance.pdf` | 37 | Ch 24, Ch 29 (EEM) | Core ENCOR v1.2 (Ch 17 in Notes Index) |
| `Chapter18_Redistribution.pdf` | 12 | `bonus02_redistribution.json` (B2) | Bonus ENARSI Track |
| `Chapter19_PBR_VRF_Lite.pdf` | 12 | Ch 6 | Core ENCOR v1.2 |
| `Chapter20_VPN.pdf` | 56 | Ch 16 + `bonus03_dmvpn.json` (B3) | IPsec/GRE Core + DMVPN Bonus |
| `Chapter21_Virtualization.pdf` | 14 | Ch 27 | Core ENCOR v1.2 (Omitted from Notes Index) |
