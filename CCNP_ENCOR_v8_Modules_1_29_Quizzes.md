# CCNP Enterprise: Core Networking (ENCOR v8) — Complete Module Quizzes (Modules 1–29)

> **Source:** [CCNP Enterprise ENCOR v8 Exam Answers – Core Networking](https://itexamanswers.net/ccnp-enterprise-encor-v8-exam-answers-core-networking.html)  
> **Coverage:** 29 Modules | **660 Total Questions** (370 Module Quiz + 290 "Do I Know This Already?" Quiz)  
> **Local Exhibit Images:** 25 unique images saved in `ccnp_encor_v8_quiz_images/` (28 inline references)

## Table of Contents

| Module | Title | Module Quiz | DIKTA Quiz | Total Qs | Exhibits |
| :---: | --- | :---: | :---: | :---: | :---: |
| 1 | [Module 1: Quiz – Packet Forwarding](#module-1-quiz-packet-forwarding) | 12 | 7 | 19 | 0 |
| 2 | [Module 2: Quiz – Spanning Tree Protocol](#module-2-quiz-spanning-tree-protocol) | 13 | 9 | 22 | 1 |
| 3 | [Module 3: Quiz – Advanced Spanning Tree Tuning](#module-3-quiz-advanced-spanning-tree-tuning) | 12 | 6 | 18 | 1 |
| 4 | [Module 4: Quiz – Multiple Spanning Tree Protocol](#module-4-quiz-multiple-spanning-tree-protocol) | 12 | 7 | 19 | 1 |
| 5 | [Module 5: Quiz – VLAN Trunks and EtherChannel Bundles](#module-5-quiz-vlan-trunks-and-etherchannel-bundles) | 15 | 11 | 26 | 3 |
| 6 | [Module 6: Quiz – IP Routing Essentials](#module-6-quiz-ip-routing-essentials) | 12 | 10 | 22 | 0 |
| 7 | [Module 7: Quiz – EIGRP](#module-7-quiz-eigrp) | 12 | 11 | 23 | 2 |
| 8 | [Module 8: Quiz – OSPF](#module-8-quiz-ospf) | 12 | 10 | 22 | 2 |
| 9 | [Module 9: Quiz – Advanced OSPF](#module-9-quiz-advanced-ospf) | 12 | 11 | 23 | 1 |
| 10 | [Module 10: Quiz – OSPFv3](#module-10-quiz-ospfv3) | 13 | 5 | 18 | 3 |
| 11 | [Module 11: Quiz – BGP](#module-11-quiz-bgp) | 12 | 10 | 22 | 4 |
| 12 | [Module 12: Quiz – Advanced BGP](#module-12-quiz-advanced-bgp) | 12 | 10 | 22 | 5 |
| 13 | [Module 13: Quiz – Multicast](#module-13-quiz-multicast) | 21 | 13 | 34 | 3 |
| 14 | [Module 14: Quiz – QoS](#module-14-quiz-qos) | 12 | 13 | 25 | 0 |
| 15 | [Module 15: Quiz – IP Services](#module-15-quiz-ip-services) | 13 | 9 | 22 | 0 |
| 16 | [Module 16: Quiz – Overlay Tunnels](#module-16-quiz-overlay-tunnels) | 12 | 11 | 23 | 1 |
| 17 | [Module 17: Quiz – Wireless Signals and Modulation](#module-17-quiz-wireless-signals-and-modulation) | 12 | 10 | 22 | 1 |
| 18 | [Module 18: Quiz – Wireless Architecture Infrastructure](#module-18-quiz-wireless-architecture-infrastructure) | 12 | 10 | 22 | 0 |
| 19 | [Module 19: Quiz – Understanding Wireless Roaming and Location Services](#module-19-quiz-understanding-wireless-roaming-and-location-services) | 12 | 9 | 21 | 0 |
| 20 | [Module 20: Quiz – Authenticating Wireless Clients](#module-20-quiz-authenticating-wireless-clients) | 12 | 10 | 22 | 0 |
| 21 | [Module 21: Quiz – Troubleshooting Wireless Connectivity](#module-21-quiz-troubleshooting-wireless-connectivity) | 12 | 10 | 22 | 0 |
| 22 | [Module 22: Quiz – Enterprise Network Architecture](#module-22-quiz-enterprise-network-architecture) | 12 | 6 | 18 | 0 |
| 23 | [Module 23: Quiz – Fabric Technologies](#module-23-quiz-fabric-technologies) | 12 | 11 | 23 | 0 |
| 24 | [Module 24: Quiz – Network Assurance](#module-24-quiz-network-assurance) | 12 | 10 | 22 | 0 |
| 25 | [Module 25: Quiz – Secure Network Access Control](#module-25-quiz-secure-network-access-control) | 13 | 10 | 23 | 0 |
| 26 | [Module 26: Quiz- Network Device Access Control and Infrastructure Security](#module-26-quiz--network-device-access-control-and-infrastructure-security) | 12 | 14 | 26 | 0 |
| 27 | [Module 27: Quiz – Virtualization](#module-27-quiz-virtualization) | 15 | 12 | 27 | 0 |
| 28 | [Module 28: Quiz - Foundational Network Programmability Concepts](#module-28-quiz---foundational-network-programmability-concepts) | 14 | 14 | 28 | 0 |
| 29 | [Module 29: Quiz – Introduction to Automation Tools](#module-29-quiz-introduction-to-automation-tools) | 13 | 11 | 24 | 0 |

---

## Module 1: Quiz – Packet Forwarding

*Source: [https://itexamanswers.net/chapter-1-quiz-packet-forwarding-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-1-quiz-packet-forwarding-answers-ccnpv8-encor.html)*

### Module 1 — Quiz

#### Q1. What are two characteristics of a Layer 2 Ethernet switch access port? (Choose two.)

- [x] **Access mode is the default operating mode for a port on a Layer 2 switch.** *(Correct)*
- [x] **An access port is associated with a single VLAN.** *(Correct)*
- [ ] An access port uses 802.1Q frame encapsulation.
- [ ] Access ports require an SVI to be configured on the switch.
- [ ] A native VLAN is configured on each access port.

> **Explanation:** Access mode is the default mode for a port on a Layer 2 switch and an access port is associated with a single VLAN. 802.1Q encapsulation and native VLANs are features of trunk ports, not access ports. Access ports can operate without an SVI configured on a Layer 2 switch.

#### Q2. Which packet forwarding process uses ternary content addressable memory (TCAM)?

- [x] **hardware CEF** *(Correct)*
- [ ] software CEF
- [ ] process switching
- [ ] complex packet forwarding

> **Explanation:** Software CEF and process switching use the router general-purpose CPU for packet switching. Complex packet forwarding is performed by process switching.

#### Q3. What is a feature of a Cisco switch SVI?

- [x] **An SVI is configured by setting it as a VLAN interface.** *(Correct)*
- [ ] An SVI is configured by virtualizing a specified physical switch interface.
- [ ] One SVI is associated with the switch native VLAN by default.
- [ ] An SVI is operational if one of the switch interfaces is associated with any VLAN.

> **Explanation:** A Cisco switch SVI (switch virtual interface) is configured by setting it as a VLAN interface and bringing the interface up. Native VLAN only applies to switch trunk ports, not to SVIs.

#### Q4. Which Cisco router component performs process switching of packets?

- [x] **the general-purpose CPU** *(Correct)*
- [ ] the ASIC
- [ ] the forwarding engine
- [ ] the TCAM

> **Explanation:** The general-purpose CPU within a router is used to perform process switching of packets. ASICs, forwarding engines, and TCAM are switching and forwarding components of hardware CEF.

#### Q5. What is the difference between a routed switch port and a trunk port on a multilayer switch?

- [x] **A routed port is assigned an IP address.** *(Correct)*
- [ ] A routed switch port forwards frames in multiple VLANs.
- [ ] A trunk port forwards Layer 3 packets.
- [ ] A routed port can be connected directly to switch access ports.

> **Explanation:** A routed switch port is assigned an IP address, connected to a routed port on another multilayer switch or a router interface, and is used to forward Layer 3 packets. It is not connected to switch access or trunk ports. Switch trunk ports forward Layer 2 frames across multiple VLANs, not Layer 3 packets.

#### Q6. What would be the source of the entries in the ARP table of a particular IPv4 host?

- [x] **devices that the host has communicated with recently that are on the same IP network segment** *(Correct)*
- [ ] all devices that the host has communicated with recently
- [ ] only an entry for the device that is the next hop to reach a remote network
- [ ] devices that the host has communicated with recently that are on remote IP networks

> **Explanation:** The ARP table of an IPv4 host has entries for devices that the host has communicated with recently that are on the same IP network segment. This includes the device that is the next hop to reach a remote network. Devices that are on remote IP networks do not have entries in the host ARP table.

#### Q7. Which is the correct description of a native VLAN on a Cisco switch?

- [x] **the VLAN that contains any untagged network traffic on a trunk port** *(Correct)*
- [ ] the VLAN that is always used to manage the switch
- [ ] the VLAN that is assigned to the switch SVI by default
- [ ] the VLAN that has a VLAN ID of 0

> **Explanation:** Any VLAN can be used as the switch management VLAN. Switch SVIs can be assigned to any VLAN. Cisco switches do not support a VLAN ID of 0, and the concept of a native (untagged VLAN) only applies to trunk ports and trunk links.

#### Q8. Which router memory component is used by CEF to make packet forwarding decisions?

- [x] **forwarding information base** *(Correct)*
- [ ] routing table
- [ ] label informnation base
- [ ] routing information base

> **Explanation:** Cisco CEF uses the forwarding information base and the adjacency table to make switching and forwarding decisions.

#### Q9. Where does a Cisco switch store the MAC address table entries?

- [x] **CAM** *(Correct)*
- [ ] TCAM
- [ ] adjacency table
- [ ] routing table.

> **Explanation:** CAM (content addressable memory) is high-speed memory that contains the MAC address table used by a Cisco switch to forward Ethernet frames. TCAM, a routing table, and an adjacency table are used in Layer 3 packet switching and forwarding processes.

#### Q10. Which CEF component enables multiple actions to be performed in addition to allowing or dropping traffic?

- [x] **TCAM** *(Correct)*
- [ ] CAM
- [ ] FIB
- [ ] RIB
- [ ] adjacency table

> **Explanation:** Ternary content addressable memory (TCAM) allows for the matching and evaluation of a packet on more than one field. This means in addition to allowing or dropping traffic, tasks such as redirecting a flow to a QoS policer, or specifying a pointer to a different entry in the routing table, are possible.

#### Q11. What is a feature of virtual LANs (VLANs)?

- [x] **Logical segmentation is provided by creating multiple broadcast domains on a single switch.** *(Correct)*
- [ ] A single collision domain is enabled on a switch that is shared between VLANs.
- [ ] Communication between different VLANs on the one switch is enabled by default.
- [ ] Switch port utilization is decreased because each port is only associated with one broadcast domain.

> **Explanation:** Virtual LANs (VLANs) provide a logical segmentation by creating multiple broadcast domains on the same network switch. VLANs provide higher utilization of switch ports because a port could be associated to the necessary broadcast domain, and multiple broadcast domains can reside on the same switch. Network devices in one VLAN cannot communicate with devices in a different VLAN without the implementation of inter-VLAN routing.

#### Q12. What are two characteristics of Layer 2 Ethernet trunk ports? (Choose two.)

- [x] **Trunk ports carry multiple VLANs.** *(Correct)*
- [x] **Trunk ports connect a switch to other switches or to other network devices.** *(Correct)*
- [ ] Trunk ports ensure that broadcast communications are contained within one switch.
- [ ] Trunk ports automatically load balance data traffic between network devices.
- [ ] Trunk ports are only used to connect to network end devices.

> **Explanation:** Trunk ports are used between switches or between a switch and another network device such as a server, firewall, or router. Trunk ports do not contain broadcasts to within one switch, do not only connect end-devices, and do not automatically load balance data traffic between network devices.

### Module 1 — "Do I Know This Already?" Quiz

#### Q1. Forwarding of network traffic from a Layer 2 perspective uses what information?

- [ ] Source IP address
- [ ] Destination IP address
- [ ] Source MAC address
- [x] **Destination MAC address** *(Correct)*
- [ ] Data protocol

> **Explanation:** The switch uses the destination MAC address to identify the port out of which the packet should be forwarded.

#### Q2. What type of network device helps reduce the size of a collision domain?

- [ ] Hub
- [x] **Switch** *(Correct)*
- [ ] Load balancer
- [ ] Router

> **Explanation:** A switch uses the MAC address table to limit the Layer 2 communication between only the two devices communicating with each other.

#### Q3. Forwarding of network traffic from a Layer 3 perspective uses what information?

- [ ] Source IP address
- [x] **Destination IP address** *(Correct)*
- [ ] Source MAC address
- [ ] Destination MAC address
- [ ] Data protocol

> **Explanation:** The destination IP address is used to locate the longest matching route and the outbound interface out which it should be forwarded.

#### Q4. What type of network device helps reduce the size of a broadcast domain?

- [ ] Hub
- [ ] Switch
- [ ] Load balancer
- [x] **Router** *(Correct)*

> **Explanation:** Broadcast domains do not cross Layer 3 boundaries. Splitting a Layer 2 topology into multiple subnets and joining them with a router reduces the size of a broadcast domain.

#### Q5. The _________ can be directly correlated to the MAC address table.

- [ ] Adjacency table
- [x] **CAM** *(Correct)*
- [ ] TCAM
- [ ] Routing table

> **Explanation:** The CAM is high-speed memory that contains the MAC address table.

#### Q6. A ___________ forwarding architecture provides increased port density and forwarding scalability.

- [ ] Centralized
- [ ] Clustered
- [ ] Software
- [x] **Distributed** *(Correct)*

> **Explanation:** A distributed architecture uses dedicated components for building the routing table, adjacency table, and forwarding engines. This allows for the forwarding decisions to be made closer to the packet’s egress and is more scalable.

#### Q7. CEF is composed of which components? (Choose two.)

- [ ] Routing Information Base
- [x] **Forwarding Information Base** *(Correct)*
- [ ] Label Information Base
- [x] **Adjacency table** *(Correct)*
- [ ] MAC address table

> **Explanation:** CEF is composed of the adjacency table and the Forwarding Information Base.

---

## Module 2: Quiz – Spanning Tree Protocol

*Source: [https://itexamanswers.net/chapter-2-quiz-spanning-tree-protocol-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-2-quiz-spanning-tree-protocol-answers-ccnpv8-encor.html)*

### Module 2 — Quiz

#### Q13. What additional information is contained in the 12-bit extended system ID of a BPDU?

- [ ] MAC address
- [x] **VLAN ID** *(Correct)*
- [ ] IP address
- [ ] port ID

> **Explanation:** The BPDU has three fields; the bridge priority, the extended system ID, and the MAC address. The extended system ID contains 12 bits that identify the VLAN ID.

#### Q14. Refer to the exhibit. Which switch will be the root bridge after the election process is complete?

![Module 2 Module Quiz Q14 Exhibit](ccnp_encor_v8_quiz_images/mod02_01_2020-12-17_141434.jpg)

- [ ] S1
- [x] **S2** *(Correct)*
- [ ] S3
- [ ] S4

> **Explanation:** The root bridge is determined by the lowest bridge ID, which consists of the priority value and the MAC address. Because the priority values of all of the switches are identical, the MAC address is used to determine the root bridge. Because S2 has the lowest MAC address, S2 becomes the root bridge.

#### Q15. Which STP port type is permitted to forward traffic, but is not the port closest to the root bridge?

- [ ] root port
- [ ] backup port
- [ ] alternate port
- [x] **designated port** *(Correct)*

> **Explanation:** A designated port is a nonroot port that can still forward traffic. The root port is the port on the switch that has the lowest cost to the root bridge. Alternate and backup ports are types of blocking ports which do not forward traffic.

#### Q16. What is the value used to determine which port on a non-root bridge will become a root port in a STP network?

- [ ] the highest MAC address of all the ports in the switch
- [ ] the lowest MAC address of all the ports in the switch
- [ ] the VTP revision number
- [x] **the path cost** *(Correct)*

> **Explanation:** STP establishes one root port on each non-root bridge. The root port is the lowest-cost path from the non-root bridge to the root bridge, indicating the direction of the best path to the root bridge. This is primarily based on the path cost to the root bridge.

#### Q17. What is the purpose of STP?

- [x] **STP blocks redundant paths to prevent Layer 2 loops.** *(Correct)*
- [ ] It prevents unauthorized users from accessing a wireless network.
- [ ] It is used to automatically create trunk links between two devices.
- [ ] It ensures that only a specific number of devices can be connected to a port.

> **Explanation:** The purpose of the Spanning Tree Protocol (STP) is to break Layer 2 loops in the network so that frames do not loop endlessly.

#### Q18. Which RSTP ports are connected to end devices?

- [ ] trunk ports
- [ ] designated ports
- [ ] root ports
- [x] **edge ports** *(Correct)*

> **Explanation:** Switch ports that connect to host devices are RSTP edge ports and will immediately transition to the forwarding state when the port is enabled.

#### Q19. If no bridge priority is configured in PVST, which criteria is considered when electing the root bridge?

- [ ] lowest IP address
- [x] **lowest MAC address** *(Correct)*
- [ ] highest IP address
- [ ] highest MAC address

> **Explanation:** Only one switch can be the root bridge for a VLAN. The root bridge is the switch with the lowest BID. The BID is determined by priority and the MAC address. If no priority is configured then all switches use the default priority and the election of the root bridge will be based on the lowest MAC address.

#### Q20. In which two port states does a switch learn MAC addresses and process BPDUs in a PVST network? (Choose two.)

- [ ] blocking
- [ ] disabled
- [x] **forwarding** *(Correct)*
- [x] **learning** *(Correct)*
- [ ] listening

> **Explanation:** Switches learn MAC addresses at the learning and forwarding port states. They receive and process BPDUs at the blocking, listening, learning, and forwarding port states.

#### Q21. An administrator is troubleshooting a switch and wants to verify if it is a root bridge. What command can be used to do this?

- [x] **show spanning-tree** *(Correct)*
- [ ] show running-config
- [ ] show startup-config
- [ ] show vlan

> **Explanation:** Of all the commands that are listed, only the correct option, **show spanning-tree**,displays STP root bridge information.

#### Q22. Which port role will be assigned to all active trunk switch ports on the root bridge of a Layer 2 switched domain?

- [ ] root port
- [x] **designated port** *(Correct)*
- [ ] alternate port
- [ ] disabled port

> **Explanation:** All ports on the root bridge are selected as designated ports. Root ports are selected on all nonroot bridges.

#### Q23. During the implementation of Spanning Tree Protocol, all switches are rebooted by the network administrator. What is the first step of the spanning-tree election process?

- [ ] Each switch with a lower root ID than its neighbor will not send BPDUs.
- [x] **All the switches send out BPDUs advertising themselves as the root bridge.** *(Correct)*
- [ ] Each switch determines the best path to forward traffic.
- [ ] Each switch determines what port to block to prevent a loop from occurring.

> **Explanation:** After a Cisco switch boots, it will send out BPDUs containing its individual BID and the root ID for the network. By default, the initial root ID at bootup will be the ID of that individual switch. After a root bridge is elected, port states and paths are chosen.

#### Q24. Which three port states are used by Rapid PVST+? (Choose three.)

- [x] **discarding** *(Correct)*
- [ ] blocking
- [ ] trunking
- [ ] listening
- [x] **learning** *(Correct)*
- [x] **forwarding** *(Correct)*

> **Explanation:** The Rapid PVST+ port states are discarding, learning, and forwarding.

#### Q25. By default, how often does a Cisco switch that is using RSTP send out BPDU frames?

- [x] **every 2 seconds** *(Correct)*
- [ ] every 4 seconds
- [ ] every 5 seconds
- [ ] every 10 seconds

> **Explanation:** By default, a Cisco switch that is running RSTP sends BPDU messages every 2 seconds.

### Module 2 — "Do I Know This Already?" Quiz

#### Q1. How many different BPDU types are there?

- [ ] One
- [x] **Two** *(Correct)*
- [ ] Three
- [ ] Four

> **Explanation:** There are two BPDU types: the configuration BPDU and topology change notification BPDU.

#### Q2. What attributes are used to elect a root bridge?

- [ ] Switch port priority
- [x] **Bridge priority** *(Correct)*
- [ ] Switch serial number
- [ ] Path cost

> **Explanation:** The switch with the lowest bridge priority is elected as the root bridge. In the event of a tie, the bridge MAC address is used to elect a root bridge.

#### Q3. The original 802.1D specification assigns what value to a 1 Gbps interface?

- [ ] 1
- [ ] 2
- [x] **4** *(Correct)*
- [ ] 19

> **Explanation:** The original 802.1D specification set the value of 4 for a 1 Gbps interface.

#### Q4. All of the ports on a root bridge are assigned what role?

- [ ] Root port
- [x] **Designated port** *(Correct)*
- [ ] Superior port
- [ ] Master port

> **Explanation:** All of the ports on a root bridge are assigned the designate port role (forwarding).

#### Q5. Using default settings, how long does a port stay in the listening state?

- [ ] 2 seconds
- [ ] 5 seconds
- [ ] 10 seconds
- [x] **15 seconds** *(Correct)*

> **Explanation:** The default 802.1D specification places a switch port in the listening state for 15 seconds.

#### Q6. Upon receipt of a configuration BPDU with the topology change flag set, how do the downstream switches react?

- [ ] By moving all ports to a blocking state on all switches
- [ ] By flushing out all MAC addresses from the MAC address table
- [ ] By temporarily moving all non-root ports to a listening state
- [x] **By flushing out all old MAC addresses from the MAC address table** *(Correct)*
- [ ] By updating the Topology Change version flag on the local switch database

> **Explanation:** Upon receipt of a TCN BPDU, a switch sets the age for all MAC addresses to 15 seconds. Non-active/older entries are flushed from the MAC address table.

#### Q7. Which of the following is not an RSTP port state?

- [x] **Blocking** *(Correct)*
- [x] **Listening** *(Correct)*
- [ ] Learning
- [ ] Forwarding

> **Explanation:** The blocking and listening states have been combined into the discarding state of RSTP.

#### Q8. True or false: In a large Layer 2 switch topology, the infrastructure must fully converge before any packets can be forwarded.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** STP allows for traffic to flow between switches once a root bridge has been elected and the ports have gone through the appropriate listening and learning stages.

#### Q9. True or false: In a large Layer 2 switch topology that is running RSTP, the infrastructure must fully converge before any packets can be forwarded.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** RSTP allows for traffic to flow between switches that have synchronized with each other, while other parts of the Layer 2 topology converge.

---

## Module 3: Quiz – Advanced Spanning Tree Tuning

*Source: [https://itexamanswers.net/chapter-3-quiz-advanced-spanning-tree-tuning-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-3-quiz-advanced-spanning-tree-tuning-answers-ccnpv8-encor.html)*

### Module 3 — Quiz

#### Q25. An administrator is troubleshooting a switch and wants to verify if it is a root bridge. What command can be used to do this?

- [ ] show spanning-tree
- [ ] show running-config
- [ ] show startup-config
- [ ] show vlan

> **Explanation:** Of all the commands that are listed, only the correct option, show spanning-tree,displays STP root bridge information.

#### Q26. Which two concepts relate to a switch port that is intended to have only end devices attached and intended never to be used to connect to another switch? (Choose two.)

- [ ] bridge ID
- [x] **adge port** *(Correct)*
- [ ] extended system ID
- [x] **PortFast** *(Correct)*
- [ ] PVST+

> **Explanation:** The RSTP edge port concept corresponds to the PVST+ PortFast feature. An edge port connects to an end station and assumes that the switch port does not connect to another switch. RSTP edge ports should immediately transition to the forwarding state, thereby skipping the time-consuming 802.1D listening and learning port states. PVST+ is the default spanning-tree configuration for a Cisco Catalyst switch. The bridge ID (BID) is used to determine the root bridge on a network and includes the bridge priority, the extended system ID, and the MAC address.

#### Q27. Which spanning-tree enhancement prevents the spanning-tree topology from changing by blocking a port that receives a superior BPDU?

- [ ] BDPU filter
- [ ] BPDU guard
- [x] **root guard** *(Correct)*
- [ ] PortFast

> **Explanation:** Root guard prevents the placement of the root bridge from changing by blocking any port that receives a superior BPDU. A superior BPDU is one with a higher root bridge ID than the currently selected root bridge has.

#### Q28. After the election of the root bridge has been completed, how will switches find the best paths to the root bridge?

- [ ] Each switch will analyze the sum of the hops to reach the root and use the path with the fewest hops.
- [ ] Each switch will analyze the BID of all neighbors to reach the root and use the path through the lowest BID neighbors.
- [ ] Each switch will analyze the port states of all neighbors and use the designated ports to forward traffic to the root.
- [x] **Each switch will analyze the sum of all port costs to reach the root and use the path with the lowest cost.** *(Correct)*

> **Explanation:** After the election of a root bridge has occurred, each switch will have to determine the best path to the root bridge from its location. The path is determined by summing the individual port costs along the path from each switch port to the root bridge.

#### Q29. On what switch ports should PortFast be enabled to enhance STP stability?

- [x] **all end-user ports** *(Correct)*
- [ ] only ports that attach to a neighboring switch
- [ ] all trunk ports that are not root ports
- [ ] only ports that are elected as designated ports

> **Explanation:** PortFast will immediately bring an interface configured as an access or trunk port to the forwarding state from a blocking state, bypassing the listening and learning states. If configured on a trunk link, immediately transitioning to the forwarding state could lead to the formation of Layer 2 loops.

#### Q30. Which Cisco switch feature ensures that configured switch edge ports do not cause Layer 2 loops if a port is mistakenly connected to another switch?

- [x] **BPDU guard** *(Correct)*
- [ ] extended system ID
- [ ] PortFast
- [ ] PVST+

> **Explanation:** If switch access ports are configured as edge ports using PortFast, BPDUs should never be received on those ports. Cisco switches support a feature called BPDU guard. When it is enabled, BPDU guard will put an edge port in an error-disabled state if a BPDU is received by the port. This will prevent a Layer 2 loop occurring. PVST+ is an implementation of the Spanning Tree Protocol. The extended system ID is a mechanism of including VLAN ID information in the bridge ID (BID) for each VLAN.

#### Q31. What can be implemented to help mitigate the threat of a rogue switch becoming the root bridge in an STP domain?

- [x] **root guard** *(Correct)*
- [ ] loop guard
- [ ] BPDU guard
- [ ] Source Guard

> **Explanation:** There are several recommended STP stability mechanisms to help mitigate STP manipulation attacks:
>
> - **PortFast** - Used to immediately bring an interface configured as an access or trunk port to the forwarding state from a blocking state. Applied to all end-user ports.
> - **BPDU guard** - Immediately error-disables a port that receives a BPDU. Applied to all end-user ports.
> - **Root guard** - Prevents a switch from becoming the root switch. Applied to all ports where root switch should not be located.
> - **Loop guard** - Detects unidirectional links to prevent alternate or root ports from becoming designated ports. Applied to all ports that are or can become non-designated.

#### Q32. What determines which switch becomes the STP root bridge for a given VLAN?

- [x] **the lowest bridge ID** *(Correct)*
- [ ] the highest priority
- [ ] the highest MAC address
- [ ] the lowest IP address

> **Explanation:** STP uses a root bridge as a central point for all spanning tree calculations. To select a root bridge, STP conducts an election process. All switches in the broadcast domain participate in the election process. The switch with the lowest bridge ID, or BID, is elected as the root bridge. The BID is made up of a priority value, an extended system ID, and the MAC address of the switch.

#### Q33. What security benefit is gained from enabling BPDU guard on PortFast enabled interfaces?

- [x] **preventing rogue switches from being added to the network** *(Correct)*
- [ ] protecting against Layer 2 loops
- [ ] enforcing the placement of root bridges
- [ ] preventing buffer overflow attacks

> **Explanation:** BPDU guard immediately error-disables a port that receives a BPDU. This prevents rogue switches from being added to the network. BPDU guard should only be applied to all end-user ports.

#### Q34. Which statement is a characteristic of the STP network diameter?

- [x] **STP diameters are restricted by convergence times.** *(Correct)*
- [ ] Layer 2 root elections should be optimized by adjusting BPDU timers to match network diameter.
- [ ] Using lower bandwidth connections between switches will allow STP to have a larger network diameter.
- [ ] Portfast can be used to increase the allowable switched network diameter because it disables the forward delay and maximum age timers.

> **Explanation:** The optional **diameter** keyword in the `spanning-tree vlan vlan-id root {primary | secondary} [diameter diameter]` command allows for tuning of the STP convergence (and should reference the maximum number of Layer 2 hops a switch can be from the root bridge) and also modifies the timers.

#### Q35. **35.** **Refer to the exhibit. All edge ports are configured with the spanning-tree portfast command. Host1 is recently connected to port Fa0/1 on switch SW1. Which statement is true about the status of port Fa0/1?**

![Module 3 Module Quiz Q35 Exhibit](ccnp_encor_v8_quiz_images/mod03_01_2020-12-17_144530.jpg)

- [ ] The port will transition into the blocking state.
- [x] **The port will transition immediately into the forwarding state.** *(Correct)*
- [ ] The port will transition into the blocking state and then immediately into the forwarding state.
- [ ] The port will transition into the blocking state and immediately transition through the listening and learning states.

> **Explanation:** When the portfast feature is enabled on a specific access port with the `spanning-tree portfast` command, the port bypasses the earlier 802.1D STP states (learning and listening) and forwards traffic immediately.

#### Q36. On what switch ports should BPDU guard be enabled to enhance STP stability?

- [x] **all PortFast-enabled ports** *(Correct)*
- [ ] only ports that attach to a neighboring switch
- [ ] all trunk ports that are not root ports
- [ ] only ports that are elected as designated ports

> **Explanation:** End-user ports should connect only to end-user devices and not to other switches. To prevent a switch from being added to the network on an end-user port, BPDU guard will immediately put the port into the error disabled state if a BPDU is received on that port. However, if PortFast is not configured on an end-user port, BPDU guard is not activated on that port.

### Module 3 — "Do I Know This Already?" Quiz

#### Q1. A switch’s STP priority can be configured in increments of ______.

- [ ] 1
- [ ] 256
- [ ] 2048
- [x] **4096** *(Correct)*

> **Explanation:** A switch’s STP priority increments in values of 4096. The priority is actually added to the VLAN number as part of the advertisement. The VLAN identifier is 12 bits, which is a decimal value of 4096.

#### Q2. True or false: The advertised path cost includes the advertising link’s port cost as part of the configuration BPDU advertisement.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** The advertising path cost includes the calculate path cost but does not include the path cost of the interface from which the BPDU is being advertised.

#### Q3. True or false: The switch port with the lower STP port priority is more preferred.

- [x] **True** *(Correct)*
- [ ] False

> **Explanation:** As part of the STP algorithm, when two links exist between two switches, on the upstream switch, the port with the lower port priority is preferred.

#### Q4. What happens to a switch port when a BPDU is received on it when BPDU guard is enabled on that port?

- [ ] A message syslog is generated, and the BPDU is filtered.
- [ ] A syslog message is not generated, and the BPDU is filtered.
- [ ] A syslog message is generated, and the port is sent back to a listening state.
- [x] **A syslog message is generated, and the port is shut down.** *(Correct)*

> **Explanation:** BPDU guard generates a syslog message and shuts down an access port upon receipt of a BPDU.

#### Q5. Enabling root guard on a switch port does what?

- [ ] Upon receipt of an inferior BPDU, the port is shut down.
- [x] **Upon receipt of a superior BPDU, the port is shut down.** *(Correct)*
- [ ] Upon receipt of an inferior BPDU, the BPDU is filtered.
- [ ] When the root port is shut down, only authorized designated ports can become root ports.

> **Explanation:** Root guard ensures that the designated port does not transition into a root port by shutting down the port upon receipt of a superior BPDU.

#### Q6. UDLD solves the problem of ______.

- [ ] time for Layer 2 convergence
- [x] **a cable sending traffic in only one direction** *(Correct)*
- [ ] corrupt BPDU packets
- [ ] flapping network links

> **Explanation:** Unidirectional Link Detection (UDLD) solves the problem when a cable malfunctions and transmits data in only one direction.

---

## Module 4: Quiz – Multiple Spanning Tree Protocol

*Source: [https://itexamanswers.net/chapter-4-quiz-multiple-spanning-tree-protocol-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-4-quiz-multiple-spanning-tree-protocol-answers-ccnpv8-encor.html)*

### Module 4 — Quiz

#### Q37. Assuming that all switches in a network have the default bridge priority for each MST instance, what effect does the command `spanning-tree mst 10 root primary` have when entered on a single switch?

- [ ] sets the bridge priority on the switch to 24586 for MST instance 10
- [x] **sets the bridge priority on the switch to 24576 for MST instance 10** *(Correct)*
- [ ] sets the bridge priority on the switch to 28672 for MST instance 10
- [ ] sets the bridge priority on the switch to 24582 for MST instance 10

> **Explanation:** In MST configuration, an MST instance priority can be defined in one of two methods:
>
> - **spanning-tree mst** *instance-number* **priority** *priority*, where the priority is a value between 0 and 61,440, in increments of 4096
> - **spanning-tree mst** *instance-number* **root** {**primary** | **secondary**}[**diameter** *diameter*], where the primary keyword sets the priority to 24,576, and the secondary keyword sets the priority to 28,672

#### Q38. Which number is assigned to the internal spanning tree MST instance?

- [x] **0** *(Correct)*
- [ ] 1
- [ ] 15
- [ ] 16

> **Explanation:** MST uses a special STP instance called the internal spanning tree (IST), which is always the first instance, instance 0.

#### Q39. A network administrator is configuring MST on switch SW1 to change VLANs mapping to instances. Under which configuration mode should the administrator enter the `instance instance-number vlan vlan-id` command?

- [ ] SW1#
- [ ] SW1(config)#
- [ ] SW1(config-if)#
- [x] **SW1(config-mst)#** *(Correct)*

> **Explanation:** To map VLANs to an MST instance, the MST configuration submode must be entered with the command `spanning-tree mst configuration`. The prompt is changed to SW1(config-mst)#. VLANs are assigned to a different MST instance with the command `instance instance-number vlan vlan-id`.

#### Q40. How many MST instances are supported by Cisco switches by default?

- [ ] 8
- [x] **16** *(Correct)*
- [ ] 32
- [ ] 64

> **Explanation:** Cisco supports up to 16 MST instances by default. These MST instances are numbered 0 to 15.

#### Q41. Which term is used to describe a grouping of MST switches with the same high-level configuration?

- [x] **region** *(Correct)*
- [ ] domain
- [ ] instance
- [ ] container

> **Explanation:** A grouping of MST switches with the same high-level configuration is known as an MST region.

#### Q42. What is a parameter that must match for all switches in the same MST region?

- [ ] IOS version
- [x] **region name** *(Correct)*
- [ ] switch model
- [ ] bridge priority

> **Explanation:** The MST region name must match for all switches in the same MST region. This parameter can be adjusted through the MST configuration.

#### Q43. What are two misconfigurations within an MST region that might introduce port blocking unintentionally? (Choose two.)

- [x] **trunk link pruning** *(Correct)*
- [x] **VLAN assignment to the IST** *(Correct)*
- [ ] too many VLANs assigned to an instance
- [ ] misconfigured region name across the MST region
- [ ] misconfigured revision number across the MST region

> **Explanation:** VLAN assignment to the IST and trunk link pruning are two common misconfigurations within the MST region. A misconfigured region name or misconfigured revision number will cause the failure in forming the MST region.

#### Q44. Refer to the exhibit. A network administrator issues the `show spanning-tree mst configuration` command to verify the MST configuration. How many VLANs are assigned to IST?

![Module 4 Module Quiz Q44 Exhibit](ccnp_encor_v8_quiz_images/mod04_01_2020-12-17_150501.jpg)

- [x] **4071** *(Correct)*
- [ ] 4072
- [ ] 4073
- [ ] 4094

> **Explanation:** By default, all VLANs are assigned to IST before VLANs are assigned to other instances. In the configuration shown, IST contains all VLANs except for the 23 VLANs assigned to instances 1 and 2, which is 4071 VLANs.

#### Q45. What is a solution to mitigate the MST misconfiguration caused by improper trunk link pruning?

- [ ] Allow the VLANs associated with the IST on all trunk links.
- [ ] Move the affected VLAN to an MSTI instance other than the IST.
- [ ] Ensure that the MST region name is consistent across MST regions.
- [x] **Ensure that only VLANs in the same MSTI for a trunk link are pruned.** *(Correct)*

> **Explanation:** An effective approach to mitigate the MST misconfiguration caused by improper trunk link pruning is to only prune all the VLANs in the same MSTI for a trunk link.

#### Q46. Which two scenarios are examples of MST region boundaries? (Choose two.)

- [ ] a port connected to a server
- [ ] a port connected to a trunk link
- [ ] a port connected to a workstation
- [x] **a port connected to another switch that runs RSTP** *(Correct)*
- [x] **a port connected to another switch in a different MST region** *(Correct)*

> **Explanation:** An MST region boundary is any port that connects to a switch that is in a different MST region or that connects to 802.1D (original STP) or 802.1W (RSTP) BPDUs.

#### Q47. What is a solution to mitigate the MST misconfiguration that contains improper VLAN assignment to the IST?

- [ ] Move all active VLANs to the IST.
- [x] **Allow the VLANs associated with the IST on all trunk links.** *(Correct)*
- [ ] Ensure that the MST region name is consistent across MST regions.
- [ ] Ensure that only VLANs in the same MSTI for a trunk link are pruned.

> **Explanation:** Two solutions to mitigate the MST misconfiguration caused by improper VLAN assignment to the IST are as follows:
>
> - Move affected VLANs to an MSTI other than the IST.
> - Allow the VLANs associated with the IST on all trunk links.

#### Q48. What is the default MST region name on Cisco switches?

- [ ] cisco
- [ ] region
- [ ] mst_region
- [x] **an empty string** *(Correct)*

> **Explanation:** MST regions are recognized by switches that share a common name. By default, a region name is an empty string.

### Module 4 — "Do I Know This Already?" Quiz

#### Q1. Which of the following issues does MST solve? (Choose two.)

- [x] **Enables traffic load balancing for specific VLANs** *(Correct)*
- [x] **Reduces the CPU and memory resources needed for environments with large numbers of VLANs** *(Correct)*
- [ ] Overcomes MAC address table scaling limitations for environments with large numbers of devices
- [ ] Detects issues with cabling that transmits data in one direction
- [ ] Prevents unauthorized switches from attaching to the Layer 2 domain

> **Explanation:** MST enables traffic load balancing for specific VLANs through assignment of VLANs to specific instances that might have different topologies. MST also reduces the amount of CPU and memory processing as multiple VLANs are associated with an MST instance.

#### Q2. With MST, VLANs are directly associated with ______.

- [ ] areas
- [ ] regions
- [x] **instances** *(Correct)*
- [ ] switches

> **Explanation:** VLANs are associated with MST instances, and an instance defines the Layer 2 forwarding topology for the VLANs that are associated to it.

#### Q3. What do CST and 802.1D have in common?

- [x] **They support only one topology.** *(Correct)*
- [ ] They support multiple topologies.
- [ ] They allow for load balancing of traffic across different VLANs.
- [ ] They provide switch authentication so that inter-switch connectivity can occur.

> **Explanation:** The original 802.1D specification accounted for one topology for all the VLANs, and Common Spanning Tree (CST) uses one topology for building a loop-free topology.

#### Q4. True or false: The MST root bridge advertises the VLAN-to-instance mappings to all other MST switches.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** MST uses an internal spanning tree (IST) to advertise itself and other MST instances for building the topology. The local switch configuration associates VLANs to the MST instances.

#### Q5. True or false: The MST configuration version is locally significant.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** The MST configuration is relevant to the entire MST region and should be the same for all switches in the region.

#### Q6. True or false: The MST topology can be tuned for root bridge placement, just like PVST+ and RSTP.

- [x] **True** *(Correct)*
- [ ] False

> **Explanation:** The MST topology can be tuned by setting priority, port cost, and port priority for each MST instance.

#### Q7. MST regions can interact with PVST+/RSTP in which of the following ways? (Choose two.)

- [x] **The MST region is the root bridge for all VLANs.** *(Correct)*
- [ ] The MST region is the root bridge for some VLANs.
- [x] **The PVST+/RSTP topology is the root bridge for all VLANs.** *(Correct)*
- [ ] The PVST+/RSTP topology is the root bridge for some VLANs.

> **Explanation:** MST can interact with PVST+/RSTP environments by acting as a root bridge for all VLANs or ensuring that the PVST+/RSTP environment is the root bridge for all VLANs. MST cannot be a root bridge for some VLANs and then let the PVST+/RSTP environment be the root bridge for other VLANs.

---

## Module 5: Quiz – VLAN Trunks and EtherChannel Bundles

*Source: [https://itexamanswers.net/chapter-5-quiz-vlan-trunks-and-etherchannel-bundles-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-5-quiz-vlan-trunks-and-etherchannel-bundles-answers-ccnpv8-encor.html)*

### Module 5 — Quiz

#### Q49. What protocol or technology manages trunk negotiations between switches?

- [x] **DTP** *(Correct)*
- [ ] STP
- [ ] EtherChannel
- [ ] VTP

> **Explanation:** **Dynamic Trunking Protocol (DTP)** is a Cisco proprietary protocol specifically designed to automatically **manage trunk negotiation** between neighboring switches. It operates on a point-to-point basis to determine whether a link should become a trunk or remain as an access port, thereby simplifying and speeding up the network configuration process.

#### Q50. Refer to the exhibit. An administrator tried to implement an EtherChannel between two switches by grouping the six physical ports as shown. However, the administrator was not successful. What is the reason for that?

![Module 5 Module Quiz Q50 Exhibit](ccnp_encor_v8_quiz_images/mod05_01_2020-12-17_183455.jpg)

- [ ] An EtherChannel link can only be created between Layer 3 switches.
- [x] **An EtherChannel link can only be formed by grouping interfaces of the same type.** *(Correct)*
- [ ] An EtherChannel link can only be implemented on Gigabit Ethernet interfaces.
- [ ] An EtherChannel link can only be implemented on Fast Ethernet interfaces.

> **Explanation:** Fast Ethernet and Gigabit Ethernet interfaces cannot be combined into a single EtherChannel interface. The interfaces must all be of the same type. EtherChannel links can be configured on Layer 2 and Layer 3 switches.

#### Q51. What is the effect of entering the switchport mode trunk and switchport nonegotiate interface configuration commands on a Cisco Catalyst 2960 switch that is connected to a switch that does not support DTP?

- [ ] It will cause the port to generate DTP frames.
- [ ] It will cause the port to become an access port.
- [x] **It will cause the interface to become a trunk but not generate DTP frames.** *(Correct)*
- [ ] It will set the port as dynamic desirable.

> **Explanation:** When a non-Cisco device that does not support DTP is connected to a Cisco device that supports DTP, the commands `switchport mode trunk` and `switchport nonegotiate` have to be entered on the respective interfaces in order to create the trunk between the two connected devices. Scaling networks: 3.2.3

#### Q52. Which feature could be used in a network design to increase the bandwidth by combining multiple physical links into a single logical link?

- [ ] VLANs
- [ ] trunk sports
- [ ] subinterfaces
- [x] **EtherChannel** *(Correct)*

> **Explanation:** VLANs create several groups of users which use a single physical link. Trunk ports are single physical links. Subinterfaces allow one physical link to be used to create several logical links. EtherChannel provides the ability to combine multiple physical links into a single logical link.

#### Q53. A network administrator is planning to add a new switch to the network. What should the network administrator do to ensure the new switch exchanges VTP information with the other switches in the VTP domain?

- [x] **Configure the correct VTP domain name and password on the new switch.** *(Correct)*
- [ ] Associate all ports of the new switch to a VLAN that is not VLAN 1.
- [ ] Configure the VLANs on the new switch.
- [ ] Configure all ports on the new switch to access mode.

> **Explanation:** In order to exchange VTP information, the new switch must be configured with the same VTP domain name and password as the other switches in the network.

#### Q54. Which statement describes a characteristic of EtherChannel?

- [ ] It can combine up to a maximum of 4 physical links.
- [ ] It can bundle mixed types of 100Mb/s and 1Gb/s Ethernet links.
- [ ] It consists of multiple parallel links between a switch and a router.
- [x] **It is made by combining multiple physical links that are seen as one link between two switches.** *(Correct)*

> **Explanation:** An EtherChannel is formed by combining multiple (same type) Ethernet physical links so they are seen and configured as one logical link. It provides an aggregated link between two switches. Currently each EtherChannel can consist of up to eight compatibly configured Ethernet ports.

#### Q55. Refer to the exhibit. Which switching technology would allow data to be transmitted over each access layer switch link and prevent the port from being blocked by spanning-tree because of the redundant link?

![Module 5 Module Quiz Q55 Exhibit](ccnp_encor_v8_quiz_images/mod05_02_2020-12-17_184311.jpg)

- [x] **EtherChannel** *(Correct)*
- [ ] HSRP
- [ ] PortFast
- [ ] trunking

> **Explanation:** PortFast is used to reduce the amount of time that a port spends going through the spanning-tree algorithm, so that devices can start sending data sooner. Trunking can be implemented in conjunction with EtherChannel, but trunking alone does not aggregate switch links. HSRP is used to load-balance traffic across two different connections to Layer 3 devices for default gateway redundancy. HSRP does not aggregate links at either Layer 2 or Layer 3 as EtherChannel does.

#### Q56. Which technology is an open protocol standard that allows switches to automatically bundle physical ports into a single logical link?

- [ ] Multilink PPP
- [ ] DTP
- [x] **LACP** *(Correct)*
- [ ] PAgP

> **Explanation:** LACP, or Link Aggregation Control Protocol, is defined by IEEE 802.3ad and is an open standard protocol. LACP allows switches to automatically bundle switch ports into a single logical link to increase bandwidth. PAgP, or Port Aggregation Protocol, performs a similar function, but it is a Cisco proprietary protocol. DTP is Dynamic Trunking Protocol and is used to automatically and dynamically build trunks between switches. Multilink PPP is used to load-balance PPP traffic across multiple serial interfaces.

#### Q57. When EtherChannel is configured, which mode will force an interface into a port channel without exchanging aggregation protocol packets?

- [ ] active
- [ ] auto
- [x] **on** *(Correct)*
- [ ] desirable

> **Explanation:** For both LACP and PAgP, the "on" mode will force an interface into an EtherChannel without exchanging protocol packets.

#### Q58. Which three parameters must match, on the ports of two switches, for a PAgP Etherchannel to be created? (Choose three.)

- [x] **speed** *(Correct)*
- [x] **duplex** *(Correct)*
- [ ] PAgP mode
- [ ] Port ID
- [ ] MAC address
- [x] **VLAN information** *(Correct)*

> **Explanation:** PAgP will automatically create EtherChannel links between two switches but the connecting ports must have the same speed, duplex, and VLAN information. The PAgP mode must be compatible but not necessarily equal. The port ID and the MAC addresses do not have to match.

#### Q59. In which link aggregation mode does an interface initiate EtherChannel negotiation by sending LACP packets?

- [ ] desirable
- [x] **active** *(Correct)*
- [ ] on
- [ ] auto

> **Explanation:** LACP has three configurable modes: on, active, and passive. Only the active mode places a port into an active negotiating state. Auto and desirable are PAgP modes and not LACP modes.

#### Q60. Refer to the exhibit. Which switching technology would allow each access layer switch link to be aggregated to provide more bandwidth between each Layer 2 switch and the Layer 3 switch?

![Module 5 Module Quiz Q60 Exhibit](ccnp_encor_v8_quiz_images/mod05_02_2020-12-17_184311.jpg)

- [ ] HSRP
- [ ] PortFast
- [ ] trunking
- [x] **EtherChannel** *(Correct)*

> **Explanation:** PortFast is used to reduce the amount of time that a port spends going through the spanning-tree algorithm, so that devices can start sending data sooner. Trunking can be implemented in conjunction with EtherChannel, but trunking alone does not aggregate switch links. HSRP is used to load-balance traffic across two different connections to Layer 3 devices for default gateway redundancy. HSRP does not aggregate links at either Layer 2 or Layer 3 as EtherChannel does.

#### Q61. As the network administrator you have been asked to implement EtherChannel on the corporate network. What does this configuration consist of?

- [ ] providing redundant links that dynamically block or forward traffic
- [x] **grouping multiple physical ports to increase bandwidth between two switches** *(Correct)*
- [ ] grouping two devices to share a virtual IP address
- [ ] providing redundant devices to allow traffic to flow in the event of device failure

> **Explanation:** EtherChannel is utilized on a network to increase speed capabilities by grouping multiple physical ports into one or more logical EtherChannel links between two switches. STP is used to provide redundant links that dynamically block or forward traffic between switches. FHRPs are used to group physical devices to provide traffic flow in the event of failure.

#### Q62. A network administrator is configuring an EtherChannel trunk link to add additional allowed VLANs to pass the link. Which statement describes the process of this change?

- [x] **The change should be made on the port channel interface at both sides.** *(Correct)*
- [ ] The change should be made on each physical interface of the EtherChannel.
- [ ] The change only needs to be made on one side of the EtherChannel link, because it will automatically propagate to the other side.
- [ ] The change can be made on the port channel interface at one side and the change will be negotiated to the other side.

> **Explanation:** If a configuration change needs to be made after an EtherChannel is established, the change should be made in port channel interface configuration mode. After the port channel interface is configured, any configuration that is applied to the port channel interface also affects individual interfaces. However, configurations that are applied to the individual interfaces do not affect the port channel interface. Also, an EtherChannel trunk link is established if the parameter (in this case, allowed range of VLANs) matches.

#### Q63. Which two events will cause the VTP revision number on a VTP server to change? (Choose two.)

- [x] **adding VLANs** *(Correct)*
- [ ] rebooting the switch
- [x] **changing the VTP domain name** *(Correct)*
- [ ] changing the switch to a VTP client
- [ ] changing interface VLAN designations

> **Explanation:** Changing the VTP domain name always resets the VTP revision number to 0. This is an important step in adding switches to an existing VTP domain no matter what VTP mode the switch uses.

### Module 5 — "Do I Know This Already?" Quiz

#### Q1. Which of the following is not a switch role for VTP?

- [ ] Client
- [ ] Server
- [x] **Proxy** *(Correct)*
- [ ] Transparent
- [ ] Off

> **Explanation:** A switch can operate with the VTP roles client, server, transparent, and off.

#### Q2. True or false: The VTP summary advertisement includes the VLANs that were recently added, deleted, or modified.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** The VTP summary includes the VTP version, domain, configuration revision, and time stamp.

#### Q3. True or false: There can be only one switch in a VTP domain that has the server role.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** There can be multiple VTP servers in a VTP domain. They process updates from other VTP servers just as with a client.

#### Q4. Which of the following is a common disastrous VTP problem with moving a switch from one location to another?

- [ ] The domain certificate must be deleted and re-installed on the VTP server.
- [x] **The moved switch sends an update to the VTP server and deletes VLANs.** *(Correct)*
- [ ] The moved switch interrupts the VTP.
- [ ] The moved switch causes an STP forwarding loop.

> **Explanation:** If the switch has a higher revision number than the current VTP domain, when a VLAN is deleted, it can send an update to the VTP server and remove that VLAN from all switches in the VTP domain.

#### Q5. True or false: If two switches are connected and configured with the command switchport mode dynamic auto, the switches will establish a trunk link.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Dynamic auto requires the other side to initiate a request in order for a trunk link to form.

#### Q6. The command ________ prevents DTP from communicating and agreeing upon a link being a trunk port.

- [ ] switchport dtp disable
- [ ] switchport disable dtp
- [x] **switchport nonegotiate** *(Correct)*
- [ ] no switchport mode trunk handshake
- [ ] server

> **Explanation:** The command **switchport nonegotiate** disables DTP on a port.

#### Q7. True or false: PAgP is an industry standard dynamic link aggregation protocol.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** PAgP is a Cisco proprietary link bundling protocol.

#### Q8. An EtherChannel bundle allows for link aggregation for which types of ports? (Choose all that apply.)

- [x] **Access** *(Correct)*
- [x] **Trunk** *(Correct)*
- [x] **Routed** *(Correct)*
- [ ] Loopback

> **Explanation:** An EtherChannel bundle allows for a virtual port channel that acts as a Layer 2 (access or trunk) or Layer 3 routed interface.

#### Q9. What are the benefits of using an EtherChannel? (Choose two.)

- [x] **Increased bandwidth between devices** *(Correct)*
- [x] **Reduction of topology changes/convergence** *(Correct)*
- [ ] Smaller configuration
- [ ] Per-packet load balancing

> **Explanation:** An EtherChannel bundle provides increased bandwidth between devices and does not generate a topology change with the addition/removal of member links.

#### Q10. One switch has EtherChannel configured as auto. What options on the other switch can be configured to establish an EtherChannel bundle?

- [ ] Auto
- [ ] Active
- [x] **Desirable** *(Correct)*
- [ ] Passive

> **Explanation:** If one device is configured with PAgP auto, the other device must be configured with desirable to form an EtherChannel bundle.

#### Q11. True or false: LACP and PAgP allow you to set the maximum number of member links in an EtherChannel bundle.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Only LACP allows you to set the maximum number of member links in an EtherChannel bundle.

---

## Module 6: Quiz – IP Routing Essentials

*Source: [https://itexamanswers.net/chapter-6-quiz-ip-routing-essentials-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-6-quiz-ip-routing-essentials-answers-ccnpv8-encor.html)*

### Module 6 — Quiz

#### Q1. Consider the following command:

```
ip route 192.168.10.0 255.255.255.0 10.10.10.2 5
```

**What does the 5 at the end of the command signify?**

- [ ] metric
- [ ] exit interface
- [x] **administrative distance** *(Correct)*
- [ ] maximum number of hops to the 192.168.10.0/24 network

> **Explanation:** The 5 at the end of the command signifies administrative distance. This value is added to floating static routes or routes that only appear in the routing table when the preferred route has gone down. The 5 at the end of the command signifies administrative distance configured for the static route. This value indicates that the floating static route will appear in the routing table when the preferred route (with an administrative distance less than 5) is down.

#### Q2. What type of static route is created when the next-hop IP address and exit interface are specified?

- [ ] recursive static route
- [ ] directly connected static route
- [x] **fully specified static route** *(Correct)*
- [ ] floating static route

> **Explanation:** A fully specified static route has the next-hop IP address and exit interface specified. A recursive static route has only the next-hop IP address specified. A directly attached static route has only the router exit interface specified. A floating static route has a higher metric than the dynamic routes and serves as a backup route.

#### Q3. Which two parameters are used by EIGRP as metrics to select the best path to reach a network? (Choose two.)

- [ ] hop count
- [x] **bandwidth** *(Correct)*
- [ ] jitter
- [ ] resiliency
- [x] **delay** *(Correct)*
- [ ] confidentiality

> **Explanation:** EIGRP uses bandwidth, delay, load, and reliability as metrics for selecting the best path to reach a network.

#### Q4. Which type of static route typically uses the *distance* parameter in the ip route global configuration command?

- [ ] summary static route
- [ ] default static route
- [x] **floating static route** *(Correct)*
- [ ] standard static route

> **Explanation:** Because a floating static route is not designed to be used as a primary route, its configuration requires a higher administrative distance than the usual default value of 1. When set higher than the administrative distance for the current routing protocol, the distance parameter allows the route to be used only when the primary route fails. All other forms of static routes have specific uses as primary routes.

#### Q5. What is the purpose of a routing protocol?

- [ ] It is used to build and maintain ARP tables.
- [ ] It provides a method for segmenting and reassembling data packets.
- [ ] It allows an administrator to devise an addressing scheme for the network.
- [x] **It allows a router to share information about known networks with other routers.** *(Correct)*
- [ ] It provides a procedure for encoding and decoding data into bits for packet forwarding.

> **Explanation:** Routing protocols allow routers to exchange routing information about known networks.

#### Q6. Which type of routing protocol uses LSAs and TLVs to support extended features?

- [x] **link-state** *(Correct)*
- [ ] hybrid
- [ ] distance vector
- [ ] path vector

> **Explanation:** Link-state routing protocols include capabilities such as LSAs for OSPF and TLVs (type/length/value) for IS-IS that allow them to support extended features.

#### Q7. Which dynamic routing protocol was developed to interconnect different Internet service providers?

- [x] **BGP** *(Correct)*
- [ ] EIGRP
- [ ] OSPF
- [ ] RIP

> **Explanation:** BGP is a protocol developed to interconnect different levels of ISPs as well as ISPs and some of their larger private clients.

#### Q8. Which BGP attribute is used by BGP to ensure a loop-free topology on the Internet?

- [ ] Next_hop
- [x] **As_path** *(Correct)*
- [ ] local preference
- [ ] Atomic aggregate
- [ ] Origin

> **Explanation:** The AS_Path attribute is used by BGP to avoid routing loops by keeping a record of each AS that a routing advertisement traverses.

#### Q9. What is the default administrative distance for OSPF?

- [ ] 90
- [ ] 100
- [x] **110** *(Correct)*
- [ ] 115
- [ ] 120

> **Explanation:** The default administrative distance for OSPF is 110.

#### Q10. Which route description best defines a floating static route?

- [ ] a route with a metric equal to the metric of a corresponding dynamic route
- [ ] a route with a metric less than the metric of a corresponding dynamic route
- [ ] a route with a metric greater than the metric of a corresponding dynamic route
- [ ] a route with an administrative distance less than the administrative distance of a corresponding dynamic route
- [x] **a route with an administrative distance greater than the administrative distance of a corresponding dynamic route** *(Correct)*

> **Explanation:** A floating static route must be configured with an administrative distance that is greater than the administrative distance of the dynamic routing protocol advertising the route.

#### Q11. Which static path would be the primary default path out of the network?

- [ ] ip route 0.0.0.0 0.0.0.0 12.1.20.2 70
- [ ] ip route 0.0.0.0 0.0.0.0 19.68.6.1 60
- [ ] ip route 0.0.0.0 0.0.0.0 22.16.20.2 50
- [x] **ip route 0.0.0.0 0.0.0.0 22.68.6.1 40** *(Correct)*

> **Explanation:** A floating static route is a static route that includes an administrative distance value at the end of the command. The lower the administrative distance, the more trusted the route. In this case the command `ip route 0.0.0.0 0.0.0.0 22.68.6.1 40` creates a static route with an administrative distance of 40.

#### Q12. Which technology creates segmentation between network interfaces, IP addresses, and routing tables?

- [x] **virtual routing and forwarding** *(Correct)*
- [ ] virtual LANs
- [ ] multiprotocol label switching
- [ ] virtual router redundancy protocol

> **Explanation:** Virtual routing and forwarding, or VRF, is a technology that creates several separate virtual routers on a single physical router. Each of the virtual routers acts as an independent and separate router so that their paths are isolated from each other.

### Module 6 — "Do I Know This Already?" Quiz

#### Q1. Which of the following routing protocols is classified as an EGP?

- [ ] RIP
- [ ] EIGRP
- [ ] OSPF
- [ ] IS-IS
- [x] **BGP** *(Correct)*

> **Explanation:** BGP is the only Exterior Gateway Protocol listed here.

#### Q2. Which of the following routing protocols are classified as IGPs? (Choose all that apply.)

- [x] **RIP** *(Correct)*
- [x] **EIGRP** *(Correct)*
- [x] **OSPF** *(Correct)*
- [x] **IS-IS** *(Correct)*
- [ ] BGP

> **Explanation:** RIP, EIGRP, OSPF, and IS-IS are all classified as Interior Gateway Protocols.

#### Q3. A path vector routing protocol finds the best loop-free path by using ______.

- [ ] hop count
- [ ] bandwidth
- [ ] delay
- [ ] interface cost
- [x] **path attributes** *(Correct)*

> **Explanation:** BGP is a path vector routing protocol that selects the best path based on path attributes such as MED, local preference, and AS_PATH length.

#### Q4. A distance vector routing protocol finds the best loop-free path by using ______.

- [x] **hop count** *(Correct)*
- [ ] bandwidth
- [ ] delay
- [ ] interface cost
- [ ] path attributes

> **Explanation:** Distance vector protocols, such as RIP, only use hop count to select the best path.

#### Q5. A link-state routing protocol finds the best loop free path by using ______.

- [ ] hop count
- [ ] bandwidth
- [ ] delay
- [ ] interface cost
- [x] **path attributes** *(Correct)*

> **Explanation:** Link-state routing protocols use the interface cost as the metric for Shortest Path First (SPF) calculations.

#### Q6. A router uses _________ as the first criterion for forwarding packets.

- [ ] path metric
- [ ] administrative distance
- [x] **longest match** *(Correct)*
- [ ] hop count

> **Explanation:** The Cisco CEF sorts all network prefixes from shortest match to longest match for programming of the FIB. The path with the longest match is more explicit than a generic path.

#### Q7. A router uses _________ as the second criterion for forwarding packets.

- [ ] path metric
- [x] **administrative distance** *(Correct)*
- [ ] longest match
- [ ] hop count

> **Explanation:** When two different routing protocols attempt to install the same route into the RIB, the route with the lowest AD is installed into the RIB.

#### Q8. The ability to install multiple paths from the same routing protocol with the same path metric into the RIB is known as ______.

- [ ] per-packet load balancing
- [ ] round-robin load balancing
- [x] **equal-cost multipathing** *(Correct)*
- [ ] parallel link forwarding

> **Explanation:** Equal-cost multipath is the installation of multiple paths (that are deemed the best path) into the RIB when they come from the same routing protocol.

#### Q9. Which static route should be used to avoid unintentional forwarding paths with an Ethernet link failure?

- [ ] A directly attached static route
- [ ] A recursive static route
- [x] **A fully specified static route** *(Correct)*
- [ ] A static null route

> **Explanation:** Ethernet links should not use a directly attached static route, and a link failure could result in the resolution of the next-hop IP address resolving to an unintentional link. The fully specified static route ensures that the next hop is resolvable using only the specified interface.

#### Q10. Virtual routing and forwarding (VRF) is useful with _____ addresses.

- [ ] MAC
- [ ] IPv4
- [ ] IPv6
- [x] **IPv4 and IPv6** *(Correct)*

> **Explanation:** VRFs support multiprotocol (IPv4 and IPv6) addressing.

---

## Module 7: Quiz – EIGRP

*Source: [https://itexamanswers.net/chapter-7-quiz-eigrp-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-7-quiz-eigrp-answers-ccnpv8-encor.html)*

### Module 7 — Quiz

#### Q13. Which table is used by EIGRP to store all routes that are learned from EIGRP neighbors?

- [ ] the routing table
- [ ] the neighbor table
- [x] **the topology table** *(Correct)*
- [ ] the adjacency table

> **Explanation:** EIGRP routers maintain a topology table that includes entries for every destination that the router learns from directly connected EIGRP neighbors.

#### Q14. Which multicast address does an EIGRP-enabled router use to send query packets?

- [x] **224.0.0.10** *(Correct)*
- [ ] 224.0.0.9
- [ ] 224.0.0.12
- [ ] 224.0.0.5

> **Explanation:** 224.0.0.10 is the reserved IPv4 multicast address that is used by EIGRP.

#### Q15. Which three metric weights are set to zero by default when costs in EIGRP are being calculated? (Choose three.)

- [ ] k1
- [x] **k2** *(Correct)*
- [ ] k3
- [x] **k4** *(Correct)*
- [x] **k5** *(Correct)*
- [ ] k6

> **Explanation:** By default, k1 and k3 are set to one and k2, k4, and k5 are set to zero during cost calculation by the EIGRP process. There is no k6 value.

#### Q16. Where should EIGRP summarization be applied?

- [ ] on the router interface that connects to the internet
- [ ] on the area border router
- [ ] on any interface where end-user devices attach
- [x] **on any router interface participating in the EIGRP process** *(Correct)*

> **Explanation:** In summarizing routes within EIGRP, the command is applied to an interface. Summarization reduces the routing table and the time for convergence.

#### Q17. When are EIGRP update packets sent?

- [x] **only when necessary** *(Correct)*
- [ ] when learned routes age out
- [ ] every 5 seconds via multicast
- [ ] every 30 seconds via broadcast

> **Explanation:** EIGRP does not send update packets periodically. It only sends them when necessary. Route entries in EIGRP routing table do not age out.

#### Q18. How is bandwidth to a destination network calculated by EIGRP?

- [x] **the lowest configured bandwidth of any interface along the route** *(Correct)*
- [ ] the sum of the configured bandwidths of all interfaces along the path
- [ ] the highest configured bandwidth of any interface along the path
- [ ] the bandwidth of the ingress interface of the last hop router

> **Explanation:** By default, EIGRP uses bandwidth and delay to calculate a metric to a destination network. The bandwidth calculation is made by using the lowest configured bandwidth of any interface along the route.

#### Q19. Refer to the exhibit. What does the value 2816 represent in the output display?

![Module 7 Module Quiz Q19 Exhibit](ccnp_encor_v8_quiz_images/mod07_01_2020-12-17_230409.jpg)

- [ ] feasible distance
- [ ] shortest distance
- [x] **reported distance** *(Correct)*
- [ ] administrative distance

> **Explanation:** The value 2816 in (2170112/**2816**) is the "reported distance," the metric of the neighbor router (192.168.1.6) to reach the destination network. The value 2170112 is the feasible metric cost to reach the destination network.

#### Q20. Which algorithm does the EIGRP routing protocol use?

- [ ] Bellman-Ford
- [ ] RSA
- [ ] Dijkstra
- [x] **DUAL** *(Correct)*

> **Explanation:** Routing protocol algorithms include Bellman-Ford used with RIP, Dijkstra used with OSPF, and DUAL used with EIGRP. Rivest-Shamir-Adleman (RSA) is an algorithm used with encryption.

#### Q21. Which two factors does an EIGRP router use to determine that a route to a remote network meets the feasible condition and is therefore loop-free? (Choose two.)

- [ ] the successor route on a neighbor router
- [ ] the feasible successor route on the remote router
- [x] **the reported distance on a neighbor router** *(Correct)*
- [ ] the administrative distance on the remote router
- [x] **the feasible distance on the local router** *(Correct)*

> **Explanation:** The EIGRP feasible condition (FC) is met when the reported distance (RD) on a neighbor router to a network is less than the local router feasible distance (FD) to the same destination network.

#### Q22. When will a router that is running EIGRP put a destination network in the active state?

- [ ] when the EIGRP domain is converged
- [ ] when there is outgoing traffic toward the destination network
- [ ] when there is an EIGRP message from the successor of the destination network
- [x] **when the connection to the successor of the destination network fails and there is no feasible successor available** *(Correct)*

> **Explanation:** If the connection to the successor of a network is lost and there is no feasible successor in the topology database, DUAL will put the network into the active state and actively query the neighbors for a new successor. In a normal circumstance when the network is reachable and traffic is normal, the network will be put in the passive mode.

#### Q23. Refer to the exhibit. R2 has two possible paths to the 192.168.10.4 network. What would make the alternate route meet the feasibility condition?

![Module 7 Module Quiz Q23 Exhibit](ccnp_encor_v8_quiz_images/mod07_02_2020-12-17_230541.jpg)

- [x] **a reported distance less than 3523840** *(Correct)*
- [ ] a reported distance greater than 41024000
- [ ] a feasible distance greater than 41024000
- [ ] an administrative distance less than 170

> **Explanation:** To meet the feasibility condition, the reported distance (RD) to a network must be less than the current feasible distance to the same destination network. In this example the current feasible distance is 3523840. This means that to be a feasible successor, a route would need a reported distance less than 3523840.

#### Q24. What is a characteristic of manual route summarization?

- [ ] requires high bandwidth utilization for the routing updates
- [x] **reduces total number of routes in routing tables** *(Correct)*
- [ ] cannot include supernet routes
- [ ] has to be configured globally on the router

> **Explanation:** Manual route summarization reduces the total number of routes in routing tables. It also requires less bandwidth utilization for the routing updates because a single route can be sent instead of multiple individual routes. It can include supernet routes and is configured on a specified EIGRP interface.

### Module 7 — "Do I Know This Already?" Quiz

#### Q1. EIGRP uses the protocol number _______ to identify its packets.

- [ ] 87
- [x] **88** *(Correct)*
- [ ] 89
- [ ] 90

> **Explanation:** EIGRP uses protocol number 88.

#### Q2. EIGRP uses _______ packet types for inter-router communication.

- [ ] three
- [ ] four
- [x] **five** *(Correct)*
- [ ] six
- [ ] seven

> **Explanation:** EIGRP uses the hello, request, reply, update, and query packet types.

#### Q3. What is an EIGRP successor?

- [x] **The next-hop router for the path with the lowest path metric for a destination prefix** *(Correct)*
- [ ] The path with the lowest metric for a destination prefix
- [ ] The router selected to maintain the EIGRP adjacencies for a broadcast network
- [ ] A route that satisfies the feasibility condition where the reported distance is less than the feasible distance

> **Explanation:** An EIGRP successor is the next-hop router for the successor route (which is the loop-free route with the lowest path metric).

#### Q4. Which of the following attributes does the EIGRP topology table contain? (Choose all that apply.)

- [x] **destination network prefix** *(Correct)*
- [x] **hop count** *(Correct)*
- [x] **total path delay** *(Correct)*
- [ ] maximum path bandwidth
- [x] **list of EIGRP neighbors** *(Correct)*

> **Explanation:** The EIGRP topology table contains the destination network prefix, path attributes (hop count, minimum path bandwidth, and total path delay), and a list of nearby EIGRP neighbors.

#### Q5. Which of the following destination addresses does EIGRP use when feasible? (Choose two.)

- [ ] IP address 224.0.0.9
- [x] **IP address 224.0.0.10** *(Correct)*
- [ ] IP address 224.0.0.8
- [x] **MAC address 01:00:5E:00:00:0A** *(Correct)*
- [ ] MAC address 0C:15:C0:00:00:01

> **Explanation:** EIGRP uses the multicast IP address 224.0.0.10 or MAC address 01:005E:00:00:0A when feasible.

#### Q6. Which value can be modified on a router to manipulate the path taken by EIGRP but avoid having impacts on other routing protocols, such as OSPF?

- [ ] interface bandwidth
- [ ] interface MTU
- [x] **interface delay** *(Correct)*
- [ ] interface priority

> **Explanation:** The interface delay can be modified to change the EIGRP path calculations without modifying the path calculation of OSPF.

#### Q7. EIGRP uses a reference bandwidth of ________ with the default metrics.

- [ ] 100 Mbps
- [ ] 1 Gbps
- [x] **10 Gbps** *(Correct)*
- [ ] 40 Gbps

> **Explanation:** EIGRP uses a reference bandwidth of 10 Gbps with the default metrics.

#### Q8. The default EIGRP hello timer for a high-speed interfaces is ______.

- [ ] 1 second
- [x] **5 seconds** *(Correct)*
- [ ] 10 seconds
- [ ] 20 seconds
- [ ] 30 seconds
- [ ] 60 seconds

> **Explanation:** EIGRP uses a default hello timer of 5 seconds for high-speed interfaces.

#### Q9. When a path has been identified using EIGRP and in a stable fashion, the route is considered ______.

- [x] **passive** *(Correct)*
- [ ] dead
- [ ] active
- [ ] alive

> **Explanation:** EIGRP considers stable paths to be passive.

#### Q10. How does an EIGRP router indicate that a path computation is required for a specific route?

- [ ] EIGRP sends out an EIGRP update packet with the topology change notification flag set.
- [ ] EIGRP sends out an EIGRP update packet with a metric value of zero.
- [x] **EIGRP sends out an EIGRP query with the delay set to infinity.** *(Correct)*
- [ ] EIGRP sends a route withdrawal, notifying other neighbors to remove the route from the topology table.

> **Explanation:** EIGRP sends out a query packet with the delay set to infinity to indicate that a route has gone active.

#### Q11. True or false: EIGRP summarization occurs for network prefixes as it crosses all network interfaces.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Summarization of prefixes occurs as traffic is advertised out an interface with summarization configured.

---

## Module 8: Quiz – OSPF

*Source: [https://itexamanswers.net/chapter-8-quiz-ospf-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-8-quiz-ospf-answers-ccnpv8-encor.html)*

### Module 8 — Quiz

#### Q1. What are two characteristics of OSPF areas? (Choose two.)

- [x] **Area 0 is called the backbone area.** *(Correct)*
- [ ] All OSPF networks require the use of multiple areas.
- [ ] OSPF areas create a three-layer hierarchical design.
- [x] **All OSPF areas must be directly connected to Area 0.** *(Correct)*
- [ ] Single area OSPF networks must be configured in Area 1.
- [ ] Each OSPF area must be configured with a loopback interface.

> **Explanation:** OSPF is designed with a hierarchical architecture using the concept of areas. An area is a collection of connected networks and is identified with the `network` command. Area 0 is a special area known as the backbone. All other areas must connect to Area 0.

#### Q2. Which statement is true about OSPF DR and BDR elections?

- [ ] A new DR/BDR election occurs each time a new OSPF neighbor is added.
- [x] **The router with the highest OSPF priority setting wins the election for DR.** *(Correct)*
- [ ] The default priority value for a router connected to a multiaccess network is 0.
- [ ] The router with the highest MAC address is elected as the DR when the default priority values are used.

> **Explanation:** The default OSPF priority is value 1 but can be configured from 1 to 255. The router with the highest priority will win the OSPF DR election.

#### Q3. Which OSPF network type requires the election of a DR/BDR?

- [x] **broadcast** *(Correct)*
- [ ] point-to-point
- [ ] point-to-multipoint
- [ ] point-to-multipoint nonbroadcast

> **Explanation:** OSPF routers elect a DR and a BDR on mutliaccess broadcast networks.

#### Q4. Which two Layer 2 multicast addresses are used for Layer 2 frames carrying OSPF messages? (Choose two.)

- [x] **01:00:5E:00:00:06** *(Correct)*
- [x] **01:00:5E:00:00:05** *(Correct)*
- [ ] 01:00:5E:00:00:0A
- [ ] 01:00:5E:00:00:02
- [ ] 01:00:5E:00:00:0F

> **Explanation:** 01:00:5E:00:00:05 is the multicast MAC address used to reach all OSPF routers and 01:00:5E:00:00:06 is the multicast MAC address used to reach OSPF DRs.

#### Q5. Which OSPF neighbor state indicates that bidirectional communication has been established prior to LSDB synchronization?

- [ ] Init
- [x] **2-Way** *(Correct)*
- [ ] Loading
- [ ] Full

> **Explanation:** When an OSPF interface has received Hello packets from another OSPF router, it transitions to the 2-Way state. LSDB synchronization does not begin until after the 2-Way state.

#### Q6. A router with two LAN interfaces, two WAN interfaces, and one configured loopback interface is operating with OSPF as its routing protocol. What does the router OSPF process use to assign the router ID?

- [ ] the IP address of the interface that is configured with priority 0
- [ ] the OSPF area ID that is configured on the interface with the highest IP address
- [x] **the loopback interface IP address** *(Correct)*
- [ ] the highest IP address on the LAN interfaces
- [ ] the highest IP address that is configured on the WAN interfaces

> **Explanation:** OSPF requires a unique router ID on each router. The router ID can be configured manually with the # `router-id` command. If this command is not issued, then the OSPF process will use the highest IPv4 address on an active interface as the router ID, with preference give to loopback interfaces.

#### Q7. Which IP protocol number is reserved for OSPF by the IANA?

- [ ] 6
- [ ] 88
- [x] **89** *(Correct)*
- [ ] 112

> **Explanation:** IP protocol numbers are found in the the Protocol field of the IPv4 header and the Next Header field of the IPv6 header. The protocol number for OSPF is 89

#### Q8. Refer to the exhibit. R1 is configured properly for a single area OSPF, and R2 has been recently installed in the network. Which set of commands is required to configure a single area OSPF for the networks that are connected to R2?

![Module 8 Module Quiz Q8 Exhibit](ccnp_encor_v8_quiz_images/mod08_01_2020-12-18_083043.jpg)

- [x] **R2(config)# router ospf 1** *(Correct)*
  **R2(config-router)# network 192.168.2.0 0.0.0.255 area 0**
  **R2(config-router)# network 10.1.1.0 0.0.0.3 area 0**
- [ ] R2(config)# router ospf 1
  R2(config-router)# network 192.168.2.0 0.0.0.255 area 0
  R2(config)# router ospf 2
  R2(config-router)# network 10.1.1.0 0.0.0.3 area 0
- [ ] R2(config)# router ospf 1
  R2(config-router)# network 192.168.2.0 0.0.0.255 area 0
  R2(config-router)# network 10.1.1.0 0.0.0.3 area 1
- [ ] R2(config)# router ospf 1
  R2(config-router)# network 192.168.2.0 0.0.0.255 area 0
  R2(config-router)# network 10.0.0.0 0.0.0.3 area 1

> **Explanation:** To configure R2 for OSPF in area 0 first enable OSPF with the `router ospf 1` command. Then apply OSPF to the serial and LAN interfaces with the `network 192.168.2.0 0.0.0.255 area 0` and `network 10.1.1.0 0.0.0.3 area 0` commands.

#### Q9. A network administrator is implementing OSPF in a portion of the network and must ensure that only specific routes are advertised via OSPF. Which network statement would configure the OSPF process for networks 192.168.4.0, 192.168.5.0, 192.168.6.0, and 192.168.7.0, now located in the backbone area, and inject them into the OSPF domain?

- [x] **r1(config-router)# network 192.168.4.0 0.0.3.255 area 0** *(Correct)*
- [ ] r1(config-router)# network 192.168.4.0 0.0.3.255 area 1
- [ ] r1(config-router)# network 192.168.4.0 0.0.15.255 area 1
- [ ] r1(config-router)# network 192.168.0.0 0.0.3.255 area 0
- [ ] r1(config-router)# network 192.168.0.0 0.0.15.255 area 1
- [ ] r1(config-router)# network 192.168.4.0 0.0.15.255 area 0

> **Explanation:** The `network 192.168.4.0 0.0.3.255 area 0` command has the correct network and wildcard mask combination to capture the four networks and activate the associated interfaces for area 0.

#### Q10. How does OSPF exchange routing updates when the `passive-interface` command is applied?

- [ ] OSPF forms neighbor adjacencies on that interface.
- [ ] The OSPF interface enters an active state.
- [ ] OSPF stops sending routing updates out that interface.
- [ ] OSPF only receives routing updates on that interface.
- [x] **OSPF neither sends nor receives routing updates through that interface.** *(Correct)*

> **Explanation:** When the passive-interface command is applied, the interface does not send out any OSPF hello messages nor will it process any received OSPF packets.

#### Q11. Refer to the exhibit. An administrator has entered the commands shown on R1. However, the default route is not propagating to other OSPF routers. What configuration would likely correct this problem?

![Module 8 Module Quiz Q11 Exhibit](ccnp_encor_v8_quiz_images/mod08_02_2020-12-18_083100.jpg)

- [ ] Change the administrative distance on the static route to less than that of OSPF.
- [x] **Issue the `default-information originate` command.** *(Correct)*
- [ ] Issue the `redistribute static` command.
- [ ] Use the `network` command to put network 0.0.0.0/0 into area 0.

> **Explanation:** The default-information originate command is used to propagate a default route to OSPF neighbors.

#### Q12. What is the OSPF link cost of a Gigabit Ethernet interface if the reference bandwidth is configured as 10000 Mbps?

- [ ] 1
- [x] **10** *(Correct)*
- [ ] 100
- [ ] 1000

> **Explanation:** The formula for calculating cost is Cost = Reference Bandwidth in Mbps/Interface Bandwidth in Mbps. So Cost = 10000/1000 or 10.

### Module 8 — "Do I Know This Already?" Quiz

#### Q1. OSPF uses the protocol number ___________ for its inter-router communication.

- [ ] 87
- [ ] 88
- [x] **89** *(Correct)*
- [ ] 90

> **Explanation:** OSPF uses protocol number 89.

#### Q2. OSPF uses ___________ packet types for inter-router communication.

- [ ] three
- [ ] four
- [x] **five** *(Correct)*
- [ ] six
- [ ] seven

> **Explanation:** OSPFv2 use five packet types for communication: hello, database description, link state request, link state update, and link state acknowledgment.

#### Q3. What destination addresses does OSPF use, when feasible? (Choose two.)

- [x] **IP address 224.0.0.5** *(Correct)*
- [ ] IP address 224.0.0.10
- [ ] IP address 224.0.0.8
- [x] **MAC address 01:00:5E:00:00:05** *(Correct)*
- [ ] MAC address 01:00:5E:00:00:0A

> **Explanation:** OSPF uses the multicast IP address 224.0.0.5 or the MAC address 01:00:5e:00:00:05 for the AllSPFRouters group.

#### Q4. True or false: OSPF is only enabled on a router interface by using the command network *ip-address wildcard-mask* area *area-id* under the OSPF router process.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** OSPF can also be enabled with the interface parameter command **ip ospf** *process-id* **area** *area-id*.

#### Q5. True or false: The OSPF process ID must match for routers to establish a neighbor adjacency.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** The OSPF process ID is locally significant and is not required to match for neighbor adjacency.

#### Q6. True or false: A default route advertised with the command default informationoriginate in OSPF will always appear as an OSPF inter-area route.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** An OSPF advertised default route always appears as an external route.

#### Q7. True or false: The router with the highest IP address is the designated router when using a serial point-to-point link.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Serial point-to-point links are automatically set as an OSPF point-to-point network type, which does not have a designated router.

#### Q8. OSPF automatically assigns a link cost to an interface based on a reference bandwidth of ___________.

- [x] **100 Mbps** *(Correct)*
- [ ] 1 Gbps
- [ ] 10 Gbps
- [ ] 40 Gbps

> **Explanation:** IOS XE uses a reference bandwidth of 100 Mbps for dynamic metric assignment to an interface.

#### Q9. What command is configured to prevent a router from becoming the designated router for a network segment?

- [x] **The interface command ip ospf priority 0** *(Correct)*
- [ ] The interface command ip ospf priority 255
- [ ] The command dr-disable interface-id under the OSPF process
- [ ] The command passive interface interface-id under the OSPF process
- [ ] The command dr-priority interface-id 255 under the OSPF process

> **Explanation:** Setting the interface priority to 0 removes the interface from the DR election process.

#### Q10. What is the advertised network for the loopback interface with IP address 10.123.4.1/30?

- [ ] 10.123.4.1/24
- [ ] 10.123.4.0/30
- [x] **10.123.4.1/32** *(Correct)*
- [ ] 10.123.4.0/24

> **Explanation:** The loopback address is classified as an OSPF loopback interface type, which is always advertised as a /32 address, regardless of the subnet mask.

---

## Module 9: Quiz – Advanced OSPF

*Source: [https://itexamanswers.net/chapter-9-quiz-advanced-ospf-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-9-quiz-advanced-ospf-answers-ccnpv8-encor.html)*

### Module 9 — Quiz

#### Q13. What are two effects of using multiple OSPF areas? (Choose two.)

- [ ] prevention of a flood of queries
- [x] **reduction in the size of the LSDB** *(Correct)*
- [ ] reduction in the size of the neighbor table
- [x] **limits on the propagation of type 1 and 2 LSAs** *(Correct)*
- [ ] decrease in the number of DR and BDR elections

> **Explanation:** AS OSPF areas grow in size, the size of the LSDB grows and the number of type 1 and type 2 LSAs increases. Breaking an OSPF domain into multiple areas reduces the size of the LSDB and the number type 1 and 2 LSAs in each area.

#### Q14. Where can interarea route summarization be performed in an OSPF network?

- [ ] ASBR
- [ ] DR
- [x] **ABR** *(Correct)*
- [ ] any router

#### Q15. Refer to the exhibit. What is indicated by the O IA in the router output?

![Module 9 Module Quiz Q15 Exhibit](ccnp_encor_v8_quiz_images/mod09_01_2020-12-18_084339.jpg)

- [ ] The route was manually configured.
- [ ] The route was learned from within the area.
- [ ] The route was learned from outside the internetwork.
- [x] **The route was learned from another area.** *(Correct)*

> **Explanation:** The O IA in the routing table indicates that those routes were learned from other areas. The O indicates OSPF, and the IA indicates interarea routes that were received as summary LSAs.

#### Q16. Which statement describes the creation of LSAs by ABRs in the discontinuous network situation?

- [x] **Type 3 LSAs received from Area 0 are created for nonbackbone areas.** *(Correct)*
- [ ] Type 1 LSAs received from nonbackbone areas are forwarded into the backbone area.
- [ ] Type 3 LSAs received from a nonbackbone area are created in other nonbackbone areas.
- [ ] Type 1 LSAs received by the ABR are forwarded into other nonbackbone areas.

> **Explanation:** There are three fundamental rules that ABRs use for creating type 3 LSAs:
>
> - Type 1 LSAs received from an area create type 3 LSAs into the backbone area and nonbackbone areas.
> - Type 3 LSAs received from Area 0 are created for the nonbackbone area.
> - Type 3 LSAs received from a nonbackbone area only insert into the LSDB for the source area. ABRs do not create a type 3 LSA for the other areas (including a segmented Area 0).

#### Q17. What is the default maximum number of equal-cost paths supported by OSPF?

- [ ] 2
- [x] **4** *(Correct)*
- [ ] 8
- [ ] 16

> **Explanation:** By default OSPF supports up to four equal cost paths. The number of equal cost paths can be modified with the maximum-paths command.

#### Q18. When does an OSPF router become an ABR?

- [x] **when the router has interfaces in different areas** *(Correct)*
- [ ] when the router is configured as an ABR by the network administrator
- [ ] when the router has the highest router ID
- [ ] when the router has an OSPF priority of 0

> **Explanation:** When a router has interfaces connected to different areas, it becomes an ABR without requiring extra configuration. The router ID and priority values determine DR/BDR status.

#### Q19. Which method can be used to prevent type 3 LSAs on the backbone from being regenerated into a nonbackbone area?

- [x] **distribute list** *(Correct)*
- [ ] prefix list
- [ ] interarea summarization
- [ ] intra-area summarization

> **Explanation:** A distribute list configured on an ABR is applied before the type 3 LSA regeneration process and it can prevent the type 3 LSA from being regenerated into a nonbackbone area.

#### Q20. Which two networks are part of the summary route 192.168.32.0/22? (Choose two.)

- [ ] 192.168.31.0/24
- [x] **192.168.33.0/24** *(Correct)*
- [ ] 192.168.37.0/24
- [x] **192.168.35.0/24** *(Correct)*
- [ ] 192.168.36.0/24
- [ ] 192.168.38.0/24

> **Explanation:** The summary route 192.168.32.0/22 would include networks 192.168.32.0/24, 192.168.33.0/24, 192.168.34.0/24, and 192.168.35.0/24.

#### Q21. Which three LSA types build the SPF tree for intra-area and interarea routes? (Choose three).

- [x] **type 1** *(Correct)*
- [x] **type 2** *(Correct)*
- [x] **type 3** *(Correct)*
- [ ] type 4
- [ ] type 5
- [ ] type 7

> **Explanation:** Type 1, 2, and 3 LSAs build the SPF tree. Type 1 LSAs are advertised by every OSPF router and advertise router links. Type 2 LSAs are advertised by DRs and identify all routes attached to a network segment. Type 3 LSAs are sent by ABRs and advertise network prefixes from nonoriginating areas.

#### Q22. What type of OSPF LSA is originated by ASBR routers to advertise external routes?

- [ ] type 1
- [ ] type 2
- [ ] type 3
- [x] **type 5** *(Correct)*

> **Explanation:** OSPF has many different LSA types.
>
> - type 1 - contains a list of directly connected interfaces
> - type 2 - only exists for multiaccess networks and includes DR router ID
> - type 3 - used by ABRs to advertise networks from other areas
> - type 4 - generated by ABRs to identify an ASBR and provides a route to it
> - type 5 - originated by ASBRs to advertise external routes

#### Q23. What period of time must elapse before an LSA is purged from the local LSBD if not updated with a new LSA?

- [ ] 900 seconds
- [x] **1800 seconds** *(Correct)*
- [ ] 3600 seconds
- [ ] 7200 seconds

> **Explanation:** If not updated with a new LSA, LSAs in the local LSDB will age out at 3600 seconds and be purged from the LSDB.

#### Q24. What feature can be configured to filter routes as they are crossing an OSPF ABR?

- [x] **prefix list** *(Correct)*
- [ ] summarization
- [ ] distribute list
- [ ] route map

> **Explanation:** A prefix list configured on an ABR can be used to filter routes as advertised into or out of an area.

### Module 9 — "Do I Know This Already?" Quiz

#### Q1. True or false: A router with an interface associated with Area 1 and Area 2 will be able to inject routes learned from one area into another area.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** A router needs to have an interface in Area 0 so that it can be an ABR.

#### Q2. True or false: A member router contains a complete copy of the LSDBs for every area in the routing domain.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** An OSPF router only contains copies of the LSDBs for the areas it participates in.

#### Q3. How many OSPF link-state announcement (LSA) types are used for routing traditional IPv4 packets?

- [ ] Two
- [ ] Three
- [ ] Five
- [x] **Six** *(Correct)*
- [ ] Seven

> **Explanation:** OSPF uses six OSPF LSA types for routing IPv4 packets (Types 1, 2, 3, 4, 5, and 7). Additional LSAs exist for IPv6 and MPLS.

#### Q4. What is the LSA age field in the LSDB used for?

- [ ] For version control—to ensure that the most recent LSA is present
- [ ] To age out old LSAs by removing an LSA when its age reaches zero
- [ ] For troubleshooting—to identify exactly when the LSA was advertised
- [x] **To age out old LSAs by removing an LSA when it reaches 3600 seconds** *(Correct)*

> **Explanation:** LSAs are deemed invalid when they reach 3600 seconds and are purged from the LSDB.

#### Q5. Which LSA type exists in all OSPF areas?

- [ ] Network
- [ ] Summary
- [x] **Router** *(Correct)*
- [ ] AS external

> **Explanation:** A router LSA (type 1) is associated with each OSPF-enabled interface.

#### Q6. True or false: When an ABR receives a network LSA, the ABR forwards the network LSA to the other connected areas.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Network LSAs (type 2) are not advertised outside the originating area. They are used with router LSAs (type 1) to build the summary LSA (type 3).

#### Q7. When a type 3 LSA is received in a nonbackbone area, what does the ABR do?

- [ ] Discards the type 3 LSA and does not process it
- [x] **Installs the type 3 LSA for only the area where it was received** *(Correct)*
- [ ] Advertises the type 3 LSA to the backbone area and displays an error
- [ ] Advertises the type 3 LSA to the backbone area

> **Explanation:** Type 3 LSAs received from a nonbackbone area only insert into the LSDB for the source area. ABRs do not create type 3 LSAs for the other areas.

#### Q8. True or false: OSPF uses the shortest total path metric to identify the best path for every internal OSPF route (intra-area and interarea).

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** OSPF prefers intra-area routes over interarea routes as the first logic check. In the event that both paths use the same type, the total path metric is used.

#### Q9. True or false: Breaking a large OSPF topology into smaller OSPF areas can be considered a form of summarization.

- [x] **True** *(Correct)*
- [ ] False

> **Explanation:** While the number of network prefixes might remain the same, the numbers of type 1 and type 2 LSAs are reduced.

#### Q10. How is the process of summarizing routes on an OSPF router accomplished?

- [ ] By using the interface configuration command summary-address network prefix-length
- [ ] By using the OSPF process configuration command summary-address network prefix-length
- [x] **By using the OSPF process configuration command area area-id range network subnet-mask** *(Correct)*
- [ ] By using the interface configuration command area area-id summary-address network subnet-mask

> **Explanation:** OSPF summarization occurs at the area level and is configured under the OSPF process.

#### Q11. OSPF supports filtering of routes using which of the following techniques? (Choose two.)

- [x] **Summarization, using the no-advertise option** *(Correct)*
- [ ] LSA filtering, which prevents type 1 LSAs from being advertised through a member router
- [x] **Area filtering, which prevents type 1 LSAs from being generated into a type 3 LSA** *(Correct)*
- [ ] Injection of an OSPF discard route on the router that filtering should apply

> **Explanation:** LSA filtering occurs on the ABR and can occur with summarization (using the no-advertise keyword) or with area filtering (preventing the Type 3 LSAs from entering into the new area).

---

## Module 10: Quiz – OSPFv3

*Source: [https://itexamanswers.net/chapter-10-quiz-ospfv3-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-10-quiz-ospfv3-answers-ccnpv8-encor.html)*

### Module 10 — Quiz

#### Q25. Which statement describes a difference or similarity between OSPFv2 and OSPFv3?

- [ ] OSPFv2 requires the DR/BDR election to occur on multiaccess networks only, whereas OSPv3 requires DR/BDR elections for all network types.
- [ ] Both OSPFv2 and OSPFv3 use the router configuration `network` command to advertise networks.
- [x] **Both OSPFv2 and OSPFv3 use multicast destination addresses for link-state packets.** *(Correct)*
- [ ] OSPFv2 uses a 32 bit router ID and OSPFv3 uses a 128 bit router ID.

> **Explanation:** OSPFv2 uses the router configuration network command to advertise networks. OSPFv3 uses the ipv6 ospf process-id area area-id interface configuration command. Both OSPFv2 and OSPFv3 use a 32 bit router ID. Both OSPFv2 and OSPFv3 require the DR/BDR election to occur on multiaccess networks. Neither protocol requires a DR/BDR election for point-to-point networks.

#### Q26. Refer to the exhibit. What address will R2 use as the destination address for sending OSPFv3 link-state request packets to R1?

![Module 10 Module Quiz Q26 Exhibit](ccnp_encor_v8_quiz_images/mod10_01_2020-12-18_095604.jpg)

- [x] **fe80::1** *(Correct)*
- [ ] 2001:db8:cafe:1::1
- [ ] 2001:db8::1
- [ ] ff02::5

> **Explanation:** Link-state request packets are sent to the link-local address of the connected neighbor, which in this case is fe80::1.

#### Q27. Refer to the exhibit. Routers R1 and R2 are configured as shown. However, the `show ipv6 ospf neighbor` command reveals that there are no OSPFv3 neighbors established. What error in the configuration is preventing neighbor relationship from forming between the two routers?

![Module 10 Module Quiz Q27 Exhibit](ccnp_encor_v8_quiz_images/mod10_02_2020-12-18_095624.jpg)

- [x] **OSPFv3 is not enabled on the interfaces.** *(Correct)*
- [ ] The IPv6 routing process is not enabled.
- [ ] There is a link-local address conflict between the serial and gigabit interfaces on R1.
- [ ] The IPv6 address family is not initialized on either router.

> **Explanation:** The routers are unable to form an OSPFv3 adjacency because OSPFv3 has not been enabled on the interfaces with the `ospfv3 1 ipv6 area 0` command.

#### Q28. How are OSPFv3 interarea routes identified in the routing table?

- [x] **OI** *(Correct)*
- [ ] IA
- [ ] O
- [ ] EX

> **Explanation:** OSPFv3 uses the code OI to identify interarea routes in the routing table.

#### Q29. Refer to the exhibit. Which configuration on R1 would advertise a summary route of the two LANs to R2?

![Module 10 Module Quiz Q29 Exhibit](ccnp_encor_v8_quiz_images/mod10_03_2020-12-18_095633.jpg)

- [ ] area 0 range 2001:db8:10::/44
- [ ] area 0 range 2001:db8:11::/48
- [x] **area 0 range 2001:db8:20::/44** *(Correct)*
- [ ] area 0 range 2001:db8:21::/48

> **Explanation:** The network prefix 2001:db8:20::/44 will summarize the 2001:db8:21:10::/64 and 2001:db8:22:10::/64 networks.

#### Q30. When configuring OSPFv3 summarization, on which router should summarization be configured?

- [x] **ABR** *(Correct)*
- [ ] ASBR
- [ ] DR or BDR
- [ ] any OSPFv3 router in the domain

> **Explanation:** OSPFv3 route summarization must occur on an ABR.

#### Q31. Which LSA type is generated by all OSPFv3 routers to describe the state and cost of interfaces in an area?

- [x] **type 1** *(Correct)*
- [ ] type 2
- [ ] type 3
- [ ] type 4

> **Explanation:** LSA type 1 router LSAs are sent by all OSPFv3 routers to describe the state and cost of interfaces in an area.

#### Q32. What is the instance ID range reserved for the IPv4 unicast address family in OSPFv3?

- [ ] 33-63
- [x] **65-95** *(Correct)*
- [ ] 97-127
- [ ] 128-191

> **Explanation:** The reserved IPv4 unicast instance ID range for OSPFv3 is 65-95.

#### Q33. What must be done as a prerequisite to starting the OSPFv3 process on a Cisco router?

- [x] **initialize the IPv6 routing process** *(Correct)*
- [ ] define the router ID
- [ ] initialize the IPv6 address family
- [ ] assign IPv6 addresses to interfaces

> **Explanation:** Before the OSPFv3 process can start in the Cisco IOS, the IPv6 routing process must be started with the `ipv6 unicast-routing` command.

#### Q34. Which two OSPFv3 LSA types are used to advertise IPv6 unicast address prefixes and prevent the need for SPF calculations every time an address prefix is added or changed on a router interface? (Choose two.)

- [ ] LSA type 4 - inter-area router
- [ ] LSA type 5 - AS-external
- [ ] LSA type 7 - NSSA
- [x] **LSA type 8 - link-local LSA** *(Correct)*
- [x] **LSA type 9 - intra-area prefix LSA** *(Correct)*

> **Explanation:** Two new LSA types are added to OSPFv3, type 8, link-local LSA, and type 9, intra-area prefix LSA. These two LSAs advertise unicast prefixes and prevent the need for OSPF calculations when interface addresses are added or changed.

#### Q35. What IPv6 address does an OSPFv3 router use as the source address for OSPFv3 packets exchanged with OSPFv3 neighbors?

- [x] **the interface link-local address** *(Correct)*
- [ ] the interface unique global address
- [ ] the all IPv6 routers multicast
- [ ] the all OSPFv3 routers multicast address

> **Explanation:** All OSPFv3 packets area sent using the link-local address of the sending interface as the source IPv6 address.

#### Q36. Under which configuration mode are OSPFv3 summarization commands issued?

- [x] **address-family configuration mode** *(Correct)*
- [ ] user configuration mode
- [ ] interface configuration mode
- [ ] global configuration mode

> **Explanation:** The summarization commands in OSPFv3 reside under the address-family configuration mode.

#### Q37. What is a similarity between OSPFv2 and OSPFv3?

- [x] **Both protocols use the same five packet types.** *(Correct)*
- [ ] Both protocols use the same LSA types.
- [ ] Both protocols have built in support for authentication.
- [ ] Both protocols carry prefix information in the OSPF packet header.

> **Explanation:** Both OSPFv2 and OSPFv3 use the same five packet types for OSPF communication: hello, database description, link state request, link state update, and link state acknowledgment.

### Module 10 — "Do I Know This Already?" Quiz

#### Q1. OSPFv3 uses ___________ packet types for inter-router communication.

- [ ] three
- [ ] four
- [x] **five** *(Correct)*
- [ ] six
- [ ] seven

> **Explanation:** OSPFv3 uses five packet types for communication: hello, database description, link-state request, link-state update, and link-state acknowledgment. These packet types have exactly same names and functions as the same packet types in OSPFv2.

#### Q2. The OSPFv3 hello packet uses the ___________ for the destination address.

- [ ] MAC address 00:C1:00:5C:00:FF
- [ ] MAC address E0:00:00:06:00:AA
- [ ] IP address 224.0.0.8
- [ ] IP address 224.0.0.10
- [ ] IPv6 address FF02::A
- [x] **IPv6 address FF02::5** *(Correct)*

> **Explanation:** OSPFv3 uses link-local addresses for a majority of communication, but it uses the destination IPv6 address (FF02::5) for hello packets and link-state updates.

#### Q3. How do you enable OSPFv3 on an interface?

- [ ] Use the command network prefix/prefix-length under the OSPF process.
- [ ] Use the command network interface-id under the OSPF process.
- [x] **Use the command ospfv3 process-id ipv6 area area-id under the interface.** *(Correct)*
- [ ] Nothing. OSPFv3 is enabled on all IPv6 interfaces upon initialization of the OSPF process.

> **Explanation:** Enabling OSPFv3 requires the interface configuration command **ospfv3** *process-id* **ipv6 area** *area-id*.

#### Q4. True or false: On a brand-new router installation, OSPFv3 requires only that an IPv6 link-local address be configured and that OSPFv3 be enabled on that interface to form an OSPFv3 neighborship with another router.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Without an IPv4 address, the router ID is set to 0.0.0.0, and it needs to be statically set to form a neighborship with another OSPFv3 router.

#### Q5. True or false: OSPFv3 support for IPv4 networks only requires that an IPv4 address be assigned to the interface and that the OSPFv3 process be initialized for IPv4.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** OSPFv3 requires an IPv6 link-local address to establish neighborship to exchange IPv6 or IPv4 routes.

---

## Module 11: Quiz – BGP

*Source: [https://itexamanswers.net/chapter-11-quiz-bgp-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-11-quiz-bgp-answers-ccnpv8-encor.html)*

### Module 11 — Quiz

#### Q1. Which transport layer port is used in BGP peering?

- [ ] UDP port 289
- [ ] TCP port 289
- [ ] UDP port 179
- [x] **TCP port 179** *(Correct)*

> **Explanation:** The BGP routing protocol uses an established TCP port 179 connection to maintain connectivity and transmit updates to BGP neighbors.

#### Q2. What is the first BGP message type that is sent after a TCP session is established between BGP peers?

- [ ] hello
- [ ] keepalive
- [ ] notification
- [x] **open** *(Correct)*
- [ ] update

> **Explanation:** In the Connect state of the BGP FSM, BGP initiates the TCP connection. If the three-way TCP handshake is completed, the established BGP session process resets the ConnectRetryTimer and sends the Open message to the neighbor.

#### Q3. Refer to the exhibit. Which two configurations will allow RTA to establish a neighbor relationship with RTB? (Choose two.)

![Module 11 Module Quiz Q3 Exhibit](ccnp_encor_v8_quiz_images/mod11_01_2020-12-18_100931.jpg)

- [ ] RTA(config)# router bgp 100
  RTA(config-router)# network 17.0.0.0
- [x] **RTA(config)# router bgp 100** *(Correct)*
  **RTA(config-router)# network 14.0.0.0**
  **RTA(config-router)# neighbor 16.1.1.2 remote-as 200**
- [ ] RTA(config)# router bgp 200
  RTA(config-router)# network 17.0.0.0
  RTA(config-router)# neighbor 16.1.1.1 remote-as 100
- [ ] RTB(config)# router bgp 200
  RTB(config-router)# network 14.0.0.0
- [ ] RTB(config)# router bgp 200
  RTB(config-router)# network 14.0.0.0
  RTB(config-router)# neighbor 16.1.1.2 remote-as 200
- [x] **RTB(config)# router bgp 200** *(Correct)*
  **RTB(config-router)# network 17.0.0.0**
  **RTB(config-router)# neighbor 16.1.1.1 remote-as 100**

> **Explanation:** The basic BGP configuration steps include the following:
>
> - Initialize the BGP routing process with the global command **router bgp** *as-number*.
> - Identify the IP address and autonomous system number associated with a BGP neighbor by the BGP router configuration command **neighbor** *ip-address* **remote-as** *as-number*.
> - Identify the specific network prefixes to be installed into the BGP table with the **network** statements.

#### Q4. Refer to the exhibit. A network administrator issues the `show bgp ipv4 unicast 172.16.0.0` command to check the route information in the BGP table. Which statement describes the characteristic of the advertisement of this route?

![Module 11 Module Quiz Q4 Exhibit](ccnp_encor_v8_quiz_images/mod11_02_2020-12-18_100939.jpg)

- [ ] The route is advertised through IGP.
- [ ] The route is advertised through a static route.
- [x] **The route is advertised without including path attributes before the aggregation.** *(Correct)*
- [ ] The route is advertised with the `aggregateaddress 172.16.0.0 255.255.240.0` command.

> **Explanation:** As indicated in the BGP table, the route is an aggregate route 172.16.0.0/20 learned from the neighbor 192.168.2.2. The atomic-aggregate attribute indicates loss of path attributes, such as AS_Path in this scenario.

#### Q5. What is used by BGP to determine the best path to a destination?

- [ ] cost
- [ ] hop count
- [x] **attributes** *(Correct)*
- [ ] administrative distance

> **Explanation:** BGP uses attributes, such as AS-path, to determine the best path to a destination.

#### Q6. Which routing protocol is used to exchange routing information between autonomous systems on the Internet?

- [ ] IS-IS
- [ ] EIGRP
- [ ] OSPF
- [x] **BGP** *(Correct)*

> **Explanation:** Exterior routing protocols exchange routing information between autonomous systems. BGP is the only exterior routing protocol in use today on the Internet.

#### Q7. True or False? Multiple BGP processes can run on a router.

- [ ] true
- [x] **false** *(Correct)*

> **Explanation:** Because a BGP router can only belong to a single autonomous system, it can only run a single BGP process.

#### Q8. What is the correct BGP command to summarize the addresses from 172.16.0.0 through 172.16.15.0 into a single address that will be advertised by BGP?

- [ ] summary-address 172.16.0.0 0.15.255.255 summary-only
- [ ] summary-address 172.16.0.0 255.255.240.0 summary-only
- [ ] aggregate-address 172.16.0.0 0.15.255.255 summary-only
- [x] **aggregate-address 172.16.0.0 255.255.240.0 summary-only** *(Correct)*

> **Explanation:** Route summarization on BGP edge routers via dynamic method is configured by specifying an aggregation network prefix. The aggregate-address command advertises the aggregated route (the supernet) in addition to the specific original component network prefixes. By using the optional summary-only keyword, the component network prefixes in the summarized network range are suppressed.

#### Q9. Refer to the exhibit. A network administrator issues the command `show bgp ipv6 unicast | begin Network` to check the BGP table. Which statement describes the routes with an unspecified address (::) in the Next Hop column?

![Module 11 Module Quiz Q9 Exhibit](ccnp_encor_v8_quiz_images/mod11_03_2020-12-18_100946.jpg)

- [ ] They are learned through an IGP.
- [x] **They are locally generated network prefixes.** *(Correct)*
- [ ] They indicate routes created by static route configuration.
- [ ] They are learned through BGP advertisements from the next neighbor.

> **Explanation:** An unspecified address in the BGP table indicates that the local router is generating the prefix for the BGP table. The weight value 32,768 also indicates that the prefix is locally originated by the router.

#### Q10. Refer to the exhibit. A network administrator issues the `show bgp ipv4 unicast` command to check the routes in the BGP table. What does the symbol > indicate about a route?

![Module 11 Module Quiz Q10 Exhibit](ccnp_encor_v8_quiz_images/mod11_04_2020-12-18_101005.jpg)

- [ ] It is a route that is learned through IGP.
- [x] **It is the best route for the network prefix.** *(Correct)*
- [ ] It is a route that is learned through a static route.
- [ ] It is a route to an interface that is connected to the router.

> **Explanation:** BGP only advertises the best path to other BGP peers, regardless of the number of routes (NLRIs) in the BGP Loc-RIB table. The best route is indicated with the symbol >.

#### Q11. What change was made to BGP to address the expected depletion of autonomous system numbers?

- [ ] the ability to incorporate hierarchical network design
- [ ] the use of a 2-octet autonomous system number
- [x] **the use of a 4-octet autonomous system number** *(Correct)*
- [ ] the ability to use RFC 1918 address space

> **Explanation:** Autonomous system number (ASN) was originally 2 bytes (16-bit range) long, which made 65,535 ASNs possible. Due to exhaustion, RFC 4893 expanded the ASN field to accommodate 4 bytes (32-bit range). This allows for 4,294,967,295 unique ASNs.

#### Q12. What is a characteristic of an IBGP session type?

- [ ] Neighbors may be located anywhere within multiple autonomous systems, even several hops away from each other.
- [ ] A session typically occurs between routers in different autonomous systems with multiple ISPs.
- [x] **It can be established between routers in the same AS or that participate in the same BGP confederation.** *(Correct)*
- [ ] It occurs between routers in two different autonomous systems.

> **Explanation:** IBGP sessions are established with IBGP routers that are in the same AS or that participate in the same BGP confederation. IBGP prefixes are assigned an administrative distance (AD) of 200 upon installation in the router RIB.

### Module 11 — "Do I Know This Already?" Quiz

#### Q1. Which of the following autonomous systems are private? (Choose two.)

- [x] **64,512–65,535** *(Correct)*
- [ ] 65,000–65,535
- [x] **4,200,000,000–4,294,967,294** *(Correct)*
- [ ] 4,265,000–4,265,535,016

> **Explanation:** ASNs 64,512–65,535 are private ASNs within the 16-bit ASN range, and 4,200,000,000–4,294,967,294 are private ASNs within the extended 32-bit range.

#### Q2. Which BGP attribute must be recognized by all BGP implementations and advertised to other autonomous systems?

- [x] **Well-known mandatory** *(Correct)*
- [ ] Well-known discretionary
- [ ] Optional transitive
- [ ] Optional non-transitive

> **Explanation:** Well-known mandatory attributes must be recognized by all BGP implementations and included with every prefix advertisement.

#### Q3. True or false: BGP supports dynamic neighbor discovery by both routers.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** BGP neighbors are statically defined. There is a feature that supports dynamic discovery by one peer (though it is beyond the scope of this book), but the other router must still statically configure the remote BGP peer.

#### Q4. True or false: A BGP session is always one hop away from a neighbor.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** BGP supports multi-hop neighbor adjacency.

#### Q5. True or false: The IPv4 address family must be initialized to establish a BGP session with a peer using IPv4 addressing.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** The IPv4 address family is automatically initialized by default on IOS-based devices.

#### Q6. Which command is used to view the BGP neighbors and their hello intervals?

- [ ] show bgp neighbors
- [x] **show bgp afi safi neighbors** *(Correct)*
- [ ] show bgp afi safi summary
- [ ] show afi bgp interface brief

> **Explanation:** The command **show bgp** *afi safi* **neighbors** displays all the neighbors, their capabilities, session timers, and other useful troubleshooting information.

#### Q7. How many tables does BGP use for storing prefixes?

- [ ] One
- [ ] Two
- [x] **Three** *(Correct)*
- [ ] Four

> **Explanation:** BGP uses three tables (Adj-RIB-In, Loc-RIB, and Adj-RIB-Out) for storing BGP prefixes.

#### Q8. True or false: BGP advertises all its paths for every prefix so that every neighbor can build its own topology table.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** BGP advertises only the path that the local router deems is the best path.

#### Q9. Which BGP command advertises a summary route to prevent link-flap processing by downstream BGP routers?

- [ ] aggregate-address network subnet-mask as-set
- [x] **aggregate-address network subnet-mask summary-only** *(Correct)*
- [ ] summary-address network subnet-mask
- [ ] summary-address network mask subnet-mask

> **Explanation:** The command **aggregate-address** *network subnet-mask* **summary-only** creates a BGP aggregate and suppresses the component routes.

#### Q10. True or false: The IPv6 address family must be initialized to establish a BGP session with a peer using IPv6 addressing.

- [x] **True** *(Correct)*
- [ ] False

> **Explanation:** The IPv6 address family does not exist by default on IOS-based devices.

---

## Module 12: Quiz – Advanced BGP

*Source: [https://itexamanswers.net/chapter-12-quiz-advanced-bgp-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-12-quiz-advanced-bgp-answers-ccnpv8-encor.html)*

### Module 12 — Quiz

#### Q4. A BGP routing policy has been created using route maps. The command route-map TEST permit 10 is part of the configuration. What does the argument 10 indicate?

- [ ] It identifies the access list number to be used by the route map statement.
- [x] **It identifies the position of the route map in relation to other instances.** *(Correct)*
- [ ] It indicates the local preference to be set for routes that match the route map.
- [ ] It indicates the metric to be set for routes that match the route map.
- [ ] It specifies the route map to be used on autonomous system 10.

> **Explanation:** A route map uses the command syntax **route-map** *route-map-name* [**permit** | **deny**][*sequence-number*]. It has four components:
>
> - **Sequence number** - dictates the processing order of the route map
> - **Conditional matching criteria** - identifies prefix characteristics (network, BGP path attribute, next hop, and so on) for a specific sequence
> - **Processing action** - permits or denies the prefix
> - **Optional action** - allows for manipulations, depending on how the route map is referenced on the router

#### Q5. A network administrator is configuring an ACL to match networks for BGP route filtering. The administrator creates an ACE permit ip 10.0.128.0 0.0.63.0 255.255.255.0 0.0.0.0. Which network matches the ACE?

- [ ] 10.0.63.0/24
- [x] **10.0.130.0/24** *(Correct)*
- [ ] 10.0.192.0/24
- [ ] 10.0.128.0/25

> **Explanation:** One method for conditional matching of routes in BGP is through extended ACLs. When using extended ACLs for this purpose, the source fields match against the network portion of the route, and the destination fields match against the network mask. The matching networks are 10.0.128.0/24 through 10.0.191.0/24.

#### Q6. A network administrator is configuring a prefix list to match networks for BGP route filtering. Which network matches the prefix match specification 10.160.0.0/14 ge 22?

- [ ] 10.158.0.0/22
- [ ] 10.162.0.0/14
- [x] **10.163.0.0/24** *(Correct)*
- [ ] 10.128.0.0/28

> **Explanation:** Prefix lists provide another method of identifying networks in a routing protocol. A prefix list identifies a specific IP address, network, or network range and allows for the selection of multiple networks with a variety of prefix lengths by using a prefix match specification. A prefix match specification contains two parts: a high-order bit pattern and a high-order bit count, which determines the high-order bits in the bit pattern that are to be matched. The high-order bit pattern is also known as the network address and the high-order bit count as the mask length. The network portion of the matching networks is 10.160.0.0 and higher. The mask length of the matching networks must be greater than or equal to /22.

#### Q7. Refer to the exhibit. A network administrator is troubleshooting BGP configuration and wants to verify routes that carry the 100 AS in the AS_Path value. Which regular expression should the administrator use in the command show bgp ipv4 unicast regex regex-pattern?

![Module 12 Module Quiz Q7 Exhibit](ccnp_encor_v8_quiz_images/mod12_01_2020-12-18_144345.jpg)

- [ ] show bgp ipv4 unicast regex .100.
- [ ] show bgp ipv4 unicast regex \$100
- [x] **show bgp ipv4 unicast regex 100_** *(Correct)*
- [ ] show bgp ipv4 unicast regex ^100^

> **Explanation:** In troubleshooting BGP, regular expressions (regex) can be used to parse through the large number of available ASNs. Regular expressions are based on query modifiers used to select the appropriate content. The regex pattern 100_ indicates to only include the lines that contain the exact phrase of 100. Some regex query modifiers are as follows:
>
> - _ (underscore) - Matches a space
> - ^ (caret) - Indicates the start of a string
> - \$ (dollar sign) - Indicates the end of a string
> - . (period) - Matches a single character, including a space

#### Q8. What is the first attribute to be used in determining the best path when a BGP router has multiple paths for the same network prefix length?

- [x] **Weight** *(Correct)*
- [ ] Lowest MED
- [ ] Local originated
- [ ] Local preference

> **Explanation:** The BGP best-path algorithm uses the attributes, in the following order, for the best-path selection:
> 1. Weight.
> 2. Local preference.
> 3. Local originated (network statement, redistribution, or aggregation).
> 4. AIGP.
> 5. Shortest AS_Path.
> 6. Origin type.
> 7. Lowest MED.
> 8. EBGP over IBGP.
> 9. Lowest IGP next hop.
> 10. If both paths are external (EBGP), prefer the first (oldest).
> 11. Prefer the route that comes from the BGP peer with the lower RID.
> 12. Prefer the route with the minimum cluster list length.
> 13. Prefer the path that comes from the lowest neighbor address.

#### Q9. Refer to the exhibit. A network administrator is configuring BGP route filtering on R1. The router ID for R1 is configured with lookback address 192.168.1.1. Which three routes are allowed from the BGP neighbor router 10.12.1.2 to inject into the BGP table of R1? (Choose three.)

![Module 12 Module Quiz Q9 Exhibit](ccnp_encor_v8_quiz_images/mod12_02_2020-12-18_144354.jpg)

- [ ] 192.168.1.1/32
- [x] **192.168.2.2/32** *(Correct)*
- [x] **192.168.3.3/32** *(Correct)*
- [ ] 10.12.1.0/24
- [x] **64.100.3.0/25** *(Correct)*
- [ ] 64.100.2.192/26

> **Explanation:** Per the distribute list filtering ACL-IN, two loopback networks (192.168.2.2/32 and 192.168.3.3/32) are allowed because they match the first ACE in the ACL-IN. The network 64.100.3.0/25 is allowed because it matches the second ACE in the ACL-IN. The networks 192.168.1.1/32 and 10.12.1.0/24 are local routes. The network 64.100.2.192/26 would not be allowed because it does not match entries in the ACL-IN.

#### Q10. A network administrator is configuring a prefix list with the ip prefix-list command. How does the IOS process the prefix list if the administrator does not specify a sequence number?

- [ ] It will present a prompt to ask the administrator to enter one.
- [ ] It will present an error message that indicates the entry fails.
- [x] **It automatically increments by 5 based on the highest sequence number.** *(Correct)*
- [ ] It automatically increments by 10 based on the highest sequence number.

> **Explanation:** Prefix lists are configured with the global configuration command **ip prefix-list** *prefix-listname* [**seq** *sequence-number*] {**permit** | **deny**} *high-order-bit-pattern*/*high-order-bit-count* [**ge** *ge-value*] [**le** *le-value*]. If a sequence is not provided, the sequence number automatically increments by 5 based on the highest sequence number.

#### Q11. A company is deploying BGP multihoming to provide network connection redundancy for several branch sites. Which method can be used to avoid the branch transit routing situation?

- [ ] ensuring that no IGP session is running on branch site BGP routers
- [ ] designating a data center or a specific location to handle the transit traffic
- [ ] applying inbound BGP route policies so that only data packets from other branch sites can enter local networks
- [x] **applying outbound BGP route policies so that branch sites do not advertise routes learned from the WAN connection** *(Correct)*

#### Q12. Refer to the exhibit. When considering the route map configuration for BGP, what is the result when inbound traffic is received with a source IP that matches ACL1?

![Module 12 Module Quiz Q12 Exhibit](ccnp_encor_v8_quiz_images/mod12_03_2021-05-04_160503.jpg)

- [ ] The incoming network traffic will go through the whole route map.
- [x] **The optional action is processed, and the route map completes.** *(Correct)*
- [ ] If the incoming network traffic does not match ACL2 and ACL3, it will be dropped.
- [ ] The optional action is processed, and route map continues to test with ACL2.

> **Explanation:** A route map uses the command syntax **route-map** *route-map-name* [**permit** | **deny**][*sequence-number*]. The rules that apply to route map statements are as follows:
>
> If a processing action is not provided, the default value **permit** is used.
> If a sequence number is not provided, the sequence number is incremented by 10 automatically.
> If a matching statement is not included, an implied all prefixes is associated with the statement.
> Processing within a route map stops after all optional actions have processed and after matching a conditional matching criterion.

#### Q13. Each line in the diagram represents a single connection from a user AS to an ISP AS. In which multihomed configuration is it necessary, if not required, to use BGP to exchange routing information?

![Module 12 Module Quiz Q13 Exhibit](ccnp_encor_v8_quiz_images/mod12_04_2020-12-18_144251a.jpg)

- [ ] A
- [ ] B
- [ ] C
- [x] **D** *(Correct)*

> **Explanation:** BGP should be used when multihomed or connected to multiple autonomous systems.

#### Q14. Which three options are well-known BGP community sets? (Choose three.)

- [x] **Internet** *(Correct)*
- [ ] Test_Only
- [x] **No_Export** *(Correct)*
- [ ] No_Transit
- [ ] Transit_Only
- [x] **No_Advertise** *(Correct)*

> **Explanation:** Three common well-known communities are as follows:
>
> - **Internet:** This is a standardized community for identifying routes that should be advertised on the Internet.
> - **No_Advertise:** Routes with this community should not be advertised to any BGP peer (IBGP or EBGP).
> - **No_Export:** When a route with this community is received, the route is not advertised to any EBGP peer. Routes with this community can be advertised to IBGP peers.

#### Q15. A network administrator is configuring a prefix list with the command

```
ipv6 prefix-list IPV6-1 seq 5 permit 2001:db8:abcd:20::/59 ge 62
```

**Which network matches the prefix match specification?**

- [ ] 2001:db8:ab:20::/62
- [ ] 2001:db8:abcd:2::/59
- [x] **2001:db8:abcd:36::/62** *(Correct)*
- [ ] 2001:db8:abcd:60::/64

> **Explanation:** The prefix matching logic works exactly the same for IPv6 networks as for IPv4 networks. The third hexadecimal group of the match specification is 0x0020, which is 00000000 00100000 in binary. To match /59 prefix length, the third hexadecimal group of a network must match 00000000 001, that is, between 0x0020 and 0x003F. The prefix length must be /62 or higher.

### Module 12 — "Do I Know This Already?" Quiz

#### Q1. Transit routing between a multihomed enterprise network and a service provider is generally not recommend in which scenarios? (Choose all that apply.)

- [x] **Internet connections at data centers** *(Correct)*
- [x] **Internet connections at branch locations** *(Correct)*
- [ ] MPLS data centers
- [x] **MPLS branch locations** *(Correct)*

> **Explanation:** Transit routing for enterprises is generally acceptable only for data centers connecting to MPLS networks.

#### Q2. True or false: An extended ACL used to match routes changes behavior if the routing protocol is an IGP rather than BGP.

- [x] **True** *(Correct)*
- [ ] False

> **Explanation:** IGPs use the destination field to select the smallest prefix length, whereas BGP uses it to match the subnet mask for a route.

#### Q3. Which network prefixes match the prefix match pattern 10.168.0.0/13 ge 24? (Choose two.)

- [ ] 10.168.0.0/13
- [x] **10.168.0.0/24** *(Correct)*
- [x] **10.173.1.0/28** *(Correct)*
- [ ] 10.104.0.0/24

> **Explanation:**
>
> ![Module 12 Do I Know This Already? Q3 Exhibit](ccnp_encor_v8_quiz_images/mod12_05_12-6.jpg)
> Basic Prefix Match Pattern

#### Q4. What is the correct regular expression syntax for matching a route that originated in AS 300?

- [ ] ^300_
- [ ] \$300!
- [ ] _300_
- [x] **_300\$** *(Correct)*

> **Explanation:**
>
> | Regular Expression | Meaning |
> | --- | --- |
> | ^\$ | Local originating routes |
> | permit ^200_ | Only routes from neighbor AS 200 |
> | permit _200\$ | Only routes originating from AS 200 |
> | permit _200_ | Only routes that pass through AS 200 |
> | permit ^[0-9]+ [0-9]+ [0-9]+? | Routes with three or fewer AS_Path entries |

#### Q5. What happens when the route map route-map QUESTION permit 20 does not contain a conditional match statement?

- [ ] The routes are discarded, and a syslog message is logged.
- [ ] All routes are discarded.
- [x] **All routes are accepted.** *(Correct)*
- [ ] An error is assigned when linking the route map to a BGP peer.

> **Explanation:** All routes are accepted and processed.

#### Q6. What happens to a route that does not match the PrefixRFC1918 prefix list when using the following route map?

```
route-map QUESTION deny 10

  match ip address prefix-list PrefixRFC1918

route-map QUESTION permit 20

  set metric 200
```

- [x] **The route is allowed, and the metric is set to 200.** *(Correct)*
- [ ] The route is denied.
- [ ] The route is allowed.
- [ ] The route is allowed, and the default metric is set to 100.

> **Explanation:** Because the route does not match the prefix list, sequence 10 does not apply, and the route moves on to sequence 20 which sets the metric to 200. It is implied that the route proceeds because it was modified.

#### Q7. True or false: A BGP AS_Path ACL and a prefix list can be applied to a neighbor at the same time.

- [x] **True** *(Correct)*
- [ ] False

> **Explanation:** A distribute list and a prefix list cannot be used at the same time for a neighbor. All other filtering techniques can be combined.

#### Q8. Which of the following is not a well-known BGP community?

- [ ] No_Advertise
- [ ] Internet
- [ ] No_Export
- [x] **Private_Route** *(Correct)*

> **Explanation:** The other communities are common global communities.

#### Q9. Which of the following techniques is the second selection criterion for the BGP best path?

- [ ] Weight
- [x] **Local preference** *(Correct)*
- [ ] Origin
- [ ] MED

> **Explanation:** Local preference is the second selection criterion for the BGP best path.

#### Q10. True or false: For MED to be used as a selection criterion, the routes must come from different autonomous systems.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** For MED to be used, the routes must come from the same AS.

---

## Module 13: Quiz – Multicast

*Source: [https://itexamanswers.net/chapter-13-quiz-multicast-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-13-quiz-multicast-answers-ccnpv8-encor.html)*

### Module 13 — Quiz

#### Q16. Refer to the exhibit. When considering the route map configuration for BGP, what is the result when inbound traffic is received with a source IP that matches ACL1?

![Module 13 Module Quiz Q16 Exhibit](ccnp_encor_v8_quiz_images/mod13_01_2020-12-18_144335.jpg)

- [ ] The incoming network traffic will go through the whole route map.
- [x] **The optional action is processed, and the route map completes.** *(Correct)*
- [ ] If the incoming network traffic does not match ACL2 and ACL3, it will be dropped.
- [ ] The optional action is processed, and route map continues to test with ACL2.

> **Explanation:** A route map uses the command syntax **route-map** *route-map-name* [**permit** | **deny**][*sequence-number*]. The rules that apply to route map statements are as follows:
>
> - If a processing action is not provided, the default value **permit** is used.
> - If a sequence number is not provided, the sequence number is incremented by 10 automatically.
> - If a matching statement is not included, an implied all prefixes is associated with the statement.
> - Processing within a route map stops after all optional actions have processed and after matching a conditional matching criterion.

#### Q17. A company is deploying BGP multihoming to provide network connection redundancy for several branch sites. Which method can be used to avoid the branch transit routing situation?

- [ ] ensuring that no IGP session is running on branch site BGP routers
- [ ] designating a data center or a specific location to handle the transit traffic
- [ ] applying inbound BGP route policies so that only data packets from other branch sites can enter local networks
- [x] **applying outbound BGP route policies so that branch sites do not advertise routes learned from the WAN connection** *(Correct)*

> **Explanation:** Multihomed environments should be configured so that branch routers cannot act as transit routers. In most designs, transit routing of traffic from another branch is undesirable, because WAN bandwidth may not be sized accordingly. Transit routing can be avoided by configuring outbound route filtering at each branch site so that the branch sites do not advertise what they learn from the WAN but advertise only networks that face the LAN.

#### Q18. A BGP routing policy has been created using route maps. The command `route-map TEST permit 10` is part of the configuration. What does the argument 10 indicate?

- [ ] It identifies the access list number to be used by the route map statement.
- [x] **It identifies the position of the route map in relation to other instances.** *(Correct)*
- [ ] It indicates the local preference to be set for routes that match the route map.
- [ ] It indicates the metric to be set for routes that match the route map.
- [ ] It specifies the route map to be used on autonomous system 10.

> **Explanation:** A route map uses the command syntax **route-map** *route-map-name* [**permit** | **deny**][*sequence-number*]. It has four components:
>
> - **Sequence number** - dictates the processing order of the route map
> - **Conditional matching criteria** - identifies prefix characteristics (network, BGP path attribute, next hop, and so on) for a specific sequence
> - **Processing action** - permits or denies the prefix
> - **Optional action** - allows for manipulations, depending on how the route map is referenced on the router

#### Q19. A network administrator is configuring an ACL to match networks for BGP route filtering. The administrator creates an ACE permit ip 10.0.128.0 0.0.63.0 255.255.255.0 0.0.0.0. Which network matches the ACE?

- [ ] 10.0.63.0/24
- [x] **10.0.130.0/24** *(Correct)*
- [ ] 10.0.192.0/24
- [ ] 10.0.128.0/25

> **Explanation:** One method for conditional matching of routes in BGP is through extended ACLs. When using extended ACLs for this purpose, the source fields match against the network portion of the route, and the destination fields match against the network mask. The matching networks are 10.0.128.0/24 through 10.0.191.0/24.

#### Q20. A network administrator is configuring a prefix list to match networks for BGP route filtering. Which network matches the prefix match specification 10.160.0.0/14 ge 22?

- [ ] 10.158.0.0/22
- [ ] 10.162.0.0/14
- [x] **10.163.0.0/24** *(Correct)*
- [ ] 10.128.0.0/28

> **Explanation:** Prefix lists provide another method of identifying networks in a routing protocol. A prefix list identifies a specific IP address, network, or network range and allows for the selection of multiple networks with a variety of prefix lengths by using a prefix match specification. A prefix match specification contains two parts: a high-order bit pattern and a high-order bit count, which determines the high-order bits in the bit pattern that are to be matched. The high-order bit pattern is also known as the network address and the high-order bit count as the mask length. The network portion of the matching networks is 10.160.0.0 and higher. The mask length of the matching networks must be greater than or equal to /22.

#### Q21. Refer to the exhibit. A network administrator is troubleshooting BGP configuration and wants to verify routes that carry the 100 AS in the AS_Path value. Which regular expression should the administrator use in the command show bgp ipv4 unicast regex regex-pattern?

![Module 13 Module Quiz Q21 Exhibit](ccnp_encor_v8_quiz_images/mod12_01_2020-12-18_144345.jpg)

- [ ] show bgp ipv4 unicast regex .100.
- [ ] show bgp ipv4 unicast regex \$100
- [x] **show bgp ipv4 unicast regex 100_** *(Correct)*
- [ ] show bgp ipv4 unicast regex ^100^

> **Explanation:** In troubleshooting BGP, regular expressions (regex) can be used to parse through the large number of available ASNs. Regular expressions are based on query modifiers used to select the appropriate content. The regex pattern 100_ indicates to only include the lines that contain the exact phrase of 100. Some regex query modifiers are as follows:
>
> - (underscore) - Matches a space
> - ^ (caret) - Indicates the start of a string
> - \$ (dollar sign) - Indicates the end of a string
> - . (period) - Matches a single character, including a space

#### Q22. What is the first attribute to be used in determining the best path when a BGP router has multiple paths for the same network prefix length?

- [x] **weight** *(Correct)*
- [ ] lowest MED
- [ ] local originated
- [ ] local preference

> **Explanation:** The BGP best-path algorithm uses the attributes, in the following order, for the best-path selection:
>
> 1. Weight.
> 2. Local preference.
> 3. Local originated (network statement, redistribution, or aggregation).
> 4. AIGP.
> 5. Shortest AS_Path.
> 6. Origin type.
> 7. Lowest MED.
> 8. EBGP over IBGP.
> 9. Lowest IGP next hop.
> 10. If both paths are external (EBGP), prefer the first (oldest).
> 11. Prefer the route that comes from the BGP peer with the lower RID.
> 12. Prefer the route with the minimum cluster list length.
> 13. Prefer the path that comes from the lowest neighbor address.

#### Q23. Refer to the exhibit. A network administrator is configuring BGP route filtering on R1. The router ID for R1 is configured with lookback address 192.168.1.1. Which three routes are allowed from the BGP neighbor router 10.12.1.2 to inject into the BGP table of R1? (Choose three.)

![Module 13 Module Quiz Q23 Exhibit](ccnp_encor_v8_quiz_images/mod12_02_2020-12-18_144354.jpg)

- [ ] 192.168.1.1/32
- [x] **192.168.2.2/32** *(Correct)*
- [x] **192.168.3.3/32** *(Correct)*
- [ ] 10.12.1.0/24
- [x] **64.100.3.0/25** *(Correct)*
- [ ] 64.100.2.192/26

> **Explanation:** Per the distribute list filtering ACL-IN, two loopback networks (192.168.2.2/32 and 192.168.3.3/32) are allowed because they match the first ACE in the ACL-IN. The network 64.100.3.0/25 is allowed because it matches the second ACE in the ACL-IN. The networks 192.168.1.1/32 and 10.12.1.0/24 are local routes. The network 64.100.2.192/26 would not be allowed because it does not match entries in the ACL-IN.

#### Q24. A network administrator is configuring a prefix list with the `ip prefix-list` command. How does the IOS process the prefix list if the administrator does not specify a sequence number?

- [ ] It will present a prompt to ask the administrator to enter one.
- [ ] It will present an error message that indicates the entry fails.
- [x] **It automatically increments by 5 based on the highest sequence number.** *(Correct)*
- [ ] It automatically increments by 10 based on the highest sequence number.

> **Explanation:** Prefix lists are configured with the global configuration command **ip prefix-list** *prefix-listname* [**seq** *sequence-number*] {**permit** | **deny**} *high-order-bit-pattern*/*high-order-bit-count* [**ge** *ge-value*][**le** *le-value*]. If a sequence is not provided, the sequence number automatically increments by 5 based on the highest sequence number.

#### Q1. IGMP snooping examines traffic at which OSI layer(s)?

- [ ] Layer 2
- [ ] Layer 3
- [x] **Layer 2 and Layer 3** *(Correct)*
- [ ] Layer 2, Layer 3, and Layer 4

> **Explanation:** IGMP snooping examines traffic at layer two for unicast traffic and layer three for multicast traffic.

#### Q2. An IPv6 enabled device sends a data packet with the destination address of FF02::1. What is the target of this packet?

- [ ] all IPv6 DHCP servers
- [x] **all IPv6 enabled nodes on the local link** *(Correct)*
- [ ] all IPv6 configured routers on the local link
- [ ] all IPv6 configured routers across the network

> **Explanation:** FF02::1 is the all-nodes multicast group within the scope of the local link. A packet with this destination address is received and processed by all IPv6-enabled interfaces.

#### Q3. What is the hexadecimal representation of the first 24 bits of any multicast MAC address?

- [x] **01:00:5E** *(Correct)*
- [ ] 00:E1:12
- [ ] 01:5E:01
- [ ] 00:1E:12

> **Explanation:** The first 24 bits of a multicast MAC address are always 01:00:5E.

#### Q4. What is the IP address for the Cisco-RP-discovery multicast group?

- [ ] 224.0.0.1
- [ ] 224.0.1.39
- [x] **224.0.1.40** *(Correct)*
- [ ] 224.1.1.1

> **Explanation:** The multicast address 224.0.1.40 is the address used by RP MAs to advertise the RP mappings to another well-known multicast group.

#### Q5. Which IP address does the BSR mechanism use to send all BSR messages?

- [ ] 224.0.0.10
- [ ] 224.0.0.14
- [ ] 224.0.0.15
- [x] **224.0.0.13** *(Correct)*

> **Explanation:** BSR messages are sent by the bootstrap router mechanism using the IP address 224.0.0.13 with a TTL factor of one.

#### Q6. What is the default maximum response time for a general membership query message sent to the all-host group address 224.0.0.1 in an attached subnet?

- [ ] 5 seconds
- [ ] 8 seconds
- [x] **10 seconds** *(Correct)*
- [ ] 12 seconds

> **Explanation:** The general query message has a default max response time field that is set to 10 seconds. However, this can be set using a nondefault value.

#### Q7. Which version of IGMP supports Source Specific Multicast (SSM)?

- [ ] IGMPv1
- [ ] IGMPv2
- [x] **IGMPv3** *(Correct)*

> **Explanation:** The PIM extension Source Specific Multicast (SSM) is supported only by IGMPv3.

#### Q8. What message type would a receiver in a multicast environment send in order to receive a specific multicast feed?

- [ ] IGMP include
- [ ] IGMP exclude
- [x] **IGMP join** *(Correct)*
- [ ] IGMP Version 2 specific query

> **Explanation:** The Internet Group Management Protocol (IGMP) is a protocol used by receivers to join multicast groups. This is done by using the IGMP join membership report.

#### Q9. What is a benefit of shared trees over source trees when comparing multicast distribution trees?

- [ ] Shared trees receive traffic from all sources that send traffic to the multicast group.
- [x] **They require fewer multicast entries.** *(Correct)*
- [ ] They can allow multiple sources in an IP multicast group.
- [ ] They can be pruned.

> **Explanation:** Shared trees receive traffic from all sources sending traffic to the same multicast group. This generates a lot of unnecessary traffic. However, because they use Rendezvous Points, shared trees require fewer multicast entries.

#### Q10. Which two statements describe IGMP? (Choose two.)

- [ ] IGMPv2 supports multicast source filtering.
- [x] **IGMPv3 provides support for SSM.** *(Correct)*
- [x] **Multicast flooding on a LAN segment can be mitigated by using IGMP snooping.** *(Correct)*
- [ ] An IGMPv2 router will only allow IGMPv2 hosts to execute a join request.
- [ ] IGMPv1 only supports queries sent to a predefined group.

> **Explanation:** IGMPv3 is used to provide source filtering for Source Specific Multicast (SSM). IGMP snooping can be used to mitigate multicast flooding and optimize the forwarding of multicast traffic to interested receivers.

#### Q11. Which two statements about Protocol Independent Multicast (PIM) are true? (Choose two.)

- [ ] PIM does not require an IGP protocol to be configured in the network.
- [ ] PIM should be configured only on the first and the last hop routers in the multicast tree.
- [ ] PIM should be configured on the device that hosts the source of the muticast traffic.
- [ ] PIM sparse mode is most useful when there are few senders, many receivers, and the volume of multicast traffic is high.
- [x] **PIM is a multicast routing protocol that makes packet-forwarding decisions independent of the unicast IP routing protocol that is running in the network.** *(Correct)*
- [x] **Three of the forwarding modes for PIM are PIM dense mode (PIM-DM), PIM sparse mode (PIMSM), and PIM sparse-dense mode.** *(Correct)*

> **Explanation:** PIM is a multicast routing protocol that routes multicast traffic between network segments by creating distribution trees. It makes packet-forwarding decisions independent of the unicast IP routing protocol that is running in the network. There are five operating PIM modes: PIM dense mode (PIM-DM) PIM sparse mode (PIM-SM) PIM sparse dense Mode PIM source specific multicast (PIM-SSM) PIM bidirectional mode (Bidir-PIM)

#### Q12. For configuring IP multicast routing, what is the purpose of the global configuration mode command `ip pim send-rp-announce 10.1.1.1`?

- [ ] enables IP multicast routing with router ID 10.1.1.1
- [ ] assigns the role of rendezvous point mapping agent to the router with IP address 10.1.1.1
- [x] **announces the candidacy of the router with IP address 10.1.1.1 as the rendezvous point for all multicast groups** *(Correct)*
- [ ] enables protocol independent multicast (PIM) with router ID 10.1.1.1

> **Explanation:** The command `ip pim send-rp-announce 10.1.1.1` is used in Auto-RP to announce the candidacy of the router with IP address 10.1.1.1 as the rendezvous point for all multicast groups. This command is used in the global configuration mode.

### Module 13 — "Do I Know This Already?" Quiz

#### Q1. Which of the following transmission methods is multicast known for?

- [ ] One-to-one
- [ ] One-to-all
- [ ] One-for-all
- [ ] All-for-one
- [x] **One-to-many** *(Correct)*

> **Explanation:** Multicast uses the one-to-many transmission method, where one server sends multicast traffic to a group of receivers.

#### Q2. Which protocols are essential to multicast operation? (Choose two.)

- [ ] Open Shortest Path First (OSPF)
- [x] **Protocol Independent Multicast (PIM)** *(Correct)*
- [x] **Internet Group Management Protocol (IGMP)** *(Correct)*
- [ ] Auto-RP and BSR

> **Explanation:** Multicast relies on Internet Group Management Protocol (IGMP) for its operation in Layer 2 networks and Protocol Independent Multicast (PIM) for its operation in Layer 3 networks. It is routing protocol independent and can work with static RPs.

#### Q3. Which of the following multicast address ranges match the administratively scoped block? (Choose two.)

- [x] **239.0.0.0 to 239.255.255.255** *(Correct)*
- [ ] 232.0.0.0 to 232.255.255.255
- [ ] 224.0.0.0 to 224.0.0.255
- [x] **239.0.0.0/8** *(Correct)*
- [ ] 224.0.1.0/24

> **Explanation:** 239.0.0.0/8 (239.0.0.0 to 239.255.255.255) is the IANA IP multicast address range assigned to the administratively scoped block.

#### Q4. The first 24 bits of a multicast MAC address always start with ______.

- [ ] 01:5E:00
- [ ] 01:00:53
- [x] **01:00:5E** *(Correct)*
- [ ] 01:05:E0
- [ ] none of the above

> **Explanation:** The first 24 bits of a multicast MAC address always start with 01:00:5E. The low-order bit of the first byte is the individual/group bit (I/G) bit, also known as the unicast/multicast bit, and when it is set to 1, it indicates that the frame is a multicast frame and the 25th bit is always 0.

#### Q5. What does a host need to do to start receiving multicast traffic?

- [ ] Send an IGMP join
- [x] **Send an unsolicited membership report** *(Correct)*
- [ ] Send an unsolicited membership query
- [ ] Send an unsolicited group specific query

> **Explanation:** An IGMP membership report is a message type that receivers use to join a multicast group or to respond to a local router’s membership query message.

#### Q6. What is the main difference between IGMPv2 and IGMPv3?

- [ ] IGMPv3’s max response time is 10 seconds by default.
- [ ] IGMPv3 sends periodic IGMP membership queries.
- [x] **IGMPv3 introduced a new IGMP membership report with source filtering support.** *(Correct)*
- [ ] IGMPv3 can only work with SSM, while IGMPv2 can only work with PIM-SM/DM.

> **Explanation:** IGMPv3 supports all IGMPv2’s IGMP message types and is backward compatible with it. The differences between the two are that IGMPv3 added new fields to the IGMP membership query and introduced a new IGMP message type called a Version 3 membership report to support source filtering.

#### Q7. True or false: IGMPv3 was designed to work exclusively with SSM and is not backward compatible with PIM-SM.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** IGMPv3 is backward compatible with IGMPv2. To receive traffic from all sources, which is the behavior of IGMPv2, a receiver uses exclude mode membership with an empty exclude list.

#### Q8. How can you avoid flooding of multicast frames in a Layer 2 network?

- [ ] Disable unknown multicast flooding
- [ ] Enable multicast storm control
- [x] **Enable IGMP snooping** *(Correct)*
- [ ] Enable control plane policing

> **Explanation:** IGMP snooping, defined in RFC 4541, examines IGMP joins sent by receivers and maintains a table of interfaces to IGMP joins. When a switch receives a multicast frame destined for a multicast group, it forwards the packet only out the ports where IGMP joins were received for that specific multicast group. This prevents multicast traffic from flooding in a Layer 2 network.

#### Q9. Which of the following best describe SPT and RPT? (Choose two.)

- [ ] RPT is a source tree where the rendezvous point is the root of the tree.
- [x] **SPT is a source tree where the source is the root of the tree.** *(Correct)*
- [x] **RPT is a shared tree where the rendezvous point is the root of the tree.** *(Correct)*
- [ ] SPT is a shared tree where the source is the root of the tree.

> **Explanation:** A source tree is a multicast distribution tree where the source is the root of the tree, and branches form a distribution tree through the network all the way down to the receivers. When this tree is built, it uses the shortest path through the network from the source to the leaves of the tree; for this reason, it is also referred to as a shortest path tree. A shared tree is a multicast distribution tree where the root of the shared tree is not the source but a router designated as the rendezvous point (RP). For this reason, shared trees are also referred to as RP trees (RPTs).

#### Q10. What does an LHR do after it receives an IGMP join from a receiver?

- [ ] It sends a PIM register message toward the RP.
- [x] **It sends a PIM join toward the RP.** *(Correct)*
- [ ] It sends a PIM register message toward the source.
- [ ] It sends a PIM join message toward the source.

> **Explanation:** The last-hop router (LHR) is a router that is directly attached to the receivers. It is responsible for sending PIM joins upstream toward the RP or to the source after an SPT switchover.

#### Q11. What does an FHR do when an attached source becomes active and there are no interested receivers?

- [ ] It unicasts register messages to the RP and stops after a register stop from the RP.
- [x] **It unicasts encapsulated register messages to the RP and stops after a register stop from the RP.** *(Correct)*
- [ ] It waits for the RP to send register message indicating that there are interested receivers.
- [ ] It multicasts encapsulated register messages to the RP and stops after a register stop from the RP.
- [ ] It unicasts encapsulated register messages to the RP until there are interested receivers.

> **Explanation:** When there is an active source attached to the FHR, the FHR encapsulates the multicast data from the source in a special PIM-SM message called the register message and unicasts that data to the RP by using a unidirectional PIM tunnel. When the RP receives the register message, it decapsulates the multicast data packet inside the register message, and if there is no active shared tree because there are no interested receivers, the RP sends a register stop message to the FHR, instructing it to stop sending the register messages.

#### Q12. Which of the following is a group-to-RP mapping mechanism developed by Cisco?

- [ ] BSR
- [ ] Static RP
- [x] **Auto-RP** *(Correct)*
- [ ] Phantom RP
- [ ] Anycast-RP

> **Explanation:** Auto-RP is a Cisco proprietary mechanism that automates the distribution of group-to-RP mappings in a PIM network.

#### Q13. True or false: When PIM is configured in dense mode, it is mandatory to choose one or more routers to operate as rendezvous points (RPs)

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** PIM-DM does not use RPs. When PIM is configured in sparse mode, it is mandatory to choose one or more routers to operate as rendezvous points (RPs).

---

## Module 14: Quiz – QoS

*Source: [https://itexamanswers.net/chapter-14-quiz-qos-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-14-quiz-qos-answers-ccnpv8-encor.html)*

### Module 14 — Quiz

#### Q13. Which statement describes a network that supports QoS?

- [ ] The fewest possible devices are affected by a failure.
- [ ] The network should be able to expand to keep up with user demand.
- [x] **The network provides predictable levels of service to different types of traffic.** *(Correct)*
- [ ] Data sent over the network is not altered in transmission.

> **Explanation:** QoS means that the network can deliver services in a predictable, measurable, and, if necessary, guaranteed manner. QoS uses classification and queuing to manage the delivery of data, minimizing delay and packet loss.

#### Q14. Which QoS model is very resource intensive and provides the highest guarantee of QoS?

- [ ] DiffServ
- [ ] best-effort
- [x] **IntServ** *(Correct)*
- [ ] soft QoS

> **Explanation:** The IntServ QoS model uses resource reservation and admission control mechanisms to schedule network resources.

#### Q15. Which DSCP value should be applied to voice traffic?

- [ ] AF11
- [ ] AF31
- [ ] CS1
- [x] **EF** *(Correct)*

> **Explanation:** Voice traffic is extremely sensitive to bandwidth delays and jitter and should be marked with Expedited Forwarding (EF) DSCP value to ensure QoS. This marking would give voice traffic a iP equivalent precedence level of 5.

#### Q16. What happens when the memory queue of a device fills up and new network traffic is received?

- [ ] The network device sends the received traffic immediately.
- [x] **The network device will drop the arriving packets.** *(Correct)*
- [ ] The network device drops all traffic in the queue.
- [ ] The network device queues the received traffic while sending previously received trac.

> **Explanation:** Packets received by a network device experiencing congestion cannot be transmitted until previous packets have been processed. If the queue is full, the network device will begin to drop packets as new traffic arrives.

#### Q17. In network design, which technology can be implemented to prioritize traffic based on its importance and technical requirements?

- [ ] STP
- [x] **QoS** *(Correct)*
- [ ] RTP
- [ ] TCP
- [ ] VPN

> **Explanation:** Quality of service (QoS) is used in a packet switched environment to provide traffic shaping and policing to achieve service quality in a given network.

#### Q18. What functionality is required on routers to provide remote workers with VoIP and videoconferencing capabilities?

- [ ] IPsec
- [x] **QoS** *(Correct)*
- [ ] VPN
- [ ] PPPoE

> **Explanation:** Quality of service (QoS) needs to be enabled on routers to provide support for VoIP and videoconferencing. QoS refers to the capability of a network to provide better service to selected network traffic, as required by voice and video applications.

#### Q19. What are the three categories of tools that can be used in IP networks to implement QoS? (Choose three.)

- [x] **classification and marking** *(Correct)*
- [x] **congestion management** *(Correct)*
- [x] **congestion avoidance** *(Correct)*
- [ ] integrated services
- [ ] differentiated services
- [ ] best effort

> **Explanation:** Best effort is the default packet forwarding design and provides no QoS. Differentiated services and integrated services are models of applying QoS mechanisms. Classification and marking, congestion management, and congestion avoidance are the three categories of QoS tools that are applied to IP networks.

#### Q20. When using the IP phones, users complain that sound quality is poor and sometimes the voice heard is broken. Which section of the router configuration should the network administrator check in order to find the possible cause?

- [ ] access control lists
- [ ] interface bandwidth
- [x] **traffic queuing parameters** *(Correct)*
- [ ] routing protocol update settings

> **Explanation:** If priority queuing is not configured properly in the router configuration, it will cause voice packets to drop because of congestion in the queues. The result will be delay and jitter. The voice traffic needs to be prioritized above application and data traffic.

#### Q21. What type of queuing provides the best quality for voice applications?

- [ ] custom queuing
- [ ] FIFO queuing
- [x] **priority queuing** *(Correct)*
- [ ] weighted round robin (WRR) queuing

> **Explanation:** Voice applications are very sensitive to bandwidth delays, latency, and jitter and would be most suited to the priority queuing method. Priority queuing (PQ) is a set of four queues (high,medium,normal and low). Because all the queues are served in strict priority order, this makes it suitable for voice applications that need high priority.

#### Q22. What role do network devices play in the IntServ QoS model?

- [x] **Network devices ensure that resources are available before traffic is allowed to be sent by a host through the network.** *(Correct)*
- [ ] Network devices provide a best-effort approach to forwarding traffic.
- [ ] Network devices are configured to service multiple classes of traffic and handle traffic as it may arrive.
- [ ] Network devices use QoS on a hop-by-hop basis to provide excellent scalability.

> **Explanation:** The IntServ QoS model uses resource reservation to guarantee bandwidth and packet-loss rates from end to end. IntServ uses a connection-oriented approach to ensure that available resources are sufficient in the network for the traffic to have a specific level of QoS.

#### Q23. Which QoS model uses the DSCP bits to mark packets and provides 64 possible classes of service?

- [ ] IntServ
- [ ] best-effort
- [x] **DiffServ** *(Correct)*
- [ ] FIFO

> **Explanation:** The DiffServ model uses 6-bits known as the DiffServ Code Point (DSCP) bits to mark traffic and offers a maximum of 64 possible classes of service. Diffserv-aware routers can then implement per-hop behaviors (PHBs) that can control packet forwarding based on the specified class of service.

#### Q24. Which two statements are true about WRED? (Choose two.)

- [x] **WRED will use the average queue depth of an interface when determining if a packet should be dropped.** *(Correct)*
- [x] **WRED uses the IP precedence or DSCP marking of a packet when determining if a packet should be dropped.** *(Correct)*
- [ ] WRED does not support ECN.
- [ ] WRED uses a tail drop system for its queue buffers.
- [ ] WRED will drop packets marked AFx1 more aggressively than it will drop packets marked AFx3 from the queue.

> **Explanation:** Weighted random early detection (WRED) is a congestion avoidance mechanism. Different IP precedence and DSCP values each have RED profiles, which determine the probability of packet discard based on the average queue depth of an interface.

### Module 14 — "Do I Know This Already?" Quiz

#### Q1. Which of the following are the leading causes of quality of service issues? (Choose all that apply.)

- [ ] Bad hardware
- [x] **Lack of bandwidth** *(Correct)*
- [x] **Latency and jitter** *(Correct)*
- [ ] Copper cables
- [x] **Packet loss** *(Correct)*

> **Explanation:** The leading causes of quality of service issues are lack of bandwidth, latency and jitter, and packet loss.

#### Q2. Network latency can be broken down into which of the following types? (Choose all that apply.)

- [x] **Propagation delay (fixed)** *(Correct)*
- [ ] Time delay (variable)
- [x] **Serialization delay (fixed)** *(Correct)*
- [x] **Processing delay (fixed)** *(Correct)*
- [ ] Packet delay (fixed)
- [x] **Delay variation (variable)** *(Correct)*

> **Explanation:** Network latency can be broken down into propagation delay, serialization delay, processing delay, and delay variation.

#### Q3. Which of the following is not a QoS implementation model?

- [ ] IntServ
- [x] **Expedited forwarding** *(Correct)*
- [ ] Best effort
- [ ] DiffServ

> **Explanation:** Best effort, IntServ, and DiffServ are the three QoS implementation models.

#### Q4. Which of the following is the QoS implementation model that requires a signaling protocol?

- [x] **IntServ** *(Correct)*
- [ ] Best Effort
- [ ] DiffServ
- [ ] RSVP

> **Explanation:** IntServ uses Resource Reservation Protocol (RSVP) to reserve resources throughout a network for a specific application and to provide call admission control (CAC) to guarantee that no other IP traffic can use the reserved bandwidth.

#### Q5. Which of the following is the most popular QoS implementation model?

- [ ] IntServ
- [ ] Best effort
- [x] **DiffServ** *(Correct)*
- [ ] RSVP

> **Explanation:** DiffServ is the most popular and most widely deployed QoS model. It was designed to address the limitations of the best effort and IntServ.

#### Q6. True or false: Traffic classification should always be performed in the core of the network.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Packet classification should take place at the network edge, as close to the source of the traffic as possible, in an effort to provide an end-to-end QoS experience.

#### Q7. The 16-bit TCI field is composed of which fields? (Choose three.)

- [x] **Priority Code Point (PCP)** *(Correct)*
- [ ] Canonical Format Identifier (CFI)
- [ ] User Priority (PRI)
- [x] **Drop Eligible Indicator (DEI)** *(Correct)*
- [x] **VLAN Identifier (VLAN ID)** *(Correct)*

> **Explanation:** The TCI field is a 16-bit field composed of the 3-bit Priority Code Point (PCP) field (formerly PRI), the 1-bit Drop Eligible Indicator (DEI) field (formerly CFI), and the 12-bit VLAN Identifier (VLAN ID) field.

#### Q8. True or false: The DiffServ field is an 8-bit Differentiated Services Code Point (DSCP) field that allows for classification of up to 64 values (0 to 63).

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** The IPv4 ToS field and the IPV6 traffic class field were redefined as an 8-bit Differentiated Services (DiffServ) field. The DiffServ field is composed of a 6-bit Differentiated Services Code Point (DSCP) field that allows for classification of up to 64 values (0 to 63) and a 2-bit Explicit Congestion Notification (ECN) field.

#### Q9. Which of the following is not a QoS PHB?

- [x] **Best Effort (BE)** *(Correct)*
- [ ] Class Selector (CS)
- [ ] Default Forwarding (DF)
- [ ] Assured Forwarding (AF)
- [ ] Expedited Forwarding (EF)

> **Explanation:** Four PHBs have been defined and characterized for general use:
>
> - **Class Selector (CS) PHB:** The first 3 bits of the DSCP field are used as CS bits; the class selector bits make DSCP backward compatible with IP Precedence because IP Precedence uses the same 3 bits to determine class.
> - **Default Forwarding (DF) PHB:** Used for best-effort service.
> - **Assured Forwarding (AF) PHB:** Used for guaranteed bandwidth service.
> - **Expedited Forwarding (EF) PHB:** Used for low-delay service.

#### Q10. Which traffic conditioning tool can be used to drop or mark down traffic that goes beyond a desired traffic rate?

- [x] **Policers** *(Correct)*
- [ ] Shapers
- [ ] WRR
- [ ] None of the above

> **Explanation:** Policers drop or re-mark incoming or outgoing traffic that goes beyond a desired traffic rate.

#### Q11. What does Tc stand for? (Choose two.)

- [x] **Committed time interval** *(Correct)*
- [ ] Token credits
- [x] **Bc bucket token count** *(Correct)*
- [ ] Traffic control

> **Explanation:** The Committed Time Interval (Tc) is the time interval in milliseconds (ms) over which the Committed Burst (Bc) is sent. Tc can be calculated with the formula Tc = (Bc [bits] / CIR [bps]) × 1000. For single-rate three-color markers/policers (srTCMs) and two-rate three-color markers/policers (trTCMs), Tc can also refer to the Bc Bucket Token Count (Tc), which is the number of tokens in the Bc bucket.

#### Q12. Which of the following are the recommended congestion management mechanisms for modern rich-media networks? (Choose two.)

- [x] **Class-based weighted fair queuing (CBWFQ)** *(Correct)*
- [ ] Priority queuing (PQ)
- [ ] Weighted RED (WRED)
- [x] **Low-latency queuing (LLQ)** *(Correct)*

> **Explanation:** CBWFQ and LLQ provide real-time, delay-sensitive traffic bandwidth and delay guarantees while not starving other types of traffic.

#### Q13. Which of the following is a recommended congestion-avoidance mechanism for modern rich-media networks?

- [x] **Weighted RED (WRED)** *(Correct)*
- [ ] Tail drop
- [ ] FIFO
- [ ] RED

> **Explanation:** WRED provides congestion avoidance by selectively dropping packets before the queue buffers are full. Packet drops can be manipulated by traffic weights denoted by either IP Precedence (IPP) or DSCP. Packets with lower IPP values are dropped more aggressively than are those with higher IPP values; for example, IPP 3 would be dropped more aggressively than IPP 5 or DSCP, and AFx3 would be dropped more aggressively than AFx2, and AFx2 would be dropped more aggressively than AFx1.

---

## Module 15: Quiz – IP Services

*Source: [https://itexamanswers.net/chapter-15-quiz-ip-services-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-15-quiz-ip-services-answers-ccnpv8-encor.html)*

### Module 15 — Quiz

#### Q1. A company designs its network so that the PCs in the internal network are assigned IP addresses from DHCP servers, and the packets that are sent to the Internet are translated through a NAT-enabled router. What type of NAT enables the router to populate the translation table from a pool of unique public addresses, as the PCs send packets through the router to the Internet?

- [ ] static NAT
- [x] **dynamic NAT** *(Correct)*
- [ ] PAT
- [ ] ARP

> **Explanation:** ARP is the address resolution protocol and is used to obtain the MAC address of the destination device. Static NAT is a one-to-one mapping between the local and global addresses of a device. PAT, otherwise known as NAT overload, maps multiple private IP addresses to a singular public address or group of addresses. Dynamic NAT uses a pool of public IP addresses and assigns them to requesting devices on a first-come, first-served basis. In the case of dynamic NAT, each device would have a unique public IP address from the pool of public IP addresses as the source IP address in the packets that they send.

#### Q2. Which FHRP has routers with the roles of active virtual gateway and active virtual forwarder?

- [x] **GLBP** *(Correct)*
- [ ] HSRP
- [ ] VRRPv2
- [ ] VRRPv3

> **Explanation:** GLBP has active virtual gateway and active virtual forwarder as router roles.

#### Q3. When dynamic NAT without overloading is being used, what happens if seven users attempt to access a public server on the Internet when only six addresses are available in the NAT pool?

- [ ] No users can access the server.
- [x] **The request to the server for the seventh user fails.** *(Correct)*
- [ ] All users can access the server.
- [ ] The first user gets disconnected when the seventh user makes the request.

> **Explanation:** If all the addresses in the NAT pool have been used, a device must wait for an available address before it can access the outside network.

#### Q4. What is the default GLBP load-balancing mechanism?

- [x] **round robin** *(Correct)*
- [ ] weighted
- [ ] host-dependent
- [ ] fair weighted queue

> **Explanation:** GLBP weighted and host-dependent load-balancing mechanisms are not default and must be specifically configured. Fair weighted queue is a QoS mechanism.

#### Q5. A network administrator wants to examine the active NAT translations on a border router. Which command would perform the task?

- [x] **Router# show ip nat translations** *(Correct)*
- [ ] Router# show ip nat statistics
- [ ] Router# clear ip nat translations
- [ ] Router# debug ip nat translations

> **Explanation:** The `clear ip nat translations` command clears all dynamic address translation entries from the NAT translation table. The `debug ip nat` command is used to verify the operation of NAT. The `show ip nat statistics` command displays information about the total number of active translations, NAT configuration parameters, the number of addresses in the pool, and the number that have been allocated. The `show ip nat translations` command displays the active NAT translations.

#### Q6. Which command is used to configure a Cisco router as an authoritative NTP server?

- [x] **ntp master 1** *(Correct)*
- [ ] ntp server 172.16.16.100
- [ ] ntp broadcast client
- [ ] clock set 11:00:00 DEC 20 2020

> **Explanation:** Routers that will serve as NTP masters (servers) must be configured with the `ntp master` command. A client is configured with the `ntp server` command so that the client can locate the NTP master. The `ntp broadcast client` command allows NTP to use broadcast messages. The `clock set` command is used to set the time on a router or switch.

#### Q7. What is a feature of the NTP synchronization process?

- [x] **An NTP client can synchronize large time discrepancies to almost perfect accuracy within a few NTP server polling cycles.** *(Correct)*
- [ ] All NTP clients will synchronize to within a fraction of a second accuracy within two polling cycles with the NTP server.
- [ ] NTP synchronization requires an NTP client to regularly poll a minimum of two NTP servers.
- [ ] The rate at which an NTP client device maintains time does not deviate from device to device.

> **Explanation:** Although an NTP client can synchronize a large time discrepancy to within a couple of seconds of accuracy with a few cycles of polling an NTP server, an accuracy of tens of milliseconds requires hours or days of polling. NTP synchronization requires an NTP client to regularly poll just one NTP server. The rate at which an NTP client device maintains time can deviate from device to device, with this deviation minimized by using NTP to poll an NTP server.

#### Q8. From the perspective of managing a network, what are three reasons why it is important that the time be synchronized between network devices? (Choose three.)

- [x] **managing passwords that change at specific time intervals** *(Correct)*
- [x] **exchanging encryption keys** *(Correct)*
- [x] **troubleshooting network devices** *(Correct)*
- [ ] enabling dynamic routing protocols to converge
- [ ] ensuring that FHRP operates as expected
- [ ] optimizing Cisco Express Forwarding

> **Explanation:** It is important that the time be synchronized between network devices to manage passwords that change at specific time intervals, to exchange encryption keys, to check validity of certificates based on expiration date and time, to correlate security-based events across multiple devices, and to troubleshoot network devices effectively. Dynamic routing protocols, FHRP, and CEF do not require time synchronization between network devices.

#### Q9. Network resiliency is a key component of a network design. Which two mechanisms will provide redundancy and resiliency for Layer 2 and Layer 3 devices? (Choose two.)

- [x] **FHRP** *(Correct)*
- [x] **STP** *(Correct)*
- [ ] HDLC
- [ ] DTP
- [ ] VPN

> **Explanation:** STP (Spanning Tree Protocol, including RSTP and RSTP+) and FHRP (First Hop Redundancy Protocols such as HSRP, VRRP, and GLBP) prevent switching loops, provide link-specific failover, and provide Layer 3 recovery. HDLC is a WAN technology; DTP is a Layer 2 trunk configuration protocol; and VPNs provide data communications security.

#### Q10. If VRRP is operating correctly across two routers and the preferred active router fails, which router takes over as the LAN gateway?

- [x] **backup router** *(Correct)*
- [ ] master router
- [ ] designated router
- [ ] backup designated router
- [ ] standby router
- [ ] active virtual router

> **Explanation:** The current active VRRP router is the master router with the backup router configured to takeover if the master router fails. HSRP has a standby router and GLBP uses a virtual active router. Designated router and backup designated router are OSPF roles.

#### Q11. If an NTP client is configured to communicate with multiple NTP servers, which server is used to synchronize time?

- [x] **the NTP server with the lowest stratum** *(Correct)*
- [ ] the NTP server with the highest stratum
- [ ] the first NTP server configured on the client
- [ ] the NTP server selected by a round robin process

> **Explanation:** The NTP client will use the NTP server with the lowest stratum to synchronize the time.

#### Q12. What is the purpose of HSRP?

- [x] **It provides a continuous network connection when a router fails.** *(Correct)*
- [ ] It prevents a rogue switch from becoming the STP root.
- [ ] It enables an access port to immediately transition to the forwarding state.
- [ ] It prevents malicious hosts from connecting to trunk ports.

> **Explanation:** HSRP is a first hop redundancy protocol and allows hosts to use multiple gateways through the use of a single virtual router.

#### Q13. What type of NAT performs a many-to-one address mapping between local and global addresses and uses source ports to uniquely identify sessions?

- [x] **PAT** *(Correct)*
- [ ] dynamic NAT
- [ ] static NAT
- [ ] NAT-PT

> **Explanation:** PAT is Port Address Translation and allows multiple addresses to be mapped to one, or to a few addresses, by tracking port numbers used in sessions between internal hosts and the Internet. PAT ensures that devices use a different TCP port number for each session with a server on the Internet.

### Module 15 — "Do I Know This Already?" Quiz

#### Q1. NTP uses the concept of ________ to calculate the accuracy of the time source.

- [ ] administrative distance
- [x] **stratum** *(Correct)*
- [ ] atomic half-life
- [ ] deviation time

> **Explanation:** NTP uses the stratum to measure the number of hops a device is from a time source to provide a sense of time accuracy.

#### Q2. True or false: An NTP client can be configured with multiple NTP servers and can synchronize its local clock with all the servers.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** An NTP client can be configured with multiple NTP servers but can synchronize its time with only one active NTP server. Only during failure does the NTP client use a different NTP server.

#### Q3. In a resilient network topology, first-hop redundancy protocols (FHRP) overcome the limitations of which of the following? (Choose two.)

- [x] **Static default routes** *(Correct)*
- [ ] Link-state routing protocols
- [ ] Vector-based routing protocols
- [x] **A computer with only one default gateway** *(Correct)*

> **Explanation:** A first-hop redundancy protocol creates a virtual IP address for a default gateway, and this address can be used by computers or devices that only have a static default route.

#### Q4. Which of the following FHRPs are considered Cisco proprietary? (Choose two.)

- [ ] VRRP
- [x] **HSRP** *(Correct)*
- [x] **GLBP** *(Correct)*
- [ ] ODR

> **Explanation:** HSPR and GLBP are Cisco proprietary FHRPs.

#### Q5. Which of the following commands defines the HSRP instance 1 VIP gateway instance 10.1.1.1?

- [x] **standby 1 ip 10.1.1.1** *(Correct)*
- [ ] hsrp 1 ip 10.1.1.1
- [ ] hsrp 1 vip 10.1.1.1
- [ ] hsrp 1 10.1.1.1

> **Explanation:** The HSRP VIP gateway instance is defined with the command **standby** *instance-id* **ip** *vip-address*.

#### Q6. Which of the following FHRPs supports load balancing?

- [ ] ODR
- [ ] VRRP
- [ ] HSRP
- [x] **GLBP** *(Correct)*

> **Explanation:** Gateway Load Balancing Protocol provides load-balancing support to multiple AVFs.

#### Q7. Which command displays the translation table on a router?

- [ ] show ip translations
- [ ] show ip xlate
- [ ] show xlate
- [x] **show ip nat translations** *(Correct)*

> **Explanation:** The command **show ip nat translations** displays the active translation table on a NAT device.

#### Q8. A router connects multiple private networks in the 10.0.0.0/8 network range to the Internet. A user’s IP address of 10.1.1.1 is considered the __________ IP address.

- [x] **inside local** *(Correct)*
- [ ] inside global
- [ ] outside local
- [ ] outside global

> **Explanation:** The router would be using a form of inside NAT, and the 10.1.1.1 IP address is the inside local IP address; the IP address that a server on the Internet would use for return traffic is the inside global address.

#### Q9. The IP translation table times out and clears dynamic TCP connection entries from the translation table after how long?

- [ ] 1 hour
- [ ] 4 hours
- [ ] 12 hours
- [x] **24 hours** *(Correct)*

> **Explanation:** The default NAT timeout is 24 hours.

---

## Module 16: Quiz – Overlay Tunnels

*Source: [https://itexamanswers.net/chapter-16-quiz-overlay-tunnels-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-16-quiz-overlay-tunnels-answers-ccnpv8-encor.html)*

### Module 16 — Quiz

#### Q14. What is a function of the GRE protocol?

- [ ] to configure the set of encryption and hashing algorithms that will be used to transform the data sent through the IPsec tunnel
- [x] **to encapsulate multiple OSI Layer 3 protocol packet types inside an IP tunnel** *(Correct)*
- [ ] to configure the IPsec tunnel lifetime
- [ ] to provide encryption through the IPsec tunnel

> **Explanation:** The transform set is the set of encryption and hashing algorithms that will be used to transform the data sent through the IPsec tunnel. GRE supports multiprotocol tunneling. It can encapsulate multiple OSI Layer 3 protocol packet types inside an IP tunnel. Routing protocols that are used across the tunnel enable dynamic exchange of routing information in the virtual network. GRE does not provide encryption.

#### Q15. Refer to the exhibit. A tunnel was implemented between routers R1 and R2. Which two conclusions can be drawn from the R1 command output? (Choose two.)

![Module 16 Module Quiz Q15 Exhibit](ccnp_encor_v8_quiz_images/mod16_01_2020-12-19_082307.jpg)

- [ ] This tunnel mode is not the default tunnel interface mode for Cisco IOS software.
- [ ] This tunnel mode provides encryption.
- [x] **The data that is sent across this tunnel is not secure.** *(Correct)*
- [ ] This tunnel mode does not support IP multicast tunneling.
- [x] **A GRE tunnel is being used.** *(Correct)*

> **Explanation:** According to the R1 output, a GRE tunnel mode was specified as the tunnel interface mode. GRE is the default tunnel interface mode for Cisco IOS software. GRE does not provide encryption or any other security mechanisms. Therefore, data that is sent across a GRE tunnel is not secure. GRE supports IP multicast tunneling.

#### Q16. For a VPN, which technology provides secure remote access over broadband?

- [ ] QoS
- [ ] ADSL
- [ ] LTE
- [x] **IPsec** *(Correct)*

> **Explanation:** The IPsec (IP Security) applies security at the network layer of the OSI model and is used to secure VPN communication.

#### Q17. What is the purpose of LISP?

- [ ] It authenticates vSmart controllers and SDWAN routers.
- [x] **It is an architecture created to address routing scalability problems.** *(Correct)*
- [ ] It provides a permanent control plane connection over a DTLS tunnel.
- [ ] It performs load balancing of SD-WAN routers across vSmart controllers.

> **Explanation:** Locator/Identifier Separation Protocol (LISP) is used by Internet providers, data centers, branch networks, and campus networks to address routing scalability problems and provide an overlay tunneling technology.

#### Q18. Which two protocols must be allowed for an IPsec VPN tunnel is operate properly? (Choose two.)

- [x] **50** *(Correct)*
- [x] **51** *(Correct)*
- [ ] 168
- [ ] 169
- [ ] 500
- [ ] 501

> **Explanation:** ESP uses protocol 50. AH uses protocol 51. ISAKMP uses UDP port 500.

#### Q19. What is the purpose of a VXLAN?

- [ ] It provides site-to-site VPNs between cloud providers.
- [ ] It is an architecture created to address routing scalability problems.
- [x] **It provides Layer 2 and Layer 3 overlay networks across a Layer 3 underlay network.** *(Correct)*
- [ ] It encapsulates a variety of network layer protocols inside virtual point-to-point links.

> **Explanation:** A virtual extensible local-area network (VXLAN) helps when virtualization is used and with Layer 2 problems that have arisen as a result. VXLAN extends Layer 2 and Layer 3 overlay networks over a Layer 3 underlay network using MAC-in IP/UDP tunneling.

#### Q20. What are the two peer authentication methods used by IPsec? (Choose two.)

- [x] **PSK** *(Correct)*
- [ ] GRE
- [ ] HMAC
- [ ] MD5
- [x] **RSA signatures** *(Correct)*

> **Explanation:** IPsec can use pre-shared keys (PSK) and RSA signatures for peer authentication. GRE (Generic Routing Encapsulation) is a mechanism to implement a VPN. HMAC and MD5 relate to hashing algorithms not authentication processes.

#### Q21. When GRE is configured on a router, what do the tunnel source and tunnel destination addresses on the tunnel interface refer to?

- [ ] the IP addresses of the two LANs that are being connected together by the VPN
- [ ] the IP address of host on the LAN that is being extended virtually
- [x] **the IP addresses at each end of the WAN link between the routers** *(Correct)*
- [ ] the IP addresses of tunnel interfaces on intermediate routers between the connected routers

vA site-to-site VPN is established with a GRE tunnel. It does not link two LANs, but rather it extends the reach of a single LAN across a WAN. Tunnel interfaces are configured on routers at each end of the VPN, not in the intermediate routers.[/alert-success]

#### Q22. How does LISP resolve an EID into an RLOC?

- [ ] by using DNS
- [x] **by sending a map request to the MR** *(Correct)*
- [ ] by tunneling data from the interior routing protocol
- [ ] by encapsulating the EID packet and adding an outer header with the RLOC IP address

> **Explanation:** The map resolver (MR) is a device such as a router that consults with the map server (MS) to locate and communicate with the proper tunnel router. This router then sends a map reply message to the originating router that includes the endpoint identifier (EID) to routing locator (RLOC) mapping.

#### Q23. Which algorithm is an asymmetrical key cryptosystem?

- [x] **RSA** *(Correct)*
- [ ] AES
- [ ] 3DES
- [ ] DES

> **Explanation:** RSA is a cryptosystem for asymmetrical keys. AES, DES, and 3DES are all symmetric key cryptosystems.

#### Q24. Which remote access implementation scenario will support the use of generic routing encapsulation tunneling?

- [ ] a mobile user who connects to a router at a central site
- [ ] a branch office that connects securely to a central site
- [ ] a mobile user who connects to a SOHO site
- [x] **a central site that connects to a SOHO site without encryption** *(Correct)*

> **Explanation:** The GRE tunneling protocol is used for site-to-site VPNs, not for remote access VPNs for mobile users. GRE alone does not provide any encryption, so the traffic is not secure between the endpoints.

#### Q25. Which UDP port number is assigned to VXLAN by IANA?

- [ ] 4341
- [ ] 4342
- [x] **4789** *(Correct)*
- [ ] 8472

> **Explanation:** Linux servers use UDP port number 8472 for VXVLAN by default, but the IANA-issued port number is 4789. Port 4341 and 4342 are used with LISP.

### Module 16 — "Do I Know This Already?" Quiz

#### Q1. Which of the following commands are optional for GRE configuration? (Choose two.)

- [ ] tunnel source {ip-address | interface-id}
- [ ] tunnel destination ip-address
- [x] **tunnel mode gre {ip | ipv6}** *(Correct)*
- [x] **keepalive** *(Correct)*

> **Explanation:** When configuring a tunnel interface, the default mode is GRE, so there is no need to specify the tunnel mode with the command tunnel mode gre {ip | ipv6}. The command is useful when the tunnel mode is changed to another type (such as IPsec) and there is a need to change the tunnel mode back to GRE.
>
> The **keepalive** command is also optional. It is used to make sure the other end of the tunnel is operational. This command does not need to be configured on both ends of the tunnel in order to work.

#### Q2. True or false: GRE was originally created to provide transport for non-routable legacy protocols.

- [x] **True** *(Correct)*
- [ ] False

> **Explanation:** GRE was originally created to provide transport for non-routable legacy protocols such as Internetwork Packet Exchange (IPX) across an IP network, and it is now more commonly used as an overlay for IPv4 and IPv6.

#### Q3. Which of the following should not be dynamically advertised via an IGP into a GRE tunnel?

- [ ] Loopback interfaces
- [x] **The GRE tunnel source interface or source IP address** *(Correct)*
- [ ] Connected interfaces
- [ ] The GRE tunnel IP address

> **Explanation:** The tunnel source interface or source IP address should not be advertised into a GRE tunnel because it would cause recursive routing issues.

#### Q4. Which of the following are modes of packet transport supported by IPsec? (Choose two.)

- [x] **Tunnel mode** *(Correct)*
- [ ] Transparent mode
- [x] **Transport mode** *(Correct)*
- [ ] Crypto mode

> **Explanation:** Traditional IPsec provides two modes of packet transport: tunnel mode and transport mode.

#### Q5. Which of the following are encryption protocols that should be avoided? (Choose two.)

- [x] **DES** *(Correct)*
- [x] **3DES** *(Correct)*
- [ ] AES
- [ ] GCM
- [ ] GMAC

> **Explanation:** DES and 3DES are weak encryption protocols that are no longer recommended for use.

#### Q6. Which of the following is the message exchange mode used to establish an IKEv1 IPsec SA?

- [ ] Main mode
- [ ] Aggressive mode
- [x] **Quick mode** *(Correct)*
- [ ] CREATE_CHILD_SA

> **Explanation:** The message exchange method used to establish an IPsec SA for IKEv1 is known as quick mode. Main mode and aggressive mode are IKEv1 methods used to establish IKE SAs. For IKEv2, IKE_Auth creates an IPsec SA. If additional IPsec SAs are needed, a CREATE_CHILD_SA exchange is used to establish them.

#### Q7. LISP separates IP addresses into which of the following? (Choose two.)

- [x] **RLOCs** *(Correct)*
- [ ] LISP entities
- [ ] Subnets and hosts
- [x] **EIDs** *(Correct)*

> **Explanation:** LISP separates IP addresses into endpoint identifiers (EIDs) and routing locators (RLOCs).

#### Q8. What is the destination UDP port used by the LISP data plane?

- [x] **4341** *(Correct)*
- [ ] 4143
- [ ] 4342
- [ ] 4142

> **Explanation:** The destination UDP port used by the LISP data plane is 4341. UDP port 4342 is used for LISP’s control plane messages.

#### Q9. True or false: ETRs are the only devices responsible for responding to map requests originated by ITRs.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** An ETR may also request that the MS answer map requests on its behalf by setting the proxy map reply flag (P-bit) in the map register message.

#### Q10. Which of the following UDP ports is the UDP port officially assigned by the IANA for VXLAN?

- [ ] 8947
- [x] **4789** *(Correct)*
- [ ] 8472
- [ ] 4987

> **Explanation:** The IANA’s assigned VXLAN UDP destination port is 4789, while for Linux it is port 8472. The reason for this discrepancy is that when VXLAN was first implemented in Linux, the VXLAN UDP destination port had not yet been officially assigned, and Linux decided to use port 8472 because many vendors at the time were using that value.

#### Q11. True or false: The VXLAN specification defines a data plane and a control plane for VXLAN.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** The VXLAN specification defines VXLAN as a data plane protocol, but it does not define a VXLAN control plane, which was left open to be used with any control plane.

---

## Module 17: Quiz – Wireless Signals and Modulation

*Source: [https://itexamanswers.net/chapter-17-quiz-wireless-signals-and-modulation-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-17-quiz-wireless-signals-and-modulation-answers-ccnpv8-encor.html)*

### Module 17 — Quiz

#### Q1. When are two wireless signals said to be in phase?

- [ ] when two identical signals are produced and one signal is slightly delayed from the other
- [ ] when two identical signals are produced exactly at the same time and their cycles vary slightly
- [x] **when two identical signals are produced exactly at the same time and their cycles match up** *(Correct)*
- [ ] when two different signals are produced and one signal is slightly delayed from the other

> **Explanation:** Signals that are in phase, described as two identical signals that are produced exactly at the same time with matching cycles, tend to add together whereas signals out of phase cancel each other out.

#### Q2. What two IEEE 802.11 wireless standards operate only in the 5 GHz range? (Choose two.)

- [x] **802.11a** *(Correct)*
- [ ] 802.11b
- [ ] 802.11g
- [ ] 802.11n
- [x] **802.11ac** *(Correct)*
- [ ] 802.11ad

> **Explanation:** The 802.11a and 802.11ac standards operate only in the 5 GHZ range. The 802.11b and 802.11g standards operate only in the 2.4 GHz range. The 802.11n standard operates in both the 2.4 and 5 GHz ranges. The 802.11ad standard operates in the 2.4, 5, and 60 GHz ranges.

#### Q3. A wireless engineer is comparing wireless survey scans from the previous network engineer and finds a report of RSSI values. Which RSSI value indicates the strongest signal power level?

- [ ] 0
- [ ] 1
- [x] **255** *(Correct)*
- [ ] 256

> **Explanation:** The received signal strength indicator (RSSI) scale uses relative values ranging from 0 to 255, where 0 is the weakest and 255 is the strongest.

#### Q4. Which MIMO device supports three spatial streams with two receivers and three transmitters?

- [ ] 3x3:3 device
- [x] **3x2:3 device** *(Correct)*
- [ ] 2x3:3 device
- [ ] 2x3:2 device

> **Explanation:** The number of spatial streams supported by a device is designated by a colon and a number being added to the MIMO radio specification of TxR. Three transmitters and two receivers would be displayed as 3x2, followed by the addition of three spatial streams to display as 3x2:3.

#### Q5. How is a wavelength commonly described as the signal moves through free space?

- [ ] A wavelength is the measure of the number of times the signal makes one complete up and down cycle in a single second.
- [ ] A wavelength is the measure of shift in time relative to the start of a cycle.
- [x] **A wavelength is the measure of the physical distance that a wave travels over one complete cycle.** *(Correct)*
- [ ] A wavelength is the measure of the complete RF signal as it spills above and below a center frequency.

> **Explanation:** The wavelength of an RF signal is designated by the Greek symbol lambda and is a measure of the physical distance that a wave travels over one complete cycle.

#### Q6. How is the frequency of a wave measured?

- [ ] the number of seconds the signal takes to complete one up and down cycle
- [x] **the number of times the signal makes one complete up and down cycle in 1 second** *(Correct)*
- [ ] the number of times the signal makes one complete up and down cycle in 2 seconds
- [ ] the number of seconds the signal takes to complete two up and down cycles

> **Explanation:** The frequency of a wave is measured by counting the number of times the signal makes one complete up and down cycle in a single second.

#### Q7. How will a wireless device use dynamic rate shifting to maintain data integrity as a mobile user moves farther and farther away from the wireless transmitter?

- [x] **The wireless device will use a lower data rate.** *(Correct)*
- [ ] The wireless device will use an increased data rate.
- [ ] The wireless device will use maximal-ratio combining.
- [ ] The wireless device will use transmit beamforming.

> **Explanation:** Dynamic rate shifting will maintain the integrity of data by triggering a shift to a less complex modulation and coding scheme, which will also result in a lower data rate between the wireless device and distancing mobile user.

#### Q8. Which three attributes can be altered to indicate that information is being carried over an RF signal? (Choose three.)

- [ ] channel width
- [x] **frequency** *(Correct)*
- [x] **amplitude** *(Correct)*
- [x] **phase** *(Correct)*
- [ ] channel spacing
- [ ] wave propagation

> **Explanation:** Frequency, phase, and amplitude are the three attributes that can be altered when indicating that information is being carried on an RF signal.

#### Q9. Refer to the exhibit. It displays the sources of A, B, and C and the corresponding absolute power of each. In comparing source A and B, how much greater is the signal strength of source B than the strength of A?

![Module 17 Module Quiz Q9 Exhibit](ccnp_encor_v8_quiz_images/mod17_01_2020-12-19_095232.jpg)

- [ ] 3 dB
- [ ] 4 dB
- [x] **6 dB** *(Correct)*
- [ ] 30 dB

> **Explanation:** Source B is four times the value of source A. Each time you double a value, simply add 3 dB. If you double source A from 10 mW to 20 mW you add 3 dB. If you double 20 mW to 40 mW you now add an additional 3 dB. Add the first 3 dB to the second 3 dB and you can conclude that the signal strength of source B is 6 dB greater than source A.

#### Q10. How is the strength or amplitude of an RF signal measured?

- [x] **It is measured by the height from the top peak to the bottom peak of the waveform of a signal.** *(Correct)*
- [ ] It is measured by the number of times the signal makes one complete up and down cycle in a single second.
- [ ] It is measured from the center of one peak to the center of the next peak.
- [ ] It is measured by the physical distance that a wave travels over one complete cycle.

> **Explanation:** The amplitude or strength of an RF signal is measured in the height from the top peak to the bottom peak of the waveform of a signal.

#### Q11. How can an 802.11ac wireless device use transmit beamforming to more efficiently reach a client location?

- [ ] The same signal can be provided to each transmitting antenna with a slight alteration to the phase of the signal so that the resulting signals will all arrive out of phase at the receiver.
- [x] **The same signal can be provided to each transmitting antenna with a slight alteration to the phase of the signal so that the resulting signals will all arrive in phase at the receiver.** *(Correct)*
- [ ] A different signal can be provided to each transmitting antenna with a slight alteration to the phase of the signal so that the resulting signals will all arrive in phase at the receiver.
- [ ] A diferent signal can be provided to each transmitting antenna with a slight alteration to the phase of the signal so that the resulting signals will all arrive out of phase at the receiver.

> **Explanation:** When the same signal is provided to each transmitting antenna with a slight alteration to the phase of the signal, this will result in the signals arriving in phase at the receiver. These in phase signals will have a constructive effect and improve the signal quality and signal-to-noise ratio.

#### Q12. A wireless engineer is deploying wireless network devices and client devices that support both 2.4 GHz and 5 GHz transmitters. Which concern should the wireless engineer consider in the deployment of this technology?

- [x] **The 5 GHz band will suffer from a greater free space path loss than the 2.4 GHz band.** *(Correct)*
- [ ] The 2.4 GHz band will require additional EIRP to match the range of the 5 GHz band.
- [ ] The 2.4 GHz band will suffer from a greater free space path loss than the 5 GHz band.
- [ ] The 5 GHz band will suffer from free space path loss only while transmitting a signal roughly 3 meters or further from an antenna.

> **Explanation:** Free space path loss can be measured even at 1 meter away from an antenna and is greater in the 5 GHz band than in the 2.4 GHz band.

### Module 17 — "Do I Know This Already?" Quiz

#### Q1. Two transmitters are each operating with a transmit power level of 100 mW. When you compare the two absolute power levels, what is the difference in dB?

- [x] **0 dB** *(Correct)*
- [ ] 20 dB
- [ ] 100 dB
- [ ] You can’t compare power levels in dB.

> **Explanation:** When the two power levels are the same, the result is 0 dB. As long as you remember the first handy 0 dB fact, you will find exam questions like this easy. If not, you will need to remember that dB = 10log 10 (100 mW / 100 mW) = 10log 10 (1) = 0 dB.

#### Q2. A transmitter is configured to use a power level of 17 mW. One day it is reconfigured to transmit at a new power level of 34 mW. How much has the power level increased, in dB?

- [ ] 0 dB
- [ ] 2 dB
- [x] **3 dB** *(Correct)*
- [ ] 17 dB
- [ ] None of these answers are correct; you need a calculator to figure this out.

> **Explanation:** At first glance, 17 mW and 34 mW might seem like odd numbers to work with. Notice that if you double 17, you get 34. The second handy dB fact says that doubling a power level will increase the dB value by 3.

#### Q3. Transmitter A has a power level of 1 mW, and transmitter B is 100 mW. Compare transmitter B to A using dB, and then identify the correct answer from the following choices.

- [ ] 0 dB
- [ ] 1 dB
- [ ] 10 dB
- [x] **20 dB** *(Correct)*
- [ ] 100 dB

> **Explanation:** Start with transmitter A’s level of 1 mW and try to figure out some simple operations that can be used to get to transmitter B’s level of 100 mW. Remember the handy dB facts, which use multiplication by 2 and 10. In this case, 1 mW × 10 = 10mW × 10 = 100 mW. Each multiplication by 10 adds 10 dB, so the end result is 10 + 10 = 20 dB. Notice that transmitter B is being compared to A (the reference level), which is 1 mW. You could also state the end result in dB-milliwatt (dBm).

#### Q4. A transmitter normally uses an absolute power level of 100 mW. Through the course of needed changes, its power level is reduced to 40 mW. What is the power-level change in dB?

- [ ] 2.5 dB
- [ ] 4 dB
- [x] **−4 dB** *(Correct)*
- [ ] −40 dB
- [ ] None of these answers are correct; where is that calculator?

> **Explanation:** This question involves a reduction in the power level, so the dB value must be negative. Try to find a simple way to start with 100 and get to 40 by multiplying or dividing by 2 or 10. In this case, 100 / 10 = 10; 10 × 2 = 20; 20 × 2 = 40. Dividing by 10 reduced the dB value by 10 dB; then multiplying by 2 increased the total by +3dB; multiplying again by 2 increased the total by +3 more dB. In other words, dB = −10 + 3 + 3 = −4 dB.

#### Q5. Consider a scenario with a transmitter and a receiver that are separated by some distance. The transmitter uses an absolute power level of 20 dBm. A cable connects the transmitter to its antenna. The receiver also has a cable connecting it to its antenna. Each cable has a loss of 2 dB. The transmitting and receiving antennas each have a gain of 5 dBi. What is the resulting EIRP?

- [ ] +20 dBm
- [x] **+23 dBm** *(Correct)*
- [ ] +26 dBm
- [ ] +34 dBm
- [ ] None of these answers are correct.

> **Explanation:** Remember that the EIRP involves radiated power, and that is calculated using only the transmitter components. The EIRP is the sum of the transmitter power level (+20 dBm), the cable loss (−2 dB), and the antenna gain (+5 dBi). Therefore, the EIRP is +23 dBm.

#### Q6. A receiver picks up an RF signal from a distant transmitter. Which one of the following represents the best signal quality received? Example values are given in parentheses.

- [ ] Low SNR (10 dB), low RSSI (−75 dBm)
- [ ] High SNR (30 dB), low RSSI (−75 dBm)
- [ ] Low SNR (10 dB), high RSSI (−55 dBm)
- [x] **High SNR (30 dB), high RSSI (−55 dBm)** *(Correct)*

> **Explanation:** A high SNR is best, where the received signal strength is more elevated above the noise floor. A 30 dBm SNR separates the signal from the noise more than a 10 dBm SNR does. Likewise, a higher RSSI value means that the signal strength alone is higher. When RSSI values are presented in dBm, remember that 0 dBm is high, while −100 dBm is very low.

#### Q7. Which one of the following is the primary cause of free space path loss?

- [x] **Spreading** *(Correct)*
- [ ] Absorption
- [ ] Humidity levels
- [ ] Magnetic field decay

> **Explanation:** Energy traveling in an electromagnetic wave spreads in three dimensions, weakening the signal strength over a distance.

#### Q8. Which one of the following has the shortest effective range in free space, assuming that the same transmit power level is used for each?

- [ ] An 802.11g device
- [x] **An 802.11a device** *(Correct)*
- [ ] An 802.11b device
- [ ] None of these answers

> **Explanation:** The 802.11b and g devices operate at 2.4 GHz, which is less affected by free space loss than the 802.11a device, at 5 GHz.

#### Q9. QAM alters which of the following aspects of an RF signal? (Choose two.)

- [ ] Frequency
- [x] **Amplitude** *(Correct)*
- [x] **Phase** *(Correct)*
- [ ] Quadrature

> **Explanation:** Both 16-QAM and 64-QAM alter the amplitude and phase of a signal.

#### Q10. Suppose that an 802.11a device moves away from a transmitter. As the signal strength decreases, which one of the following might the device or the transmitter do to improve the signal quality along the way?

- [ ] Aggregate more channels
- [ ] Use more radio chains
- [ ] Switch to a more complex modulation scheme
- [x] **Switch to a less complex modulation scheme** *(Correct)*

> **Explanation:** By switching to a less-complex modulation scheme, more of the data stream can be repeated to overcome worsening RF conditions. This can be done automatically through DRS.

---

## Module 18: Quiz – Wireless Architecture Infrastructure

*Source: [https://itexamanswers.net/chapter-18-quiz-wireless-architecture-infrastructure-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-18-quiz-wireless-architecture-infrastructure-answers-ccnpv8-encor.html)*

### Module 18 — Quiz

#### Q13. What are the two locations that a WLC is commonly placed in when deploying a centralized wireless LAN topology? (Choose two.)

- [x] **implemented near the network core** *(Correct)*
- [x] **implemented within the data center** *(Correct)*
- [ ] implemented within the access layer
- [ ] implemented as software on an AP
- [ ] embedded within an access switch

> **Explanation:** A WLC deployed in a centralized or unified wireless LAN topology is commonly placed in a central location such as a data center or near the network core. A centralized WLC design facilitates the enforcement of wireless security policies.

#### Q14. How often are keepalives sent from an AP to a controller over a wired network?

- [ ] every 3 seconds
- [ ] every 6 seconds
- [ ] every 10 seconds
- [x] **every 30 seconds** *(Correct)*

> **Explanation:** By default, an AP will send a keepalive message every 30 seconds over a wired network to the WLC that it joined.

#### Q15. When considering the performance of a wireless antenna, what is a radiation pattern?

- [ ] a graph of the RF signal as a frequency compared to time
- [ ] a plot that shows the dynamic rate shifting of a wireless connection over varying distance
- [ ] a graph comparing the varying wireless antenna types and the measured distances achievable
- [x] **a plot that shows the relative signal strength around an antenna** *(Correct)*

> **Explanation:** Antenna pattern plots can be a bit confusing to interpret as they are placed on a 2D paper environment. However, it is important to review the radiation patterns, which are viewed as a plot that shows the relative signal strength of an antenna drawn out in a three-dimensional form on a two-dimensional medium.

#### Q16. Which statement describes an autonomous access point?

- [ ] It is used for networks that require a large number of access points.
- [x] **It is a standalone access point.** *(Correct)*
- [ ] It is server-dependent.
- [ ] It is managed by a WLAN controller.

> **Explanation:** An autonomous access point is used in environments that require a small number of access points. As network demands increase, more access points can be added to the environment with each access point acting independently of another. An autonomous access point can be configured using either a GUI or CLI.

#### Q17. When must both the `ip forward-protocol` and `ip helper-address` commands be entered on a Cisco device during a WLC deployment in order to successfully forward CAPWAP Discovery Requests?

- [x] **when a router is positioned between the WLC and the lightweight AP** *(Correct)*
- [ ] when an access switch is positioned between the WLC and the lightweight AP
- [ ] when a WLC is deployed within a centralized WLAN network topology
- [ ] when a WLC is deployed using an embedded access switch

> **Explanation:** A Cisco router separates broadcast domains and will prevent broadcasted CAPWAP Discovery Requests from being forwarded between a WLC and an access point. The `ip forward-protocol` and `ip helper-address` commands must be entered on the Cisco router to enable the forwarding of broadcast traffic to the specified WLC.

#### Q18. What is the function provided by CAPWAP protocol in a corporate wireless network?

- [x] **CAPWAP provides the encapsulation and forwarding of wireless user traffic between an access point and a wireless LAN controller.** *(Correct)*
- [ ] CAPWAP provides the encryption of wireless user traffic between an access point and a wireless client.
- [ ] CAPWAP provides connectivity between an access point using IPv6 addressing and a wireless client using IPv4 addressing.
- [ ] CAPWAP creates a tunnel on Transmission Control Protocol (TCP) ports in order to allow a WLC to configure an autonomous access point

> **Explanation:** CAPWAP is an IEEE standard protocol that enables a WLC to manage multiple APs and WLANs. CAPWAP is also responsible for the encapsulation and forwarding of WLAN client traffic between an AP and a WLC.

#### Q19. Which DHCP feature or option provides a list of suggested wireless controllers to a lightweight AP?

- [ ] DHCP option 150
- [x] **DHCP option 43** *(Correct)*
- [ ] DNS server IPs
- [ ] default router IP

> **Explanation:** A local DHCP server can provide an access point with an IP address and with DHCP option 43, which is a list of suggested WLC IP addresses.

#### Q20. What is the maximum recommended round-trip time between an access point and a controller when trying to maintain near real-time wireless communication?

- [ ] less than 50 ms
- [ ] less than 75 ms
- [x] **less than 100 ms** *(Correct)*
- [ ] less than 150 ms

> **Explanation:** The round-trip time (RTT) between an AP and a controller should be less than 100 ms so that wireless communication can be maintained in near real-time.

#### Q21. What is the default mode being used by a lightweight access point?

- [ ] sniffer
- [x] **local** *(Correct)*
- [ ] monitor
- [ ] bridge

> **Explanation:** The default lightweight mode is local and provides one or more functioning BSSs on a specific channel.

#### Q22. Which step can be taken to minimize downtime when moving APs from one controller to a new controller with a different code release?

- [x] **Predownload the new release to the APs to be moved.** *(Correct)*
- [ ] Configure the APs to be moved with the IP address of the new controller.
- [ ] Connect the new WLC as the primary controller and force the APs to join the new controller and automatically download the software release.
- [ ] Reboot the new controller with the software release and then join the current APs to it.

> **Explanation:** In order to best minimize downtime, it is recommended to download a new code release to a controller and delay any reboots. Next, the new release can be predownloaded to the APs. Both the controller and the APs can reboot during a maintenance window and load the new image.

#### Q23. What is a characteristic of a Yagi antenna that is used by Cisco Aironet Access Points?

- [ ] It provides 360-degree coverage.
- [x] **It can be used for long-distance Wi-Fi networking.** *(Correct)*
- [ ] It is also referred to as a "rubber duck" design.
- [ ] It has the same characteristics as an omnidirectional Wi-Fi antenna.

> **Explanation:** Yagi antennas are a type of directional radio antenna that can be used for long-distance Wi-Fi networking. They are typically used to extend the range of outdoor hotspots in a specific direction, owing to their high gain. Omnidirectional Wi-Fi antennas are also referred as a "rubber duck" design and provide 360-degree coverage.

#### Q24. What is a difference between autonomous APs and controller-based APs in wireless LANs?

- [ ] Controller-based APs support PAgP and LACP protocols, whereas autonomous APs do not.
- [x] **When wireless demands increase, controller-based APs provide a better solution than do autonomous APs.** *(Correct)*
- [ ] Autonomous APs are easier to configure and manage than are controller-based APs.
- [ ] Autonomous APs require no initial configuration, whereas the lightweight APs require an initial configuration before communicating with a WLAN controller.

> **Explanation:** When the wireless demands increase, more autonomous APs would be required. Each of them operates independently of the others and each one requires manual configuration and management. This would become overwhelming if many APs are needed. Controller-based APs require no initial configuration and are often called lightweight APs. Controller-based APs are useful in situations where many APs are required in the network. As more APs are added, each AP is automatically configured and managed by the WLC. The WLC does not support PaGP or LACP.

### Module 18 — "Do I Know This Already?" Quiz

#### Q1. Suppose that a lightweight AP in default local mode is used to support wireless clients. Which one of the following paths would traffic usually take when passing from one wireless client to another?

- [ ] Through the AP only
- [x] **Through the AP and its controller** *(Correct)*
- [ ] Through the controller only
- [ ] None of these answers (Traffic must go directly over the air.)

> **Explanation:** An AP transports client traffic through a tunnel back to a wireless LAN controller. Therefore, client-to-client traffic typically passes through both the AP, the controller, and back through the AP.

#### Q2. A centralized wireless network is built with 1 WLC and 32 lightweight APs. Which one of the following best describes the resulting architecture?

- [ ] A direct Layer 2 path from the WLC to each of the 32 APs, all using the same IP subnet
- [ ] A direct Layer 3 path from the WLC to each of the 32 APs, all using the same IP subnet
- [ ] 32 CAPWAP tunnels daisy-chained between the APs, one CAPWAP tunnel to the WLC
- [x] **32 CAPWAP tunnels—1 tunnel from the WLC to each AP, with no IP subnet restrictions** *(Correct)*

> **Explanation:** Because the network is built with a WLC and APs, CAPWAP tunnels are required. One CAPWAP tunnel connects each AP to the WLC, for a total of 32 tunnels. CAPWAP encapsulates wireless traffic inside an additional IP header, so the tunnel packets are routable across a Layer 3 network. That means the APs and WLC can reside on any IP subnet as long as the subnets are reachable. There are no restrictions for the APs and WLC to live on the same Layer 2 VLAN or Layer 3 IP subnet.

#### Q3. Which of the following unique features is true in an embedded wireless network architecture?

- [ ] An access layer switch can also function as an AP.
- [ ] All WLCs are converged into one device.
- [ ] Large groups of APs connect to a single access layer switch.
- [x] **An access layer switch can also function as a WLC.** *(Correct)*

> **Explanation:** In an embedded design, an access layer switch also functions as a WLC so that all user access (wired and wireless) converges in a single layer.

#### Q4. Which one of the following comes first in a lightweight AP’s state machine after it boots?

- [ ] Building a CAPWAP tunnel
- [x] **Discovering WLCs** *(Correct)*
- [ ] Downloading a configuration
- [ ] Joining a WLC

> **Explanation:** An AP discovers all possible WLCs before attempting to build a CAPWAP tunnel or join a controller.

#### Q5. If a lightweight AP needs to download a new software image, how does it get the image?

- [ ] From a TFTP server
- [ ] From an FTP server
- [x] **From a WLC** *(Correct)*
- [ ] You must preconfigure it.

> **Explanation:** After an AP boots, it compares its own software image to that of the controller it has joined. If the images differ, the AP downloads a new image from the controller.

#### Q6. Which of the following is not a valid way that an AP can learn of WLCs that it might join?

- [ ] Primed entries
- [ ] List from a previously joined controller
- [ ] DHCP
- [ ] Subnet broadcast
- [ ] DNS
- [x] **Over-the-air neighbor message from another AP** *(Correct)*

> **Explanation:** An AP can learn controller addresses by using any of the listed methods except for an over-the-air neighbor message. APs do send neighbor messages over the air, but they are used to discover neighboring APs—not potential WLCs to join.

#### Q7. If an AP tries every available method to discover a controller but fails to do so, what happens next?

- [ ] It broadcasts on every possible subnet.
- [ ] It tries to contact the default controller at 10.0.0.1.
- [x] **It reboots or starts discovering again.** *(Correct)*
- [ ] It uses IP redirect on the local router.

> **Explanation:** If an AP cannot find a viable controller, it reboots and tries the discovery process over again.

#### Q8. Which of the following is the most deterministic strategy you can use to push a specific AP to join a specific controller?

- [ ] Let the AP select the least-loaded controller
- [ ] Use DHCP option 43
- [ ] Specify the master controller
- [x] **Specify the primary controller** *(Correct)*

> **Explanation:** If the primary controller responds to an AP’s discovery methods, the AP will always try to join it first, ahead of any other controller. Configuring an AP with a primary controller is the most specific method because it points the AP to a predetermined controller. Other methods are possible, but they can yield ambiguous results that could send an AP to one of several possible controllers.

#### Q9. Which of the following antennas would probably have the greatest gain?

- [ ] Patch
- [x] **Dish** *(Correct)*
- [ ] Yagi
- [ ] Dipole
- [ ] Integrated

> **Explanation:** A parabolic dish antenna has the greatest gain because it focuses the RF energy into a tight beam.

#### Q10. An omnidirectional antenna usually has which of the following characteristics? (Choose two.)

- [x] **Low gain** *(Correct)*
- [ ] Small beamwidth
- [ ] High gain
- [ ] Zero gain
- [x] **Large beamwidth** *(Correct)*

> **Explanation:** An omnidirectional antenna is usually used to cover a large area. Therefore, it has a large beamwidth. Because it covers a large area, its gain is usually small.

---

## Module 19: Quiz – Understanding Wireless Roaming and Location Services

*Source: [https://itexamanswers.net/chapter-19-quiz-understanding-wireless-roaming-and-location-services-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-19-quiz-understanding-wireless-roaming-and-location-services-answers-ccnpv8-encor.html)*

### Module 19 — Quiz

#### Q25. What is a reason to specify lightweight APs and a WLAN controller as the major elements in a WLAN design?

- [ ] Lightweight APs can be controlled wirelessly.
- [ ] The design provides a user-friendly standalone operation.
- [x] **The design simplifies the deployment of roaming features.** *(Correct)*
- [ ] The design uses a single end-to-end VLAN to provide wireless roaming features.

> **Explanation:** A lightweight AP and a wireless LAN controller are used in a corporate wireless design. Multiple APs are controlled by a wireless LAN controller that can support wireless VoIP, wireless roaming, network management, and AP upgrades.

#### Q26. What is the minimum number of APs to be used to achieve an accurate location of wireless clients based on RSS values?

- [ ] 2
- [x] **3** *(Correct)*
- [ ] 4
- [ ] 5

> **Explanation:** To locate a device more accurately, an AP can use the received signal strength (RSS) of a client device as a measure of the distance between the two. However, if the distance is measured from a single AP only, it is difficult to determine where the client is situated in relation to the AP. A better solution is to obtain the same measurement from three or more APs, then correlate the results and determine where they intersect.

#### Q27. Which technique is used by Cisco WLCs to minimize the time required on key exchanges during roaming by using an amendment to WLAN standards to address fast roaming or fast BSS transition?

- [ ] key caching
- [x] **802.11r support** *(Correct)*
- [ ] intercontroller roaming
- [ ] Cisco Centralized Key Management (CCKM)

> **Explanation:** Cisco controllers offer three techniques to minimize the time and effort spent on key exchanges during roams:
>
> - **Cisco Centralized Key Management (CCKM):** One controller maintains a database of clients and keys on behalf of bound APs and provides them to other controllers and bound APs as needed during client roams.
> - **Key caching:** Each client maintains a list of keys used with prior AP associations and presents the keys as it roams.
> - **802.11r:** This 802.11 amendment addresses fast roaming or fast BSS transition. A client can cache a portion of the key of the authentication server and present that to future APs as it roams.

#### Q28. A company deploys a wireless network on campus. The network analysts use multiple APs to locate wireless clients based on the RSS values received by the APs. What is a reason that the method may not provide accurate location information all the time?

- [ ] The method assumes that the APs and client devices are Cisco products.
- [ ] The method assumes that the client devices are using intercontroller roaming.
- [ ] The method assumes that the client devices are using intracontroller roaming.
- [x] **The method assumes that the APs and client devices are in open free space with no physical obstacles.** *(Correct)*

> **Explanation:** The method to obtain the RSS values from three or more APs and correlate the results and determine where they intersect is based on the assumption that the APs and client devices are located in open free space, with nothing but free space path loss to attenuate the RF signal. In a normal environment, the APs and clients exist in buildings where physical objects, such as walls, doors, windows, furniture, cubicles, and shelving, also exist and get in the way of the RF signals. Usually the signals can pass through various materials but get attenuated along the way. That further complicates determining device location accurately.

#### Q29. What is a difficulty in locating a wireless client according to the location of the AP to which the client is currently joined?

- [ ] The client may roam away from the AP.
- [ ] The client may fail to associate with the AP.
- [ ] The client may fail to authenticate with the AP.
- [x] **The client location target may not be granular enough.** *(Correct)*

> **Explanation:** Before each wireless client can use the network, it must first be authenticated and associated by an AP. Thus, a client can be located according to the AP to which it is currently joined. However, that may not be granular enough for every use case because one AP might cover a large area.

#### Q30. A company is deploying a wireless network on campus using the lightweight AP topology. Which two types of roaming could occur? (Choose two.)

- [ ] end user roaming
- [ ] enterprise roaming
- [ ] autonomous roaming
- [x] **intercontroller roaming** *(Correct)*
- [x] **intracontroller roaming** *(Correct)*

> **Explanation:** In a lightweight AP topology, APs are bound to a wireless LAN controller. The WLC performs the management functions such as roaming management. When a wireless client is roaming among APs that are bound to the same WLC controller, the roam occurs entirely within the controller. This is known as intracontroller roaming. Intercontroller roaming occurs when a client is roaming among APs that are bound to different WLC controllers.

#### Q31. When wireless clients move from one AP to another, which device determines when a roaming session starts?

- [ ] WLC
- [x] **wireless client** *(Correct)*
- [ ] AP to which the client will move
- [ ] switch to which the current AP is connected

> **Explanation:** A wireless client continuously evaluates the quality of the wireless connection, whether it is moving around or not. If the signal quality degrades, the client will begin looking for a different AP that can offer a better signal.

#### Q32. Which two Cisco management platforms can integrate with APs and WLCs along with location servers to provide real-time location services for a wireless network? (Choose two.)

- [ ] DNA Space
- [x] **DNA Center** *(Correct)*
- [x] **Prime Infrastructure** *(Correct)*
- [ ] Mobility Services Engine
- [ ] Connected Mobile Experiences

> **Explanation:** Cisco APs and WLCs can integrate with management platforms like Cisco Prime Infrastructure or DNA Center, along with location servers like Cisco Mobility Services Engine (MSE), Cisco Connected Mobile Experiences (CMX), or Cisco DNA Spaces to gather location information in real time and present that information in a relevant way.

#### Q33. What is the purpose of a wireless client sending an association request to an AP?

- [ ] to find the SSID of the AP
- [x] **to form a new association with the AP** *(Correct)*
- [ ] to roam from current AP to another AP
- [ ] to respond to the beacon signal sent by the AP

> **Explanation:** When a client wants to join the BSS of an AP, it actively scans channels and sends probe requests to discover candidate APs. The client then selects one and tries to associate with it. A wireless client can send *association request* and *reassociation request* frames to the AP selected. Association requests are used to form a new association, whereas reassociation requests are used to roam from one AP to another, preserving the original association status of the client.

#### Q34. What is a characteristic of mobility groups?

- [ ] Mobility groups are organized in a tree structure.
- [ ] Members of a mobility group can be dynamically joined.
- [ ] A mobility group consists of one centralized WLC and several connected APs.
- [x] **A mobility group is a group of WLCs in a network with the same mobility group name.** *(Correct)*

> **Explanation:** Cisco controllers can be organized into mobility groups to facilitate intercontroller roaming. A mobility group is a group of WLCs in a network with the same mobility group name. A mobility group is configured manually.

#### Q35. A company deploys a lightweight AP topology on campus. Which scenario is an example of Layer 2 intercontroller roaming?

- [ ] A client roams from one AP to another AP that is in autonomous mode.
- [ ] A client roams from one AP to another AP that is bound to the same WLC.
- [ ] A client roams from one AP to another AP that is configured with a private IP address subnet.
- [x] **A client roams from one AP to another AP that is configured with the same VLAN and IP subnet.** *(Correct)*

> **Explanation:** In intercontroller roaming, a client roams from one AP to another AP that is bound to a different WLC. If both APs are configured with the same VLAN and IP address subnet, the client has made a Layer 2 intercontroller roam and it stays on the same VLAN and subnet.

#### Q36. Which type of wireless client roaming is associated with an anchor and a foreign controller?

- [ ] Layer 2 roaming
- [x] **Layer 3 roaming** *(Correct)*
- [ ] intracontroller roaming
- [ ] user-to-internet roaming

> **Explanation:** A Layer 3 intercontroller roam consists of an extra tunnel that is built between the original controller that the client was associated with (called the anchor controller) and the controller it has roamed to (called the foreign controller).

### Module 19 — "Do I Know This Already?" Quiz

#### Q1. When a client moves its association from one autonomous AP to another, it is actually leaving and joining which one of the following?

- [ ] SSID
- [x] **BSS** *(Correct)*
- [ ] ESS
- [ ] DS

> **Explanation:** The client must associate with a BSS offered by an AP.

#### Q2. Which one of the following makes the decision for a device to roam from one AP to another?

- [x] **The client device** *(Correct)*
- [ ] The original AP
- [ ] The candidate AP
- [ ] The wireless LAN controller

> **Explanation:** The client device is in complete control of the roaming decision, based on its own roaming algorithm. It uses active scanning and probing to discover other candidate APs that it might roam to.

#### Q3. Ten lightweight APs are joined to a wireless LAN controller. If a client roams from one of the APs to another, which one of the following correctly describes the roam?

- [ ] Autonomous roaming
- [ ] Intercontroller roaming
- [x] **Intracontroller roaming** *(Correct)*
- [ ] Indirect roaming

> **Explanation:** Because a single controller is involved, the roam occurs in an intracontroller fashion. Even though the client thinks it is associating with APs, the associations actually occur at the controller, thanks to the split-MAC architecture.

#### Q4. Which of the following provides the most efficient means for roaming, as measured by the time to complete the roam?

- [ ] Layer 2 intercontroller roaming
- [ ] Layer 3 intercontroller roaming
- [x] **Intracontroller roaming** *(Correct)*
- [ ] All of the above; they all take equal amounts of time.

> **Explanation:** Intracontroller roaming is the most efficient because the reassociation and client authentication occur within a single controller.

#### Q5. Which of the following is used to cache authentication key information to make roaming more efficient?

- [ ] PGP
- [ ] CCNA
- [x] **CCKM** *(Correct)*
- [ ] EoIP

> **Explanation:** Cisco Centralized Key Management (CCKM) is used to cache key information between a client and an AP. The cached information is then used as a quick check when a client roams to a different AP.

#### Q6. In a Layer 2 roam, what mechanism is used to tunnel client data between the two controllers?

- [ ] GRE tunnel
- [ ] EoIP tunnel
- [ ] CAPWAP tunnel
- [x] **None of these answers** *(Correct)*

> **Explanation:** In a Layer 2 roam, the client’s IP subnet does not change as it moves between controllers. Therefore, there is no need to tunnel the client data between the controllers; instead, the client simply gets handed off to the new controller.

#### Q7. A client roams from controller A to controller B. If it undergoes a Layer 3 roam, which one of the following best describes the role of controller A?

- [ ] Foreign controller
- [ ] Host controller
- [ ] Master controller
- [x] **Anchor controller** *(Correct)*

> **Explanation:** The anchor controller, where the client starts, maintains the client’s state and builds a tunnel to the foreign controller, to which the client has now roamed.

#### Q8. A network consists of four controllers: A, B, C, and D. Mobility group 1 consists of controllers A and B, while mobility group 2 consists of controllers C and D. Which one of the following answers describes what happens when a client tries to roam between controllers B and C?

- [ ] Roaming is seamless and effi cient.
- [ ] Roaming is not possible.
- [x] **Roaming is possible, but CCKM and key caching do not work.** *(Correct)*
- [ ] Only Layer 3 roaming is possible.

> **Explanation:** Controllers A and B are listed in each other’s mobility list, so they are known to each other. However, they are configured with different mobility group names. Clients may roam between the two controllers, but CCKM and PKC information will not be exchanged.

#### Q9. Which of the following parameters is useful for computing a client device’s location with respect to an AP?

- [ ] BSS
- [ ] GPS
- [x] **RSS** *(Correct)*
- [ ] Channel

> **Explanation:** The client’s received signal strength (RSS) can be used to calculate an approximate distance from the AP based on the free space path loss attenuation.

---

## Module 20: Quiz – Authenticating Wireless Clients

*Source: [https://itexamanswers.net/chapter-20-quiz-authenticating-wireless-clients-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-20-quiz-authenticating-wireless-clients-answers-ccnpv8-encor.html)*

### Module 20 — Quiz

#### Q1. What protocol is used to encapsulate the EAP data between the authenticator and authentication server performing 802.1X authentication?

- [x] **RADIUS** *(Correct)*
- [ ] TACACS+
- [ ] SSH
- [ ] MD5

> **Explanation:** Encapsulation of EAP data between the authenticator and the authentication server is performed using RADIUS.

#### Q2. Why is WPA2 better than WPA?

- [ ] reduced processing time
- [ ] supports TKIP
- [x] **mandatory use of AES algorithms** *(Correct)*
- [ ] reduced keyspace

> **Explanation:** A good way to remember wireless security standards is to consider how they evolved from WEP to WPA, then to WPA2. Each evolution increased security measures.

#### Q3. What device is considered a supplicant during the 802.1X authentication process?

- [x] **the client that is requesting authentication** *(Correct)*
- [ ] the switch that is controlling network access
- [ ] the authentication server that is performing
- [ ] client authentication
- [ ] the router that is serving as the default gateway

> **Explanation:** The devices involved in the 802.1X authentication process are as follows:
>
> - The supplicant, which is the client that is requesting network access
> - The authenticator, which is the switch that the client is connecting to and that is actually controlling physical network access
> - The authentication server, which performs the actual authentication

#### Q4. At a local college, students are allowed to connect to the wireless network without using a password. Which mode is the access point using?

- [ ] network
- [x] **open** *(Correct)*
- [ ] passive
- [ ] shared-key

> **Explanation:** Network mode is not an authentication mode, it refers to WLAN standards for 802.11a/b/g/n/ac/ad and the ability for access points to operate in mixed mode to support different standards, but it is not an authentication mode. Open authentication is a null authentication mode because wireless connectivity is granted to any wireless device. This authentication is used where security is not a concern. Passive mode is not an authentication mode, it refers to the open advertisement of the SSID, standards, and security settings by an access point. Shared-key authentication uses a pre-shared key between the client and the access point.

#### Q5. Which combination of WLAN authentication and encryption is recommended as a best practice for home users?

- [ ] WEP and TKIP
- [x] **WPA2 and AES** *(Correct)*
- [ ] EAP and AES
- [ ] WPA and PSK
- [ ] WEP and RC4

> **Explanation:** WPA2 is the Wi-Fi alliance version of 802.11i, the industry standard for authentication. Neither WEP nor WPA possess the level of authentication provided by WPA2. AES aligns with WPA2 as an encryption standard, and is stronger than TKIP or RC4. PSK refers to pre-shared passwords, an authentication method that can be used by either WPA or WPA2. EAP is intended for use with enterprise networks which use a RADIUS server.

#### Q6. What method of wireless authentication is dependent on a RADIUS authentication server?

- [ ] WEP
- [ ] WPA Personal
- [ ] WPA2 Personal
- [x] **WPA2 Enterprise** *(Correct)*

> **Explanation:** WPA2 Enterprise relies on an external RADIUS server to authenticate clients when they attempt to connect. WEP and WPA/WPA2 Personal both use a pre-shared key that the clients must know in order to authenticate.

#### Q7. When using 802.1X authentication, what device controls physical access to the network, based on the authentication status of the client?

- [x] **the switch that the client is connected to** *(Correct)*
- [ ] the authentication server
- [ ] the supplicant
- [ ] the router that is serving as the default gateway

> **Explanation:** The devices involved in the 802.1X authentication process are as follows:
>
> - The supplicant, which is the client that is requesting network access
> - The authenticator, which is the switch that the client is connecting and that is actually controlling physical network access
> - The authentication server, which performs the actual authentication

#### Q8. What are two protocols developed by the Wi-Fi Alliance to secure wireless networks? (Choose two.)

- [x] **WPA** *(Correct)*
- [ ] 802.1x
- [x] **WPA2** *(Correct)*
- [ ] LoRaWAN
- [ ] IPsec

> **Explanation:** Wireless communications are inherently insecuer and require encryption to protect the data being transmitted. The Wi-Fi Alliance developed WPA and WPA2 as protocols to secure wireless networks. WPA is the older of the two protocols and considered vulnerable to hacking attacks, and therefore WPA2 is recommended.

#### Q9. A network administrator of a college is configuring the WLAN user authentication process. Wireless users are required to enter username and password credentials that will be verified by a server. Which server would provide such service?

- [ ] AAA
- [ ] NAT
- [ ] SNMP
- [x] **RADIUS** *(Correct)*

> **Explanation:** Remote Authentication Dial-In User Service (RADIUS) is a protocol and server software that provides user-based authentication for an organization. When a WLAN is configured to use a RADIUS server, users will enter username and password credentials that are verified by the RADIUS server before allowing to the WLAN.

#### Q10. Under which circumstance is it safe to connect to an open wireless network?

- [ ] The connection utilizes the 802.11n standard.
- [ ] The device has been updated with the latest virus protection software.
- [x] **The connection is followed by a VPN connection to a trusted network.** *(Correct)*
- [ ] The user does not plan on accessing the corporate network when attached to the open wireless network.

> **Explanation:** It is never safe to connect to an open (unsecured) wireless network (especially in a public area) unless the network is being used to create a VPN connection to a remote network.

#### Q11. In a WLAN, which authentication method provides mutual two-way authentication between the clients and the AP?

- [x] **EAP** *(Correct)*
- [ ] Open
- [ ] PSK
- [ ] WEP

> **Explanation:** The Extensible Authentication Protocol (EAP) for wireless networks supports multiple authentication mechanisms. The authentication methods must match between the supplicant and the authentication server.

#### Q12. Which type of authentication can prompt a user for credentials, present an acceptable use policy or display information about the enterprise before granting access to the network?

- [ ] Local EAP
- [x] **WebAuth** *(Correct)*
- [ ] Open Authentication
- [ ] WPA2
- [ ] EAP with Radius server support

> **Explanation:** WebAuth requires the user to use a web browser and read information or accept policies before being granted access to the network.

### Module 20 — "Do I Know This Already?" Quiz

#### Q1. Open Authentication requires the use of which one of the following?

- [ ] 802.1x
- [ ] RADIUS
- [ ] HTTP/HTTPS
- [ ] Pre-Shared Key
- [x] **None of the above** *(Correct)*

> **Explanation:** Open Authentication requires no other mechanism. The wireless client must simply send an 802.11 authentication request to the AP.

#### Q2. Open Authentication can be used in combination with which one of the following?

- [ ] PSK
- [x] **WebAuth** *(Correct)*
- [ ] EAP
- [ ] 802.1x

> **Explanation:** Open Authentication cannot be used with authentication methods based on PSK, EAP, or 802.1x, because they are mutually exclusive. It can be used with WebAuth to allow wireless clients to easily connect and view or authenticate through a web page.

#### Q3. When PSK authentication is used on a WLAN, without the use of an ISE server, which of the following devices must be configured with the key string? (Choose two.)

- [ ] One wireless client (each with a unique key string)
- [x] **All wireless clients** *(Correct)*
- [x] **All APs and WLCs** *(Correct)*
- [ ] A RADIUS server

> **Explanation:** The same key must be configured on all client devices that will need to connect to the WLAN. In addition, the key must be configured on all APs and WLCs where the WLAN will exist. These keys are not normally unique to each wireless client unless the identity PSK feature is used in conjunction with ISE. PSK-based authentication does not require a RADIUS server.

#### Q4. Which of the following authentication methods does WPA2 personal mode use?

- [ ] Open Authentication
- [x] **Pre-Shared Key** *(Correct)*
- [ ] EAP
- [ ] 802.1x

> **Explanation:** The WPA, WPA2, and WPA3 personal modes all use Pre-Shared Key authentication.

#### Q5. Which of the following WPA versions is considered to have the most secure personal mode?

- [ ] WPA
- [ ] WPA1
- [ ] WPA2
- [x] **WPA3** *(Correct)*
- [ ] The personal modes are all equivalent.

> **Explanation:** Each successive WPA version is considered to be more secure than its predecessor. Therefore, WPA3 is the most secure due to its new and more complex features.

#### Q6. Pre-Shared Key is used in which of the following wireless security configurations? (Choose all that apply.)

- [x] **WPA personal mode** *(Correct)*
- [ ] WPA enterprise mode
- [x] **WPA2 personal mode** *(Correct)*
- [ ] WPA2 enterprise mode
- [x] **WPA3 personal mode** *(Correct)*
- [ ] WPA3 enterprise mode

> **Explanation:** The personal modes of all WPA versions use Pre-Shared Key authentication.

#### Q7. Which one of the following is used as the authentication method when 802.1x is used on a WLAN?

- [ ] Open Authentication
- [ ] WEP
- [x] **EAP** *(Correct)*
- [ ] WPA

> **Explanation:** EAP works in conjunction with 802.1x in WPA enterprise mode.

#### Q8. A Cisco WLC is configured for 802.1x authentication, using an external RADIUS server. The controller takes on which one of the following roles?

- [ ] Authentication server
- [ ] Supplicant
- [x] **Authenticator** *(Correct)*
- [ ] Adjudicator

> **Explanation:** A controller becomes an authenticator in the 802.1x process.

#### Q9. When WPA2 enterprise mode is used on a WLAN, where is the supplicant role located?

- [x] **On the wireless client** *(Correct)*
- [ ] On the AP
- [ ] On the WLC
- [ ] On the RADIUS server

> **Explanation:** The supplicant is located on the wireless client. The WLC becomes the authenticator, and the RADIUS server is the authentication server (AS).

#### Q10. Suppose an enterprise offers a wireless network that guests can use but only after they read and accept an acceptable use policy document. Which one of the following methods can inherently handle this process?

- [ ] Open Authentication
- [ ] WPA3 personal
- [ ] WPA2 enterprise
- [x] **WebAuth** *(Correct)*

> **Explanation:** WebAuth authentication can display policies and require interaction from the end user, provided that the user opens a web browser after attempting to connect to the WLAN. WebAuth can integrate with the other authentication methods, but it is the only one that can display the policy and receive the users’ acceptance.

---

## Module 21: Quiz – Troubleshooting Wireless Connectivity

*Source: [https://itexamanswers.net/chapter-21-quiz-troubleshooting-wireless-connectivity-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-21-quiz-troubleshooting-wireless-connectivity-answers-ccnpv8-encor.html)*

### Module 21 — Quiz

#### Q13. A wireless LAN is being deployed inside the new one room office that is occupied by the park ranger. The office is located at the highest part of the national park. After network testing is complete, the technicians report that the wireless LAN signal is occasionally affected by some type of interference. What are two possible causes of the signal distortion? (Choose two.)

- [x] **the microwave oven** *(Correct)*
- [ ] the large number of trees that surround the office
- [x] **the cellular phones that are used by the employees** *(Correct)*
- [ ] the elevated location where the wireless LAN was installed
- [ ] the number of wireless devices that are used in the wireless LAN

> **Explanation:** Wireless LAN connectivity is not affected by trees or the elevation of the equipment. Because this is a one room office in an isolated area, there will not be a large number of wireless devices or source of interference operating in the immediate vicinity, apart from a cellular phone or a microwave oven.

#### Q14. Which protocol could be used by a company to monitor devices such as a wireless LAN controller (WLC)?

- [ ] NTP
- [ ] PAT
- [x] **SNMP** *(Correct)*
- [ ] SSH

> **Explanation:** The Simple Network Management Protocol (SNMP) is an application layer protocol used to monitor and manage the network. Network devices must be configured with a community name and IP address of the SNMP server.

#### Q15. HealthOne, Inc. provides wireless connectivity in its clinic facilities for staff access to internal network resources. The wireless security policy specifies that the staff must perform user-based authentication with a special back-end authentication server before they are allowed to access the WLAN. Which technology should be chosen in the WLAN implementation to meet this requirement?

- [x] **EAP** *(Correct)*
- [ ] PSK
- [ ] WEP
- [ ] WPA

> **Explanation:** Extensible Authentication Protocol (EAP) is an authentication framework that supports multiple authentication mechanisms without having to pre-negotiate a particular one. EAP authentication is initiated by the server (authenticator), whereas many other authentication protocols are initiated by the client (peer).

#### Q16. A threat actor uses network scanning tools and penetration tools to discover the IP address and manufacturer of a home wireless router. The threat actor then uses internet searches to discover the default administrative access details. Successful remote access of the home router allows the threat actor to use it as a vector to attack other devices. Which element of smart home security is affected by this attack?

- [ ] WPA2
- [ ] firmware
- [ ] encryption
- [x] **authentication** *(Correct)*

> **Explanation:** In general, the security requirements for a Smart Home should include these:
>
> - **WPA2** - The wireless network should use the latest Wi-Fi security which is currently WPA2.
> - **Encryption** – It protects the confidentiality and integrity of information transmitted over a network.
> - **Authentication** - Strong authentication protects the device from unauthorized use or reconfiguration and prevents disclosure or modification of the data stored on the device.
> - **Firmware** – The IoT device manufacturers should update the firmware for any newly discovered vulnerabilities. The home IoT device users should enable the checking of updates automatically.

#### Q17. Which device provides wireless connectivity to users as its primary function?

- [ ] switch
- [ ] router
- [x] **access point** *(Correct)*
- [ ] modem

> **Explanation:** A switch connects multiple devices to a network. A router will forward traffic between networks. A wireless router will connect multiple wireless devices to a network. An access point will provides wireless connectivity to multiple devices and has fewer features than a wireless router. A modem will connect a home or small office to the Internet.

#### Q18. What is a DHCP scope as it relates to a WLAN configured on the WLC controller?

- [ ] a corporate plan for allocation of IP addresses for wireless clients
- [x] **a pool of IP addresses for WLAN clients** *(Correct)*
- [ ] security rules associated with DHCP for WLANs
- [ ] the distance allotted for wireless clients that can receive IP addressing information

> **Explanation:** When configuring a WLC controller as a DHCP server, use the DHCP Scope menu option to configure IP address-related settings such as the range of IP addresses to assign to WLAN devices, a DNS server address, and lease time.

#### Q19. Included in a Bill of Materials (BOM) for a SOHO wired implementation is a Cisco 2811 router, Catalyst 2560 switch, four PCs, three laptops, and a networked printer. Wireless LAN capability will be implemented on this network. Which two equipment types must be added to the BOM to implement this request? (Choose two.)

- [ ] DNS server
- [ ] LAN switch
- [x] **wireless NICs** *(Correct)*
- [ ] DHCP server
- [x] **wireless access points** *(Correct)*

> **Explanation:** In order to connect to a 802.11 WLAN network, a client must first authenticate and then associate with the AP. Because association only occurs on wireless infrastructure networks, wireless NICs and at least one AP (access point) would be required by the clients.

#### Q20. Which WLC tab would a network administrator typically use to see a summary view of the most heavily used WLANs including the number of clients using a particular WLAN?

- [ ] Commands
- [ ] Controller
- [x] **Monitor** *(Correct)*
- [ ] WLANs

> **Explanation:** Use the **Monitor** tab and then the **Summary** option to see information about the WLC, including the IP address and system uptime as well as information associated with the top WLANs configured and active within the organization.

#### Q21. A network administrator is configuring the SNMP function on a Cisco 3500 series WLC. The task is to add an SNMP trap server to which this WLC will forward SNMP log messages. Which tab should the administrator use to add the SNMP trap server information?

- [ ] MONITOR
- [ ] COMMANDS
- [ ] CONTROLLER
- [x] **MANAGEMENT** *(Correct)*

> **Explanation:** On the Cisco 3500 series WLC, click the **MANAGEMENT** tab. SNMP is listed at the top of the menu on the left. Click **SNMP** to expand the sub-menus, and then click **Trap Receivers**. Click **New...** to configure a new SNMP trap receiver.

#### Q22. After the administrator manually configures the correct SSID on a new laptop, the computer is still unable to connect to the wireless LAN. Which additional action should the administrator take to resolve this problem?

- [ ] Modify the group account of the user to include all file permissions.
- [ ] Reboot the wireless access point.
- [ ] Rename the laptop and reset the user password on the network.
- [x] **Verify that the MAC address for the laptop is in the MAC address filter table.** *(Correct)*

> **Explanation:** MAC address filtering sets up authorized MAC addresses, preventing unauthorized devices from accessing the WLAN. When adding a new device to a WLAN with a MAC filter, the MAC address of the new device must be added to the filter list before it will be able to join the network.

#### Q23. Which feature or function does an AP provide in a wireless LAN?

- [ ] An AP is easier to configure and to set up than Wi-Fi range extenders.
- [ ] Each AP advertises one or more SSIDs and a user can choose to connect to the closest SSID.
- [x] **A wireless device has to be associated to an AP in order to have access to network resources.** *(Correct)*
- [ ] A wireless client can connect to more than one AP at a time.

> **Explanation:** Although range extenders are easy to set up and configure, the best solution would be to install another wireless access point to provide dedicated wireless access to the user devices. Wireless clients use their wireless NIC to discover nearby APs advertising their SSID. Clients then attempt to associate and authenticate with an AP. After being authenticated, wireless users have access to network resources.

#### Q24. Which statement describes an autonomous access point?

- [ ] It is used for networks that require a large number of access points.
- [x] **It is a standalone access point.** *(Correct)*
- [ ] It is server-dependent.
- [ ] It is managed by a WLAN controller.

> **Explanation:** An autonomous access point is used in environments that require a small number of access points. As network demands increase, more access points can be added to the environment with each access point acting independently of another. An autonomous access point can be configured using either a GUI or CLI.

### Module 21 — "Do I Know This Already?" Quiz

#### Q1. Which of the following is considered to be the best first step in troubleshooting a wireless problem?

- [ ] Reboot the wireless LAN controller
- [x] **Gather more information to find the scope of the problem** *(Correct)*
- [ ] Access the WLC and search for clients in the error logs
- [ ] Access the WLC and look for alarms; if none are found, close the incident ticket

> **Explanation:** The first course of action should always be to gather as much information as possible so that you can reduce the scope of the problem. Then you can investigate the few potential causes that remain.

#### Q2. To troubleshoot a single wireless client, which one of the following bits of information would be most helpful in finding the client device in a wireless LAN controller?

- [ ] The Ethernet MAC address of the client device
- [ ] The end user’s name
- [x] **The wireless MAC address of the client device** *(Correct)*
- [ ] The name of the application having issues

> **Explanation:** The wireless MAC address is always an important parameter because you can enter it into the search bar of a WLC to find the client device.

#### Q3. Suppose you have accessed a WLC to search for a client’s MAC address. Information about the client is displayed, along with a sequence of dots indicating connectivity. The last green dot in the sequence is labeled Online. Which one of the following statements is the most correct?

- [ ] The client device is powered up and online but has not begun to join the wireless network.
- [x] **The client device has successfully joined the wireless network.** *(Correct)*
- [ ] The client device has associated with an AP to get online but has not authenticated successfully.
- [ ] None of the above

> **Explanation:** The status Online means that the client has passed through each phase and policy that the WLC required and has successfully joined the wireless network.

#### Q4. According to the Connectivity chart on the WLC’s Client View screen, which one of the following states indicates that a wireless client has met all of the requirements to begin using a wireless network?

- [ ] Association
- [ ] Start
- [ ] Authentication
- [ ] DHCP
- [x] **Online** *(Correct)*

> **Explanation:** The status Online means that the client has successfully joined the network. The other states occur earlier in the connection sequence.

#### Q5. Suppose an end user tried to join a wireless network several minutes ago. The WLC Client View screen shows the client to be in the Association state but not the Authentication state. Which one of the following best describes the client’s current condition?

- [ ] The client does not support any of the 802.11 amendments.
- [x] **The client has an incorrect pre-shared key.** *(Correct)*
- [ ] Spanning Tree Protocol is blocking the AP’s uplink.
- [ ] The client failed to receive an IP address.

> **Explanation:** The client has not yet passed the Authentication stage, so it must have failed to authenticate itself correctly. If the WLAN uses WPA2-Personal, then the client’s pre-shared key could be incorrect.

#### Q6. Suppose that you have a large wireless network with several controllers, many APs, a RADIUS server, and a syslog server. A user has reported connectivity problems in a specific building location but has provided no details about the AP or controller he tried to join. Which one of the following is the most efficient troubleshooting method you can use to find information about the client?

- [ ] Go to the client’s location and use your own computer to associate with the network and then find out which AP and controller you are using
- [ ] Access each WLC and check the status of every AP that is joined to it
- [x] **Search for the client’s MAC address on each controller** *(Correct)*
- [ ] Search for the client’s MAC address on the RADIUS server

> **Explanation:** Out of the possible answers, the most efficient method would be to access each controller and search for the user’s MAC address. That would give you important information specific to that user. You could also leverage Prime Infrastructure or DNA Center to search for the client across all managed controllers at once. If you choose to use your own computer, you may never be able to duplicate the conditions the user had when he experienced the problem. Checking each AP is not an efficient approach because you have not narrowed the scope of the problem. Checking the RADIUS server might reveal some authentication problems, but only if the user’s problem involved failed authentication.

#### Q7. Suppose you search a WLC for a client device’s MAC address. The results show a Connection Score value of 10%. Which one of the following correctly describes the scenario?

- [ ] The client is using its connection only 10% of the time.
- [ ] The client is currently in the bottom 10% of all wireless clients in data usage.
- [ ] The client has a received signal strength of 10% at the AP.
- [x] **The client is currently using a data rate that is 10% of its maximum capability.** *(Correct)*

> **Explanation:** The Connection Score indicates the client’s actual data rate as a percentage of its maximum supported data rate, assuming that the AP’s maximum data rate is higher.

#### Q8. Suppose that you have just received news that no users can connect with a newly installed AP. Which one of the following bits of information would be important when you search for the AP’s name from the WLC? (Choose all that apply.)

- [x] **The AP has a valid IP address.** *(Correct)*
- [x] **The AP is not found.** *(Correct)*
- [x] **The AP has no channel numbers listed for the 2.4 and 5 GHz bands.** *(Correct)*
- [ ] The AP has a valid MAC address.

> **Explanation:** The first three choices are important facts in troubleshooting the connectivity issues. For example, if you see a valid IP address listed for the AP, then it must be properly connected to the wired network, have appropriate power, and have discovered and joined the WLC. As a result, you can probably rule out wired connectivity problems at the AP. If the AP is not found in the WLC search, then the AP might not be powered on, might not have an IP address, or might not have discovered the WLC. Therefore, users would not be able to use the AP at all. If the AP has no channel numbers shown, then perhaps the wireless bands have not been enabled on the WLC, so the users have no BSS to discover and join. Knowing that the AP has a valid MAC address probably has no relevance at all because all APs are preconfigured with valid MAC addresses at the factory.

#### Q9. Suppose you search for an AP on a WLC and notice that Noise is −20 on the 2.4 GHz band. Which of the following statements is correct?

- [ ] The noise is at a very low level, which is good for wireless performance.
- [ ] The noise is at a very high level, which is good for wireless performance.
- [ ] The noise is at a very low level, which is bad for wireless performance.
- [x] **The noise is at a very high level, which is bad for wireless performance.** *(Correct)*

> **Explanation:** The noise level is measured in dBm, from 0 dBm to −100 dBm or more. For the best wireless performance, you want the noise level to be as minimal as possible, so −100 would be best. Because the actual level is −20, performance is probably very bad around the AP.

#### Q10. Suppose you access a WLC and search for the name of a specific AP for which users have complained about problems. When you look at the 5 GHz information about the AP, you notice that it is using channel 60 and has 5 dBm transmit power, 65 clients, −90 noise level, 1% channel utilization, and the Air Quality value 10. Which of the following conclusions would be most accurate?

- [ ] The AP has too many clients using the 5 GHz channel, which is causing poor performance.
- [ ] The noise level is too low, which is causing poor performance.
- [ ] The channel utilization is too low, which is keeping clients from using the channel.
- [x] **The Air Quality value indicates a severe problem with interference on the channel.** *(Correct)*

> **Explanation:** The Air Quality level of 10 is very low, considering that 100 is the highest and best value. Therefore, something must be interfering with the AP and client operation on that channel. It might be tempting to see the large number of clients on the AP and assume that there are too many to share the same channel. However, the channel utilization is very low, indicating that the 65 clients are mostly idle or quiet, leaving plenty of air time available for use. Likewise, a noise level of −90 dBm is very low and does not indicate a problem.

---

## Module 22: Quiz – Enterprise Network Architecture

*Source: [https://itexamanswers.net/chapter-22-quiz-enterprise-network-architecture-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-22-quiz-enterprise-network-architecture-answers-ccnpv8-encor.html)*

### Module 22 — Quiz

#### Q1. What is a characteristic of the distribution layer in the three layer hierarchical model?

- [ ] acts as the backbone for the network, aggregating and distributing network traffic throughout the campus
- [x] **provides access to the rest of the network through switching, routing, and network access policies** *(Correct)*
- [ ] distributes access to end users
- [ ] represents the network edge

> **Explanation:** One of the functions of the distribution layer is aggregating large-scale wiring closet networks. Providing access to end users is a function of the access layer, which is the network edge. Acting as a backbone is a function of the core layer.

#### Q2. What is a definition of a two-tier LAN network design?

- [ ] access and core layers collapsed into one tier, and the distribution layer on a separate tier
- [ ] access and distribution layers collapsed into one tier, and the core layer on a separate tier
- [x] **distribution and core layers collapsed into one tier, and the access layer on a separate tier** *(Correct)*
- [ ] access, distribution, and core layers collapsed into one tier, with a separate backbone layer

> **Explanation:** Maintaining three separate network tiers is not always required or cost-efficient. All network designs require an access layer, but a two-tier design can collapse the distribution and core layers into one layer to serve the needs of a small location with few users.

#### Q3. A network technician is evaluating the desirable features of both access and distribution layer switches. Which two features are common to switches at these two layers? (Choose two.)

- [x] **QoS** *(Correct)*
- [ ] PoE
- [ ] connectivity to the data center
- [x] **link aggregation** *(Correct)*
- [ ] application based filtering

> **Explanation:** Because the access layer is the connection point for endpoints, it plays a big role in ensuring the network is protected from malicious attacks. This protection includes making sure that the end users and endpoints connecting to the network are prevented from accessing services for which they are not authorized. Furthermore, the QoS trust boundary and QoS mechanisms are typically enabled on this layer. The primary function of the distribution layer is to aggregate access layer switches in a given building or campus.

#### Q4. What are two benefits of extending access layer connectivity to users through a wireless medium? (Choose two.)

- [x] **increased flexibility** *(Correct)*
- [ ] decreased number of critical points of failure
- [x] **reduced costs** *(Correct)*
- [ ] increased bandwidth availability
- [ ] increased network management options

> **Explanation:** Wireless connectivity at the access layer provides increased flexibility, reduced costs, and the ability to grow and adapt to changing business requirements. Utilizing wireless routers and access points can provide an increase in the number of central points of failure. Wireless routers and access points will not provide an increase in bandwidth availability.

#### Q5. Which task would typically require only services that are located at the access layer of the hierarchical design model?

- [ ] connecting to the corporate web server to update sales figures
- [ ] using a VPN from home to send data to the main office server farm
- [ ] responding to an email from a co-worker in another department
- [ ] printing a meeting agenda on a departmental network printer in a different VLAN
- [x] **intra-VLAN communications between two hosts that reside on the same local departmental network** *(Correct)*

> **Explanation:** In the hierarchical LAN design, the access layer switches are not interconnected to each other. Communication between endpoints on different access layer switches occurs through the distribution layer, so an example of a task that typically requires only services located at the access layer is an intra-VLAN communication between two hosts that reside on the same local departmental network.

#### Q6. What feature is more important at the core layer than at any other hierarchical network design layer?

- [ ] easy access of end devices
- [ ] aggregation of network links
- [ ] QoS classification and marking
- [ ] data security
- [x] **packet switching speed** *(Correct)*

> **Explanation:** Even though QoS classification and marking can be done at any layer, it typically is done at the access layer when possible. High availability easy access is also a function of the access layer. Data security can also be a part of any layer, but the access layer tends to focus on port security and the distribution layer on policy-based security. The core layer is considered to be the network backbone of the hierarchical network design model. Packet switching speed is critical for the core layer to provide high-speed, availability, and redundancy.

#### Q7. Which Cisco Enterprise Architecture module consists of a building or group of buildings consisting of many LANs in a fixed geographic area?

- [ ] enterprise branch
- [ ] enterprise edge
- [x] **enterprise campus** *(Correct)*
- [ ] enterprise data center

> **Explanation:** The enterprise campus module consists of many LANs and is usually limited to a fixed geographic area. It can consist of a single building or multiple buildings.

#### Q8. A network administrator is planning the upgrade of an enterprise LAN to feature Layer 3 support for the application of data security policies, aggregated links, and redundant devices and links. Which switches in the hierarchical three-layer design model support these network requirements?

- [ ] core switches
- [ ] access switches
- [ ] backbone switches
- [x] **distribution switches** *(Correct)*

> **Explanation:** The primary function of the distribution layer is to aggregate access layer switches in a given building or campus. The distribution layer provides a boundary between the Layer 2 domain of the access layer and the Layer 3 domain of the core. This boundary provides two key functions for the LAN. On the Layer 2 side, the distribution layer creates a boundary for Spanning Tree Protocol (STP), limiting propagation of Layer 2 faults. On the Layer 3 side, the distribution layer provides a logical point to summarize IP routing information when it enters the core layer. The distribution switches need to be deployed in pairs for redundancy.

#### Q9. Which two devices would commonly be found at the access layer of the hierarchical enterprise LAN design model? (Choose two.)

- [x] **access point** *(Correct)*
- [ ] firewall
- [x] **Layer 2 switch** *(Correct)*
- [ ] Layer 3 device
- [ ] modular switch

> **Explanation:** While some designs do route at the access layer, the two devices that should always be placed at the access layer of the hierarchical design model are an access point and a Layer 2 switch. A modular switch is commonly used at the core layer. Routing by a Layer 3 device is commonly used in the distribution layer. The firewall is a device in the Internet edge network design.

#### Q10. What do companies gain from the services performed at the network edge?

- [ ] faster communication with server farms
- [x] **stronger security against malicious attacks** *(Correct)*
- [ ] faster communication with Internet destinations
- [ ] enhanced performance and reliability through VLANs and redundant trunk links

> **Explanation:** Because the access layer (network edge) is the connection point for endpoints, it plays a big role in ensuring that the network is protected from malicious attacks. This protection includes making sure the end users and endpoints connecting to the network are prevented from accessing services for which they are not authorized.

#### Q11. On a campus network, personnel who are located in a five site college have access to servers found in one location. In which network block of the campus network architecture would these servers be found?

- [ ] WAN edge
- [x] **data center** *(Correct)*
- [ ] Internet edge
- [ ] network services

> **Explanation:** In this hierarchical model, the distribution/core layer provides connectivity to the WAN edge block, the Internet edge block, the network services block, and data center. The WAN edge block is used to connect to remote data centers, remote branches or other campus networks. The Internet edge block is used for regular Internet access, ecommerce, to connect to remote branches, and remote VPN access. The data center/server room block is where business critical servers are placed to serve up websites, corporate e-mail, business applications, storage, big data processing, and backup services. The network services edge is where devices providing network services reside such as the Wireless LAN Controllers (WLCs), Identity Services Engine (ISE), Telepresence Manager, and Cisco Unified Communications Manager (CUCM).

#### Q12. A network engineer has to decide between a Layer 2 Access Layer (STP-based) and a Layer 3 Access Layer (Routed access) campus design option. Which statement must be considered for a decision to be made?

- [ ] The STP based access option supports spanning VLANs across multiple access switches, whereas the Routed access option does not.
- [ ] The Routed access option is the best cost-effective solution.
- [ ] The STP based option does not require FHRP, whereas the Routed access option does.
- [x] **The Routed access option offers easier troubleshooting than the STP-based option.** *(Correct)*

> **Explanation:** The Routed access design has a number of advantages over the STP-based design:
>
> - No FHRP required – no need for FHRP protocols such as HSRP and VRRP.
> - No STP required - since there are no L2 links to block, this design removes the need for STP.
> - Easier troubleshooting - It offers common end-to-end troubleshooting tools (such as ping and traceroute).
>
> The Routed access is an excellent design for many environments, but it has the same limitation as the STP-based design, in which it does not support spanning VLANs across multiple access switches. Additionally, it might not be the most cost-effective solution because access layer switches with Layer 3 routing capability might cost more than Layer 2 switches do.

### Module 22 — "Do I Know This Already?" Quiz

#### Q1. Which of the following best describe the hierarchical LAN design model? (Choose all that apply.)

- [x] **It allows for easier troubleshooting.** *(Correct)*
- [x] **It is highly scalable.** *(Correct)*
- [x] **It provides a simplified design.** *(Correct)*
- [x] **It offers improved performance.** *(Correct)*
- [ ] It is the best design for modern data centers.
- [x] **It allows for faster problem isolation.** *(Correct)*

> **Explanation:** The benefits of a hierarchical LAN design include the following:
>
> - It allows for easier troubleshooting and management.
> - It is highly scalable.
> - It provides a simplified design.
> - It offers improved performance.
> - It allows for faster problem isolation.
> - It provides cost-effective redundancy.
>
> The best design for modern data centers with east-west traffic patterns is a leaf-spine architecture.

#### Q2. The access layer is also commonly referred to as the _____.

- [ ] endpoint layer
- [ ] aggregation layer
- [ ] end-user layer
- [x] **network edge** *(Correct)*

> **Explanation:** The access layer, also commonly referred as the network edge, is where end-user devices and endpoints connect to the network.

#### Q3. What is the maximum number of distribution switches that can be deployed within a hierarchical LAN design building block?

- [ ] Four
- [x] **Two** *(Correct)*
- [ ] Six
- [ ] No limit

> **Explanation:** In a hierarchical LAN design, distribution layer switches are deployed in pairs within a building blocks or places in the network (PINs).

#### Q4. Which of the following enterprise network architectures is also known as the collapsed core?

- [ ] Three-tier design
- [ ] Simplified campus design
- [x] **Two-tier design** *(Correct)*
- [ ] Leaf–spine design

> **Explanation:** Small campus networks that don’t require an independent core can collapse the core function into the distribution layer. This is known as a two-tier, or collapsed core, design.

#### Q5. Which network blocks can provide access to cloud providers for end users? (Choose two.)

- [x] **WAN edge** *(Correct)*
- [x] **Internet edge** *(Correct)*
- [ ] Network services edge
- [ ] Data center

> **Explanation:** The WAN edge can provide dedicated interconnections to cloud providers, and the Internet edge can provide cloud provider connectivity not requiring dedicated interconnections.

#### Q6. Which technologies are used to deploy a simplified campus design? (Choose all that apply.)

- [x] **Clustering technologies** *(Correct)*
- [x] **Stacking technologies** *(Correct)*
- [x] **Virtual switching systems (VSSs)** *(Correct)*
- [x] **StackWise** *(Correct)*
- [ ] Daisy-chaining

> **Explanation:** A simplified campus design relies on switch clustering such as virtual switching systems (VSSs) and stacking technologies such as StackWise, in which multiple physical switches act as a single logical switch.

---

## Module 23: Quiz – Fabric Technologies

*Source: [https://itexamanswers.net/chapter-23-quiz-fabric-technologies-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-23-quiz-fabric-technologies-answers-ccnpv8-encor.html)*

### Module 23 — Quiz

#### Q13. Which IGP is used in the automated underlay model of the Cisco SD-Access architecture?

- [x] **IS-IS** *(Correct)*
- [ ] OSPF
- [ ] EIGRP
- [ ] BGP

> **Explanation:** In an automated underlay model, the Cisco DNA Center LAN automation feature creates a Layer 3 routed access campus design through the use of IS-IS.

#### Q14. Which SD-Access functionality replaces manual device configuration with network device management by using Cisco DNA Center for faster, lower-risk deployment?

- [x] **network automation** *(Correct)*
- [ ] network assurance
- [ ] network virtualization
- [ ] policy enforcement

> **Explanation:** Manual network configuration changes are slow and lead to misconfigurations. The SD-Access network automation functionality uses the Cisco DNA Center as a single point of automation, orchestration, and management of network device and service deployment.

#### Q15. What is a feature of the SD-Access control plane?

- [x] **It is based on LISP.** *(Correct)*
- [ ] It uses VXLAN encapsulation to perform MACin-IP encapsulation.
- [ ] It assigns Cisco TrustSec SGT tags to groups of users and end devices.
- [ ] It uses IS-IS for Layer 3 routed access.

> **Explanation:** LISP is used to separate the identify (endpoint IP address) from its current location (network edge/border router IP address).

#### Q16. Which Cisco SD-WAN solution authenticates SD-WAN routers as they come online?

- [x] **vSmart controller** *(Correct)*
- [ ] vManage NMS
- [ ] vBond orchestrator
- [ ] Cloud OnRamp

> **Explanation:** The vSmart controller is considered the brain of the Cisco SD-WAN solution and has pre-installed credentials to enable authentication of SD-WA routers as they come online.

#### Q17. Which Cisco DNA Center workflow provides tools, such as Dashboard and Client 360, to manage the SD-Access fabric?

- [x] **assurance** *(Correct)*
- [ ] design
- [ ] policy
- [ ] provision

> **Explanation:** There are four workflows defined by Cisco DNA Center: design, policy, provision, and assurance. Cisco DNA assurance workflow provides the tools needed to manage the SD-Access fabric. These tools include Dashboard, Client 360, Devices 360, and Issues.

#### Q18. What are the three basic planes of operation in the SD-Access fabric? (Choose three.)

- [x] **control** *(Correct)*
- [x] **data** *(Correct)*
- [x] **policy** *(Correct)*
- [ ] management
- [ ] user
- [ ] access

> **Explanation:** There are three planes of operation in the SD-Access fabric:
>
> - Control plane, based on Locator/ID Separation Protocol (LISP)
> - Data plane, based on Virtual Extensible LAN (VXLAN)
> - Policy plane, based on Cisco TrustSec

#### Q19. In the SD-fabric overlay, which device role provides connectivity between external Layer 3 networks and the SDA fabric?

- [x] **fabric border node** *(Correct)*
- [ ] control plane node
- [ ] fabric edge node
- [ ] intermediate node

> **Explanation:** There are five basic device roles in the SDA fabric overlay. The role of the fabric border node is to connect external Layer 3 networks to the SDA fabric.

#### Q20. Which term is used for the overlay network in the Cisco SD-Access Architecture?

- [x] **SD-Access fabric** *(Correct)*
- [ ] controller layer
- [ ] VXLAN segment
- [ ] NFV infrastructure

> **Explanation:** The overlay network provides policy-based network segmentation, host mobility, and enhanced security.

#### Q21. Which SD-WAN Solution Architecture component is a single pane of glass (GUI) for managing the Cisco SD-WAN solution?

- [x] **vManage Network Management System** *(Correct)*
- [ ] vSmart controller
- [ ] vBond orchestrator
- [ ] vAnalytics

> **Explanation:** The Cisco SD-WAN solution has four main components:
>
> - The vManage Network Management System (NMS) is the single pane of glass (GUI) for managing the SD-WAN solution.
> - The vSmart controller acts as the brains of the solution.
> - The SD-WAN routers involve vEdge and cEdge routers.
> - The vBond orchestrator authenticates and orchestrates connectivity between SD-WAN routers and vSmart controllers.

#### Q22. Which term describes the traditional physical networking infrastructure that transports packets in the Cisco SD-Access Architecture?

- [x] **underlay network** *(Correct)*
- [ ] overlay network
- [ ] SD-Access fabric
- [ ] NFV infrastructure

> **Explanation:** The underlay network for SD-Access consists of the hardware components making up the physical networking infrastructure that transports packets for the SD-Access fabric overlay.

#### Q23. Which layer of the Cisco SD-Access Architecture consists of the NCP, NDP, and ISE subsystems?

- [x] **controller layer** *(Correct)*
- [ ] management layer
- [ ] network layer
- [ ] physical layer

> **Explanation:** The controller layer provides all of the management subsystems for the management layer using Cisco DNA Center and Cisco ISE. The subsystems at the controller layer are Cisco Network Control Platform (NCP), Cisco Network Data Platform (NDP), and Identity Services Engine (ISE).

#### Q24. What is the role of the Cisco Network Control Platform in the controller layer of the Cisco SD-Access architecture?

- [x] **to provide all the underlay and fabric automation and orchestration services for the physical and network layers** *(Correct)*
- [ ] to analyze and correlate network events and identify historical trends
- [ ] to provide network operational status and other information to the management layer
- [ ] to provide all the identity and policy services for the physical layer and network layers

> **Explanation:** There are three control layer subsystems in the Cisco SD-Access architecture.
>
> - Cisco Network Control Platform (NCP) - provides underlay and fabric automation and orchestration
> - Cisco Network Data Platform (NDP) - analyzes and correlates network events
> - Cisco Identity Services Engine (ISE) - provides identity and policy services

### Module 23 — "Do I Know This Already?" Quiz

#### Q1. What is the main reason SD-Access uses VXLAN data encapsulation instead of LISP data encapsulation?

- [ ] VXLAN supports IPv6.
- [x] **VXLAN supports Layer 2 networks.** *(Correct)*
- [ ] VXLAN has a much smaller header.
- [ ] VXLAN has a better ring to it.

> **Explanation:** Although LISP is the control plane for the SD-Access fabric, it does not use LISP data encapsulation for the data plane; instead, it uses VXLAN encapsulation because it is capable of encapsulating the original Ethernet header, and this allows SD-Access to support Layer 2 and Layer 3 overlays.

#### Q2. True or false: The VXLAN header used for SD-Access is exactly the same as the original VXLAN header.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** The original VXLAN specification was enhanced for SD-Access to support Cisco TrustSec Scalable Group Tags (SGTs). This was accomplished by adding new fields to the first 4 bytes of the VXLAN header in order to transport up to 64,000 SGTs. The new VXLAN format is called *VXLAN Group Policy Option (GPO)*, and it is defined in the IETF draft draft-smith-vxlan-group-policy-05.

#### Q3. Which is the control plane used by SD-Access?

- [x] **LISP control plane** *(Correct)*
- [ ] EVPN MP-BGP
- [ ] Multicast
- [ ] VXLAN control plane

> **Explanation:** The SD-Access fabric control plane is based on Locator/ID Separation Protocol (LISP).

#### Q4. Which field was added to the VXLAN header to allow it to carry SGT tags?

- [x] **Group Policy ID** *(Correct)*
- [ ] Scalable Group ID
- [ ] Group Based Tag
- [ ] Group Based Policy

> **Explanation:** The VXLAN-GPO specification includes a 16-bit identifier that is used to carry the SGT tag called the Group Policy ID.

#### Q5. Which types of network environments was SD-Access designed for?

- [ ] Data center
- [ ] Internet
- [x] **Enterprise campus and branch** *(Correct)*
- [ ] Service provider
- [ ] WAN
- [ ] Private cloud

> **Explanation:** Cisco SD-Access was designed for enterprise campus and branch network environments and not for other types of network environments, such as data center, service provider, and WAN environments.

#### Q6. Which of the following components are part of the SD-Access fabric architecture? (Choose all that apply.)

- [x] **WLCs** *(Correct)*
- [x] **Cisco routers** *(Correct)*
- [ ] Cisco firewalls
- [x] **Cisco switches** *(Correct)*
- [x] **Access points** *(Correct)*
- [x] **Cisco ISE** *(Correct)*
- [x] **Cisco DNA Center** *(Correct)*
- [ ] Intrusion prevention systems

> **Explanation:** The SD-Access architecture includes the following components:
>
> - **Cisco switches:** Provide wired (LAN) access to the fabric. Multiple types of Cisco Catalyst switches are supported, including NX-OS.
> - **Cisco routers:** Provide WAN and branch access to the fabric. Multiple types of Cisco ASR 1000, ISR, and CSR routers, including the CSRv and ISRv cloud routers, are supported.
> - **Cisco wireless:** Cisco WLCs and APs provide wireless (WLAN) access to the fabric.
> - **Cisco controller appliances:** There are only two types of appliances to consider: Cisco DNA Center and Cisco ISE. Cisco ISE supports both VM and physical appliance deployment models.

#### Q7. What are the main components of the Cisco SD-WAN solution? (Choose four.)

- [x] **vManage network management system (NMS)** *(Correct)*
- [x] **vSmart controller** *(Correct)*
- [x] **SD-WAN routers** *(Correct)*
- [x] **vBond orchestrator** *(Correct)*
- [ ] vAnalytics
- [ ] Cisco ISE
- [ ] Cisco DNA Center

> **Explanation:** The Cisco SD-WAN solution is composed of four main components and an optional analytics service:
>
> - vManage network management system (NMS)
> - vSmart controller
> - SD-WAN routers
> - vBond orchestrator
> - vAnalytics (optional)

#### Q8. True or false: The vSmart controller establishes permanent and IPsec connections to all SD-WAN routers in the SD-WAN fabric.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** The vSmart controller establishes permanent and secure Datagram Transport Layer Security (DTLS) connections to all SD-WAN routers in the SD-WAN fabric and runs a proprietary routing protocol called Overlay Management Protocol (OMP) over each of the DTLS tunnels.

#### Q9. True or false: SD-WAN only works over the Internet or MPLS networks.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** SD-WAN is transport agnostic and can use any type of IP-based underlay transport networks, such as the Internet, satellite, dedicated circuits, 3G/4G LTE, and MPLS.

#### Q10. Which of the following is the single pane of glass for the SD-WAN solution?

- [ ] DNA Center
- [ ] vBond
- [x] **vManage** *(Correct)*
- [ ] vSmart

> **Explanation:** vManage is the single pane of glass for the SD-WAN solution.

#### Q11. What is the main function of the vBond orchestrator?

- [ ] To authenticate the vManage NMS and the SD-WAN routers and orchestrate connectivity between them
- [x] **To authenticate the vSmart controllers and the SD-WAN routers and orchestrate connectivity between them** *(Correct)*
- [ ] To authenticate the vSmart controllers and the vManage NMS and orchestrate connectivity between them

> **Explanation:** The main function of the vBond orchestrator is to authenticate the vSmart controllers and the SD-WAN routers and orchestrate connectivity between them.

---

## Module 24: Quiz – Network Assurance

*Source: [https://itexamanswers.net/chapter-24-quiz-network-assurance-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-24-quiz-network-assurance-answers-ccnpv8-encor.html)*

### Module 24 — Quiz

#### Q25. Which network service allows administrators to monitor and manage network devices?

- [ ] NTP
- [x] **SNMP** *(Correct)*
- [ ] syslog
- [ ] NetFlow

> **Explanation:** SNMP is an application layer protocol that allows administrators to manage and monitor devices on the network such as routers, switches, and servers.

#### Q26. By default, where do Cisco routers send syslog messages?

- [ ] to a syslog server
- [ ] to the VTY lines
- [x] **to the console line** *(Correct)*
- [ ] to an SNMP server

> **Explanation:** Cisco routers can be configured to send log messages to multiple different destinations. These include the console line, VTY lines, SNMP servers, syslog servers, and RAM. The default destination for syslog messages is the console line, which allows the information to be viewed with terminal emulation software.

#### Q27. What network monitoring tool copies traffic moving through one switch port, and sends the copied traffic to another switch port for analysis?

- [ ] 802.1X
- [ ] SNMP
- [x] **SPAN** *(Correct)*
- [ ] syslog

> **Explanation:** The Switched Port Analyzer (SPAN) feature of Cisco switches allows traffic that is coming into or out of a switch port to be copied to a different port so that it can be collected and analyzed with network monitoring software.

#### Q28. RSPAN depends on which type of VLAN?

- [ ] native VLAN
- [ ] management VLAN
- [ ] default VLAN
- [x] **RSPAN VLAN** *(Correct)*
- [ ] black hole VLAN
- [ ] private VLAN

> **Explanation:** Remote SPAN (RSPAN) allows source and destination ports to be in different switches. RSPAN uses two sessions. One session is used as the source and one session is used to copy or receive the traffic from a VLAN. The traffic for each RSPAN session is carried over trunk links in a user-specified RSPAN VLAN that is dedicated (for that RSPAN session) in all participating switches.

#### Q29. Which protocol or service allows network administrators to receive system messages that are provided by network devices?

- [x] **syslog** *(Correct)*
- [ ] NTP
- [ ] SNMP
- [ ] NetFlow

> **Explanation:** Cisco developed NetFlow for the purpose of gathering statistics on packets flowing through Cisco routers and multilayer switches. SNMP can be used to collect and store information about a device. Syslog is used to access and store system messages.
> NTP is used to allow network devices to synchronize time settings.

#### Q30. Which statement describes a characteristic of the traceroute utility?

- [ ] It sends four Echo Request messages.
- [ ] It utilizes the ICMP Source Quench messages.
- [ ] It is primarily used to test connectivity between two hosts.
- [x] **It identifies the routers in the path from a source host to a destination host.** *(Correct)*

> **Explanation:** Traceroute is a utility that generates a list of hops (or routers) along the path from a source host to the destination host.

#### Q31. What is a difference between SNMP and NetFlow?

- [ ] Unlike NetFlow, SNMP uses a "push"-based model.
- [x] **NetFlow collects more detailed traffic statistics on IP networks than SNMP does.** *(Correct)*
- [ ] SNMP only gathers traffic statistics, whereas NetFlow can also collect many other performance indicators, such as interface errors and CPU usage.
- [ ] Unlike NetFlow, SNMP may be used to provide IP accounting for billing purposes.

> **Explanation:** NetFlow provides data to enable network and security monitoring, network planning, and IP accounting for billing purposes. In contrast to SNMP, NetFlow uses a "push"-based model. The collector will simply be listening for NetFlow traffic, and the networking devices will be in charge of sending NetFlow data to the collector, based on changes in the flow cache of the devices. Another difference between NetFlow and SNMP is that NetFlow only gathers traffic statistics, whereas SNMP can collect many other performance indicators, such as interface errors and CPU usage.

#### Q32. Which statement describes the RSPAN VLAN?

- [ ] The RSPAN VLAN must be the same as the native VLAN.
- [ ] The RSPAN VLAN can be used to carry secure traffic between switches.
- [ ] The RSPAN VLAN can be used for remote management of network switches.
- [x] **The RSPAN VLAN must be the same on both the source and destination switch.** *(Correct)*

> **Explanation:** Remote SPAN (RSPAN) allows source and destination ports to be in different switches. RSPAN uses two sessions. One session is used as the source and one session is used to copy or receive the traffic from a VLAN. The traffic for each RSPAN session is carried over trunk links in a user-specified RSPAN VLAN that is dedicated (for that RSPAN session) in all participating switches.

#### Q33. Which method is used to send a ping message specifying the source address for the ping?

- [ ] Issue the `ping` command from within interface configuration mode.
- [x] **Issue the `ping` command without specifying a destination IP address.** *(Correct)*
- [ ] Issue the `ping` command without extended commands.
- [ ] Issue the `ping` command after shutting down un-needed interfaces.

> **Explanation:** By issuing the `ping` command without a destination IP address in privileged EXEC mode, the Cisco IOS enters extended ping mode. This allows the user to implement extended commands which include source IP address.

#### Q34. Which tool in the Cisco DNA Center has the ability to drill down on information about a particular user and see historical network performance records and issues at specific points in time?

- [x] **DNA Assurance** *(Correct)*
- [ ] ERSPAN
- [ ] RSPAN
- [ ] SNMP
- [ ] syslog

> **Explanation:** DNA Assurance is part of the CCNA DNA Center. The ASSURANCE page shows the overall health of the network including wired and wireless client data as well as access to dashboards, issues, and a way to drill down on a single user and their problem. The Client 360 view shows issues that have impacted a specific user and allows a technician to do real time diagnostics.

#### Q35. Which feature sends simulated data across the network and measures performance between multiple network locations?

- [ ] LLDP
- [x] **IP SLA** *(Correct)*
- [ ] syslog
- [ ] SPAN

> **Explanation:** IP SLAs use generated traffic to measure network performance between two locations, two network devices, or through multiple network paths. IP SLAs are useful in providing data related to network performance and in troubleshooting congestion-related issues.

#### Q36. Which technology requires the use of a router to mirror traffic?

- [x] **ERSPAN** *(Correct)*
- [ ] RSPAN
- [ ] SNMP
- [ ] SPAN
- [ ] syslog

> **Explanation:** Encapsulated Remote Switched Port Analyzer (ERSPAN) is used to route monitored traffic from one network to another network through Layer 3 routing. RSPAN requires two switches to be configured to use a special VLAN that is designated for SPAN traffic.

### Module 24 — "Do I Know This Already?" Quiz

#### Q1. The traceroute command tries 20 hops by default before quitting.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** 30 hops is the default number of attempted hops for **traceroute**.

#### Q2. What are some reasons that debugging is used in OSPF? (Choose three.)

- [x] **Troubleshooting MTU issues** *(Correct)*
- [x] **Troubleshooting mismatched hello timers** *(Correct)*
- [ ] Viewing routing table entries
- [ ] Verifying BGP route imports
- [x] **Troubleshooting mismatched network masks** *(Correct)*

> **Explanation:** MTU, hello timers, and network masks have to match for OSPF neighbor adjacencies to form.

#### Q3. What is the latest version of NetFlow?

- [ ] Version 1
- [ ] Version 3
- [ ] Version 5
- [ ] Version 7
- [x] **Version 9** *(Correct)*

> **Explanation:** The latest version of NetFlow is Version 9.

#### Q4. Which of the following allows for matching key fields?

- [ ] NetFlow
- [x] **Flexible NetFlow** *(Correct)*
- [ ] zFlow
- [ ] IPFIX

> **Explanation:** Flexible NetFlow allows for matching on key fields and collecting non-key fields.

#### Q5. Which of the following are required to configure Flexible NetFlow? (Choose three.)

- [ ] Top talkers
- [x] **Flow exporter** *(Correct)*
- [x] **Flow record** *(Correct)*
- [ ] Flow sampler
- [x] **Flow monitor** *(Correct)*

> **Explanation:** Flexible NetFlow requires a flow record, a flow monitor, and a flow exporter. A flow sampler is optional.

#### Q6. What is ERSPAN for?

- [ ] Capturing packets from one port on a switch to another port on the same switch
- [ ] Capturing packets from one port on a switch to a port on another switch
- [x] **Capturing packets from one device and sending the capture across a Layer 3 routed link to another destination** *(Correct)*
- [ ] Capturing packets on one port and sending the capture to a VLAN

> **Explanation:** ERSPAN is used to send captures to an analyzer across a Layer 3 routed link.

#### Q7. What is IP SLA used to monitor? (Choose four.)

- [x] **Delay** *(Correct)*
- [x] **Jitter** *(Correct)*
- [x] **Packet loss** *(Correct)*
- [ ] syslog messages
- [ ] SNMP traps
- [x] **Voice quality scores** *(Correct)*

> **Explanation:** IP SLA can be used to monitor many different things related to monitoring traffic. SNMP and syslog are used to send IP SLA traps and messages.

#### Q8. Which are Cisco DNA Center components? (Choose three.)

- [x] **Assurance** *(Correct)*
- [x] **Design** *(Correct)*
- [ ] Plan
- [ ] Operate
- [x] **Provision** *(Correct)*

> **Explanation:** Cisco DNA Center currently has Design, Policy, Provision, Assurance, and Platform components.

#### Q9. True or false: Cisco DNA Center Assurance can only manage routers and switches.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Cisco DNA Center also manages wireless components.

#### Q10. How does Cisco DNA Center Assurance simplify troubleshooting and diagnostics? (Choose two.)

- [x] **Using streaming telemetry to gain insight from devices** *(Correct)*
- [ ] Adding Plug and Play
- [ ] Simplifying provisioning for devices
- [x] **Using open APIs to integrate with other platforms to provide contextual information** *(Correct)*

> **Explanation:** Cisco DNA Center Assurance gathers streaming telemetry from devices and uses open API to integrate with Cisco Identity Services Engine (ISE) to provide user/group context. Plug and Play and simplified provisioning are not related to troubleshooting or diagnostics.

---

## Module 25: Quiz – Secure Network Access Control

*Source: [https://itexamanswers.net/chapter-25-quiz-secure-network-access-control-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-25-quiz-secure-network-access-control-answers-ccnpv8-encor.html)*

### Module 25 — Quiz

#### Q1. Which Cisco security architectural framework helps design secure solutions for the various places in the network (PINs)?

- [x] **Cisco SAFE** *(Correct)*
- [ ] Cisco DNA
- [ ] Cisco ENFV
- [ ] Cisco NGFW

> **Explanation:** Cisco developed the Cisco SAFE security architecture to help design secure solutions for various places in the network (PINs) such as: the branch, campus, data center, edge, cloud, and WAN.

#### Q2. Which Cisco SAFE secure domain is concerned with the technologies involving access control, VPNs, and encryption?

- [x] **secure services** *(Correct)*
- [ ] security intelligence
- [ ] threat defense
- [ ] compliance

> **Explanation:** Secure services is a Cisco SAFE security architectural framework concept primarily concerned with the technologies that include access control, VPNs, and encryption.

#### Q3. Which component in the AMP architecture makes the intelligent decisions on whether a file is clean, malicious, or unknown?

- [x] **AMP Cloud** *(Correct)*
- [ ] Cisco Talos
- [ ] AMP Connector
- [ ] Cisco Threat Grid

> **Explanation:** There are three major components in the AMP architecture: AMP Cloud, AMP Connector, and threat intelligence from Cisco Talos and Cisco Threat Grid. The AMP Cloud is the most important component of the architecture, making intelligent decisions in real time to identify malware.

#### Q4. According to Gartner, Inc., what are three IPS functions that should be included in a next-generation IPS? (Choose three.)

- [x] **real-time contextual awareness** *(Correct)*
- [x] **advanced threat protection** *(Correct)*
- [x] **intelligent security automation** *(Correct)*
- [ ] application-level inspection
- [ ] stateful firewall protection
- [ ] advanced malware protection

> **Explanation:** In addition to IPS functions, Gartner, Inc. states a next-generation IPS should include following capabilities:
>
> - Real-time contextual awareness
> - Advanced threat protection
> - Intelligent security automation
> - Unparalleled performance and scalability
> - Application visibility and control (AVC) and URL filtering

#### Q5. Which security service is provided by 802.1x?

- [x] **port-based network access control** *(Correct)*
- [ ] malware analysis and protection across the full attack continuum
- [ ] malware analysis of files
- [ ] protection against emerging threats for Cisco products

> **Explanation:** 802.1x is an industry standard for providing port-based network access control. It provides a mechanism to authenticate devices onto the local-area networks and WLANs.

#### Q6. Which three security concepts in the Cisco SAFE framework are used to evaluate each PIN? (Choose three.)

- [x] **compliance** *(Correct)*
- [x] **threat defense** *(Correct)*
- [x] **segmentation** *(Correct)*
- [ ] threat grid
- [ ] malware protection
- [ ] intrusion prevention

> **Explanation:** The Cisco SAFE framework identifies six security concepts to evaluate PINs.
>
> - Management
> - Security intelligence
> - Compliance
> - Segmentation
> - Threat defense
> - Secure services

#### Q7. Which component of the Cisco SAFE framework consists of a team of security experts who develop threat intelligence that protects against threats for Cisco products?

- [x] **Cisco Talos** *(Correct)*
- [ ] Cisco Umbrella
- [ ] Cisco Stealthwatch
- [ ] Cisco ISE

> **Explanation:** Cisco Talos is a threat intelligence organization made up of a team of security experts who create intelligence that detects, analyzes, and protects against both known and emerging threats for Cisco products.

#### Q8. What is a solution for identifying malware through file analysis performed in a controlled and monitored sandbox environment?

- [x] **Cisco Threat Grid** *(Correct)*
- [ ] Cisco Umbrella
- [ ] Cisco Stealthwatch
- [ ] Cisco ISE

> **Explanation:** Cisco Threat Grid performs file analysis in a controlled and monitored sandbox environment to observe and analyze the behavior against millions of samples to determine whether a file is malware.

#### Q9. Which security function is provided by a firewall?

- [x] **allows or blocks trafic by performing packet filtering and stateful inspection** *(Correct)*
- [ ] passively monitors network traffic and logs intrusion attacks for security analysis
- [ ] passively monitors network traffic and automatically blocks intrusion attacks
- [ ] aggregates and correlates threat events, contextual information, and network device performance data

> **Explanation:** A firewall monitors incoming and outgoing network traffic and allows or blocks traffic based on filtering and stateful inspection of packets.

#### Q10. What is the default timeout period for initiation of 802.1x authentication before the authenticator with MAB enabled proceeds with MAC authentication bypass?

- [ ] 30 seconds
- [x] **90 seconds** *(Correct)*
- [ ] 120 seconds
- [ ] 180 seconds

> **Explanation:** The MAB authentication process is initiated by the authenticator by sending an EAPoL identity request message to the endpoint every 30 seconds to determine if it has a supplicant. After three timeouts (90 seconds) the authenticator proceeds to authenticate via MAB.

#### Q11. Which two Cisco solutions are used by Cisco Web Security Appliance for real-time threat intelligence to protect against the latest threats? (Choose two.)

- [x] **Cisco Talos** *(Correct)*
- [x] **Cisco AMP** *(Correct)*
- [ ] Cisco Umbrella
- [ ] Cisco ISE
- [ ] Cisco Threat Grid

> **Explanation:** Cisco Web Security Appliance (WSA) is a web gateway that offers a wide range of security protection. It makes use of Cisco AMP and Cisco Talos for real-time intelligence so that it can stay ahead of the evolving threat landscape and protect against the latest exploits.

#### Q12. Which place in the network (PIN) typically contains the critical information assets and intellectual property of an organization?

- [x] **data center** *(Correct)*
- [ ] edge
- [ ] branch
- [ ] WAN

> **Explanation:** Data centers house the servers containing the critical information assets and intellectual property of an organization.

#### Q13. Which three threat protection capabilities are provided by Cisco ESA? (Choose three.)

- [x] **spam protection** *(Correct)*
- [x] **forged email detection** *(Correct)*
- [x] **phishing protection** *(Correct)*
- [ ] cloud access security
- [ ] Layer 4 traffic monitoring
- [ ] web filtering

> **Explanation:** Email is a top attack vector for security breaches. Cisco Email Security Appliance (ESA) includes many threat protection capabilities for email, including protection against spam, forged email, and advanced phishing.

### Module 25 — "Do I Know This Already?" Quiz

#### Q1. The Cisco security architectural framework is known as ______.

- [ ] Cisco SEAF
- [ ] Cisco Threat Grid
- [x] **Cisco SAFE** *(Correct)*
- [ ] Cisco Validated Designs

> **Explanation:** Cisco SAFE is the Cisco security architectural framework.

#### Q2. Which of the following are Cisco SAFE’s PINs in the network? (Choose all that apply.)

- [ ] Internet
- [x] **Data center** *(Correct)*
- [x] **Branch office** *(Correct)*
- [x] **Edge** *(Correct)*
- [x] **Campus** *(Correct)*
- [x] **Cloud** *(Correct)*
- [x] **WAN** *(Correct)*

> **Explanation:** Cisco SAFE places in the network (PINs) are data center, branch office, edge, campus, cloud, and WAN.

#### Q3. Cisco SAFE includes which of the following secure domains? (Choose all that apply.)

- [x] **Threat defense** *(Correct)*
- [x] **Segmentation** *(Correct)*
- [ ] Segregation
- [x] **Compliance** *(Correct)*

> **Explanation:** Cisco SAFE secure domains include management, security intelligence, compliance, segmentation, threat defense, and secure services.

#### Q4. Which of the following is the Cisco threat intelligence organization?

- [ ] Cisco Stealthwatch
- [ ] Cisco Threat Grid
- [x] **Cisco Talos** *(Correct)*
- [ ] Cisco Threat Research, Analysis, and Communications (TRAC) team

> **Explanation:** Talos is the Cisco threat intelligence organization.

#### Q5. What is the Threat Grid?

- [ ] The Cisco threat intelligence organization
- [x] **The Cisco sandbox malware analysis solution** *(Correct)*
- [ ] The Cisco security framework
- [ ] An aggregator of network telemetry data

> **Explanation:** Cisco Threat Grid is a solution that performs static and dynamic file analysis by testing files in a sandbox environment.

#### Q6. Which of the following relies on NetFlow data for security analysis?

- [ ] Cisco WSA
- [x] **Cisco Stealthwatch** *(Correct)*
- [ ] Cisco Talos
- [ ] Cisco Threat Grid

> **Explanation:** Cisco Stealthwatch relies on telemetry data from NetFlow, IPFIX, and other sources for security analysis.

#### Q7. True or false: Without Cisco ISE, it would not be possible to implement pxGrid.

- [x] **True** *(Correct)*
- [ ] False

> **Explanation:** pxGrid requires a pxGrid controller, and Cisco ISE is the only platform that can perform this role.

#### Q8. Which of the following EAP methods supports EAP chaining?

- [ ] EAP-TTLS
- [x] **EAP-FAST** *(Correct)*
- [ ] EAP-GTC
- [ ] PEAP

> **Explanation:** Cisco EAP-FAST is the only EAP method that can perform simultaneous machine and user authentication, also known as EAP chaining.

#### Q9. True or false: SGT tags extend all the way down to the endpoints.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** This is false because endpoints are completely unaware of SGT tags. Only the networking infrastructure can be aware of SGT tags.

#### Q10. Which of the following three phases are defined by Cisco TrustSec? (Choose all that apply.)

- [x] **Classification** *(Correct)*
- [x] **Enforcement** *(Correct)*
- [ ] Distribution
- [ ] Aggregation
- [x] **Propagation** *(Correct)*

> **Explanation:** TrustSec configuration is divided into three different phases to make it simple to understand and implement: classification, enforcement, and propagation.

---

## Module 26: Quiz- Network Device Access Control and Infrastructure Security

*Source: [https://itexamanswers.net/chapter-26-quiz-network-device-access-control-and-infrastructure-security-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-26-quiz-network-device-access-control-and-infrastructure-security-answers-ccnpv8-encor.html)*

### Module 26 — Quiz

#### Q14. A network administrator configures an ACL with the command `R1(config)# access-list 1 permit 172.16.0.0 0.0.15.255`. Which two IP addresses will match this ACL statement? (Choose two.)

- [x] **172.16.0.255** *(Correct)*
- [x] **172.16.15.36** *(Correct)*
- [ ] 172.16.16.12
- [ ] 172.16.31.24
- [ ] 172.16.65.21

> **Explanation:** The wildcard mask indicates that any IP address within the range of 172.16.0.0 to 172.16.15.255 matches.

#### Q15. Which service can be disabled to help mitigate man-in-the-middle intrusion attacks that exploit spoofed MAC addresses?

- [x] **proxy ARP** *(Correct)*
- [ ] IP redirects
- [ ] service configuration
- [ ] maintenance operation protocol

> **Explanation:** Proxy ARP permits a router to reply to ARP requests intended for a different router. An attacker can exploit this technique to spoof the MAC address of a router to capture traffic. Disabling proxy ARP can help to mitigate this threat.

#### Q16. What is the result in the self zone if a router is the source or destination of traffic?

- [ ] No traffic is permitted.
- [x] **All traffic is permitted.** *(Correct)*
- [ ] Only traffic that originates in the router is permitted.
- [ ] Only traffic that is destined for the router is permitted.

> **Explanation:** All traffic is permitted in the self zone if the traffic originates from, or is destined for, the router.

#### Q17. Which command uses the MD5 hashing algorithm to configure a secure encrypted password?

- [ ] enable password {password}
- [x] **enable secret {password}** *(Correct)*
- [ ] service password-encryption
- [ ] username {username} password {password}

> **Explanation:** The `enable secret` command encrypts passwords by using the MD5 hashing algorithm. The `service password-encryption` command uses a Cisco proprietary Vignere cypher algorithm. Both `enable password` and `username password` commands create passwords in clear text.

#### Q18. Which two password types are considered insecure and should be avoided whenever possible? (Choose two.)

- [x] **type 0** *(Correct)*
- [ ] type 5
- [x] **type 7** *(Correct)*
- [ ] type 8
- [ ] type 9

> **Explanation:** Type 0 and type 7 passwords are both considered insecure. Type 0 passwords are not encrypted. Type 7 passwords are encrypted with a weak Vigenere cypher, which is easily deciphered in seconds.

#### Q19. What is the purpose of AAA accounting?

- [x] **to collect and report application usage** *(Correct)*
- [ ] to determine which resources the user can access
- [ ] to prove users are who they say they are
- [ ] to determine which operations the user can perform

> **Explanation:** AAA accounting collects and reports application usage data. This data can be used for such purposes as auditing or billing. AAA authentication is the process of verifying users are who they say they are. AAA authorization is what the users can and cannot do on the network after they are authenticated.

#### Q20. Where is a CoPP policy map applied?

- [x] **to the control plane** *(Correct)*
- [ ] to the self zone
- [ ] to the VTY lines
- [ ] to the interfaces receiving control plane traffic

> **Explanation:** CoPP protects the CPU of a router from unexpected extreme rates of traffic by applying QoS policies to router traffic to or sourced by the router control plane CPU. Therefore, CoPP policy maps must be applied to the router control plane.

#### Q21. Which ACL would be processed first if all were applied on a device?

- [x] **Inbound PACL on a switch port in VLAN 10** *(Correct)*
- [ ] Inbound VACL on VLAN 10
- [ ] Inbound ACL on the VLAN 10 SVI
- [ ] Outbound VACL on VLAN 20
- [ ] Outbound ACL on the VLAN 20 SVI

> **Explanation:** PACLs, VACLs, and RACLs have a specific order in which they are processed. For routed traffic across VLANs, the processing order is as follows:
>
> 1. Inbound PACL on a switch port in VLAN x
> 2. Inbound VACL on VLAN x
> 3. Inbound ACL on the VLAN x SVI
> 4. Outbound VACL on VLAN y
> 5. Outbound ACL on the VLAN y SVI

#### Q22. Which zone is a system-level ZBFW zone that permits inbound and outbound traffic by default?

- [x] **self** *(Correct)*
- [ ] inside
- [ ] default
- [ ] demilitarized

> **Explanation:** The self zone is a system-level zone and includes all device IP addresses. By default, all traffic sourced from or with a destination to the self zone is permitted.

#### Q23. What IOS privilege levels are available to assign for custom user-level privileges?

- [ ] levels 1 through 15
- [ ] levels 0, 1, and 15
- [x] **levels 2 through 14** *(Correct)*
- [ ] levels 0 and 1

> **Explanation:** There are 16 privilege levels that can be applied to user accounts. Levels 0, 1, and 15 have predefined settings. This leaves levels 2 through 14 available for creating custom levels of access.

#### Q24. Which packet type is user-generated and forwarded by a router?

- [x] **data plane packet** *(Correct)*
- [ ] control plane packet
- [ ] management plane packet
- [ ] routing protocol update packet

> **Explanation:** Data plane packets are user generated. Control plane packets and management plane packets are generated by the network devices. Routing protocol update packets are network device generated to keep the network converged and operating properly.

#### Q25. What are two protocols that are used by AAA to authenticate users against a central database of usernames and password? (Choose two.)

- [ ] NTP
- [x] **TACACS+** *(Correct)*
- [ ] SSH
- [ ] HTTPS
- [x] **RADIUS** *(Correct)*

> **Explanation:** By using TACACS+ or RADIUS, AAA can authenticate users from a database of usernames and passwords stored centrally on a server such as a Cisco ACS or ISE server.

### Module 26 — "Do I Know This Already?" Quiz

#### Q1. Which command is used to apply an ACL to an interface?

- [x] **ip access-group {access-list-number | name} {in|out}** *(Correct)*
- [ ] ip access-class {access-list-number | name} {in|out}
- [ ] ip access-list {access-list-number | name} {in|out}

> **Explanation:** ACLs are applied to interfaces with the command **ip access-group** {*access-listnumber | name*} {**in|out**}.

#### Q2. Which of the following password types is the weakest?

- [ ] Type 5
- [x] **Type 7** *(Correct)*
- [ ] Type 8
- [ ] Type 9

> **Explanation:** Type 7 passwords use a Cisco proprietary Vigenere cypher encryption algorithm that is very weak and can be easily decrypted using multiple online password decryption utilities.

#### Q3. What type of encryption does the command service password encryption provide?

- [ ] Type 0 encryption
- [ ] Type 5 encryption
- [x] **Type 7 encryption** *(Correct)*

> **Explanation:** The command **service password encryption** encrypts plaintext passwords in the configuration and Telnet sessions with type 7 password encryption.

#### Q4. What is the difference between the line configuration command login and the line configuration command login local? (Choose two.)

- [x] **The login command is used to enable line password authentication.** *(Correct)*
- [ ] The login command is used to enable username-based authentication.
- [ ] The login local command is used to enable line and username-based authentication.
- [x] **The login local command is used to enable username-based authentication.** *(Correct)*

> **Explanation:** The **login** command is used to enable line password authentication, and the **login local** command is used to enable username-based authentication.

#### Q5. Which of these commands are available to a user logged in with privilege level 0? (Choose all that apply.)

- [x] **disable** *(Correct)*
- [x] **enable** *(Correct)*
- [ ] show
- [ ] configure terminal
- [x] **exit** *(Correct)*
- [x] **logout** *(Correct)*

> **Explanation:** Privilege level 0 makes available the disable, enable, exit, help, and logout commands.

#### Q6. Which of the following options can be used to only allow inbound SSH access to the vty lines of a router? (Choose two.)

- [ ] line vty 0 4
  transport output ssh
- [ ] line vty 0 4
  transport input all
- [x] **line vty 0 4** *(Correct)*
  **transport input ssh**
- [x] **ip access-list extended SSH** *(Correct)*
  **permit tcp any any eq 22**
  **line vty 0 4**
  **access-class SSH in**

> **Explanation:** Using the command **transport input ssh** and applying an ACL to the line that only allows port 22 are valid options to allow only SSH traffic into the line. The other two options are not valid because the command **transport output ssh** does not affect inbound connections, and the command **transport input all** allows all inbound SSH and Telnet sessions.

#### Q7. True or false: The command aaa authorization exec default group ISE-TACACS+ if-authenticated enables authorization for all terminal lines on the router, including the console line.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** This is false because AAA authorization for the console is disabled by default to prevent unexperienced users from locking themselves out. Authorization for the console is enabled with the command **aaa authorization console**.

#### Q8. Which of the following AAA functions can help log the commands executed by a user on a network device?

- [ ] AAA next-generation logging
- [ ] Authorization
- [x] **Accounting** *(Correct)*
- [ ] Auditing

> **Explanation:** Accounting provides the ability to track and log user access, including user identities, start and stop times, executed commands (that is, CLI commands), and so on. In other words, it maintains a security log of events.

#### Q9. What is the protocol of choice for network device access control?

- [ ] RADIUS
- [ ] SSHv2
- [ ] Telnet
- [x] **TACACS+** *(Correct)*

> **Explanation:** TACACS+ is preferred for device access control because it can individually authorize every command that a user tries to execute after logging in to a device. In contrast, RADIUS requires those commands to be sent in the initial authentication response, and because there could be thousands of CLI command combinations, a large authorization result list could trigger memory exhaustion on the network device.

#### Q10. Which of the following options describe ZBFW? (Choose two.)

- [ ] Provides high security with stateless inspection functionality
- [x] **Provides stateful firewall functionality** *(Correct)*
- [ ] Is a network interface module
- [x] **Is an integrated IOS solution** *(Correct)*
- [ ] Is a security appliance similar to an ASA 5500-X

> **Explanation:** ZBFW is an integrated IOS solution that provides router stateful firewall functionality.

#### Q11. What are the two system-built zones for ZBFW? (Choose two.)

- [ ] Inside zone
- [ ] Twilight zone
- [ ] System zone
- [ ] Outside zone
- [x] **Self zone** *(Correct)*
- [x] **Default zone** *(Correct)*

> **Explanation:** Within the ZBFW architecture, there are two system-built zones: self and default.

#### Q12. Which of the following features was developed specifically to protect the CPU of a router?

- [ ] ZBFW
- [ ] AAA
- [x] **CoPP** *(Correct)*
- [ ] ACLs

> **Explanation:** Control plane policing (CoPP) was created with the sole purpose of protecting the CPU or control plane of a router.

#### Q13. True or false: CoPP supports input and output policies to control inbound and outbound traffic.

- [x] **True** *(Correct)*
- [ ] False

> **Explanation:** CoPP supports inbound and outbound policies; however, outbound policies are not commonly used.

#### Q14. Which of the following are features that can be disabled to improve the overall security posture of a router?

- [ ] CoPP
- [x] **CDP** *(Correct)*
- [ ] ZBFW
- [x] **LLDP** *(Correct)*
- [ ] LDP

> **Explanation:** Cisco Discovery Protocol (CDP) and Link Layer Discovery Protocol (LLDP) can provide unnecessary information to routers outside of the organization and should be disabled where applicable.

---

## Module 27: Quiz – Virtualization

*Source: [https://itexamanswers.net/chapter-27-quiz-virtualization-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-27-quiz-virtualization-answers-ccnpv8-encor.html)*

### Module 27 — Quiz

#### Q1. What is the function of a hypervisor?

- [x] **to create VMs and provide hardware abstraction to support them** *(Correct)*
- [ ] to create an isolated environment where containerized applications run
- [ ] to perform FCAPS functions for VNFs
- [ ] to centralize management of vSwitch configuration

> **Explanation:** A hypervisor is a software process that abstracts the hardware layer from the operating systems allowing multiple virtual machines to run simultaneously.

#### Q2. What are three characteristics of containers on a host server? (Choose three.)

- [x] **They all share the same OS.** *(Correct)*
- [x] **They are isolated from each other.** *(Correct)*
- [x] **They leverage the kernel of the host OS for a quick start.** *(Correct)*
- [ ] They include a guest OS.
- [ ] They virtualize a physical server.
- [ ] They are resource intensive and require several minutes to start.

> **Explanation:** A container is an isolated environment where containerized applications run. It contains the application and all dependencies needed for the application to run. The containers on a physical server all share the same OS, are isolated from each other, and leverage the kernel of the host operating system to allow for quick starts.

#### Q3. Which component of the ETSI NFV architectural framework is responsible for creating, maintaining, and tearing down VNF network services?

- [x] **NFV orchestrator** *(Correct)*
- [ ] OSS/BSS
- [ ] NFV element manager
- [ ] Virtualized Infrastructure Manager

> **Explanation:** In the ETSI NFV architectural framework, the NFV orchestrator is responsible for creating, maintaining, and tearing down VNF network services.

#### Q4. What are two responsibilities of the NFV orchestrator in the ETSI NFV architectural framework? (Choose two.)

- [x] **creating, maintaining, and tearing down VNF network services** *(Correct)*
- [x] **creating end-to-end network services over multiple VNFs** *(Correct)*
- [ ] collecting performance measurements and fault information
- [ ] providing life cycle management of all NFVI resources
- [ ] performing all FCAPS functions for VNFs

> **Explanation:** Within the ETSI NFV architectural framework, it is the NFV orchesrator that is responsible for creating, maintaining, and tearing down VNF network services and the creation of end-to-end network services.

#### Q5. What is a Linux based software solution package that includes virtualization, VNF lifecycle management, monitoring, device programmability, and hardware acceleration functions?

- [x] **NFVIS** *(Correct)*
- [ ] Cisco Enterprise NFV
- [ ] Cisco DNA
- [ ] Docker

> **Explanation:** NFVIS uses Linux to drive the underlying hardware platforms and hosts the virturalization layer. NFVIS includes additional functions for virtualization, VNF lifecycle management, monitoring, device programmability, and hardware acceleration.

#### Q6. What are two container engines used to create, run, and manage containers in a virtual environment? (Choose two.)

- [x] **rkt** *(Correct)*
- [x] **Docker** *(Correct)*
- [ ] XenServer
- [ ] VServer
- [ ] SR-IOV

> **Explanation:** Container engines create, run, and manage containers. Two popular engines include: rkt and Docker.

#### Q7. Which is an isolated environment that supports application services that share the underlying resources of the host operating system?

- [x] **container** *(Correct)*
- [ ] virtual machine
- [ ] hypervisor
- [ ] NFV infrastructure

> **Explanation:** Containers are isolated environments which contain an application and all the dependencies which the application needs to run. Unlike a virtual machine, a container does not have a guest operating system and uses the resources of the host operating system.

#### Q8. What is a benefit of distributed virtual switching?

- [x] **It provides configuration consistency across all the hosts that are part of the distributed switch.** *(Correct)*
- [ ] It allows network traffic to flow between vSwitches within the same host.
- [ ] It allows multiple vSwitches to share the same pNIC.
- [ ] It provides increased packet throughput to I/O devices.

> **Explanation:** vSwitches are created under a virtualized server and enable VMs to communicate with each other and with external networks. Distributed virtual switching reduces administrative overhead by providing configuration consistency across all the hosts that are part of the distributed switch.

#### Q9. Which three are I/O technologies used to reduce overhead and increase throughput in an OVS environment? (Choose three.)

- [x] **OVS-DPDK** *(Correct)*
- [x] **PCI Passthrough** *(Correct)*
- [x] **SR-IOV** *(Correct)*
- [ ] ETSI NFV
- [ ] MANO
- [ ] MSX

> **Explanation:** In an OVS environment every packet received interrupts the CPU. The number of interrupts increases with high speed NICs and small packets. To avoid overhead and increase packet throughput, I/O technologies such as OVS-DPDK, PCI Passthrough and SR-IOV have been developed.

#### Q10. What is a characteristic of a bare-metal server?

- [x] **It runs directly on hardware.** *(Correct)*
- [ ] It runs in a container.
- [ ] It is typically used by clients.
- [ ] It runs on a hypervisor.

> **Explanation:** A bare-metal server is one in which the host operating system run directly on the physical server hardware.

#### Q11. In a server virtualization environment, what component enables VMs that connect to vSwitches to communicate with external networks?

- [x] **pNIC** *(Correct)*
- [ ] vNIC
- [ ] virtual gateway
- [ ] emulated PCIe device

> **Explanation:** In a virtualized server the vSwitch is connected to external networks through a physical NIC (pNIC).

#### Q12. In a virtualized environment, what device moves data between a pNIC and a vNIC?

- [x] **vSwitch** *(Correct)*
- [ ] I/O devices
- [ ] VNF manager
- [ ] VNF orchestrator

> **Explanation:** There are physical NICs (pNICs) that connect to external networks and virtual NICs (vNICs) that connect to VMs. The vSwitch is responsible for moving data from the pNIC and sending it to the vNIC.

#### Q13. Which Cisco product provides MANO functionality to the Cisco NFV solution?

- [x] **Cisco Digital Network Architecture (DNA) center** *(Correct)*
- [ ] Cisco Enterprise Network Compute System (ENCS)
- [ ] Cisco Unified Computing System (UCS)
- [ ] Cisco Identity Services Engine (ISE)

> **Explanation:** VNF management and NFV orchestration capabilities in the Cisco NFV solution are provided by Cisco DNA Center.

#### Q14. Which component of the ETSI NFV architectural framework is responsible for managing and controlling the NFVI hardware resources?

- [x] **virtualized infrastructure manager** *(Correct)*
- [ ] VNF manager
- [ ] NVF orchestrator
- [ ] element manager

> **Explanation:** Within the ETSI NFV architectural framework, it is the virtualized infrastructure manager that is responsible for managing and controlling the NFVI hardware resources of the physical computer, storage, and network, and the virtualized resources.

#### Q15. Which is a characteristic of a vSwitch?

- [x] **Network traffic cannot flow between vSwitches within the same virtualized server.** *(Correct)*
- [ ] VMs connected to vSwitches can communicate with external networks through vNICs.
- [ ] Multiple vSwitches can share the same pNIC.
- [ ] Only one vSwitch can be created in a virtualized server

> **Explanation:** vSwitches are created under a virtualized server and enable VMs to communicate with each other and with external networks. Multiple vSwitches can exist under the same virtualized server. However, traffic cannot flow directly between vSwitches.

### Module 27 — "Do I Know This Already?" Quiz

#### Q1. What is a virtual machine?

- [ ] A software emulation of a virtual server with an operating system
- [x] **A software emulation of a physical server with an operating system** *(Correct)*
- [ ] A software emulation of a physical server without an operating system
- [ ] A software emulation of a virtual server with or without an operating system

> **Explanation:** A virtual machine is a software emulation of a virtual server with an operating system.

#### Q2. What is a container?

- [ ] A lightweight virtual machine
- [ ] A software emulation of a physical server without an operating system
- [ ] An application with its dependencies packaged inside a tarball
- [x] **An isolated environment where containerized applications run.** *(Correct)*

> **Explanation:** A container is an isolated environment where containerized applications run. It contains the application, along with the dependencies that the application needs to run. It is created by a container engine running a container image.

#### Q3. Which of the following are container engines? (Choose all that apply.)

- [x] **Rkt** *(Correct)*
- [x] **Docker** *(Correct)*
- [ ] vSphere hypervisor
- [x] **LXD** *(Correct)*

> **Explanation:** Rkt, Docker, and LXD are container engines. The vSphere hypervisor is a hypervisor that enables the creation of VMs.

#### Q4. What is a virtual switch (vSwitch)?

- [ ] A software version of a physical multilayer switch
- [x] **A software version of a physical Layer 2 switch** *(Correct)*
- [ ] A software version of a physical switch with advanced routing capabilities
- [ ] A cluster of switches forming a virtual switching system (VSS)

> **Explanation:** A virtual switch (vSwitch) is a software-based Layer 2 switch that operates like a physical Ethernet switch and enables VMs to communicate with each other within a virtualized server and with external physical networks through the physical network interface cards (pNICs).

#### Q5. True or false: Only a single vSwitch is supported within a virtualized server.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Multiple vSwitches can be created under a virtualized server, but network traffic cannot flow directly from one vSwitch to another vSwitch within the same host, and they cannot share the same pNIC.

#### Q6. True or false: Containers do not need vSwitches to communicate with each other or with the outside world.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Containers, just like VMs, rely on vSwitches (also known as virtual bridges) for communication within a node (server) or the outside world.

#### Q7. Which of the following is the virtual or software version of a network function and typically runs on a hypervisor as a VM?

- [x] **VNF** *(Correct)*
- [ ] NFV
- [ ] NFVI
- [ ] NFVIS

> **Explanation:** A virtual network function (VNF) is the virtual or software version of a physical network function (NF) such as a firewall, and it typically runs on a hypervisor as a VM.

#### Q8. Which of the following is an architectural framework created by ETSI that defines standards to decouple network functions from proprietary hardware-based appliances and have them run in software on standard x86 servers?

- [ ] VNF
- [x] **NFV** *(Correct)*
- [ ] NFVI
- [ ] NFVIS

> **Explanation:** Network functions virtualization (NFV) is an architectural framework created by the European Telecommunications Standards Institute (ETSI) that defines standards to decouple network functions from proprietary hardware-based appliances and have them run in software on standard x86 servers. It also defines how to manage and orchestrate the network functions.

#### Q9. Connecting VNFs together to provide an NFV service or solution is known as ______.

- [ ] daisy chaining
- [ ] bridging
- [ ] switching
- [x] **service chaining** *(Correct)*
- [ ] linking

> **Explanation:** Service chaining refers to chaining VNFs together to provide an NFV service or solution.

#### Q10. Which of the following is the I/O technology that uses VFs and PFs?

- [ ] OVS
- [ ] OVS-DPDK
- [x] **SR-IOV** *(Correct)*
- [ ] PCI passthrough

> **Explanation:** In SR-IOV, the emulated PCIe devices are called *virtual functions (VFs)*, and the physical PCIe devices are called *physical functions (PFs)*.

#### Q11. Which platform plays the role of the orchestrator in Cisco’s Enterprise NFV solution?

- [ ] APIC-EM
- [x] **Cisco DNA Center** *(Correct)*
- [ ] Cisco Enterprise Service Automation (ESA)
- [ ] APIC Controller

> **Explanation:** Cisco DNA Center provides the VNF management and NFV orchestration capabilities. It allows for easy automation of the deployment of virtualized network services, consisting of multiple VNFs. APIC-EM and ESA are no longer part of the Enterprise NFV solution.

#### Q12. True or false: NFVIS is based on a standard version of Linux packaged with additional functions for virtualization, VNF lifecycle management, monitoring, device programmability, and hardware acceleration.

- [x] **True** *(Correct)*
- [ ] False

> **Explanation:** NFVIS is based on standard Linux packaged with additional functions for virtualization, VNF lifecycle management, monitoring, device programmability, and hardware acceleration.

---

## Module 28: Quiz - Foundational Network Programmability Concepts

*Source: [https://itexamanswers.net/chapter-28-quiz-foundational-network-programmability-concepts-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-28-quiz-foundational-network-programmability-concepts-answers-ccnpv8-encor.html)*

### Module 28 — Quiz

#### Q1. Which two statements describe characteristics of the command line interface (CLI)? (Choose two.)

- [x] **Commands can be scripted.** *(Correct)*
- [ ] The interface protects against misconigurations.
- [ ] Commands cannot be encrypted.
- [x] **Commands are well known and documented.** *(Correct)*
- [ ] The command-line interface supports a small number of commands.

> **Explanation:** The command-line interface (CLI), while commonly used, has pros and cons. The pros include commands being well known and documented, a commonly used method, the syntax help available on each command, scripting functionality, and the connection to CLI being encrypted (using SSH). The cons include difficulty of scaling, the very large number of commands, the need to know IOS command syntax, lack of intuitiveness, and that only one command at a time can be executed

#### Q2. What is a characteristic of a RESTful API?

- [ ] It is a southbound API.
- [x] **It uses HTTP methods to gather and manipulate data.** *(Correct)*
- [ ] It facilitates the coniguration changes from a network controller to end devices.
- [ ] It supports a secure data transmission between a remote user and an enterprise network.

> **Explanation:** RESTful APIs use HTTP methods to gather and manipulate data. They are northbound APIs. Because there is a defined structure for how HTTP works, it offers a consistent way to interact with RESTful APIs from multiple vendors.

#### Q3. Which characters are used to enclose a JSON key?

- [x] **quotation marks** *(Correct)*
- [ ] commas
- [ ] square brackets
- [ ] colons

> **Explanation:** JSON keys are on the left side of the colon. They need to be wrapped in double quotation marks, as in "key", and can be any valid string.

#### Q4. Which data format does the Cisco DNA Center controller expect from the REST API for incoming data?

- [ ] XML
- [x] **JSON** *(Correct)*
- [ ] HTML
- [ ] YAML

> **Explanation:** The Cisco DNA Center controller expects all incoming data from the REST API to be in the JSON format.

#### Q5. Which menu across the top of the Cisco DevNet main page provides learning tracks that guide users through various technologies and associated API labs?

- [ ] Events
- [ ] Support
- [x] **Discover** *(Correct)*
- [ ] Technologies

> **Explanation:** Across the top of the main page are a few menu options, Discover, Technologies, Community, Support, and Events. The Discover page is where users can navigate the different offerings that DevNet has available. Under this tab are subsections for guided learning tracks, which guide users through various technologies and the associated API labs.

#### Q6. Which type of API is used to communicate from a network controller to its management software in network automation applications?

- [ ] lower layer
- [ ] upper layer
- [x] **northbound** *(Correct)*
- [ ] southbound

> **Explanation:** In network automation applications, northbound APIs are often used to communicate from a network controller to its management software.

#### Q7. Which character is used to separate JSON key/value pairs?

- [x] **(comma) ,** *(Correct)*
- [ ] (semi colon) ;
- [ ] (dash) -
- [ ] (forward slash) /

> **Explanation:** Each key/value pair in a series of key/value pairs is separated by a comma, so the middle of a JSON looks like this "key": "value", "key": "value".

#### Q8. What is a difference between the XML and HTML data formats?

- [ ] XML formats data in hexadecimal whereas HTML formats data in binary.
- [x] **XML uses a self-descriptive data structure but HTML uses a standard document structure.** *(Correct)*
- [ ] XML requires indentation for each key/value pair whereas HTML does not require indentation.
- [ ] XML encloses data within a pair of tags whereas HTML uses a pair of quotation marks to enclose data.

> **Explanation:** XML is a human readable data structure used to store, transfer, and read data by applications. Like HTML, XML uses a related set of tags to enclose data. However, unlike HTML, XML does not use predefined tags or a standard document structure, but rather it uses self-descriptive tags and structure.

#### Q9. What is a characteristic of the Yet Another Next Generation (YANG) data model?

- [ ] It uses a list structure.
- [ ] It uses a MIBs structure.
- [x] **It uses a tree structure.** *(Correct)*
- [ ] It uses the JSON data format.

> **Explanation:** YANG models use a tree structure. Within that structure, the models are similar in format to XML and are constructed in modules. These modules are hierarchical in nature and contain all the different data and types that make up a YANG device model.

#### Q10. Which RESTFul operation corresponds to the HTTP GET method?

- [x] **read** *(Correct)*
- [ ] update
- [ ] patch
- [ ] post

> **Explanation:** RESTful operations correspond to the following HTTP methods (shown to the left with the RESTful operation on the right):
>
> - POST > Create
> - GET > Read
> - PUT/PATCH > Update
> - DELETE > Delete

#### Q11. Which HTTP response status code indicates that the request to update the database is completed?

- [ ] 200
- [x] **201** *(Correct)*
- [ ] 400
- [ ] 401
- [ ] 403
- [ ] 404

> **Explanation:** The most common HTTP status codes include the following:
>
> - 200 – **OK** (using GET or POST to exchange data with an API successfully)
> - 201 – **Created** (creating resources by using a REST API call successfully)
> - 400 – **Bad Request** (The request from the client is failed due to client-side issue.)
> - 401 – **Unauthorized** (The client is not authenticated to access site or API call.)
> - 403 – **Forbidden** (The access request is not granted based on the supplied credentials.)
> - 404 – **Not Found** (The page requested at HTTP URL location does not exist or is hidden.)

#### Q12. Which two data formats can RESTCON use when requesting data or responding with data? (Choose two.)

- [x] **XML** *(Correct)*
- [ ] HTML
- [ ] YAML
- [x] **JSON** *(Correct)*
- [ ] YANG

> **Explanation:** RESTCONF can be used to access data. The RESTCONF requests and responses can use either JSON or XML structured data formats.

#### Q13. What character is used to add comments to Python code?

- [ ] \$
- [x] **#** *(Correct)*
- [ ] %
- [ ] @
- [ ] !

> **Explanation:** The # character is used to enter a comment when coding in Python.

#### Q14. A student is learning Python. What is the output of the print function?

*user_string1 = \"Good\"*
*user_string2 = \"Morning! \"*
*print (user_string2 * 3)*

- [ ] Good Morning!
- [ ] Good Morning! Good Morning! Good Morning!
- [x] **Morning! Morning! Morning!** *(Correct)*
- [ ] Good Morning! Morning! Morning!

> **Explanation:** The **print()** function with the *3 multiplier would create one large string of Morning! Morning! Morning!

### Module 28 — "Do I Know This Already?" Quiz

#### Q1. True or false: Python is considered one of the most difficult programming languages to learn and adopt.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Python is one of the easier programming languages to learn and adopt.

#### Q2. To authenticate with Cisco’s DNA Center, which type of HTTP request method must be used?

- [ ] PUT
- [ ] PATCH
- [ ] GET
- [x] **POST** *(Correct)*
- [ ] HEAD

> **Explanation:** To authenticate to the Cisco DNA Center controller, a POST operation must be used. This is because the login credentials need to be sent to the controller to be verified.

#### Q3. What does CRUD stand for?

- [ ] CREATE, RESTORE, UPDATE, DELETE
- [x] **CREATE, READ, UPDATE, DELETE** *(Correct)*
- [ ] CREATE, RETRIEVE, UPDATE, DELETE
- [ ] CREATE, RECEIVE, UPLOAD, DOWNLOAD
- [ ] CREATE, RECEIVE, UPLOAD, DELETE

> **Explanation:** CRUD stands for CREATE, READ, UPDATE, and DELETE. These are the common actions associated with the manipulation of data. For example, a database uses these actions.

#### Q4. When using the Cisco vManage Authentication API, what is the Headers Content Type that is used?

- [ ] MD5
- [ ] X-Auth-Token
- [ ] SSH
- [x] **x-www-form-urlencoded** *(Correct)*
- [ ] JSON

> **Explanation:** Cisco vManage uses the Headers Content-Type x-www-form-urlencoded. X-Auth-Token is for Cisco DNA Center.

#### Q5. Which of the following is in JSON data format?

- [x] **a.** *(Correct)*

  ```
  {

     "user": "root",

     "father": "Jason",

     "mother": "Jamie",

     "friend": "Luke"

  }
  ```

- [ ] **b.**

  ```
  <users>

        <user>

          <name>root</name>

        </user>

        <user>

          <name>Jason</name>

        </user>

        <user>

          <name>Jamie</name>

        </user>

        <user>

          <name>Luke</name>

        </user>

      </users>
  ```

- [ ] **c.**

  ```
  root

  Jason

  Jamie

  Luke
  ```

- [ ] **d.**

  ```
  [users[root|Jason|Jamie|Luke]]
  ```

> **Explanation:** A JSON data format is built from key/value pairs. For example, “father”: “Jason” is a key/value pair, where father is the key, and Jason is the value.

#### Q6. What is the HTTP status code for Unauthorized?

- [ ] 201
- [ ] 400
- [x] **401** *(Correct)*
- [ ] 403
- [ ] 404

> **Explanation:** The HTTP status code 401 means Unauthorized—referring to incorrect login credentials or not having valid authentication to a destination. The following table lists more HTTP status codes.
>
> | HTTP Status Code | Result | Common Reason for This Code |
> | --- | --- | --- |
> | 200 | OK | Using GET or POST to exchange data with an API |
> | 201 | Created | Creating resources using a REST API call |
> | 400 | Bad Request | Request failed due to client-side issue |
> | 401 | Unauthorized | Client not authenticated to access site or API call |
> | 403 | Forbidden | Access not granted based on supplied credentials |
> | 404 | Not Found | Page at HTTP URL location does not exist or is hidden |

#### Q7. In Python, why would you use three quotation marks in a row? (Choose two.)

- [x] **To begin a multiple-line string** *(Correct)*
- [ ] To start a function
- [ ] To represent a logical OR
- [x] **To end a multiple-line string** *(Correct)*
- [ ] To call a reusable line of code

> **Explanation:** Python uses quotation marks in a row to begin and end a multiple-line string, such as for a long comment.

#### Q8. Which of the following is a Python dictionary?

- [x] **a.** *(Correct)*

  ```
  dnac = {

      "host": "sandboxdnac.cisco.com",

      "port": 443,

      "username": "devnetuser",

      "password": "Cisco123!"

  }
  ```

- [ ] **b.**

  ```
  [users[root|Jason|Jamie|Luke]]
  ```

- [ ] **c.**

  ```
  def dnac_login(host, username, password):

      url = "https://{}/api/system/v1/auth/token".

            format(host)

      response = requests.request("POST", url,

                 auth=HTTPBasicAuth(username, password),

                 headers=headers, verify=False)

      return response.json()["Token"]
  ```

- [ ] **d.**

  ```
  print(dnac_devices)
  ```

> **Explanation:** Python uses curly braces ({}) as one way to signify a dictionary.

#### Q9. Which of the following are Python functions? (Choose two.)

- [ ] **a.**

  ```
  dnac = {

      "host": "sandboxdnac.cisco.com",

      "port": 443,

      "username": "devnetuser",

      "password": "Cisco123!"

  }
  ```

- [ ] **b.**

  ```
  [users[root|Jason|Jamie|Luke]]
  ```

- [x] **c.** *(Correct)*

  ```
  def dnac_login(host, username, password):

      url = "https://{}/api/system/v1/auth/token".

            format(host)

      response = requests.request("POST", url,

                 auth=HTTPBasicAuth(username, password),

                 headers=headers, verify=False)

      return response.json()["Token"]
  ```

- [x] **d.** *(Correct)*

  ```
  print(dnac_devices)
  ```

> **Explanation:** Functions can be defined or can already exist within Python. print is a default function, whereas dnac_login is a custom created function.

#### Q10. When using the Cisco DNA Center Token API, what authentication method is used?

- [ ] MD5
- [ ] X-Auth-Token
- [ ] SSH
- [x] **Basic authentication** *(Correct)*
- [ ] JSON

> **Explanation:** Cisco DNA Center uses basic authentication for the initial authentication method. The Headers Content-Type X-Auth-Token is used to send the token back to Cisco DNA Center for future API calls. JSON is the data format of the requests and responses.

#### Q11. What is the DevNet Community page used for? (Choose two.)

- [x] **To ask questions** *(Correct)*
- [ ] To exchange code
- [ ] To access learning labs
- [x] **To access DevNet ambassadors and evangelists** *(Correct)*
- [ ] To get news on local DevNet events

> **Explanation:** The DevNet Community page is a safe place to interact with other developers and ask questions. DevNet ambassadors and evangelists monitor the page and respond to inquiries and questions.

#### Q12. When using GitHub, what is the purpose of a repository? (Choose three.)

- [x] **Provides a place to store a developer’s code** *(Correct)*
- [ ] Provides a place to store music and photos
- [x] **Gives the option to share a developer’s code with other users** *(Correct)*
- [x] **Provides documentation on code examples** *(Correct)*
- [ ] Offers a sandbox to test custom code

> **Explanation:** GitHub is a place to store and share code with other developers as well as provide documentation for that code.

#### Q13. Why is using the command-line interface (CLI) to configure a large number of devices considered difficult to scale? (Choose two.)

- [x] **The CLI is prone to human error and misconfi guration.** *(Correct)*
- [ ] The CLI is quick and effi cient for confi guring many devices simultaneously.
- [ ] Telnet access to the CLI is best practice.
- [x] **The command line is used on a device-by-device basis.** *(Correct)*
- [ ] Using APIs is considered a legacy method of confi guration.

> **Explanation:** The CLI is difficult to scale when configuring multiple devices at the same time. This is because the CLI is designed for configuration of a single device on a device-by-device basis. Although scripting can help with some of the burden, it is not the best method for scaling. Consistency in configuration from device to device also becomes more difficult to manage as a network grows.

#### Q14. Which of the following are part of the YANG model? (Choose two.)

- [ ] Type
- [x] **Leaf** *(Correct)*
- [x] **Container** *(Correct)*
- [ ] String
- [ ] Method

> **Explanation:** Leaf and Container are parts of a YANG model. A container can hold multiple leafs.

---

## Module 29: Quiz – Introduction to Automation Tools

*Source: [https://itexamanswers.net/chapter-29-quiz-introduction-to-automation-tools-answers-ccnpv8-encor.html](https://itexamanswers.net/chapter-29-quiz-introduction-to-automation-tools-answers-ccnpv8-encor.html)*

### Module 29 — Quiz

#### Q30. Which two configuration management tools are developed using Python? (Choose two.)

- [ ] Chef
- [x] **Ansible** *(Correct)*
- [ ] Puppet
- [x] **SaltStack** *(Correct)*
- [ ] NETCONF

> **Explanation:** Ansible and SaltStack are configuration management tools developed using Python. Chef and Puppet are configuration management tools developed using Ruby. Ruby is typically considered a more difficult language to learn than Python. NETCONF is a network management protocol.

#### Q31. Which term is used to describe a set of instructions for execution by the configuration management tool SaltStack?

- [x] **Pillar** *(Correct)*
- [ ] Manifest
- [ ] Playbook
- [ ] Cookbook

> **Explanation:** The configuration management tool SaltStack uses the name Pillar to describe the set of instructions to be executed.

#### Q32. What is the maximum number of nodes supported in a Puppet monolithic installation mode?

- [ ] 400
- [x] **4000** *(Correct)*
- [ ] 20,000
- [ ] more than 20,000

> **Explanation:** There are three installation modes for puppet. Monolithic mode supports up to 4000 nodes. Monolithic with compile masters supports up to 20,000 nodes. The installation mode of Monolithic with compile masters and standalone PE-PostgreSQL supports more than 20,000 nodes.

#### Q33. What are three components contained within a Puppet module? (Choose three.)

- [x] **manifests** *(Correct)*
- [x] **templates** *(Correct)*
- [x] **files** *(Correct)*
- [ ] recipes
- [ ] playbooks
- [ ] cookbooks

> **Explanation:** Puppet modules contain the following three components:
>
> - Manifests
> - Templates
> - Files

#### Q34. Where can Chef recipes and cookbooks be executed and tested prior to sending to the Chef client?

- [x] **the kitchen** *(Correct)*
- [ ] the agent
- [ ] the control station
- [ ] the playbook

> **Explanation:** The Chef kitchen is where recipes and cookbooks can be automatically executed and tested prior to reaching any production nodes. This prevents developed recipes from interfering with those in the production environment.

#### Q35. Which term is used to describe a structured set of instructions used by Ansible to deploy configuration changes to hosts?

- [x] **playbook** *(Correct)*
- [ ] recipe
- [ ] minion
- [ ] cookbook

> **Explanation:** Playbooks are structured sets of instructions used by Ansible to deploy configuration changes or to retrieve information from network hosts.

#### Q36. What are two similarities between Puppet Bolt and Salt SSH? (Choose two.)

- [x] **They are agentless.** *(Correct)*
- [x] **They can connect to devices over SSH.** *(Correct)*
- [ ] They are based on the Ruby language.
- [ ] They are Cisco proprietary.
- [ ] They require Python to be installed on remote systems.

> **Explanation:** Puppet Bolt and Salt SSH are agentless versions of Puppet and SaltStack. They both use SSH to connect to devices. Salt SSH requires that remote systems have Python installed.

#### Q37. What is a function of the Cisco Embedded Event Manager?

- [x] **building software applets that can automate tasks on the device** *(Correct)*
- [ ] automating cloud provisioning
- [ ] starting and stopping services
- [ ] allowing users to interact with configuration management tools

> **Explanation:** The Cisco Embedded Event Manager (EEM) is a Cisco IOS tool that uses software applets to automate tasks on a Cisco device. EEM is completely contained within the local device and needs no external scripting or monitoring device.

#### Q38. Which three automation tools are agent-based? (Choose three.)

- [x] **Puppet** *(Correct)*
- [x] **SaltStack** *(Correct)*
- [x] **Chef** *(Correct)*
- [ ] Puppet Bolt
- [ ] EEM
- [ ] Ansible

> **Explanation:** There are several available agent-based configuration and automation tools, including Puppet, Chef, and SaltStack (Agent and Server Mode).

#### Q39. Which three tools are examples of agentless automation tools? (Choose three.)

- [x] **Puppet Bolt** *(Correct)*
- [x] **SaltStack SSH** *(Correct)*
- [x] **Ansible** *(Correct)*
- [ ] Puppet
- [ ] SaltStack
- [ ] Chef

> **Explanation:** There are several available agentless automation tools, including Puppet Bolt, Ansible, and SaltStack SSH.

#### Q40. Which two Puppet components perform functions similar to Chef cookbooks and recipes? (Choose two.)

- [x] **modules** *(Correct)*
- [x] **manifests** *(Correct)*
- [ ] agents
- [ ] masters
- [ ] minions

> **Explanation:** Puppet and Chef are similar configuration management tools which share the same core concepts. However, both tools have different terminology for components that perform the same functions. Chef and Puppet components are compared below:
>
> - Chef server - Puppet master
> - Chef client - Puppet agent
> - Cookbook - Module
> - Recipe - Manifest
> - Workstation - Puppet console

#### Q41. Which two components are used by SaltStack to control state and send configuration changes? (Choose two.)

- [x] **pillars** *(Correct)*
- [x] **grains** *(Correct)*
- [ ] cookbooks
- [ ] playbooks
- [ ] manifests

> **Explanation:** SaltStack has masters and minions. SaltStack uses pillars to store data that a minion can retrieve from the master. SaltStack grains are run on the minions to gather system information that is reported back to the master.

#### Q42. What is a characteristic of the Cisco Embedded Event Manager?

- [x] **It is a software component of the Cisco IOS.** *(Correct)*
- [ ] It uses playbooks written in YAML to deploy configuration changes.
- [ ] It is built on Python and has a Python programming interface.
- [ ] It is an open source tool based on the Ruby language.

> **Explanation:** The Cisco Embedded Event Manager (EEM) is a Cisco IOS tool that uses software applets to automate tasks on a Cisco device. EEM is completely contained within the local device and needs no external scripting or monitoring device.

### Module 29 — "Do I Know This Already?" Quiz

#### Q1. True or false: Configuring network components by using the CLI is considered the fastest approach when dealing with a large number of devices.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Configuring a large number of devices by using the CLI is not only time-consuming but also leads to an increase in human error, ultimately putting the business at risk.

#### Q2. Which of these tools are agentless in operation? (Choose three.)

- [x] **Ansible** *(Correct)*
- [x] **Puppet Bolt** *(Correct)*
- [ ] SaltStack
- [ ] Chef
- [x] **Salt SSH** *(Correct)*

> **Explanation:** Ansible, Puppet Bolt, and Salt SSH all are agentless tools.

#### Q3. Which of the following are features of Ansible? (Choose two.)

- [ ] Manifests
- [ ] Modules
- [x] **Playbooks** *(Correct)*
- [x] **Tasks** *(Correct)*
- [ ] Recipes

> **Explanation:** Ansible uses playbooks, plays, and tasks.

#### Q4. What configuration management software is built on Python? (Choose two.)

- [x] **Ansible** *(Correct)*
- [ ] Chef
- [ ] Puppet
- [x] **SaltStack** *(Correct)*

> **Explanation:** Ansible and SaltStack are built on Python and can leverage Python to programmatically interact with the tool.

#### Q5. Which of the following is a YAML example?

- [ ] **a.**

  ```
  {

     "user": "root",

     "user": "Jason",

     "user": "Jamie",

     "user": "Luke"

  }
  ```

- [x] **b.** *(Correct)*

  ```
  # HR Employee record

  Employee1:

      Name: John Dough

      Title: Developer

      Nickname: Mr. DBug
  ```

- [ ] **c.**

  ```
  root

  Jason

  Jamie

  Luke
  ```

- [ ] **d.**

  ```
  [users[root|Jason|Jamie|Luke]]
  ```

> **Explanation:** This is a YAML structure. A YAML file can also begin with three dashes (---).

#### Q6. What is the language associated with Chef?

- [ ] Python
- [ ] C++
- [x] **Ruby** *(Correct)*
- [ ] Q-Basic
- [ ] Tcl

> **Explanation:** Chef uses Ruby DSL for its cookbooks.

#### Q7. What are some of the benefits of Puppet Forge and GitHub? (Choose all that apply.)

- [x] **Keeping track of various versions of code** *(Correct)*
- [x] **Knowing which developers are involved with code revisions** *(Correct)*
- [x] **Collaborating with other developers and sharing code** *(Correct)*
- [x] **Increasing the speed in working on software projects** *(Correct)*
- [ ] Accessing a real-time telemetry software database
- [ ] Automatically blocking malicious code

> **Explanation:** Puppet Forge and GitHub can help with many different aspects of software delivery, including code revisions, associated developers, sharing of code, and becoming more agile in the development process.

#### Q8. What are the PPDIOO lifecycle components?

- [ ] Prepare, Plan, Design, Implement, Observe, Optimize
- [x] **Prepare, Plan, Design, Implement, Operate, Optimize** *(Correct)*
- [ ] Prepare, Plan, Design, Implement, Operate, Optimize
- [ ] Plan, Prepare, Design, Implement, Observe, Optimize
- [ ] Prepare, Plan, Design, Integrate, Observe, Optimize

> **Explanation:** PPDIOO consists of six components: Prepare, Plan, Design, Implement, Operate, and Optimize. Figure 29-9 provides more information.

#### Q9. Ansible uses the TAML syntax, which starts with three dashes (---), in the creation of playbook files.

- [ ] True
- [x] **False** *(Correct)*

> **Explanation:** Ansible uses Yet Another Markup Language (YAML) for the creation of playbook files. TAML doesn’t exist.

#### Q10. What is the proper command to execute a playbook using Ansible?

- [x] **ansible-playbook Confi gureInterface.yaml** *(Correct)*
- [ ] ansible Confi gureInterface.yaml
- [ ] play ansible-book Confi gureInterface.yaml
- [ ] play ansible-book Confi gureInterface.taml

> Explanation: **ansible-playbook** *FileName***.yaml** is the correct command to execute a playbook. Playbooks are built from Yet Another Markup Language (YAML) files. TAML files do not exist.

#### Q11. Which of these tools are agent-based in operation? (Choose two.)

- [ ] Ansible
- [x] **Puppet Bolt** *(Correct)*
- [x] **SaltStack** *(Correct)*
- [ ] Chef
- [ ] Salt SSH

> **Explanation:** Chef and SaltStack are agent-based tools.

---
