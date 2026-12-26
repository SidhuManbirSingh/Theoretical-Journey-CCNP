# Legacy Wireless Reference (OCG Chapters 17–21 / Notes Chapter 14)

> [!IMPORTANT]
> **Blueprint Notice (ENCOR 350-401 v1.2):** Cisco removed the Legacy Wireless chapters (**OCG Chapters 17–21**, *Part VI — Wireless*) from the active **ENCOR 350-401 v1.2** exam blueprint (these topics are no longer tested directly in ENCOR v1.2, as wireless depth shifted toward dedicated wireless tracks and ENCOR v1.1/v1.2 updates). This consolidated architectural reference preserves **every** key concept across RF physics, 802.11 standards & modulation, CAPWAP/WLC/FlexConnect infrastructure, antennas, L2/L3 roaming & RTLS, WPA2/WPA3/802.1X/WebAuth security, and wireless troubleshooting.

---

## Chapter 17 — Wireless Signals, RF Math & Modulation

### 1. RF Physics: Frequency, Bandwidth, Amplitude, Phase, Wavelength & Fresnel Zone
- **Radio Frequency (RF)** waves are alternating electromagnetic sine waves propagating through free space at the speed of light ($c \approx 3 \times 10^8\text{ m/s}$).
- **Frequency ($f$) & Wavelength ($\lambda = c / f$):** Frequency is wave cycles per second (Hz). Higher frequency = **shorter wavelength** (~**12.5 cm** at 2.4 GHz vs. ~**5.8 cm** at 5 GHz). Shorter wavelengths attenuate faster through walls/obstacles and create smaller coverage cells—benefiting high-density capacity designs. Wavelength also dictates antenna size and spacing.
- **Signal Bandwidth vs. Channel Numbering:** A frequency **band** is divided into **channels**, each defined by a **center frequency**. **Signal bandwidth** is the span between lower and upper frequencies (Hz) required by the transmitted signal. If a modulation requires wider bandwidth than the channel spacing (e.g., 20/22 MHz Wi-Fi signals in 2.4 GHz channels spaced only 5 MHz apart, or a 42 MHz signal spanning slightly over two 20 MHz channels), adjacent channels overlap and cause **adjacent-channel interference**—forcing deployments onto distant non-overlapping channels.
- **Amplitude:** Signal strength/energy measured from peak to peak in watts (W) or milliwatts (mW). Compare broadcast radio (**50,000 W** AM / **16,000 W** FM) with enterprise WLAN transmitters (**1 mW to 100 mW**, i.e., **`0 dBm` to `+20 dBm`**).
- **Phase ($0^\circ$–$360^\circ$):** Time shift relative to the start of a wave cycle:
  - **In phase ($0^\circ$ offset):** Signals add together **constructively** (higher amplitude / SNR).
  - **$180^\circ$ out of phase:** Signals cancel each other **destructively** (multipath nulling / signal drop).
- **Fresnel Zone:** A football-shaped 3D ellipsoid surrounding the visual Line of Sight (LoS) between outdoor directional antennas. Keep at least **60% of the first Fresnel zone** clear of obstacles (trees, buildings, earth curvature) to prevent severe phase cancellation and attenuation.

---

### 2. RF Power Math: dB Laws, dBm, dBi/dBd, EIRP, Link Budget & FSPL

Because absolute RF power spans orders of magnitude (from `100 mW` transmitted down to `0.0000316 mW` received), engineers use **logarithmic decibels (dB)** to turn multiplication/division into simple addition/subtraction.

| dB Law | Ratio Change | dB Value | Rule of Thumb |
| :--- | :--- | :--- | :--- |
| **Law of Zero** | $1\times$ (equal) | **`0 dB`** | Two power levels are identical ($10\log_{10}(1) = 0$) |
| **Law of 3s** | $2\times$ / $\frac{1}{2}$ | **`+3 dB` / `-3 dB`** | Doubling power adds 3 dB; halving subtracts 3 dB |
| **Law of 10s** | $10\times$ / $\frac{1}{10}$ | **`+10 dB` / `-10 dB`** | Multiplying by 10 adds 10 dB; dividing by 10 subtracts 10 dB |

#### Reference Units & Key Formulas
- **`dBm` (Absolute Power):** Referenced to **1 milliwatt** ($0\text{ dBm} = 1\text{ mW}$, $10\text{ dBm} = 10\text{ mW}$, $20\text{ dBm} = 100\text{ mW}$).
- **`dBi` vs. `dBd` (Passive Antenna Gain):** Antennas do **not** generate power—they passively focus energy, so gain is expressed in `dB`, never `dBm`:
  - **`dBi`:** Gain relative to a theoretical **isotropic radiator** (point source radiating equally in a sphere).
  - **`dBd`:** Gain relative to a half-wave **dipole antenna** ($0\text{ dBd} = 2.15\text{ dBi}$; some vendor sheets round to `2.14 dBi`).
- **EIRP (Equivalent Isotropically Radiated Power):** Total RF energy leaving the antenna (regulated by national agencies such as FCC/ETSI):
  $$\text{EIRP (dBm)} = \text{Tx Power (dBm)} - \text{Cable/Connector Loss (dB)} + \text{Antenna Gain (dBi)}$$
  - *Worked Example:* `10 dBm` (10 mW) transmitter − `5 dB` cable loss + `8 dBi` antenna gain = **`13 dBm` EIRP**.
- **Link Budget:** End-to-end sum of gains and losses (`Tx Power (dBm) + Tx Gain - Tx Cable Loss - FSPL + Rx Gain - Rx Cable Loss = Rx Signal (dBm)`). Cable vendors specify attenuation per foot or meter.
- **Free Space Path Loss (FSPL):** Natural spherical spreading of RF energy in open air (even in the vacuum of space!):
  $$\text{FSPL (dB)} = 20\log_{10}(d_{\text{km}}) + 20\log_{10}(f_{\text{MHz}}) + 32.45$$
  - Doubling the distance in free space adds **`+6 dB`** of loss.
  - Higher frequency = higher FSPL: at **1 meter**, FSPL is ~**`40 dB`** at 2.4 GHz vs. ~**`46.4 dB`** at 5 GHz (a ~6 dB disadvantage for 5 GHz).
  - *Real-World Range Impact (to `-67 dBm`):* At equal Tx power, typical indoor reach is ~**140 ft** at 2.4 GHz vs. ~**80 ft** at 5 GHz (due to FSPL, antenna aperture, and Rx sensitivity).

---

### 3. Receiver Power: RSSI, Noise Floor & SNR
- **Received Power Range:** Typically **`0 dBm` down to `-100 dBm`**. Every radio has a **receiver sensitivity threshold** separating intelligible frames from dropped noise.
- **RSSI (Received Signal Strength Indicator):** Power level of the **intended signal** only. Per IEEE 802.11, RSSI is a **1-byte relative integer (`0–255`)** with no standardized unit; vendors map it to `dBm` inconsistently, so compare RSSI trends on the same chipset rather than blindly across vendors.
- **Noise Floor:** Combined energy of all unwanted background RF signals on the channel (e.g., non-Wi-Fi interferers, thermal noise).
- **SNR (Signal-to-Noise Ratio):** Difference in **dB** between desired signal and noise floor:
  $$\text{SNR (dB)} = \text{RSSI (dBm)} - \text{Noise Floor (dBm)}$$
  - *Example:* `-45 dBm` signal over `-80 dBm` noise floor = **`35 dB` SNR** (excellent). If noise jumps to `-55 dBm`, SNR collapses to **`10 dB`** (unusable).
  - **Enterprise Voice/Video Design Target:** **`>= -67 dBm` RSSI** and **`>= 25 dB` SNR**.

---

### 4. 802.11 Standards, Frequency Bands & Channels

| Standard (Marketing Name) | Band(s) | Channel Widths | Spread Spectrum / Multi-User | Max Modulation | Max Spatial Streams |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **802.11b** | 2.4 GHz | 22 MHz | **DSSS / CCK** | — | 1 (SISO) |
| **802.11a** | 5 GHz | 20 MHz | **OFDM** | 64-QAM | 1 (SISO) |
| **802.11g** | 2.4 GHz | 20 MHz | **OFDM** *(DSSS backward-compat)* | 64-QAM | 1 (SISO) |
| **802.11n (Wi-Fi 4)** | 2.4 / 5 GHz | 20 / 40 MHz | **OFDM + MIMO** | 64-QAM | 4 |
| **802.11ac (Wi-Fi 5)** | 5 GHz only | 20 / 40 / 80 / 160 MHz | **OFDM + DL MU-MIMO** *(Wave 2)* | 256-QAM | 8 |
| **802.11ax (Wi-Fi 6 / 6E)** | 2.4 / 5 / **6 GHz** | 20 / 40 / 80 / 160 MHz | **OFDMA + UL/DL MU-MIMO** | 1024-QAM | 8 |
| **802.11be (Wi-Fi 7)** | 2.4 / 5 / 6 GHz | Up to 320 MHz | **OFDMA + MLO + MU-MIMO** | 4096-QAM | 16 |

| Frequency Band | Regulatory Sub-Bands | Non-Overlapping 20 MHz Channels | Key Notes |
| :--- | :--- | :--- | :--- |
| **2.4 GHz (ISM)** | Single unlicensed band | **3** (**1, 6, 11**) | Crowded, longest range, best wall penetration; high co-channel/non-Wi-Fi interference |
| **5 GHz (UNII)** | UNII-1, UNII-2, UNII-2e, UNII-3 | Up to **25** *(varies by region)* | **DFS (Dynamic Frequency Selection)** & TPC required on UNII-2/2e for radar avoidance |
| **6 GHz (UNII-5–8)** | Wi-Fi 6E / 7 unlicensed | Up to **59** *(US 1200 MHz)* | Clean greenfield spectrum; **WPA3 mandatory**; no legacy 802.11a/b/g/n/ac overhead |

---

### 5. Modulation, Dynamic Rate Shifting (DRS) & MIMO

- **Carrier Signal, Modulation & Demodulation:** An RF **carrier signal** transports data by altering **Amplitude (ASK)**, **Frequency (FSK)**, **Phase (PSK)**, or **both Amplitude and Phase (QAM — Quadrature Amplitude Modulation)**. Higher-order QAM (64/256/1024/4096-QAM) packs more bits per symbol for higher throughput, but demands much higher SNR.
- **Narrowband vs. Spread Spectrum:** Low-bitrate audio uses **narrowband** modulation; high-speed WLANs spread energy across wider bandwidth using **Direct Sequence Spread Spectrum (DSSS)** (legacy 802.11b) or **Orthogonal Frequency Division Multiplexing (OFDM)** (802.11a/g/n/ac; **OFDMA** in 802.11ax/be subdivides subcarriers among multiple clients simultaneously).
- **AP-Client Compatibility:** An AP must enable compatible 802.11 standards/data rates for all client generations expected to connect (legacy 802.11b/g clients slow overall airtime if left enabled unnecessarily).
- **Dynamic Rate Shifting (DRS):** Also called *link adaptation*, *adaptive modulation and coding (AMC)*, or *rate adaptation*. As a client moves away from an AP and SNR drops, the transmitter dynamically steps down from high-order modulation (e.g., OFDM 64-QAM 3/4 = **54 Mbps** in the inner ring) to simpler, more resilient MCS rates at the outer cell edge—and steps back up when approaching the AP. **DRS is NOT defined by the IEEE 802.11 standard**; each vendor implements its own algorithm.
- **SISO vs. MIMO (`T×R:S` Notation):**
  - **SISO** (pre-802.11n): Single transmitter, single receiver (1 radio chain).
  - **MIMO** (`T×R:S`, e.g., **`3×3:2`** = 3 Tx chains, 3 Rx chains, **2 unique spatial streams**). Spatial stream count depends on chipset processing, not just radio count. Mismatched peers negotiate down to the lowest common stream count (extra radios can add redundancy).
  - **Spatial Multiplexing:** Transmits independent data streams simultaneously on the same channel using spatial diversity to multiply throughput.
  - **MU-MIMO (Multi-User MIMO):** Transmits/receives independent streams to **multiple clients simultaneously** (DL-only in 802.11ac Wave 2; UL+DL in 802.11ax/be).
  - **Transmit Beamforming (TxBF):** Alters signal phase across Tx antennas so multiple waves arrive **in phase** (constructively) at a specific client, boosting SNR.
  - **Maximal-Ratio Combining (MRC):** Combines multipath copies received across multiple Rx antennas, weighting stronger copies higher to reconstruct a cleaner signal and improve Rx sensitivity.

---

## Chapter 18 — Wireless Infrastructure, CAPWAP & Antennas

### 1. Autonomous APs vs. Split-MAC CAPWAP Architecture

| Aspect | Autonomous AP | Lightweight AP + WLC (Split-MAC) |
| :--- | :--- | :--- |
| **Management** | Individual standalone CLI/GUI (or Prime) | Centralized at WLC (hundreds to thousands of APs) |
| **Switch Port** | **802.1Q Trunk** carrying every data VLAN + Mgmt VLAN | **Access Port** (single AP IP; VLANs tunneled over L3!) |
| **Data Path** | Direct local bridging (short path; intra-AP clients stay local) | Encapsulated via **CAPWAP** to WLC (unless FlexConnect local switching) |
| **Roaming** | Limited to L2 domain (same VLAN across trunks) | Seamless **L2 and L3 roaming** across WLC/Mobility Groups |

- **Split-MAC Functional Division (CAPWAP — RFC 5415, evolved from proprietary LWAPP):**
  - **Lightweight AP (Real-Time MAC):** Beacons, probe responses, 802.11 ACKs/retransmissions, RF channel sensing, frame queueing, and real-time encryption.
  - **WLC (Non-Real-Time Management):** 802.1X/RADIUS authentication, roaming/mobility handoffs, RRM (DCA channel & TPC power tuning), QoS policies, SSID-to-VLAN mapping, and security enforcement.
- **CAPWAP Tunnels (Layer 3 Routable):**
  - **CAPWAP Control (`UDP 5246`):** AP provisioning, configuration, and telemetry. Always **authenticated and encrypted with DTLS** (X.509 MIC/SSC certificates).
  - **CAPWAP Data (`UDP 5247`):** Encapsulates 802.11 client frames between AP and WLC (**cleartext by default**; optional DTLS data encryption).

```mermaid
flowchart LR
    PC1["PC1 (Wireless Client)"] -->|"802.11 Association + Data"| AP1["AP1 (Lightweight Split-MAC AP)"]
    AP1 -->|"Access Port / PoE to S1"| S1["S1 (Access Switch)"]
    S1 -->|"L2/L3 Uplink"| R1["R1 (Campus Core Router)"]
    R1 -->|"CAPWAP UDP 5246 Control + UDP 5247 Data"| WLC1["WLC1 (Central WLC)"]
```

---

### 2. WLC Deployment Models & FlexConnect

| Deployment Model | WLC Placement | Max AP Scale (Typical) | Key Characteristics & Use Case |
| :--- | :--- | :--- | :--- |
| **Centralized / Unified** | Data center / core | Up to **6,000 APs** | Ideal for large campuses; **AP-to-WLC RTT must stay < 100 ms** or APs disconnect |
| **Embedded WLC** | Inside access switch (e.g., Cat 9300/9800) | Up to **200 APs** | Short CAPWAP tunnel (~100 m copper radius); unified wired/wireless policy; branch survivability |
| **Cisco Mobility Express (CME)** | Software running **on an AP** | Up to **100 APs** | No dedicated controller hardware; SMB/small branch sites |
| **FlexConnect** | Central WLC over WAN; AP at branch | Branch-dependent | **Connected Mode** (WAN up) vs. **Standalone Mode** (WAN/WLC down — keeps local SSIDs alive!) |
| **Cloud (Meraki)** | Cloud dashboard | Virtually unlimited | Zero-touch SaaS management; data stays local at branch |

- **FlexConnect Modes & Groups:** Per-WLAN switching (**Central Switching** via CAPWAP vs. **Local Switching** directly to branch VLAN) and authentication (**Central Auth** via WLC vs. **Local Auth** at branch when WAN fails). **FlexConnect Groups** synchronize local authentication credentials and fast-roaming keys (CCKM/OKC) across branch APs.
- **Segmentation Controls:** **AP Groups** map SSIDs to location-specific VLANs/interfaces per building or floor; **RF Profiles** customize data rates, Tx power bounds, and DCA per physical environment.

---

### 3. All 8 Lightweight AP Operational Modes

| AP Mode | Serves Clients? | Primary Function |
| :--- | :--- | :--- |
| **Local** *(default)* | Yes | Normal BSS on assigned channel; off-channel scans during idle periods for noise, rogues & IDS |
| **Monitor** | No | Dedicated passive sensor for WIPS/IDS, rogue AP detection, and RTLS location services |
| **FlexConnect** | Yes | Remote branch AP capable of **local switching/auth** when CAPWAP tunnel drops |
| **Sniffer** | No | Captures raw 802.11 frames and streams them to Wireshark / Omnipeek / LiveAction |
| **Rogue Detector** | No | Correlates MAC addresses seen on **both wired trunk and over-the-air** to flag rogue APs |
| **Bridge** | No *(backhaul)* | Point-to-point / point-to-multipoint bridging or indoor/outdoor **Mesh** backhaul |
| **Flex+Bridge** | Yes *(mesh)* | Combines FlexConnect local switching with Mesh Bridge operation |
| **SE-Connect** | No | Dedicated **spectrum analyzer** streaming RF data to MetaGeek Chanalyzer / Cisco Spectrum Expert |

---

### 4. AP State Machine, CAPWAP Discovery, Selection & High Availability

#### 8-State Lightweight AP Boot-to-Run State Machine
1. **AP Boots:** Powers via PoE, loads minimal IOS image, acquires IP via DHCP or static config.
2. **WLC Discovery:** Builds list of candidate controllers via discovery sequence below.
3. **CAPWAP Tunnel:** Builds **DTLS** secure control channel; mutual X.509 certificate authentication.
4. **WLC Join:** Sends **CAPWAP Join Request**, receives **Join Response** from selected WLC.
5. **Download Image:** If AP software version mismatches WLC version, downloads matching image, **reboots**, and restarts from Step 1. *(**Tip:** Use **AP Image Pre-Download** before upgrading a WLC so APs stage the new image while continuing to serve clients—cutting downtime dramatically!)*
6. **Download Config:** Pulls RF, SSID, security, and QoS parameters from WLC.
7. **Run State:** Fully operational; advertises BSS and accepts wireless clients.
8. **Reset:** Tears down client associations and CAPWAP tunnels, reboots, and restarts Step 1.

#### Strict CAPWAP Discovery Sequence
1. **Layer 3 Broadcast** on the local wired subnet (`255.255.255.255`, `UDP 5246`).
2. **Locally Stored Primary / Secondary / Tertiary WLC IPs** (primed in NVRAM; otherwise up to **8 of 32 WLC IPs** remembered from the last joined controller).
3. **DHCP Option 43** (vendor-specific TLV: `f1:<length>:<hex_WLC_IPs>`).
4. **DNS Resolution** of `CISCO-CAPWAP-CONTROLLER.<local-domain>` (or legacy `CISCO-LWAPP-CONTROLLER`).

*(If APs and WLCs sit on different subnets without Option 43/DNS, relay UDP 5246 broadcasts on the router:)*
```ios
ip forward-protocol udp 5246
interface Vlan100
 ip helper-address 10.10.255.10
 ip helper-address 10.10.255.11
```

#### WLC Selection Order & AP Priority
1. **Primed Primary → Secondary → Tertiary** WLC (deterministic order).
2. **Master Controller** (if configured on a WLC for staging/unprimed APs).
3. **Least-Loaded WLC** (lowest ratio of currently joined APs to total licensed capacity).
- **AP Priority:** Default is **`low`** (options: `low`, `medium`, `high`, `critical`). When a WLC is at max AP capacity, it disconnects a lower-priority AP to admit a higher-priority AP.

#### Keepalives (Heartbeats) & High Availability
- **Default Heartbeat Timers:** AP sends keepalive every **`30 seconds`** (tunable `1–30s`). On miss, escalates to **4 fast heartbeats at `3-second` intervals** (tunable `1–10s`) → **~35s default failover** (**6s minimum** at `1s` / `1s` timers).
- **HA Architectures:** **N+1** (single backup WLC), **N+N** (load-balanced pairs), and **Active/Standby SSO (Stateful Switchover)**—syncs CAPWAP tunnels, AP states, configs, images, and **RUN-state client sessions** for transparent, sub-second failover (only Primary WLC needs to be primed).

---

### 5. Antennas, Beamwidth, Polarization & Coverage

- **Gain (`dBi`):** Passive measure of how tightly an antenna focuses RF energy (higher gain = narrower beam = longer reach in that direction, **never** extra Tx power).
- **Beamwidth (H-Plane & E-Plane):** Angle in degrees between the two **`-3 dB` (half-power)** points on either side of the strongest lobe.
- **Polarization:** Physical orientation of the **electric field** wave (vertical vs. horizontal; magnetic field is $90^\circ$ perpendicular). Tx and Rx antennas **must match polarization**—if someone knocks a vertical dipole sideways, signal drops severely and the radiation pattern shifts.

| Antenna Type | Radiation Pattern | Typical Gain | Ideal Use Case |
| :--- | :--- | :--- | :--- |
| **Omnidirectional (Dipole)** | $360^\circ$ horizontal doughnut (flattens as gain rises) | **`+2 to +5 dBi`** *(integrated APs hide ~6 tiny antennas; USB clients ~`0 dBi`, phones often **negative** dBi)* | Open offices, classrooms, ceiling-mount cells |
| **Directional Patch / Panel** | Broad egg-shaped forward hemisphere ($60^\circ\text{–}120^\circ$) | **`6–8 dBi`** (2.4 GHz) / **`7–10 dBi`** (5 GHz) | Walls, narrow hallways, warehouse aisles, cell shrinking |
| **Yagi-Uda** | Narrow directional beam of parallel elements | **`10–14 dBi`** | Elongated outdoor corridors, medium-range links |
| **Parabolic Dish** | Tight pencil/cone LoS beam ($10^\circ\text{–}45^\circ$) | **`20–30 dBi`** | Long-distance outdoor point-to-point building bridges |

---

## Chapter 19 — Wireless Roaming & Location Services

### 1. Client-Driven Roaming & Fast Secure Roaming
- **Client-Driven Decision:** The **client** (not the AP/WLC) decides when to roam based on vendor thresholds (RSSI/SNR drop, missed beacons, retries). It scans channels with **Active Probe Requests** or **Passive Beacon Listening**, sending **Association Requests** for a brand-new join and **Re-association Requests** when roaming (preserving status).
- **Autonomous Roaming:** Both APs update client tables; old AP forwards any leftover frames to new AP over the wired network.
- **Intra-Controller Roaming:** Client roams between two APs joined to the **same WLC**. WLC updates its internal CAPWAP tunnel table in **`< 10 ms`** with no IP change.
- **Fast Secure Roaming** (avoids slow full 802.1X/RADIUS round-trips and DHCP renewals during VoIP/video roams):
  - **CCKM (Cisco Centralized Key Management):** WLC distributes keys on behalf of APs (requires **CCX** client support).
  - **Key Caching (PMKID / OKC):** Client caches prior AP keys (typically up to **8 AP/key entries**) for fast re-association.
  - **IEEE 802.11r (Fast BSS Transition — FT):** Standard-based pre-shared/cached key & QoS handoff between APs (requires compatible client supplicant/driver).

---

### 2. Inter-Controller Roaming (L2 vs. L3) & Mobility Groups

Controllers belong to a **Mobility Domain** (up to **72 WLCs**) and **Mobility Group** (up to **24 WLCs** sharing an identical group name and MAC/IP peer list), communicating over **CAPWAP Mobility (`UDP 16666`)** or legacy **EoIP (`IP Protocol 97`)**:
- **Same Mobility Group:** Supports fast L2/L3 roaming plus CCKM, key caching, and 802.11r.
- **Different Mobility Groups:** Roaming still works, but **credentials are not shared** (forces full re-authentication).
- **Not in Peer List:** WLCs do not trust each other; client must disconnect, associate, and authenticate from scratch.

| Roam Type | VLAN / Subnet Match? | Mechanism | Typical Time |
| :--- | :--- | :--- | :--- |
| **Layer 2 Inter-Controller** *(local-to-local)* | **Same VLAN & Subnet** | **Symmetric Mobility Tunneling**; new WLC takes ownership, sends GARP upstream to update switch CAM tables | **`< 20 ms`** |
| **Layer 3 Inter-Controller** *(local-to-foreign)* | **Different VLANs / Subnets** | Client keeps original IP via tunnel between **Foreign WLC** (current) and **Anchor WLC** (original IP/VLAN gateway) | Fast (tunneled) |

- **Static Mobility Anchor:** Useful for **Guest WLANs**—forces all guest clients associating anywhere in the campus to tunnel back through a dedicated **Anchor WLC** sitting inside a protected DMZ behind a firewall.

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

---

### 3. Real-Time Location Services (RTLS)
- **Use Cases:** Retail analytics/wayfinding, museum exhibit guides, healthcare asset/patient tracking, RFID tag tracking, rogue AP hunting, and locating **non-802.11 interference sources** (cordless phones, analog cameras via **Cisco CleanAir**).
- **Platforms:** WLCs forward RSSI/probe statistics via **Cisco Prime Infrastructure / Catalyst Center (DNA Center)** to location engines (**Cisco MSE**, **CMX**, **DNA Spaces**).
- **Techniques:**
  - **RSSI Trilateration:** Measures client RSSI from **`>= 3` APs** (even **unassociated** clients probing across channels appear on maps—green dots = associated, red dots = probing).
  - **RF Fingerprinting:** Applies site calibration templates (e.g., *cubes and walled offices*, *drywall offices*, *indoor high ceiling*, *outdoor open space*) or manual walkthrough measurements to compensate for walls/furniture attenuation.
  - **Angle of Arrival (AoA / Hyperlocation):** Multi-element antenna arrays measure signal phase difference across elements to pinpoint bearing within **~1–3 meters**.

---

## Chapter 20 — Authenticating Wireless Clients

### 1. Security Evolution: Open, WEP, WPA1, WPA2 & WPA3

| Standard | Personal Auth | Enterprise Auth | Cipher / Integrity | Key Security Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Open** | None | None | None *(OWE encrypts unauthenticated)* | Hardware/protocol check only; pair with WebAuth for guests |
| **WEP** *(legacy)* | Static key | — | RC4 (broken) | Completely compromised—never deploy |
| **WPA (WPA1)** *(legacy)* | PSK | 802.1X / EAP | **TKIP** (deprecated) | Stopgap replacement for WEP |
| **WPA2** | **PSK** *(or iPSK via ISE)* | 802.1X / EAP | **AES / CCMP** | Universal baseline; PSK vulnerable to offline dictionary attacks |
| **WPA3** | **SAE (Dragonfly)** | 802.1X / EAP (`192-bit` suite opt.) | **AES / CCMP** or **GCMP-256** + **PMF** | Resists offline cracking, adds **Forward Secrecy** & **Enhanced Open (OWE)** |

> **Hybrid Mode Warning:** Always enforce the highest WPA version supported (`WPA2+AES` or `WPA3`). Mixing suites (e.g., `WPA+WPA2` or deprecated `WPA+AES` / `WPA2+TKIP`) degrades WLAN security to the **weakest enabled cipher** and causes client compatibility bugs.

- **4-Way Handshake (EAPOL-Key):** Never sends the PSK over the air! Both AP/WLC and client prove possession of the same **PMK (Pairwise Master Key)**, derive fresh per-session **PTK (Pairwise Transient Key)** for unicast and **GTK (Group Temporal Key)** for broadcast/multicast, and activate AES/CCMP encryption. *(Note: Changing a static PSK requires touching every client unless **iPSK / Identity PSK with Cisco ISE** is deployed.)*

---

### 2. 802.1X / EAP Enterprise Authentication & Local EAP
- **Three-Party Roles:**
  1. **Supplicant:** Wireless client device requesting access.
  2. **Authenticator:** WLC + AP (blocks data traffic until authenticated; acts as EAP **middleman**—you do **not** pick the inner EAP method on the WLC!).
  3. **Authentication Server (AS):** External **RADIUS** server (e.g., **Cisco ISE**, `UDP 1812/1813`; up to **6 RADIUS servers** per WLAN override).

| EAP Method | Client Cert? | Server Cert? | Mechanism & Status |
| :--- | :--- | :--- | :--- |
| **EAP-TLS** | **Yes** (X.509) | **Yes** | Mutual certificate auth — **gold standard** for enterprise security |
| **PEAP (v0/MSCHAPv2)** | No | **Yes** | Server cert builds outer TLS tunnel; username/password (AD) inside |
| **EAP-TTLS** | Optional | **Yes** | Outer TLS tunnel; flexible inner protocols (PAP/CHAP/MSCHAPv2) |
| **EAP-FAST** | No *(PACs)* | Optional | Uses **Protected Access Credentials (PACs)** instead of PKI certs |
| **EAP-SIM** | SIM card | No | Cellular SIM-based authentication |
| **LEAP** *(legacy)* | No | No | Weak Cisco proprietary password method — **deprecated** |

- **Local EAP (Built-In WLC AS):** Useful for small deployments without external RADIUS; supports **LEAP, EAP-FAST, PEAP, and EAP-TLS** backed by **Local Net Users** or **LDAP**. **Gotcha:** WLC always tries configured global/WLAN RADIUS servers *first*—to make Local EAP primary, remove all RADIUS server entries!
- **Key AireOS GUI Paths:** `Security > AAA > RADIUS > Authentication` | `WLANs > [ID] > Security > Layer 2 / Layer 3 / AAA Servers` | `Security > Local EAP > Profiles` | `Security > AAA > Local Net Users` | `Security > Web Auth > Web Login Page`. Verify `[Auth(802.1X)]` on the WLAN summary page.

---

### 3. Web Authentication (WebAuth Captive Portals)
Layer 3 browser-based interaction (acceptable use policy / guest login) layered atop Open, PSK, or EAP:
- **5 Local WebAuth (LWA) Modes** (served directly by the WLC):
  1. LWA with **internal WLC user database**
  2. LWA with **external RADIUS / LDAP database** (e.g., Cisco ISE)
  3. LWA with **external redirect after authentication**
  4. LWA with **external splash page redirect** using internal WLC database
  5. LWA with **Passthrough** (click-to-accept AUP, no credentials required)
- **Central WebAuth (CWA):** WLC sends MAC Filtering lookup to **Cisco ISE** → ISE returns `Access-Accept` with **Redirect-URL** and **Redirect-ACL (`url-redirect-acl`)** → browser redirected to ISE guest/sponsor portal → after login, ISE fires **RADIUS CoA (Change of Authorization)** moving the client from `WEBAUTH_REQD` to `RUN`.

---

## Chapter 21 — Troubleshooting Wireless Connectivity

### 1. Systematic Scoping & Client Prerequisite Checklist
Start broad before diving into packet captures:
- **Single user affected?** Focus on that client device, driver, supplicant, and RF interaction with its AP.
- **Many users in one room/area?** Suspect a local AP power/PoE/radio/cable fault.
- **Many areas or one SSID affected?** Suspect WLC WLAN, VLAN, RADIUS, or DHCP configuration.
- **Three Association Prerequisites:** (1) Client is in RF range and **associates** → (2) Client **authenticates** → (3) Client obtains an **IP address (DHCP)**.
- **Minimum Ticket Details:** Client wireless adapter **MAC address** and **physical location** *(remember: the client chooses the AP, not the human standing under the nearest ceiling tile!)*.

---

### 2. WLC Client States, RF Diagnostics & CLI Debugs

| Client State | Meaning | Common Failure Cause |
| :--- | :--- | :--- |
| **`802.1X_REQD`** | Associated; awaiting EAP/RADIUS completion | Wrong cert/credentials, unreachable RADIUS, untrusted server cert |
| **`DHCP_REQD`** | Authenticated; awaiting IPv4 lease | Missing `ip helper-address`, VLAN trunk mismatch, exhausted DHCP pool |
| **`WEBAUTH_REQD`** | IP assigned; captive portal login pending | DNS blocked pre-auth, broken `url-redirect-acl`, missing RADIUS CoA from ISE |
| **`RUN`** | Fully authenticated, IP assigned, forwarding | Upstream firewall/ACL block, asymmetric routing, poor RF SNR |

- **Signal & RF Checks:** Verify client **RSSI** (`>= -67 dBm`), **SNR** (`>= 25 dB`), data rate/MCS, and **Channel Utilization** (co-channel interference or non-Wi-Fi interferers via **CleanAir / Spectrum Expert**).
- **WLC Client & Policy Verification Checklist:**
  - **Connection & Signal Status:** On AireOS (`show client detail <mac>`) or Catalyst 9800 (`show wireless client mac-address <mac> detail`), verify AP association, radio band/channel, RSSI/SNR, and Rx/Tx data rates.
  - **Mobility State:** Confirm `Mobility Role` (`Local`, `Anchor`, or `Foreign`)—a client stuck in `Foreign` without a reachable `Anchor` tunnel fails forwarding.
  - **Wireless Policies & VLAN:** Confirm the assigned **VLAN/Interface**, **QoS profile**, **ACL/FlexConnect ACL**, and **802.1X/WebAuth policy** match the target SSID.
  - **Active Client Testing:** Run an RF **Link Test** (`linktest <mac>` on AireOS or Catalyst 9800 client troubleshooting) to measure packet loss, retries, and bidirectional RSSI/SNR in real time.
- **WLC Debug Tools:**
  - **AireOS:** `debug client <mac>`
  - **Catalyst 9800 (IOS-XE):** **Radioactive Trace** (`debug wireless mac <mac> internal`) pinpoints exact drop stages across association, EAP, 4-Way Handshake, and DHCP.

---

### 3. AP & Infrastructure Troubleshooting Checklist
- **PoE Power Budget:** Insufficient PoE (e.g., **802.3af 15.4 W** instead of **802.3at 30 W** / **802.3bt 60–90 W**) forces modern APs to disable radios, downgrade spatial streams (e.g., `4×4` → `2×2`), or fail boot.
- **CAPWAP Join & Firewall Reachability:** Verify **`UDP 5246/5247`** are permitted end-to-end, AP receives DHCP IP + **Option 43** / DNS response, and RTT is **`< 100 ms`**. Check `show capwap detail` / WLC join logs.
- **Certificates & Time Sync (NTP):** DTLS CAPWAP joins fail immediately if WLC/AP system clocks fall outside **MIC/SSC** X.509 certificate validity windows—always verify **NTP** synchronization on the WLC.
