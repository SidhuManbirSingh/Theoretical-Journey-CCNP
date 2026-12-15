# Legacy Wireless Reference (OCG Chapters 17–21)

> [!IMPORTANT]
> **Blueprint Notice (ENCOR 350-401 v1.2):** Cisco removed the Legacy Wireless chapters (**OCG Chapters 17–21**, *Part VI — Wireless*) from the active **ENCOR 350-401 v1.2** exam blueprint (these topics are no longer tested in ENCOR v1.2, as wireless fundamentals shifted toward dedicated wireless tracks and ENCOR v1.1/v1.2 updates). This single-page conceptual summary preserves all key RF, CAPWAP, roaming, authentication, and troubleshooting concepts from Chapters 17–21 for architectural reference.

---

## Chapter 17 — Wireless Signals and Modulation

### 1. RF Physics: Frequency, Phase & Wavelength
- **Radio Frequency (RF)** waves are alternating electromagnetic sine waves propagating through free space at the speed of light ($c \approx 3 \times 10^8\text{ m/s}$).
- **Frequency ($f$)** is the number of wave cycles per second (Hz). Enterprise Wi-Fi primarily uses unlicensed **2.4 GHz** (ISM band, 3 non-overlapping 20 MHz channels: **1, 6, 11**) and **5 GHz** (UNII-1/2/2e/3 bands, up to 25 non-overlapping 20 MHz channels; DFS applies to UNII-2/2e), alongside **6 GHz** (Wi-Fi 6E/7).
- **Wavelength ($\lambda = c / f$):** Higher frequency = shorter wavelength (~12.5 cm at 2.4 GHz vs. ~5.8 cm at 5 GHz). Shorter wavelengths attenuate more through walls/obstacles and yield smaller coverage cells, which actually benefits high-density capacity designs.
- **Phase & Interference:** Two waves of the same frequency arriving **in phase** ($0^\circ$ offset) combine constructively (higher amplitude); waves arriving **$180^\circ$ out of phase** cancel each other (destructive interference / multipath nulling).
- **Fresnel Zone:** Football-shaped 3D ellipsoid around the visual Line of Sight (LoS) between outdoor antennas. At least **60% of the first Fresnel zone** must remain clear of obstacles (trees, buildings, earth curvature) to prevent severe signal cancellation.

### 2. RF Power Math: dB Rule of 3s & 10s, EIRP, FSPL, RSSI & SNR
- **Decibels (dB)** are logarithmic ratios:
  - **+3 dB** = $2\times$ power | **-3 dB** = $1/2$ power
  - **+10 dB** = $10\times$ power | **-10 dB** = $1/10$ power
- **Reference Units:**
  - **dBm:** Absolute power referenced to 1 milliwatt ($0\text{ dBm} = 1\text{ mW}$, $20\text{ dBm} = 100\text{ mW}$).
  - **dBi:** Antenna passive directional gain compared to a theoretical isotropic radiator (sphere).
  - **dBd:** Antenna gain compared to a half-wave dipole ($0\text{ dBd} = 2.15\text{ dBi}$).
- **EIRP (Equivalent Isotropically Radiated Power):** Total effective RF energy leaving the antenna:
  $$\text{EIRP (dBm)} = \text{Tx Power (dBm)} - \text{Cable/Connector Loss (dB)} + \text{Antenna Gain (dBi)}$$
- **Free Space Path Loss (FSPL):** Natural wave spreading over distance ($d$) in open air. Doubling the distance in free space adds **+6 dB** of attenuation (~20 dB in the first meter at 2.4 GHz, ~26 dB at 5 GHz).
- **RSSI & SNR:**
  - **RSSI (Received Signal Strength Indicator):** Power level heard at the receiver (e.g., `-65 dBm` is strong; `-80 dBm` is weak).
  - **SNR (Signal-to-Noise Ratio):** Difference in dB between desired signal (RSSI) and ambient noise floor (e.g., `-65 dBm` signal over `-95 dBm` noise = **30 dB SNR**). Voice/video designs typically require **$\ge -67\text{ dBm}$ RSSI** and **$\ge 25\text{ dB}$ SNR**.

### 3. Modulation, Dynamic Rate Shifting & MIMO
- **Digital Modulation:** Encodes binary bits onto an RF carrier by varying **Amplitude (ASK)**, **Frequency (FSK)**, **Phase (PSK)**, or **both Amplitude and Phase (QAM — Quadrature Amplitude Modulation)**. Higher-order constellations (e.g., 64-QAM, 256-QAM, 1024-QAM) pack more bits per symbol for higher throughput, but require high SNR.
- **Dynamic Rate Shifting (DRS):** As a client moves away from an AP and SNR drops, the transmitter automatically steps down to a simpler, more resilient modulation/coding scheme (MCS) to maintain frame reliability.
- **MIMO (Multiple-Input Multiple-Output):** Uses multiple antennas/radio chains (`Tx:Rx:Spatial_Streams`, e.g., `4x4:4`):
  - **Spatial Multiplexing:** Transmits independent data streams simultaneously on the same channel, multiplying throughput.
  - **Transmit Beamforming (TxBF):** Adjusts relative phase/amplitude across Tx antennas so signals arrive constructively at the client receiver.
  - **Maximal-Ratio Combining (MRC):** Weights and combines multipath signals across multiple Rx antennas to boost received SNR.

---

## Chapter 18 — Wireless Infrastructure

### 1. Autonomous vs. Split-MAC CAPWAP Architecture
- **Autonomous AP:** Self-contained IOS access point handling all 802.11 management/control, encryption, and local Ethernet bridging independently—unsuitable for large campuses due to decentralized management and poor roaming.
- **Lightweight Split-MAC (CAPWAP — RFC 5415):** Splits 802.11 functions between the **Lightweight AP** and a centralized **Wireless LAN Controller (WLC)**:
  - **AP handles real-time MAC functions:** Beacons, probe responses, 802.11 ACKs/retransmissions, RF channel sensing, and frame queueing.
  - **WLC handles non-real-time management/control:** Client authentication (802.1X/RADIUS), roaming mobility handoffs, RRM (channel/power tuning), QoS policy, and SSID-to-VLAN mapping.
- **CAPWAP Tunnels (between AP and WLC):**
  - **CAPWAP Control (`UDP 5246`):** Always encrypted via **DTLS** (X.509 MIC/SSC certificates).
  - **CAPWAP Data (`UDP 5247`):** Encapsulates 802.11 client frames back to the WLC (cleartext by default; optional DTLS data encryption).
- **Deployment Modes:** **Centralized** (all traffic tunnels to WLC), **FlexConnect** (branch APs switch local SSIDs directly onto branch VLANs when WAN/WLC link fails—Connected vs. Standalone mode), **Embedded** (WLC hosted on Catalyst 9300/9800-CL), and **Cloud** (Meraki).

```mermaid
flowchart LR
    PC1["PC1 (Wireless Client)"] -->|"802.11 Association + Data"| AP1["AP1 (Lightweight Split-MAC AP)"]
    AP1 -->|"Access Port / PoE to S1"| S1["S1 (Access Switch)"]
    S1 -->|"L2/L3 Uplink"| R1["R1 (Campus Core Router)"]
    R1 -->|"CAPWAP UDP 5246 Control + UDP 5247 Data"| WLC1["WLC1 (Central WLC)"]
```

### 2. Lightweight AP Discovery Order, WLC HA & Segmentation
When an AP boots and acquires an IP via DHCP, it locates a WLC using this strict **CAPWAP Discovery Sequence**:
1. **Layer 3 Broadcast** on the local IPv4 subnet (`255.255.255.255` UDP 5246).
2. **Locally Stored Primary/Secondary/Tertiary WLC IPs** (cached in NVRAM from prior joins).
3. **DHCP Option 43** (vendor-specific TLV `f1:<length>:<hex_WLC_IPs>`).
4. **DNS Resolution** of `CISCO-CAPWAP-CONTROLLER.local-domain` (or `CISCO-LWAPP-CONTROLLER`).

After collecting Discovery Responses, the AP joins via **DTLS handshake -> Join Request/Response -> Image/Config Download -> Run State** (selecting the WLC by configured Primary/Secondary/Tertiary name, Master Controller flag, or lowest AP load).

- **WLC High Availability:** **N+1** (redundant backup WLC across L3 network), **N+N** (load-balanced pairs), and **Active/Standby SSO** (sub-second Stateful Switchover syncing AP CAPWAP state and client sessions so APs/clients never re-authenticate).
- **Segmentation:** **AP Groups** map specific WLAN SSIDs to location-specific VLANs/interfaces per building/floor; **FlexConnect Groups** coordinate local authentication/CCKM keys across branch APs; **RF Profiles** tune data rates, Tx power bounds, and DCA per physical environment.

### 3. Antennas & RF Coverage
| Antenna Type | Radiation Pattern | Typical Gain & Beamwidth | Ideal Use Case |
| :--- | :--- | :--- | :--- |
| **Omnidirectional (Dipole)** | $360^\circ$ horizontal doughnut (narrower vertical elevation as gain rises) | Low-to-medium (~2–6 dBi) | Open offices, classrooms, ceiling-mount coverage cells |
| **Directional Patch / Panel** | Focused forward hemisphere ($60^\circ\text{–}120^\circ$ beamwidth) | Medium (~6–9 dBi) | Walls, narrow hallways, high-ceiling aisle coverage |
| **Yagi / Dish (Parabolic)** | Tight pencil/cone beam ($10^\circ\text{–}45^\circ$ beamwidth) | High (~10–24+ dBi) | Long-distance outdoor point-to-point building bridges |

- **Polarization:** Physical orientation of the electric field (vertical vs. horizontal). Tx and Rx antennas should match polarization for maximum signal transfer.

---

## Chapter 19 — Wireless Roaming & Location Services

### 1. Client Roaming & Fast Secure Roaming
- **Client-Driven Decision:** The wireless client (not the AP/WLC) decides when to roam based on vendor thresholds (RSSI/SNR drop, missed beacons, retries) and scans channels via **Active Probes** or **Passive Beacon Listening**.
- **Intracontroller Roaming:** Client moves between two APs registered to the **same WLC**. Instantaneous L2 MAC/VLAN table update inside the WLC with zero IP change.
- **Fast Secure Roaming:** Avoids full 802.1X/RADIUS round-trips during voice/video roams using **CCKM** (Cisco Centralized Key Management), **OKC** (Opportunistic Key Caching), or **IEEE 802.11r** (Fast BSS Transition — FT).

### 2. Intercontroller Roaming (L2 vs. L3) & Mobility Groups
Controllers within the same **Mobility Domain** (up to 72 WLCs) and **Mobility Group** (up to 24 WLCs sharing identical Mobility Group Name and multicast/unicast keepalives) exchange client mobility state over **CAPWAP Mobility (UDP 16666)** or legacy **EoIP (IP Protocol 97)**:
- **Layer 2 Intercontroller Roaming (Same Subnet on Both WLCs):** Uses **Symmetric Mobility Tunneling**—the new WLC takes ownership of the client's database entry, broadcasts a GARP upstream to update switch CAM tables, and becomes the client's direct point of presence.
- **Layer 3 Intercontroller Roaming (Different Subnets Across WLCs):** Client keeps its **original IP address** so active TCP/VoIP sessions never break:
  - The original controller becomes the **Anchor WLC** (retains the client's IP/VLAN gateway).
  - The new controller becomes the **Foreign WLC** (tunnels all client traffic back to the Anchor WLC over an **EoIP/CAPWAP Mobility Tunnel**).

```mermaid
sequenceDiagram
    participant PC1 as PC1 (Client 10.10.1.50)
    participant AP2 as AP2 (New Subnet)
    participant WLC2 as WLC2 (Foreign WLC)
    participant WLC1 as WLC1 (Anchor WLC)
    participant R1 as R1 (Original VLAN Gateway)

    PC1->>AP2: 802.11 Reassociation Request
    AP2->>WLC2: Forward Client Roam (CAPWAP)
    WLC2->>WLC1: Mobility Announce / Handoff (UDP 16666)
    WLC1-->>WLC2: Handoff Ack (PC1 Anchored on WLC1)
    Note over WLC2,WLC1: Establish EoIP / CAPWAP Mobility Tunnel
    PC1->>AP2: Data Frame (Src IP 10.10.1.50)
    AP2->>WLC2: CAPWAP Data (UDP 5247)
    WLC2->>WLC1: Mobility Tunnel Encapsulation
    WLC1->>R1: Egress onto Original VLAN 10
```

### 3. Wireless Location Services
- **RSSI Trilateration:** Measures client RSSI from $\ge 3$ surrounding APs to estimate $(x,y)$ floorplan coordinates via **Cisco DNA Spaces / CMX / MSE**.
- **Angle of Arrival (AoA):** Uses multi-element antenna arrays (e.g., Hyperlocation modules) to measure phase differences across antenna elements and triangulate client bearing within ~1–3 meters.

---

## Chapter 20 — Authenticating Wireless Clients

### 1. Open, PSK/SAE & the 4-Way Handshake
- **Open Authentication:** Zero wireless-layer encryption or credentials (used for guest hotspots, often paired with WebAuth). *WPA3 Enhanced Open (OWE)* adds unauthenticated opportunistic encryption over the air.
- **WPA2-Personal (PSK) / WPA3-Personal (SAE):**
  - **PSK (Pre-Shared Key):** Derives a **PMK (Pairwise Master Key)** from a shared passphrase; vulnerable to offline dictionary attacks on captured 4-Way Handshakes.
  - **SAE (Simultaneous Authentication of Equals / Dragonfly):** Mandatory in WPA3-Personal; resists offline dictionary cracking and adds **Forward Secrecy**.
- **4-Way Handshake (EAPOL-Key):** Proves both AP/WLC and client possess the same PMK without transmitting it, derives fresh per-session **PTK (Pairwise Transient Key)** for unicast and **GTK (Group Temporal Key)** for broadcast/multicast, and enables **CCMP (AES)** encryption.

### 2. 802.1X / EAP with External RADIUS (WPA2/WPA3-Enterprise)
- **Three Roles:** **Supplicant** (wireless client), **Authenticator** (WLC + AP), and **Authentication Server** (Cisco ISE / RADIUS over UDP 1812/1813).
- **Common EAP Methods:**
  - **EAP-TLS:** Mutual certificate authentication (client + server X.509 certs); gold standard for enterprise security.
  - **PEAP (PEAPv0/MSCHAPv2):** Server certificate builds a TLS outer tunnel; client authenticates inside using username/password (AD credentials).
  - **EAP-FAST:** Uses **PACs (Protected Access Credentials)** to establish the outer TLS-like tunnel without requiring PKI certificates on every client.

### 3. WebAuth (Guest Captive Portal)
- **Local WebAuth (LWA):** WLC intercepts HTTP/HTTPS requests from unauthenticated clients and serves a captive portal page hosted directly on the WLC (authenticated locally or via RADIUS).
- **Central WebAuth (CWA):** WLC sends MAC Filtering lookup to **Cisco ISE**; ISE returns an **Access-Accept** with a **Redirect-URL** and **Redirect-ACL** (`url-redirect-acl`), redirecting the client's browser to ISE's sponsor/guest portal. Upon login, ISE fires a **RADIUS CoA (Change of Authorization)** to move the client from `WEBAUTH_REQD` to `RUN` state.

---

## Chapter 21 — Troubleshooting Wireless Connectivity

### 1. WLC Client States & Signal Diagnostics
| Client State | Meaning | Common Failure Cause |
| :--- | :--- | :--- |
| **`802.1X_REQD`** | Associated, waiting for EAP/RADIUS completion | Wrong cert/credentials, unreachable RADIUS server, untrusted server cert on client |
| **`DHCP_REQD`** | Authenticated, awaiting IPv4 address | Missing DHCP helper/relay (`ip helper-address`), VLAN trunk mismatch, exhausted pool |
| **`WEBAUTH_REQD`** | IP assigned, captive portal login pending | DNS blocked before auth, broken `url-redirect-acl`, missing CoA from ISE |
| **`RUN`** | Fully authenticated, IP assigned, forwarding traffic | Upstream firewall/ACL block, asymmetric routing, poor RF SNR |

- **Signal & RF Checks:** Verify client **RSSI** ($\ge -67\text{ dBm}$), **SNR** ($\ge 25\text{ dB}$), data rate/MCS, and **Channel Utilization** (high co-channel interference or non-Wi-Fi interferers detected by CleanAir/Spectrum).
- **WLC CLI Debugs (AireOS / IOS-XE 9800):** `debug client <mac>` (AireOS) or **Radioactive Trace** (`debug wireless mac <mac> internal`, IOS-XE 9800) pinpoints exact drop stages across association, EAP, 4-Way Handshake, and DHCP.

### 2. AP & Infrastructure Troubleshooting Checklist
- **PoE Budget:** Insufficient PoE (e.g., 802.3af 15.4W instead of 802.3at 30W/802.3bt) forces modern APs to disable radios, drop spatial streams (e.g., `4x4` -> `2x2`), or fail boot.
- **CAPWAP Join & Reachability:** Confirm UDP **5246/5247** are permitted through firewalls, verify AP receives IP + Option 43 / DNS response, and check `show capwap detail` / WLC join logs.
- **Certificates & Time (NTP):** DTLS CAPWAP joins fail if WLC/AP system clocks are badly skewed (invalidating **MIC/SSC** certificate validity windows)—always verify **NTP** synchronization on the WLC.
