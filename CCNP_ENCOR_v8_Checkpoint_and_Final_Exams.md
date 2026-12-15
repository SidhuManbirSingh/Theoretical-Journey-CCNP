# CCNP Enterprise: Core Networking (ENCOR v8) — Checkpoint, Skills & Final Exams

> **Source:** [CCNP Enterprise ENCOR v8 Exam Answers – Core Networking](https://itexamanswers.net/ccnp-enterprise-encor-v8-exam-answers-core-networking.html)  
> **Coverage:** 11 Checkpoint Exams + 2 Hands-On Skills Assessments + Course Final + 350-401 Certification Practice Exam | **658 Total MCQ Questions** + **2 Hands-On Labs**  
> **Local Exhibit Images:** 143 images saved in `ccnp_encor_v8_checkpoint_images/`

## Table of Contents

| # | Exam / Assessment | Category | Content | Exhibits |
| :---: | --- | :---: | :---: | :---: |
| 1 | [Modules 1–5 | Checkpoint Exam: L2 Redundancy](#exam-1-modules-15-checkpoint-exam-l2-redundancy) | Checkpoint | 47 Qs | 6 |
| 2 | [Modules 6–7 | Checkpoint Exam: Routing Essentials and EIGRP](#exam-2-modules-67-checkpoint-exam-routing-essentials-and-eigrp) | Checkpoint | 38 Qs | 5 |
| 3 | [Modules 8–10 | Checkpoint Exam: OSPF](#exam-3-modules-810-checkpoint-exam-ospf) | Checkpoint | 32 Qs | 6 |
| 4 | [Modules 11–12 | Checkpoint Exam: BGP](#exam-4-modules-1112-checkpoint-exam-bgp) | Checkpoint | 36 Qs | 15 |
| 5 | [Modules 13–14 | Checkpoint Exam: Multicast and QoS](#exam-5-modules-1314-checkpoint-exam-multicast-and-qos) | Checkpoint | 31 Qs | 5 |
| 6 | [Modules 15–16 | Checkpoint Exam: IP Services and VPNs](#exam-6-modules-1516-checkpoint-exam-ip-services-and-vpns) | Checkpoint | 36 Qs | 14 |
| 7 | [Modules 17–19 | Checkpoint Exam: Wireless Essentials](#exam-7-modules-1719-checkpoint-exam-wireless-essentials) | Checkpoint | 32 Qs | 1 |
| 8 | [Modules 20–21 | Checkpoint Exam: Wireless Security and Connectivity](#exam-8-modules-2021-checkpoint-exam-wireless-security-and-connectivity) | Checkpoint | 32 Qs | 1 |
| 9 | [Modules 22–24 | Checkpoint Exam: Network Design and Monitoring](#exam-9-modules-2224-checkpoint-exam-network-design-and-monitoring) | Checkpoint | 46 Qs | 10 |
| 10 | [Modules 25–26 | Checkpoint Exam: Access Control and Infrastructure Security](#exam-10-modules-2526-checkpoint-exam-access-control-and-infrastructure-security) | Checkpoint | 31 Qs | 5 |
| 11 | [Modules 27–29 | Checkpoint Exam: Virtualization, Automation, and Programmability](#exam-11-modules-2729-checkpoint-exam-virtualization-automation-and-programmability) | Checkpoint | 38 Qs | 6 |
| 12 | [ENCOR Skills Assessment (Scenario 1 and 2)](#exam-12-encor-skills-assessment-scenario-1-and-2) | Skills | Hands-On Lab | 2 |
| 13 | [CCNP ENCOR v8 Hands On Skills Exam](#exam-13-ccnp-encor-v8-hands-on-skills-exam) | Skills | Hands-On Lab | 1 |
| 14 | [CCNP ENCOR 8 Course Final Exam](#exam-14-ccnp-encor-8-course-final-exam) | Final | 160 Qs | 42 |
| 15 | [CCNP ENCOR (350-401) Certification Practice Exam](#exam-15-ccnp-encor-350-401-certification-practice-exam) | Final | 99 Qs | 24 |

---
## Exam 1: Modules 1–5 | Checkpoint Exam: L2 Redundancy

*Source: [https://itexamanswers.net/chapters-1-5-l2-redundancy-exam-answers.html](https://itexamanswers.net/chapters-1-5-l2-redundancy-exam-answers.html)*

#### Q1. What is the goal of Layer 3 switching?

- [x] **to process packets at Layer 2 switching speeds while utilizing the scalability of routing** *(Correct)*
- [ ] to provide a better path to the Internet without using routing protocols
- [ ] to implement the routing process by using routed protocols
- [ ] to integrate all of the networking functions into one device

> **Explanation:** Switches that perform Layer 3 switching process packets at Layer 2 hardware speeds while providing the scalability of routing.


#### Q2. Which two statements are true about routed ports on a multilayer switch? (Choose two.)

- [x] **To create a routed port requires removal of Layer 2 port functionality with the no switchport interface configuration command.** *(Correct)*
- [ ] A routed port is a physical switch port with Layer 2 capability.
- [x] **A routed port is not associated with a particular VLAN.** *(Correct)*
- [ ] A routed port behaves like a regular router interface and supports VLAN subinterfaces.
- [ ] The interface vlan global configuration command is used to create a routed port.

> **Explanation:** A switch routed port is a Layer 3 port that requires removal of Layer 2 port functionality with the no switchport interface configuration command. VLANs are associated with switch Layer 2 access and trunk ports.


#### Q3. Which two statements are true about the 802.1Q trunking protocol? (Choose two.)

- [x] **The native VLAN interface configurations must match at both ends of the link or frames could be dropped.** *(Correct)*
- [x] **Untagged frames will be placed in the configured native VLAN of a port.** *(Correct)*
- [ ] Private VLAN configurations are not supported.
- [ ] It is a proprietary protocol that is supported on Cisco switches only.

> **Explanation:** 802.1Q is a standard trunking protocol where untagged frames are placed on the native VLAN. The native VLAN must be configured the same at both ends of the trunk link.


#### Q4. Which technology does CEF switching use on Cisco hardware-based routers to forward packets?

- [ ] router general-purpose CPU
- [ ] interVLAN routing using subinterfaces
- [x] **forwarding engines implemented in specialized ASICs** *(Correct)*
- [ ] route processors using stateful switchover

> **Explanation:** CEF switching on Cisco hardware-based routers uses forwarding engines implemented in specialized ASICs to forward packets. Cisco software-based routers use the general-purpose CPU for packet switching. InterVLAN routing using subinterfaces is not a CEF technology, and route processors using stateful switchover is a redundancy technology used by routers.


#### Q5. What type of specialized memory is used to facilitate high performance switching in Cisco multilayer switches?

- [ ] address resolution protocol (ARP) memory
- [x] **ternary content addressable memory (TCAM)** *(Correct)*
- [ ] Cisco Express Forwarding (CEF) memory
- [ ] content-addressable memory (CAM)

> **Explanation:** CAM is used by ARP to store MAC and IPv4 address pairs. CEF uses a FIB.


#### Q6. Which protocol is required for Cisco Express Forwarding to be able to successfully forward packets on a multilayer switch?

- [ ] VLAN Trunking Protocol
- [ ] Cisco Discovery Protocol
- [ ] Spanning Tree Protocol
- [x] **Address Resolution Protocol** *(Correct)*
- [ ] Dynamic Trunking Protocol

> **Explanation:** In order to forward packets, Cisco Express Forwarding (CEF) requires the MAC address of the next hop provided by ARP.


#### Q7. Which two network design features require Spanning Tree Protocol (STP) to ensure correct network operation? (Choose two.)

- [ ] link-state dynamic routing that provides redundant routes
- [x] **removing single points of failure with multiple Layer 2 switches** *(Correct)*
- [ ] implementing VLANs to contain broadcasts
- [ ] static default routes
- [x] **redundant links between Layer 2 switches** *(Correct)*

> **Explanation:** Spanning Tree Protocol (STP) is required to ensure correct network operation when designing a network with multiple interconnected Layer 2 switches or using redundant links to eliminate single points of failure between Layer 2 switches. Routing is a Layer 3 function and does not relate to STP. VLANs do reduce the number of broadcast domains but relate to Layer 3 subnets, not STP.


#### Q8. If left to default configuration settings, what will determine which switch becomes the spanning-tree root bridge in a Layer 2 domain?

- [ ] the highest bridge priority
- [x] **the lowest switch MAC address** *(Correct)*
- [ ] the highest bridge ID
- [ ] the highest management IP address

> **Explanation:** By default, all switches will have the same priority value, so the election of the root bridge will be based on the lowest MAC address.


#### Q9. During the implementation of Spanning Tree Protocol, all switches are rebooted by the network administrator. What is the first step of the spanning-tree election process?

- [ ] Each switch determines the best path to forward traffic.
- [x] **All the switches send out BPDUs advertising themselves as the root bridge.** *(Correct)*
- [ ] Each switch determines what port to block to prevent a loop from occurring.
- [ ] Each switch with a lower root ID than its neighbor will not send BPDUs.

> **Explanation:** After a Cisco switch boots, it will send out BPDUs containing its individual BID and the root ID for the network. By default, the initial root ID at bootup will be the ID of that individual switch. After a root bridge is elected, port states and paths are chosen.


#### Q10. After the election of the root bridge has been completed, how will switches find the best paths to the root bridge?

- [ ] Each switch will analyze the sum of the hops to reach the root and use the path with the fewest hops.
- [ ] Each switch will analyze the port states of all neighbors and use the designated ports to forward traffic to the root.
- [ ] Each switch will analyze the BID of all neighbors to reach the root and use the path through the lowest BID neighbors.
- [x] **Each switch will analyze the sum of all port costs to reach the root and use the path with the lowest cost.** *(Correct)*

> **Explanation:** After the election of a root bridge has occurred, each switch will have to determine the best path to the root bridge from its location. The path is determined by summing the individual port costs along the path from each switch port to the root bridge.


#### Q11. Which statement describes the term bridge priority in the operation of STP?

- [x] **It is a value that decides which switch can become the root bridge.** *(Correct)*
- [ ] It is a value that is used, in the event of a loop, to decide which port on the switch must be put into forwarding state.
- [ ] It is a feature that allows access ports to bypass the earlier learning and listening states and forward traffic immediately.
- [ ] It is a safety mechanism that shuts down ports configured with STP portfast upon receipt of a BPDU.


#### Q12. Which three components are combined to form a bridge ID?

- [x] **MAC address** *(Correct)*
- [ ] cost
- [x] **bridge priority** *(Correct)*
- [ ] IP address
- [ ] port ID
- [x] **extended system ID** *(Correct)*

> **Explanation:** The three components that are combined to form a bridge ID are bridge priority, extended system ID, and MAC address.


#### Q13. In which two port states does a switch learn MAC addresses and process BPDUs in a PVST network? (Choose two.)

- [ ] listening
- [ ] disabled
- [x] **learning** *(Correct)*
- [x] **forwarding** *(Correct)*
- [ ] blocking

> **Explanation:** Switches learn MAC addresses at the learning and forwarding port states. They receive and process BPDUs at the blocking, listening, learning, and forwarding port states.


#### Q14. Which STP priority configuration would ensure that a switch would always be the root switch?

- [x] **spanning-tree vlan 10 priority 0** *(Correct)*
- [ ] spanning-tree vlan 10 priority 61440
- [ ] spanning-tree vlan 10 priority 4096
- [ ] spanning-tree vlan 10 root primary

> **Explanation:** Although the spanning-tree vlan 10 root primary command will ensure a switch will have a bridge priority value lower than other bridges introduced to the network, the spanning-tree vlan 10 priority 0 command ensures the bridge priority takes precedence over all other priorities.


#### Q15. Refer to the exhibit. The network has converged and Switch_6 has been elected root bridge of the STP tree. However, network traffic analysis indicates that Switch_1 would be a better root bridge. How can the network administrator make this change, assuming that the spanning-tree priorities are at the default settings?

![Exam 1 Q15 Exhibit](ccnp_encor_v8_checkpoint_images/exam01_01_i350961v5n1_350961.jpg)

- [x] **Set the bridge priority of Switch_1 to 4,096.** *(Correct)*
- [ ] Set the bridge priority of Switch_6 to 255.
- [ ] Set the bridge priority of Switch_6 to 65,565.
- [ ] Set the bridge priority of Switch_1 to 32,768.

> **Explanation:** The switch priority is a value between 0-61,440 in increments of 4,096. Switch priority is initially set to 32,768 (the default). Therefore, Switch_1 can become the root bridge if the priority is set to a value between 0-28,672.


#### Q16. Why is it important that the network administrator consider the spanning-tree network diameter when choosing the root bridge?

- [x] **BPDUs may be discarded because of expiring timers.** *(Correct)*
- [ ] The network diameter limitation is 9.
- [ ] The cabling distance between the switches is 100 meters.
- [ ] Convergence is slower as the BPDU travels away from the root.

> **Explanation:** The optional diameter keyword in the spanning-tree vlan vlan-id root {primary | secondary} [diameter diameter] command allows for tuning of the STP convergence. The diameter keyword should reference the maximum number of Layer 2 hops that a switch can be from the root bridge and modify the timers accordingly. The timers do not need to be modified on other switches because they are carried throughout the topology through the root bridge BPDUs.


#### Q17. A network administrator enters the spanning-tree portfast bpduguard default command. What is the result of this command being issued on a Cisco switch?

- [ ] Any switch port that receives a BPDU will ignore the BPDU message.
- [ ] Any switch port will be error-disabled if it receives a BPDU.
- [ ] Any trunk ports will be allowed to connect to the network immediately, rather than waiting to converge.
- [x] **Any switch port that has been configured with PortFast will be error-disabled if it receives a BPDU.** *(Correct)*

> **Explanation:** The spanning-tree bpduguard default command will enable BPDU guard on all switch ports that have PortFast-enabled. This will put the port in an error-disabled state if a BPDU from another switch is received on a PortFast-enabled interface.


#### Q18. In what situation would a network administrator most likely implement root guard?

- [ ] on all switch ports that connect to a Layer 3 device
- [ ] on all switch ports that connect to another switch
- [ ] on all switch ports that connect to host devices
- [ ] on all switch ports (used or unused)
- [x] **on all switch ports that connect to another switch that is not the root bridge** *(Correct)*

> **Explanation:** Root guard in conjunction with PortFast, and BPDU guard is used to prevent an STP manipulation attack.


#### Q19. Which two statements describe the MST internal spanning tree instance? (Choose two)

- [ ] It carries all VLANs traffic.
- [ ] It carries identical setup information among interconnected MST regions.
- [x] **It is always instance 0.** *(Correct)*
- [ ] It runs on all switch port interfaces of switches that are designated as root bridges.
- [x] **It runs on all switch port interfaces of switches in the MST region.** *(Correct)*

> **Explanation:** MST uses a special STP instance called the internal spanning tree (IST), which is always the first instance, instance 0. The IST runs on all switch port interfaces for switches in the MST region, regardless of the VLANs associated with the ports.


#### Q20. What are the two options that describe the effects of the spanning-tree portfast command? (Choose two.)

- [ ] Portfast bypasses the learning state and moves immediately into blocking.
- [x] **If a switch port is configured with PortFast, it is an access port that immediately transitions from a blocking to forwarding state.** *(Correct)*
- [x] **Portfast enables the port to bypass the listening and learning states of STP.** *(Correct)*
- [ ] Enabling PortFast on trunks that connect to other switches improves convergence.
- [ ] If the switch port is configured with PortFast, it waits 15 seconds before transitioning from a blocking to forwarding state.

> **Explanation:** The portfast feature is enabled on a specific access port with the spanning-tree portfast command. One of the benefits of the STP portfast feature, is that the access ports bypass the earlier 802.1D STP states (learning and listening) and forward traffic immediately.


#### Q21. Which LACP technology is used for designating a specific number of member interfaces that must remain active in order for the EtherChannel bundle to be usable?

- [ ] LACP port priority
- [ ] LACP fast
- [x] **LACP min-links** *(Correct)*
- [ ] LACP system priority

> **Explanation:** LACP fast advertises an LACP packet every second and after three seconds of not receiving an LACP packet, removes the link from the EtherChannel bundle. LACP port priority allows an LACP enabled switch to select which member interfaces are active within a port-channel that has more member interfaces than the maximum allowed. LACP system priority allows an LACP enabled switch to be designated as the master switch for a port-channel. LACP min-links is used to configure a required minimum number of physical connections that must be active in order for the EtherChannel to stay active.


#### Q22. Which statement describes the term root port in the operation of STP?

- [ ] It indicates that the port has transitioned from a blocking state and can send or receive BPDUs, but cannot forward any other network traffic.
- [ ] It is a port state that can forward all network traffic and can update the MAC address table.
- [ ] It is a port state that can modify the MAC address table with any network traffic that it receives, but only forwards BPDUs and not any other network traffic.
- [x] **It is a port that connects to the root bridge or an upstream switch in the spanning-tree topology.** *(Correct)*


#### Q23. What are two configuration parameters that must match for all switches in the same MST region? (Choose two.)

- [ ] bridge priority
- [x] **region name** *(Correct)*
- [x] **version number** *(Correct)*
- [ ] trunk link encapsulation method
- [ ] port status

> **Explanation:** The mst version number and region name must match for all switches in the same MST region. These parameters can be adjusted through MST configuration.


#### Q24. Assuming that all switches in a network have the default bridge priority for each MST instance, what effect does the command spanning-tree mst 10 root seconday have when entered on a single switch?

- [x] **sets the bridge priority on the switch to 28672 for MST instance 10** *(Correct)*
- [ ] sets the bridge priority on the switch to 24586 for MST instance 10
- [ ] sets the bridge priority on the switch to 24582 for MST instance 10
- [ ] sets the bridge priority on the switch to 24576 for MST instance 10

> **Explanation:** In MST configuration, an MST instance priority can be defined in one of two methods: spanning-tree mst instance-number priority priority , where the priority is a value between 0 and 61,440, in increments of 4096 spanning-tree mst instance-number root { primary | secondary }[ diameter diameter ], where the primary keyword sets the priority to 24,576, and the secondary keyword sets the priority to 28,672


#### Q25. Refer to the exhibit. A network administrator issues the show spanning-tree command to verify the MST configuration. Which two conclusions can be drawn based on the output? (Choose two.)

![Exam 1 Q25 Exhibit](ccnp_encor_v8_checkpoint_images/exam01_02_i351331v2n1_351331.jpg)

- [ ] SW1 is running IEEE 802.1W STP protocol.
- [x] **SW1 is the root bridge for instance 1.** *(Correct)*
- [ ] The command spanning-tree mst 1 root secondary was entered.
- [x] **SW1 is running IEEE 802.1S protocol.** *(Correct)*
- [ ] PortFast is enabled on ports Gi1/0/2 and Gi1/0/3.

> **Explanation:** SW1 is running MST, which is IEEE 802.1S standard. IEEE 802.1W is the standard for RSTP. SW1 is the root bridge for instance 1. The instance 1 priority is set as 24576. If it is set through the secondary keyword, it would be 28672. If the portfast feature is enabled on a port, the port type would be P2p Edge.


#### Q26. Refer to the exhibit. A network administrator is configuring MST tuning on SW1. The objective is to change the path cost value of the interface Gi1/0/1 to represent a higher-speed bandwidth link. Which value could be used in the command spanning-tree mst 0 cost for this task?

![Exam 1 Q26 Exhibit](ccnp_encor_v8_checkpoint_images/exam01_03_i351333v2n1_351333.jpg)

- [ ] 0
- [x] **1** *(Correct)*
- [ ] 24576
- [ ] 32768

> **Explanation:** As shown in the output, the interface STP cost is derived from the media speed of the interface using the long-mode method. Using this method, the range of the interface path cost is from 1 to 200000000. A lower path cost represents higher-speed transmission bandwidth.


#### Q27. What are two misconfigurations within an MST region that might introduce port blocking unintentionally? (Choose two.)

- [x] **trunk link pruning** *(Correct)*
- [ ] too many VLANs assigned to an instance
- [x] **VLAN assignment to the IST** *(Correct)*
- [ ] misconfigured revision number across the MST region
- [ ] misconfigured region name across the MST region

> **Explanation:** VLAN assignment to the IST and trunk link pruning are two common misconfigurations within the MST region. A misconfigured region name or misconfigured revision number will cause the failure in forming the MST region.


#### Q28. How does an MST region send VLAN information through the PVST simulation mechanism to a switch that runs PVST+?

- [x] **It sends out PVST+ BPDUs, one for each VLAN, using the information from the IST.** *(Correct)*
- [ ] It sends out one PVST+ BPDU with the information from the IST.
- [ ] It sends out one PVST+ BPDU that maps all VLANs into VLAN1.
- [ ] It sends out multiple PVST+ BPDUs, one for each VLAN, plus the IST.

> **Explanation:** The PVST simulation mechanism sends out PVST+ including RSTP BPDUs, one for each VLAN, using the information derived from the internal spanning tree (IST). This requires a mapping of one topology in IST to multiple VLANs toward the PVST link.


#### Q29. Which two VTP modes allow for the creation, modification, and deletion of VLANs on the local switch? (Choose two.)

- [x] **transparent** *(Correct)*
- [ ] distribution
- [ ] client
- [x] **server** *(Correct)*
- [ ] slave
- [ ] master

> **Explanation:** The three VTP modes are server, client, and transparent. In server VTP mode, the switch can create, modify, and delete VLANs and send this information on to other switches that are in the same VTP domain. Switches in transparent VTP mode can do the same except that information is not transmitted to other switches.


#### Q30. Given the following configuration, which two statements are true? (Choose two.)

```ios
switch(vlan)# vtp version 2
switch(vlan)# vtp mode server
switch(vlan)# vtp domain Cisco
switch(vlan)# vtp password mypassword
```

- [ ] This switch can advertise its VLAN configuration to other switches in the Cisco domain only, but can receive advertisements from other domains.
- [ ] The password will prevent unauthorized routers from participating in the Cisco domain.
- [x] **This switch can send and receive advertisements from only the Cisco domain.** *(Correct)*
- [x] **This switch can create, modify, and delete all VLANs within the Cisco domain.** *(Correct)*
- [ ] This switch maintains a full list of all VLANs and can create VLANs, but cannot delete or modify existing VLANs.

> **Explanation:** A switch in VTP server mode can create, modify, and delete VLANs as well as transmit that information (if the switch has the highest VTP configuration revision number) to other switches in the same VTP domain.


#### Q31. Which Cisco proprietary protocol is used for dynamically forming a trunk connection between two switches?

- [ ] VTP
- [ ] STP
- [x] **DTP** *(Correct)*
- [ ] PAgP

> **Explanation:** Dynamic Trunking Protocol (DTP) is a Cisco proprietary protocol used for dynamically negotiating a trunk connection between two Cisco switches.


#### Q32. Which is a characteristic of EtherChannel?

- [x] **STP treats all interfaces in an EtherChannel bundle as a single logical link.** *(Correct)*
- [ ] EtherChannel uses physical ports that have been upgraded to provide a faster connection.
- [ ] EtherChannel configuration is applied to each physical port.
- [ ] STP will not block redundant EtherChannel bundles between two switches.

> **Explanation:** Because EtherChannel creates one logical link out of a number of physical ports, STP will treat the one logical link as an individual connection. When a physical port that is part of the logical link fails, the link will stay active and STP will not recalculate.


#### Q33. Refer to the exhibit. The administrator tried to create an EtherChannel between S1 and the other two switches via the commands that are shown, but was unsuccessful. What is the problem?

![Exam 1 Q33 Exhibit](ccnp_encor_v8_checkpoint_images/exam01_04_i351008v2n1_351008.png)

- [ ] Traffic can only be sent to two different switches if EtherChannel is implemented on Gigabit Ethernet interfaces.​
- [ ] Traffic can only be sent to two different switches if EtherChannel is implemented on Layer 3 switches.​
- [ ] Traffic cannot be sent to two different switches, but only to two different devices like an EtherChannel-enabled server and a switch.​
- [x] **Traffic cannot be sent to two different switches through the same EtherChannel link.** *(Correct)*

> **Explanation:** An EtherChannel link can only be created between two switches or between an EtherChannel-enabled server and a switch. Traffic cannot be sent to two different switches through the same EtherChannel link.


#### Q34. Refer to the exhibit. An EtherChannel was configured between switches S1 and S2, but the interfaces do not form an EtherChannel. What is the problem?

![Exam 1 Q34 Exhibit](ccnp_encor_v8_checkpoint_images/exam01_05_i351009v3n1_351009.png)

- [x] **The EtherChannel was not configured with the same allowed range of VLANs on each interface.** *(Correct)*
- [ ] The switch ports were not configured with speed and duplex mode.
- [ ] The switch ports have to be configured as access ports with each port having a VLAN assigned.​
- [ ] The interface port-channel number has to be different on each switch.

> **Explanation:** The guidelines for configuring an EtherChannel link are as follows:

- [ ] Interfaces which form an EtherChannel can be physically discontiguous, and on different modules.
- [ ] Interfaces in an EtherChannel have to operate at the same speed and in the same duplex mode.
- [ ] Interfaces in the EtherChannel must be assigned to the same VLAN, or be configured as a trunk.
- [ ] Interfaces in the EtherChannel have to support the same allowed range of VLANs.


#### Q35. Which two DTP mode combinations will form a trunk link between two switches? (Choose two.)

- [ ] access and dynamic auto
- [ ] dynamic auto and dynamic auto
- [ ] trunk and access
- [x] **trunk and dynamic desirable** *(Correct)*
- [x] **dynamic auto and dynamic desirable** *(Correct)*

> **Explanation:** There are five DTP mode combinations that will result in successful trunk link negotiation between two switches. dynamic auto and dynamic desirable dynamic desirable and dynamic desirable trunk and trunk trunk and dynamic auto trunk and dynamic desirable


#### Q36. Which statement is true about the port roles of the 802.1w Rapid Spanning Tree Protocol?

- [ ] Cisco-proprietary enhancements to the legacy 802.1D, such as UplinkFast and BackboneFast, are compatible with RSTP.
- [x] **An alternate or backup port can immediately change to a forwarding state without waiting for the network to converge.** *(Correct)*
- [ ] It takes an edge port 15 seconds to go from blocking to forwarding.
- [ ] Ports are manually configured to be in the designated role.

> **Explanation:** In order to create a loop-free topology, 802.1w RSTP has the following port roles: root, designated, alternate, edge, and backup. RSTP is able to actively confirm that a port can safely transition to the forwarding state without having to rely on a timer configuration.


#### Q37. Which technology is used to protect the switched infrastructure from problems caused by receiving BPDUs on ports that should not be receiving them?

- [ ] Loop guard
- [ ] PortFast
- [x] **BPDU guard** *(Correct)*
- [ ] RSPAN
- [ ] Root guard

> **Explanation:** To form a single path through a Layer 2 network, Layer 2 devices communicate with one another by the use of bridge protocol data units (BPDUs) as part of the Spanning Tree Protocol (STP). An attacker manipulates STP by spoofing the root bridge so that a device that is controlled by the attacker becomes a root bridge. The attacker can then obtain more information about the network or networks. BPDU guard can be used on ports that connect to user devices that are configured with PortFast so that BPDUs will not be accepted through that port.


#### Q38. Which statement describes the term blocking in the operation of STP?

- [ ] It is a port state that can modify the MAC address table with any network traffic that it receives, but only forwards BPDUs and not any other network traffic.
- [ ] It indicates that the port is in an administratively off position.
- [x] **It is a port state that is enabled but does not forward any traffic to ensure that a loop does not occur.** *(Correct)*
- [ ] It indicates that the port has transitioned from a blocking state and can send or receive BPDUs, but cannot forward any other network traffic.


#### Q39. The network administrator wants to configure a switch to pass VLAN update information to other switches in the domain but not update its own local VLAN database. Which two steps should the administrator perform to achieve this? (Choose two.)

- [ ] Configure VTP version 1 on the switch.
- [x] **Configure the switch with the same VTP domain name as other switches in the network.** *(Correct)*
- [ ] Verify that the switch has a higher configuration revision number.
- [ ] Reset the VTP counters.
- [x] **Configure the VTP mode of the switch to transparent.** *(Correct)*

> **Explanation:** Besides the VTP domain name and mode needing to be configured, the switch must connect to other switches in the same VTP domain through a trunk in order to transmit/receive VTP information.


#### Q40. Which LACP technology is used for designating whuch member interfaces will be active in a port-channel configuration where there are more member interfaces than the maximum allowed?

- [ ] LACP min-links
- [x] **LACP port priority** *(Correct)*
- [ ] LACP system priority
- [ ] LACP fast


#### Q41. Which LACP technology can identify and remove a LACP enabled link from an EtherChannel within three seconds when the link is experiencing connectivity issues?

- [ ] LACP min-links
- [ ] LACP port priority
- [ ] LACP system priority
- [x] **LACP fast** *(Correct)*

> **Explanation:** LACP fast advertises an LACP packet every second and after three seconds of not receiving an LACP packet, removes the link from the EtherChannel bundle. LACP port priority allows an LACP enabled switch to select which member interfaces are active within a port-channel that has more member interfaces than the maximum allowed. LACP system priority allows an LACP enabled switch to be designated as the master switch for a port-channel. LACP min-links is used to configure a required minimum number of physical connections that must be active in order for the EtherChannel to stay active.


#### Q42. Which two statements descibe the MST internal spanning tree instance? (Choose two)

- [ ] It runs on all switch port interfaces of switches that are designated as root bridges.
- [x] **It is always instance 0.** *(Correct)*
- [ ] It carries identical setup information among interconnected MST regions.
- [x] **It runs on all switch port interfaces of the switches in the MST region.** *(Correct)*
- [ ] It carries all VLANs traffic.

> **Explanation:** MST uses a special STP instance called the internal spanning tree (IST), which is always the first instance, instance 0. The IST runs on all switch port interfaces for switches in the MST region, regardless of the VLANs associated with the ports.


#### Q43. Which statement describes the term root bridge in the operation of STP?

- [x] **It is a switch that is at the top of the spanning tree and whose ports are all forwarding and are all categorized as designated ports.** *(Correct)*
- [ ] It is a value that decides which switch can become the root bridge.
- [ ] It is a feature that prevents any alternative or root ports from becoming designated ports because of a loss of BPDUs on the root port.
- [ ] It is a safety mechanism that shuts down ports configured with STP portfast upon receipt of a BPDU.


#### Q44. Refer to the exhibit. Access1 is a new switch that is to be connected as a VTP client to the network once it has been configured. Given the output generated by the VTP server switch Dist-2, which series of configuration commands would successfully introduce the client switch into the VTP domain?

![Exam 1 Exhibit](ccnp_encor_v8_checkpoint_images/exam01_06_2021-03-01_205457.jpg)

- [x] **Access1(config)# vtp mode client Access1(config)# vtp domain MYCORP Access1(config)# vtp version 2 Access1(config)# vtp password ITrustYou** *(Correct)*
- [ ] Access1(config)# vtp mode client Access1(config)# vtp domain mycorp Access1(config)# vtp password ITrustYou
- [ ] Access1(config)# vtp mode client Access1(config)# vtp domain mycorp Access1(config)# vtp password ITrustYou
- [ ] Access1(config)# vtp mode client Access1(config)# vtp domain Mycorp Access1(config)# vtp version 2 Access1(config)# vtp password ITrustYou

> **Explanation:** VTP domain names are case sensitive.


#### Q45. Which LACP technology is used for designating which member interfaces will be active in a port-channel configuration where there are more member interfaces than the maximum allowed?

- [ ] LACP min-links
- [ ] LACP system priority
- [x] **LACP port priority** *(Correct)*
- [ ] LACP fast

> **Explanation:** LACP fast advertises an LACP packet every second and after three seconds of not receiving an LACP packet, removes the link from the EtherChannel bundle. LACP port priority allows an LACP enabled switch to select which member interfaces are active within a port-channel that has more member interfaces than the maximum allowed. LACP system priority allows an LACP enabled switch to be designated as the master switch for a port-channel. LACP min-links feature is used to configure a required minimum number of physical connections that must be active in order for the EtherChannel to stay active.


#### Q46. Which statement describes the term root guard in the operation of STP?

- [ ] It is a feature that prevents any alternative or root ports from becoming designated ports because of a loss of BPDUs on the root port.
- [x] **It is a feature that prevents a configured port from becoming a root port.** *(Correct)*
- [ ] It is a value that decides which switch can become the root bridge.
- [ ] It is a safety mechanism that shuts down ports configured with STP portfast upon receipt of a BPDU.


#### Q47. Which statement describes the term forwarding in the operation of STP?

- [ ] It is a port state that can modify the MAC address table with any network traffic that it receives, but only forwards BPDUs and not any other network traffic.
- [x] **It is a port state that can forward all network traffic and can update the MAC address table.** *(Correct)*
- [ ] It is a port state that is enabled but does not forward any traffic to ensure that a loop does not occur.
- [ ] It indicates that the port has transitioned from a blocking state and can send or receive BPDUs, but cannot forward any other network traffic.

---

## Exam 2: Modules 6–7 | Checkpoint Exam: Routing Essentials and EIGRP

*Source: [https://itexamanswers.net/chapters-6-7-routing-essentials-and-eigrp-exam-answers.html](https://itexamanswers.net/chapters-6-7-routing-essentials-and-eigrp-exam-answers.html)*

- path vector
- link-state
- hybrid
- distance vector

> **Explanation:** Link-state routing protocols include capabilities such as LSAs for OSPF and TLVs (type/length/value) for IS-IS that allow them to support extended features.

#### Q2. What are two characteristics of link-state routing protocols? (Choose two.)

- [ ] They can load balance across unequal metric cost paths.
- [ ] They use path attributes to determine the best loop-free path.
- [ ] They periodically send full routing table updates to directly connected neighbors.
- [x] **They provide routers with a synchronized identical map of the network.** *(Correct)*
- [x] **They use more CPU and memory resources than distance vector protocols do.** *(Correct)*

> **Explanation:** Link-state protocols like OSPF and ISIS use more CPU and memory resources than distance vector protocols do because they maintain a complete synchronized map of the network and run the SPF algorithm to determine the best path.


#### Q3. What data is used by OSPF and ISIS for loop prevention?

- [ ] hop count to the destination
- [ ] feasible distance calculation to the destination
- [ ] autonomous system path to the destination
- [x] **a synchronized map of the network** *(Correct)*

> **Explanation:** OSPF and ISIS are link-state routing protocols. As link-state routing protocols they have a synchronized and identical map of the network. Using the complete map of the network, every router in the network then runs the Dijkstra shortest path first (SPF) algorithm to calculate the best shortest loop-free paths.


#### Q4. Which routing protocol incorporates characteristics of both distance vector and link-state protocols?

- [ ] iBGP
- [ ] EBGP
- [ ] SIS
- [x] **EIGRP** *(Correct)*

> **Explanation:** As a hybrid routing protocol, EIGRP incorporates the characteristics of both distance vector and link-state protocols. It uses bandwidth and other metrics rather than hop count to determine the best path and this information is advertised to all neighbors.


#### Q5. How do EIGRP routers establish and maintain neighbor relationships?

- [ ] by exchanging routing tables with directly attached routers
- [ ] by exchanging neighbor tables with directly attached routers
- [ ] by comparing known routes to information received in updates
- [ ] by dynamically learning new routes from neighbors
- [x] **by exchanging hello packets with neighboring routers** *(Correct)*

> **Explanation:** EIGRP uses hello messages to establish and maintain neighbor relationships.


#### Q6. A router has installed several routes into the routing table. How will the router determine which route to use to forward packets?

- [ ] the lowest administrative distance
- [ ] the highest metric
- [ ] the lowest metric
- [x] **the longest prefix match** *(Correct)*

> **Explanation:** The route chosen for forwarding a packet is the route with the longest prefix length matching the destination network of the packet. The metric and administrative distance are used to determine which routes will appear in the routing table.


#### Q7. What is the effect of configuring the ipv6 unicast-routing command on a router?

- [ ] to assign the router to the all-nodes multicast group
- [ ] to permit only unicast packets on the router
- [x] **to enable the router as an IPv6 router** *(Correct)*
- [ ] to prevent the router from joining the all-routers multicast group

> **Explanation:** When the ipv6 unicast-routing command is implemented on a router, it enables the router as an IPv6 router. Use of this command also assigns the router to the all-routers multicast group.


#### Q8. Why would a floating static route be configured with an administrative distance that is higher than the administrative distance of a dynamic routing protocol that is running on the same router?

- [ ] to load-balance the traffic
- [ ] to act as a gateway of last resort
- [x] **to be used as a backup route** *(Correct)*
- [ ] to be the priority route in the routing table

> **Explanation:** By default, dynamic routing protocols have a higher administrative distance than static routes. Configuring a static route with a higher administrative distance than that of the dynamic routing protocol will result in the dynamic route being used instead of the static route. However, should the dynamically learned route fail, then the static route will be used as a backup.


#### Q9. Which static route statement shows a recursive IPv6 static route?

- [ ] ipv6 route 2001:db8:cafe:1::/56 S0/0/0
- [ ] ipv6 route 0::/0 S0/0/0
- [ ] ipv6 route 0::/0 S0/0/0 254
- [ ] ipv6 route 2001:db8:cafe:1::/56 S0/0/0 2001:db8:1000:10::1
- [x] **ipv6 route 2001:db8:cafe:1::/56 2001:db8:1000:10::1** *(Correct)*

> **Explanation:** In a recursive static route, only the next-hop IPv6 address is specified. As a consequence, the router must perform a recursive route table lookup to find an exit interface associated with the network of the IPv6 address.


#### Q10. Refer to the exhibit. Which command will properly configure an IPv6 static route on R2 that will allow traffic from PC2 to reach PC1 without any recursive lookups by router R2?

![Exam 2 Q10 Exhibit](ccnp_encor_v8_checkpoint_images/exam02_01_i210866v1n3_210866.jpg)

- [x] **R2(config)# ipv6 route 2001:db8:10:12::/64 S0/0/0** *(Correct)*
- [ ] R2(config)# ipv6 route ::/0 2001:db8:32::1
- [ ] R2(config)# ipv6 route 2001:db8:10:12::/64 S0/0/1
- [ ] R2(config)# ipv6 route 2001:db8:10:12::/64 2001:db8:32::1

> **Explanation:** A nonrecursive route must have an exit interface specified from which the destination network can be reached. In this example 2001:db8:10:12::/64 is the destination network and R2 will use exit interface S0/0/0 to reach that network. Therefore, the static route would be ipv6 route 2001:db8:10:12::/64 S0/0/0.


#### Q11. Refer to the exhibit. Router R1 has an OSPF neighbor relationship with the ISP router over the 192.168.0.32 network. The 192.168.0.36 network link should serve as a backup when the OSPF link goes down. The floating static route command ip route 0.0.0.0 0.0.0.0 S0/0/1 100 was issued on R1 and now traffic is using the backup link even when the OSPF link is up and functioning. Which change should be made to the static route command so that traffic will only use the OSPF link when it is up?​

![Exam 2 Q11 Exhibit](ccnp_encor_v8_checkpoint_images/exam02_02_i261492v1n1_210868.jpg)

- [ ] Add the next hop neighbor address of 192.168.0.36.
- [ ] Change the administrative distance to 1.
- [ ] Change the destination network to 192.168.0.34.
- [x] **Change the administrative distance to 120.** *(Correct)*

> **Explanation:** The problem with the current floating static route is that the administrative distance is set too low. The administrative distance will need to be higher than that of OSPF, which is 110, so that the router will only use the OSPF link when it is up.


#### Q12. What is used by BGP to guarantee a loop free path to reach a destination?

- [ ] the count of router hops to reach a destination
- [ ] the cumulative cost as measured in bandwidth
- [x] **a record of each autonomous system that a routing advertisement has traversed** *(Correct)*
- [ ] a distance calculation based on cumulative delay and minimum bandwidth

> **Explanation:** BGP is a path vector protocol which uses several path attributes to determine the best path. To prevent loops BGP updates include a record of each autonomous system that the routing advertisement traversed. A BGP router that receives the update should not see its own AS in the AS Path. If it did, it would indicate a loop.


#### Q13. What is the purpose for creating VRFs on a router?

- [x] **to isolate paths** *(Correct)*
- [ ] to determine the vector to reach a destination network
- [ ] to prevent routing loops
- [ ] to keep a record of all autonomous systems that routing advertisements have traversed

> **Explanation:** Virtual routing and forwarding, or VRF, is a technology that creates several separate virtual routers on a single physical router. Each of the virtual routers acts as an independent and separate router so that their paths are isolated from each other.


#### Q14. Which technology creates segmentation between network interfaces, IP addresses, and routing tables?

- [x] **virtual routing and forwarding** *(Correct)*
- [ ] virtual LANs
- [ ] multiprotocol label switching
- [ ] virtual router redundancy protocol

> **Explanation:** Virtual routing and forwarding, or VRF, is a technology that creates several separate virtual routers on a single physical router. Each of the virtual routers acts as an independent and separate router so that their paths are isolated from each other.


#### Q15. Refer to a portion of an EIGRP topology table:

```ios
P 172.18.3.0/24, 1 successors, __ is 2172416
via 172.18.4.3 (2172416/28160), Serial0/0/1
P 172.18.5.0/24, 1 successors, __ is 2495120
via 172.18.6.3 (2495120/227692), Serial0/1/0
P 192.168.24.0/24, 1 successors, __ is 2684416
via 192.168.13.5 (2684416/2072316), Serial0/0/0
via 172.18.4.3 (2854912/2342912), Serial0/0/1
P 10.34.1.0/24, 1 successors, __ is 3072
via 10.13.1.3 (3072/2937), GigabitEthernet0/1
via 10.14.1.4 (5376/2937), GigabitEthernet0/2
```

What is the reported distance of the successor route for 172.18.3.0/24?

- [ ] 2684416
- [ ] 2172416
- [ ] 2072316
- [x] **28160** *(Correct)*


#### Q16. What is the administrative distance of a directly connected interface?

- [ ] 20
- [ ] 5
- [x] **0** *(Correct)*
- [ ] 1


#### Q17. Refer to the exhibit. R2 has two possible paths to the 192.168.10.4 network. What would make the alternate route meet the feasibility condition?

![Exam 2 Q17 Exhibit](ccnp_encor_v8_checkpoint_images/exam02_03_i212286v1n1_212286.jpg)

- [ ] a feasible distance greater than 41024000
- [x] **a reported distance less than 3523840** *(Correct)*
- [ ] an administrative distance less than 170
- [ ] a reported distance greater than 41024000

> **Explanation:** To meet the feasibility condition, the reported distance (RD) to a network must be less than the current feasible distance to the same destination network. In this example the current feasible distance is 3523840. This means that to be a feasible successor, a route would need a reported distance less than 3523840.


#### Q18. Which protocol number is used to indicate that an EIGRP packet is encapsulated in an IP packet?

- [ ] 6
- [ ] 17
- [x] **88** *(Correct)*
- [ ] 89

> **Explanation:** In an IP packet header, the field protocol number indicates which protocol is used in the encapsulated PDU. 6 is TCP, 17 is UDP, 88 is EIGRP, and 89 is OSPF.


#### Q19. Match the description to the EIGRP packet type. (Not all options are used.)

![Exam 2 Q19 Exhibit](ccnp_encor_v8_checkpoint_images/exam02_04_2020-12-29_182020.jpg)

> **Explanation:** EIGRP uses five different packet types include:

- [ ] Hello packets - Used for neighbor discovery and to maintain neighbor adjacencies.
- [ ] Update packets - Used to propagate routing information to EIGRP neighbors.
- [ ] Acknowledgment packets - Used to acknowledge the receipt of an EIGRP message that was sent using reliable delivery.
- [ ] Query packets - Used to query routes from neighbors.
- [ ] Reply packets - Sent in response to an EIGRP query.


#### Q20. Which statement describes the autonomous system number used in EIGRP configuration on a Cisco router?

- [ ] It carries the geographical information of the organization.
- [ ] It is a globally unique autonomous system number that is assigned by IANA.
- [x] **It functions as a process ID in the operation of the router.** *(Correct)*
- [ ] It identifies the ISP that provides the connection to network of the organization.

> **Explanation:** The autonomous system number used in the EIGRP configuration is not associated with the Internet Assigned Numbers Authority (IANA) globally assigned autonomous system numbers that are used by external routing protocols. It just functions as a process ID, which is necessary because a router may run multiple instances of EIGRP. Each instance of EIGRP can be configured to support and exchange routing updates for different networks. An organization has the freedom to choose its own AS number in the EIGRP configuration.


#### Q21. Which bandwidth value is used when calculating the EIGRP metric of a route?

- [x] **the slowest bandwidth of all outgoing interfaces between the source and destination** *(Correct)*
- [ ] the slowest bandwidth of all interfaces on the router
- [ ] the fastest bandwidth of all interfaces on the router
- [ ] the fastest bandwidth of all outgoing interfaces between the source and destination

> **Explanation:** The bandwidth factor that is used to calculate the composite metric of the EIGRP is defined as the slowest bandwidth of all outgoing interfaces between the source and destination.


#### Q22. Refer to the exhibit. All the routers that are displayed are part of the EIGRP domain. Assuming EIGRP metric weights are not altered in the configurations, which path will a packet take that originates from a host on the 192.168.1.0/24 network and is going to a host on the 192.168.2.0/24 network?

![Exam 2 Q22 Exhibit](ccnp_encor_v8_checkpoint_images/exam02_05_i217655v1n2_217655.jpg)

- [ ] R1, R2, R3
- [ ] R1, R5, R3
- [ ] R1, R4, R3
- [x] **R1, R2, R5, R3** *(Correct)*

> **Explanation:** EIGRP only uses the slowest bandwidth in its composite metric. The slowest bandwidth in the path R1, R2, R5, R3 is 64 kb/s and thus offers the best path to the 192.168.2.0/24 network.


#### Q23. Which two metric weights are set to one by default when costs in EIGRP are being calculated? (Choose two.)

- [ ] k6
- [x] **k3** *(Correct)*
- [x] **k1** *(Correct)*
- [ ] k4
- [ ] k5
- [ ] k2

> **Explanation:** By default, k1 and k3 are set to one and k2, k4, and k5 are set to zero during cost calculation by the EIGRP process. There is no k6 value.


#### Q24. Which routing protocol supports load balancing across links with unequal costs?

- [ ] OSPFv2
- [ ] OSPFv3
- [x] **EIGRP** *(Correct)*
- [ ] RIPv2

> **Explanation:** Routing protocols with two or more paths to a destination network can load balance traffic across multiple paths. EIGRP is the only routing protocol that supports load balancing across unequal cost paths.


#### Q25. How has the EIGRP routing protocol improved by having interface delay measured in picoseconds instead of microseconds?

- [ ] It allows for a larger number of networks.
- [ ] It speeds up convergence.
- [ ] It improves performance and communication time between directly connected neighbor routers.
- [x] **It provides better metrics for high speed interfaces.** *(Correct)*

> **Explanation:** The original values used to calculate EIGRP metrics were in microseconds for delay and kilobytes per second for bandwidth. When using EIGRP wide metrics, the delay units are picoseconds and within the formula, the metric is found by multiplying by 65,535 instead of 256, thus providing support of interface bandwidth up to 655 terabits per second.


#### Q26. If all router Ethernet interfaces in an EIGRP network are configured with the default EIGRP timers, how long will a router wait by default to receive an EIGRP packet from its neighbor before declaring the neighbor unreachable?

- [ ] 10 seconds
- [x] **15 seconds** *(Correct)*
- [ ] 20 seconds
- [ ] 30 seconds

> **Explanation:** EIGRP uses the hold time as the maximum time it should wait for receiving a hello packet (or other EIGRP packets) from its neighbor before declaring that the neighbor is unreachable. By default the hold time is 3 times greater than the hello interval. On LAN interfaces, the default hello time is 5 seconds and the default hold time is 15 seconds.


#### Q27. What two conditions will result in an EIGRP route going into the active state? (Choose two.)

- [ ] The router is not sending queries.
- [x] **The successor is down.** *(Correct)*
- [ ] The network has been recalculated.
- [x] **There is no feasible successor.** *(Correct)*
- [ ] One neighbor has not met the feasibility condition.

> **Explanation:** If a successor is no longer available, and there is no feasible successor, an EIGRP route will be put into the active state while the router actively searches for a new path to the destination.


#### Q28. An EIGRP router loses the route to a network. Its topology table contains two feasible successors to the same network. What action will the router take?

- [ ] The router will query neighbors for an alternate route.
- [x] **The best alternative backup route is immediately inserted into the routing table.** *(Correct)*
- [ ] The router uses the default route.
- [ ] The DUAL algorithm is recomputed to find an alternate route.

> **Explanation:** Because EIGRP uses the DUAL algorithm, the router is able to maintain information on all potential loop-free backup routes. In the event of the failure of a routing table entry, the router immediately inserts the best backup route into the routing table.


#### Q29. Which feature of the EIGRP routing protocol can provide fast re-convergence without DUAL recomputation in the event of a route failure?

- [ ] having a route in the active state
- [ ] having a successor route
- [x] **having a feasible successor route** *(Correct)*
- [ ] having a route in the passive state

> **Explanation:** EIGRP avoids DUAL recomputation of routes whenever possible by maintaining a list of backup routes (feasible successors) in the topology table already determined to be loop-free. If the primary route (the successor route, which is in the passive state) in the routing table fails, the best backup route is immediately added to the routing table. A route in the active state is in the process of being recomputed by DUAL.


#### Q30. What are two benefits of applying summarization to networks within a company that uses the EIGRP routing protocol? (Choose two.)

- [x] **reduced impact when a route goes active** *(Correct)*
- [ ] reduced number of routers that must maintain a neighbor adjacency
- [ ] reduced number of Layer 3 switches required
- [ ] reduced number of hops the packet must travel throughout the network
- [x] **reduced size of routing tables** *(Correct)*

> **Explanation:** When summarization is applied within any routing protocol, the routing tables within the organization are smaller. An added benefit to EIGRP-enabled routers is that when a route goes active during convergence or when a link has gone down and there is no feasible successor, the number of routers that receive query packets is reduced.


#### Q31. Refer to a portion of an EIGRP topology table:

```ios
P 172.18.3.0/24, 1 successors, __ is 2172416
via 172.18.4.3 (2172416/28160), Serial0/0/1
P 172.18.5.0/24, 1 successors, __ is 2495120
via 172.18.6.3 (2495120/227692), Serial0/1/0
P 192.168.24.0/24, 1 successors, __ is 2684416
via 192.168.13.5 (2684416/2072316), Serial0/0/0
via 172.18.4.3 (2854912/2342912), Serial0/0/1
P 10.34.1.0/24, 1 successors, __ is 3072
via 10.13.1.3 (3072/2937), GigabitEthernet0/1
via 10.14.1.4 (5376/2937), GigabitEthernet0/2
```

What is the metric for the successor route for 10.34.1.0/24?

- [ ] 2937
- [ ] 2495120
- [x] **3072** *(Correct)*
- [ ] 227692


#### Q32. What is the administrative distance of a static route?

- [ ] 5
- [x] **1** *(Correct)*
- [ ] 20
- [ ] 0


#### Q33. Refer to a portion of an EIGRP topology table:

```ios
P 172.18.3.0/24, 1 successors, __ is 2172416
via 172.18.4.3 (2172416/28160), Serial0/0/1
P 172.18.5.0/24, 1 successors, __ is 2495120
via 172.18.6.3 (2495120/227692), Serial0/1/0
P 192.168.24.0/24, 1 successors, __ is 2684416
via 192.168.13.5 (2684416/2072316), Serial0/0/0
via 172.18.4.3 (2854912/2342912), Serial0/0/1
P 10.34.1.0/24, 1 successors, __ is 3072
via 10.13.1.3 (3072/2937), GigabitEthernet0/1
via 10.14.1.4 (5376/2937), GigabitEthernet0/2
```

What is the metric for the feasible successor route for 10.34.1.0/24?

- [ ] 3072
- [ ] 2495120
- [x] **5376** *(Correct)*
- [ ] 2937


#### Q34. What is the administrative distance of an EIGRP summary route?

- [ ] 110
- [x] **5** *(Correct)*
- [ ] 90
- [ ] 20


#### Q35. What is the administrative distance of an IS-IS route?

- [ ] 0
- [ ] 5
- [ ] 1
- [x] **115** *(Correct)*


#### Q36. Refer to a portion of an EIGRP topology table:

```ios
P 172.18.3.0/24, 1 successors, __ is 2172416
via 172.18.4.3 (2172416/28160), Serial0/0/1
P 172.18.5.0/24, 1 successors, __ is 2495120
via 172.18.6.3 (2495120/227692), Serial0/1/0
P 192.168.24.0/24, 1 successors, __ is 2684416
via 192.168.13.5 (2684416/2072316), Serial0/0/0
via 172.18.4.3 (2854912/2342912), Serial0/0/1
P 10.34.1.0/24, 1 successors, __ is 3072
via 10.13.1.3 (3072/2937), GigabitEthernet0/1
via 10.14.1.4 (5376/2937), GigabitEthernet0/2
```

What is the feasible distance of the 172.18.5.0/24 route?

- [ ] 227692
- [ ] 2854912
- [ ] 2342912
- [x] **2495120** *(Correct)*


#### Q37. Refer to a portion of an EIGRP topology table:

```ios
P 172.18.3.0/24, 1 successors, __ is 2172416
via 172.18.4.3 (2172416/28160), Serial0/0/1
P 172.18.5.0/24, 1 successors, __ is 2495120
via 172.18.6.3 (2495120/227692), Serial0/1/0
P 192.168.24.0/24, 1 successors, __ is 2684416
via 192.168.13.5 (2684416/2072316), Serial0/0/0
via 172.18.4.3 (2854912/2342912), Serial0/0/1
P 10.34.1.0/24, 1 successors, __ is 3072
via 10.13.1.3 (3072/2937), GigabitEthernet0/1
via 10.14.1.4 (5376/2937), GigabitEthernet0/2
```

What is the metric for the successor route for 172.18.3.0/24?

- [ ] 2342912
- [ ] 2684416
- [ ] 2072316
- [x] **2172416** *(Correct)*


#### Q38. What is the administrative distance of an internal EIGRP route?

- [ ] 115
- [x] **90** *(Correct)*
- [ ] 110
- [ ] 20


#### Q39. What is the administrative distance of an external EIGRP route?

- [ ] 90
- [ ] 110
- [x] **170** *(Correct)*
- [ ] 115

---

## Exam 3: Modules 8–10 | Checkpoint Exam: OSPF

*Source: [https://itexamanswers.net/chapters-8-10-ospf-exam-answers.html](https://itexamanswers.net/chapters-8-10-ospf-exam-answers.html)*

- It is used to confirm the receipt of LSUs.
- It is used to establish and maintain adjacency with other OSPF routers.
- It is used to check the database synchronization between routers.
- It is used by the receiving routers to request more information about any entry in the LSDB.

> **Explanation:** LSR packets are used by OSPF routers to request link-state database information from a neighbor.

#### Q2. What are two characteristics of OSPF areas? (Choose two.)

- [x] **Area 0 is called the backbone area.** *(Correct)*
- [ ] Each OSPF area must be configured with a loopback interface.
- [x] **All OSPF areas must be directly connected to Area 0.** *(Correct)*
- [ ] All OSPF networks require the use of multiple areas.
- [ ] OSPF areas create a three-layer hierarchical design.
- [ ] Single area OSPF networks must be configured in Area 1.

> **Explanation:** OSPF is designed with a hierarchical architecture using the concept of areas. An area is a collection of connected networks and is identified with the network command. Area 0 is a special area known as the backbone. All other areas must connect to Area 0.


#### Q3. Which three requirements are necessary for two OSPFv2 routers to form an adjacency? (Choose three.)

- [x] **The OSPF hello or dead timers on each router must match.** *(Correct)*
- [x] **The link interface subnet masks must match.** *(Correct)*
- [ ] The OSPFv2 process ID must be the same on each router.
- [x] **The two routers must include the inter-router link network in an OSPFv2 network command.** *(Correct)*
- [ ] The OSPFv2 process is enabled on the interface by entering the ospf process area-id command.
- [ ] The link interface on each router must be configured with a link-local address.

> **Explanation:** The OSPFv2 process ID does not have to be the same on each router, and it is enabled globally, not separately on each interface. OSPFv3 (IPv6) uses link-local addresses to form an adjacency with a neighbor router, and requires the OSPF process to be enabled on the interface.


#### Q4. A network technician issues the following commands when configuring a router:

```ios
R1(config)# router ospf 11
R1(config-router)# network 10.10.10.0 0.0.0.255 area 0
```

What does the number 11 represent?

- [x] **the OSPF process ID on R1** *(Correct)*
- [ ] the administrative distance that is manually assigned to R1
- [ ] the area number where R1 is located
- [ ] the autonomous system number to which R1 belongs
- [ ] the cost of the link to R1

> **Explanation:** There is no autonomous system number to configure on OSPF. The area number is located at the end of the network statement. The cost of a link can be modified in the interface configuration mode. The process ID is local to the router.


#### Q5. Refer to the exhibit. When OSPF is operational and converged, what neighbor relationship is developed between router R1 and router R2?

![Exam 3 Q5 Exhibit](ccnp_encor_v8_checkpoint_images/exam03_01_i350926v5n1_350926.jpg)

- [x] **A FULL adjacency is formed.** *(Correct)*
- [ ] Both routers will become DROTHERS.
- [ ] A 2WAY adjacency is formed.
- [ ] Router R2 will become the DR and router R1 will become the BDR.

> **Explanation:** When OSPF is operational and converged, a full adjacency is formed between routers.


#### Q6. Refer to the exhibit. What destination address will RTB use to advertise LSAs?

![Exam 3 Q6 Exhibit](ccnp_encor_v8_checkpoint_images/exam03_02_i350927v5n1_350927.jpg)

- [ ] 10.1.7.17
- [x] **224.0.0.6** *(Correct)*
- [ ] 224.0.0.5
- [ ] 255.255.255.255
- [ ] 172.16.1.1
- [ ] 172.16.2.1

> **Explanation:** A DR and BDR are elected on multiaccess networks to reduce the number of OSPF adjacencies formed. Non-DR routers will form adjacencies with the DR and BDR and send LSU packets to the AllDR-Routers multicast address of 224.0.0.6


#### Q7. A network administrator is implementing OSPF in a portion of the network and must ensure that only specific routes are advertised via OSPF. Which network statement would configure the OSPF process for networks 192.168.4.0, 192.168.5.0, 192.168.6.0, and 192.168.7.0, now located in the backbone area, and inject them into the OSPF domain?

- [ ] r1(config-router)# network 192.168.4.0 0.0.15.255 area 0
- [x] **r1(config-router)# network 192.168.4.0 0.0.3.255 area 0** *(Correct)*
- [ ] r1(config-router)# network 192.168.4.0 0.0.15.255 area 1
- [ ] r1(config-router)# network 192.168.0.0 0.0.3.255 area 0
- [ ] r1(config-router)# network 192.168.0.0 0.0.15.255 area 1
- [ ] r1(config-router)# network 192.168.4.0 0.0.3.255 area 1

> **Explanation:** The network 192.168.4.0 0.0.3.255 area 0 command has the correct network and wildcard mask combination to capture the four networks and activate the associated interfaces for area 0.


#### Q8. An administrator is configuring an OSPF router and would like the router to automatically advertise a default route into the OSPF domain even if there is no default route in the RIB. Which configuration will accomplish this?

- [x] **default-information originate always** *(Correct)*
- [ ] network 0.0.0.0 0.0.0.0 area 0
- [ ] network 0.0.0.0 255.255.255.255 area 0
- [ ] redistribute static

> **Explanation:** To get an OSPF router to advertise a default route even if there is no default route in the RIB, use the default-information originate command with the always key word.


#### Q9. Which two variables must match between two OSPF routers to form a neighbor adjacency? (Choose two.)

- [ ] K-values
- [ ] process IDs
- [x] **hello and dead intervals** *(Correct)*
- [x] **area IDs** *(Correct)*
- [ ] router priorities

> **Explanation:** Several variables must match for an OSPF neighbor adjacency to be formed between two OSPF routers. These variables include: area ID, hello and dead timers, interface MTU, and interface subnet.


#### Q10. In the planning stages for an OSPF deployment, which step can be taken to reduce router overhead by limiting the size of the link state databases, and LSA Type 1 and Type 2 propagation?

- [ ] Use redundant links and alternate paths between routers.
- [ ] Increase hello and dead interval timers.
- [ ] Ensure that the interfaces of all routers are configured for area 0.
- [x] **Divide the OSPF network into multiple areas.** *(Correct)*

> **Explanation:** As OSPF areas grow in size, the size of the LSDB grows and the number of type 1 and type 2 LSAs increases. Breaking an OSPF domain into multiple areas reduces the size of the LSDB and the number type 1 and 2 LSAs in each area.


#### Q11. Question as presented: Match the OSPF LSA types to their descriptions. (Not all options are used.)

![Exam 3 Q11 Exhibit](ccnp_encor_v8_checkpoint_images/exam03_03_2020-12-29_194719.jpg)

| LSA type 1 | including a list of directly attached network prefixes and link types originating from within an area |
| --- | --- |
| LSA type 2 | advertising a multiaccess network segment attached to a DR |
| LSA type 3 | advertising network prefixes originating from other areas by ABRs |
| LSA type 4 | advertising a summary LSA for a specific ASBR |
| LSA type 5 | advertising external (non-OSPF) networks that have been redistributed |

> **Explanation:** OSPF uses link-state advertisement messages (LSAs) to build the LSDB and maintain routing tables. OSPF routers use LSA types 1 to 5 to describe the networks to which they are directly connected or networks which they learned from other routers. These networks can be located in other areas or can also be from non-OSPF networks. Some LSAs are used to identify an ASBR. Although most LSAs will be flooded across multiple areas, some LSAs are flooded only within the area where they originated.


#### Q12. Which two statements describe OSPF route summarization? (Choose two.)

- [ ] OSPF can perform automatic summarization on major classful network boundaries even if no summarization commands are entered from the CLI.
- [ ] Once OSPF route summarization is configured, the summary route will be advertised even if none of the networks in the address range are in the routing table.
- [ ] Automatic OSPF route summarization is performed by the ABR.
- [x] **The area 51 range 172.0.0.0 255.0.0.0 command identifies area 51 as the area that contains the range of networks to be summarized.** *(Correct)*
- [x] **The metric of the summary route is equal to the lowest cost network within the summary address range.** *(Correct)*

> **Explanation:** When OSPF summary routes are being configured, the metric of the summary route is equal to the lowest cost network within the summary address range. The area 51 range 172.0.0.0 255.0.0.0 command identifies area 51 as the area that contains the range of networks, 172.0.0.0. through 172.255.255.254 to be summarized.


#### Q13. What feature can be configured to filter routes as they are crossing an OSPF ABR?

- [ ] distribute list
- [x] **prefix list** *(Correct)*
- [ ] summarization
- [ ] route map

> **Explanation:** A prefix list configured on an ABR can be used to filter routes as advertised into or out of an area.


#### Q14. Which LSA type is advertised by all OSPF routers?

- [x] **type 1** *(Correct)*
- [ ] type 2
- [ ] type 3
- [ ] type 4

> **Explanation:** Type 1, router link, LSAs are advertised by all OSPF routers.


#### Q15. Refer to the exhibit. What can be concluded about network 192.168.1.0 in the R2 routing table?

![Exam 3 Q15 Exhibit](ccnp_encor_v8_checkpoint_images/exam03_04_i214328v1n4_214328.jpg)

- [ ] This network has been learned from an internal router within the same area.
- [x] **This network was learned through summary LSAs from an ABR.** *(Correct)*
- [ ] This network is directly connected to the interface GigabitEthernet0/0.
- [ ] This network should be used to forward traffic toward external networks.

> **Explanation:** n a routing table, the designation O IA means the entry was learned from an interarea LSA that was generated from an ABR. The C label indicates a network that is directly connected to an interface on the router. The O label indicates a network that is advertised by another router in the same area. The label O*E2 indicates an external network. In this case, the network designation of 0.0.0.0/0 indicates that this external network is the default route for all traffic that is destined for external networks.


#### Q16. What period of time must elapse before an LSA is purged from the local LSBD if not updated with a new LSA?

- [ ] 900 seconds
- [ ] 1800 seconds
- [x] **3600 seconds** *(Correct)*
- [ ] 7200 seconds

> **Explanation:** If not updated with a new LSA, LSAs in the local LSDB will age out at 3600 seconds and be purged from the LSDB.


#### Q17. What action does an ABR take when it receives a type 1 LSA?

- [ ] it drops the type 1 LSA.
- [ ] it floods the type 1 LSA into other nonbackbone areas.
- [x] **it creates a type 3 LSA referencing the network in the type 1 LSA and forwards it into other OSPF areas.** *(Correct)*
- [ ] it recreates the type 1 LSA into Area 0.

> **Explanation:** When an ABR receives a type 1 LSA, it creates a type 3 LSA that references the network in the original type 1 LSA and then advertises that type 3 LSA into other areas.


#### Q18. Which LSA type is flooded by a designated router to other OSPF routers within the same area?

- [ ] type 1
- [x] **type 2** *(Correct)*
- [ ] type 3
- [ ] type 4

> **Explanation:** Type 2 LSAs are flooded by the DR to inform other OSPF routers about multiaccess networks within an area.


#### Q19. What does an OSPF area contain?

- [ ] routers whose SPF trees are identical
- [ ] routers that share the same process ID
- [x] **routers that have the same link-state information in their LSDBs** *(Correct)*
- [ ] routers that share the same router ID

> **Explanation:** An OSPF area contains one set of link-state information, although each router within the area will process that information individually to form its own SPF tree. OSPF process IDs are locally significant and are created by the administrator. Router IDs uniquely identify each router.


#### Q20. The network administrator has been asked to summarize the routes for a new OSPF area. The networks to be summarized are 172.16.8.0, 172.16.10.0, and 172.16.12.0 with subnet masks of 255.255.255.0 for each network. Which command should the administrator use to forward the summary route for area 15 into area 0?

- [ ] area 0 range 172.16.8.0 255.255.248.0
- [ ] area 0 range 172.16.8.0 255.255.255.248
- [x] **area 15 range 172.16.8.0 255.255.248.0** *(Correct)*
- [ ] area 15 range 172.16.8.0 255.255.255.248

> **Explanation:** Because all OSPF networks start with area 0, the new area would need to be anything but area 0, The correct option would be area 15 range 172.16.8.0 255.255.248.0 because this is the correct summarization of the networks in the new area 15. The summarization must come from area 15 to area 0, because all OSPF areas interconnect via area 0. The matching bits for the correct option, in binary, are:

- [ ] 172.16.8.0 10101100.00010000.00001 000.00000000
- [ ] 172.16.10.0 10101100.00010000.00001 010.00000000
- [ ] 172.16.12.0 10101100.00010000.00001 100.00000000


#### Q21. Which statement is true about the difference between OSPFv2 and OSPFv3?

- [ ] OSPFv3 routers do not need to elect a DR on multiaccess segments.
- [ ] OSPFv3 routers use a 128 bit router ID instead of a 32 bit ID.
- [ ] OSPFv3 routers use a different metric than OSPFv2 routers use.
- [x] **OSPFv3 routers do not need to have matching subnets to form neighbor adjacencies.** *(Correct)*

> **Explanation:** Because OSPFv3 routers form neighbor adjacencies by using the link-local address of the interface, they are not required to have global addresses configured on the interfaces. Even if they do have global addresses configured, the addresses do not have to be in the same subnet on each end of the link.


#### Q22. Which two OSPFv3 LSAs advertise address prefix information? (Choose two.)

- [ ] type 1
- [ ] type 2
- [ ] type 4
- [x] **type 8** *(Correct)*
- [x] **type 9** *(Correct)*

> **Explanation:** Two new LSA types are added to OSPFv3, type 8, link-local LSA, and type 9, interarea prefix LSA. These two LSAs advertise unicast prefixes and prevent the need for OSPF calculations when interface addresses are added or changed.


#### Q23. Which statement describes the OSPFv3 configuration process?

- [ ] The network command is used to enable OSPFv3 on an interface.
- [ ] The OSPFv3 router ID is manually configured as a 64-bit value.
- [ ] An address family must be initialized before OSPFv3 is enabled on an interface.
- [x] **IPv6 routing must be enabled before the OSPFv3 process can start.** *(Correct)*

> **Explanation:** Before the OSPFv3 process will start, IPv6 routing must be enabled with the ipv6 unicast-routing command.


#### Q24. What IPv6 address does an OSPFv3 router use as the destination address when sending hello packets to discover neighbors?

- [x] **FF02::5** *(Correct)*
- [ ] FE80::2
- [ ] FF02::6
- [ ] FE80::1

> **Explanation:** OSPFv3 Hello packets for discovering neighbors are sent to the all OSPFv3 router address FF02::5.


#### Q25. Which is a difference between OSPFv2 and OSPFv3?

- [ ] OSPFv3 uses a 128-bit router ID.
- [ ] OSPFv3 and OSPFv2 use different protocol ID numbers.
- [ ] OSPFv3 uses different packet types than OSPFv2.
- [x] **OSPFv3 does not have built in support for neighbor authentication.** *(Correct)*

> **Explanation:** OSPFv2 has built in support for neighbor authentication which OSPFv3 does not. OSPFv3 relies on IPsec for neighbor authentication.


#### Q26. How are OSPFv3 routes that are learned from type 1 LSAs identified in the IPv6 routing table?

- [x] **O** *(Correct)*
- [ ] EX
- [ ] IA
- [ ] OI

> **Explanation:** OSPFv3 uses the code O to identify intrarea routes learned from type 1 LSAs in the routing table.


#### Q27. A network administrator enters the command ipv6 router ospf 64 in global configuration mode. What is the result of this command?

- [ ] The router will be assigned an autonomous system number of 64.
- [ ] The router will be assigned a router ID of 64.
- [x] **The OSPFv3 process will be assigned an ID of 64.** *(Correct)*
- [ ] The reference bandwidth will be set to 64 Mb/s.

> **Explanation:** The basic command to implement OSPFv3 on a router uses the same process-id parameter as OSPFv2 to assign a locally-significant number to the OSPF process. OSPF does not use autonomous system numbers. Following the assignment of the process ID, a prompt will direct the user to manually assign a router ID. After the router ID is assigned, the reference bandwidth can be set.


#### Q28. What benefit is provided to OSPFv3 with the two new LSA types, type 8 and type 9?

- [ ] They redistribute NSSA LSAs into an area.
- [x] **They eliminate SPF calculations when interface addresses are added or changed.** *(Correct)*
- [ ] They permit area routers to locate ASBRs in other areas.
- [ ] They advertise default routes learned from other protocols into the OSPFv3 domain.

> **Explanation:** Two new LSA types are added to OSPFv3, type 8, link-local LSA, and type 9, interarea prefix LSA. These two LSAs advertise unicast prefixes and prevent the need for OSPF calculations when interface addresses are added or changed.


#### Q29. Refer to the exhibit. What two addresses will OSPFv3 neighbors connected to the g0/1 interface of R2 use as the destination address for sending OSPFv3 link-state updates to R2?

![Exam 3 Q29 Exhibit](ccnp_encor_v8_checkpoint_images/exam03_05_i351201v4n1_351201.jpg)

- [ ] FF02::5
- [x] **FE80::2** *(Correct)*
- [ ] 2001:DB8:11::100
- [ ] 2001:DB8:11:20::1
- [x] **FF02::6** *(Correct)*

> **Explanation:** Router R2 is a DR. Other OSPFv3 routers form an adjacency with the DR and send link-state updates to the ALLDRouters multicast ff02:06 and to the link -local address of the DR, which for g0/1 on R2 is fe80::2.

- [ ] router
- [x] **network** *(Correct)*
- [ ] AS external
- [ ] summary

> **Explanation:** A network LSA (type 2) is generated by a DR to identify the routers attached to the network segment.


#### Q31. Which type of LSAs are reduced through interarea summarization?

- [ ] type 1 LSAs from all OSPF routers
- [ ] type 4 LSAs from ASBRs
- [x] **type 3 LSAs from ABRs** *(Correct)*
- [ ] type 2 LSAs from DRs

> **Explanation:** Interarea summarization reduces the number of type 3 LSAs advertised by an ABR.


#### Q32. At what level does OSPF maintain a unique LSDB?

- [x] **area** *(Correct)*
- [ ] network
- [ ] link
- [ ] router

> **Explanation:** Each OSPF router maintains a link state database (LSDB) for each area it participates in.


#### Q33. Refer to the exhibit. Which address will R1 use as the source address for all OSPFv3 messages that will be sent to neighbors?

![Exam 3 Q33 Exhibit](ccnp_encor_v8_checkpoint_images/exam03_06_i217702v1n1_217702.png)

- [ ] FF02::1
- [ ] 2001:DB8:ACAD:A::1
- [x] **FE80::1** *(Correct)*
- [ ] FF02::5

> **Explanation:** All OSPFv3 messages are sourced from the link-local IPv6 address of an interface. Link local addresses use the prefix FE80::/10.


#### Q34. Which OSPFv3 LSA type is used by ASBRs to announce routes learned through redistribution from other routing protocols?

- [ ] type 3
- [ ] type 4
- [x] **type 5** *(Correct)*
- [ ] type 7

> **Explanation:** OSPFv3 uses type 5, AS external LSAs, to announce default routes and routers learned through redistribution from other routing protocols.

---

## Exam 4: Modules 11–12 | Checkpoint Exam: BGP

*Source: [https://itexamanswers.net/chapters-11-12-bgp-exam-answers.html](https://itexamanswers.net/chapters-11-12-bgp-exam-answers.html)*

- 443
- 58
- 179
- 22

> **Explanation:** BGP routers exchange messages reliably over TCP using port 179.

#### Q2. Refer to the exhibit. Autonomous system 65500 is routing traffic between two external BGP autonomous systems, autonomous system 65200 and autonomous system 65100. Synchronization is disabled on BGP in autonomous system 65500. Which routers should have IBGP peer relationships for routing between autonomous system 65200 and autonomous system 65100 to work properly?

![Exam 4 Q2 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_01_i351106v4n1_351106.jpg)

- [ ] ISPA, R1, R5, and ISPB
- [ ] R1, R3, and R4
- [ ] R1 and R5
- [x] **R1, R3, R4, and R5** *(Correct)*

> **Explanation:** Within the BGP AS 65500, because synchronization is disabled within the AS, IBGP should be used to establish peer relationships to provide routing service within the AS. R2 and R6 represent subnetworks. Static route and default route configuration provide adequate network access.


#### Q3. What type of BGP message precedes the successful formation of a BGP peering session?

- [ ] keepalive
- [ ] established
- [ ] withdraw
- [x] **open** *(Correct)*
- [ ] update

> **Explanation:** A BGP open message is used to establish a BGP adjacency. Both peer sides negotiate session capabilities before BGP peering is established.


#### Q4. Question as presented: Match the values to AFI and SAFI extensions supported by MBGP. (Not all options are used.)

![Exam 4 Q4 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_02_2020-12-29_223344.jpg)

> **Explanation:** To expand the support for multiple network layer protocols to original BGP-4, RFC 2858 added Multiprotocol BGP (MBGP/MP-BGP) capability by adding an extension called the address family identifier (AFI). An address family correlates to a specific network protocol, such as IPv4 or IPv6, and additional granularity is provided through a subsequent address family identifier (SAFI) such as unicast or multicast.


#### Q5. What is the order in determining the BGP router ID?

- [ ] statically defined, the highest IP address of any active interfaces, and the highest IP address of any active loopback interfaces
- [x] **statically defined, the highest IP address of any active loopback interfaces, and the highest IP address of any active interfaces** *(Correct)*
- [ ] the highest IP address of any active interfaces, statically defined, and the highest IP address of any active loopback interfaces
- [ ] the highest IP address of any active loopback interfaces, statically defined, and the highest IP address of any active interfaces

> **Explanation:** Statically configuring the BGP router ID (RID) is a best practice to ensure RID stability. If the RID is not statically configured, the dynamic RID allocation logic uses the highest IP address of any active loopback interfaces. If there is not an active loopback interface, then the highest IP address of any active interfaces becomes the RID when the BGP process initializes.


#### Q6. Refer to the exhibit. A network administrator is configuring BGP on a router. Which configuration step is needed in order to establish the BGP session with the neighbor router?

![Exam 4 Q6 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_03_i351215v2n1_351215.jpg)

- [ ] Configure the keepalive timer.
- [x] **Initialize and activate the address family.** *(Correct)*
- [ ] Advertise the networks attached to the router.
- [ ] Restart the BGP process.

> **Explanation:** For a BGP session to initiate, one address family for a neighbor must be activated. On Cisco routers the IPv4 address family is activated by default; however, it may cause confusion when working with other address families. The BGP router configuration command no bgp default ip4-unicast disables the automatic activation of the IPv4 AFI.


#### Q7. Refer to the exhibit. Which two configurations will allow router R1 to establish a neighbor relationship with router R2? (Choose two.)

![Exam 4 Q7 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_04_i279204v1n2_279204.jpg)

R1(config)# router bgp 65002 R1(config-router)# network 192.168.20.0 R1(config-router)# neighbor 209.165.200.225 remote-as 65001

R2(config)# router bgp 65002 R2(config-router)# network 192.168.10.0

R1(config)# router bgp 65001 R1(config-router)# network 192.168.20.0

R1(config)# router bgp 65001 R1(config-router)# network 192.168.10.0 R1(config-router)# neighbor 209.165.200.226 remote-as 65002

R2(config)# router bgp 65002 R2(config-router)# network 192.168.20.0 R2(config-router)# neighbor 209.165.200.225 remote-as 65001

R2(config)# router bgp 65002 R2(config-router)# network 192.168.10.0 R2(config-router)# neighbor 209.165.200.226 remote-as 65002

> **Explanation:** To configure EBGP, the router bgp command is followed by the AS number in which the router resides. Conversely, the neighbor command contains the AS number to which the remote router belongs.


#### Q8. Which BGP routers will become peers and share routing information?

- [ ] BGP routers that are configured with the same network command
- [ ] BGP routers that are configured with the same peer command
- [x] **BGP routers that are configured with the neighbor command** *(Correct)*
- [ ] BGP routers that share routing information with all routers in the same AS by default

> **Explanation:** In BGP configuration, the BGP router configuration command neighbor ip-address remote-as as-number is used to identify the IP address and autonomous system number associated with the BGP neighbor.


#### Q9. Which two statements describe the configuration differences when MP-BGP is applied using the IPv6 protocol compared to IPv4 protocol? (Choose two.)

- [x] **The IPv6 address family must be initialized and the neighbor activated.** *(Correct)*
- [x] **Routers with only IPv6 addressing must have the BGP RID statically defined.** *(Correct)*
- [ ] IPv4 addresses cannot be used to define a BGP RID.
- [ ] IPv6 uses multicast to establish neighbor sessions.
- [ ] Routers with only IPv6 addressing must use AS numbers beyond 65535.

> **Explanation:** The BGP configuration rules in IPv4 apply to IPv6, except that the IPv6 address family must be initialized, and the neighbor is activated. Routers with only IPv6 addressing must statically define the BGP RID to allow sessions to form.


#### Q10. A network administrator is configuring IPv6 route summarization on a BGP router. The objective is to aggregate the IPv6 networks from 2001:db8:0:0::/64 to 2001:db8:0:35::/64 into a single summary route. Which aggregation command should be used for the task?

- [ ] aggregate-address 2001:db8::/60 summary-only
- [ ] aggregate-address 2001:db8::/61 summary-only
- [x] **aggregate-address 2001:db8::/58 summary-only** *(Correct)*
- [ ] aggregate-address 2001:db8::/59 summary-only

> **Explanation:** The fourth hexadecimal of the IPv6 network 2001:db8:0:35::/64 is 0x35 that is equivalent to binary notation of 00110101. Thus 6 bits is the least needed for the purpose of route summarization.


#### Q11. Refer to the exhibit. What is used to exchange routing information between routers within each AS?

![Exam 4 Q11 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_05_i278742v1n1_278742.jpg)

- [ ] default routing
- [x] **IGP routing protocols** *(Correct)*
- [ ] EGP routing protocols
- [ ] static routing

> **Explanation:** IGP routing protocols such as EIGRP and OSPF are used within an organization to exchange routes. An EGP routing protocol such as BGP is used to route traffic originating within one AS to the rest of the Internet (other individual autonomous systems).


#### Q12. Refer to the exhibit. A network administrator is configuring BGP on a router. What network layer protocol and function are enabled for the BGP session?

![Exam 4 Q12 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_06_i351216v2n1_351216.jpg)

- [ ] IPv4 protocol with TCP connections.
- [ ] IPv4 protocol with all the functions.
- [x] **IPv4 protocol with unicast communication.** *(Correct)*
- [ ] IPv4 protocol with both unicast and multicast communications.

> **Explanation:** The address family is initialized by using the BGP router configuration command address-family afi safi . On IOS and IOS XE devices, the default subsequent address family identifier (SAFI) for the IPv4 and IPv6 address families is unicast and is optional.


#### Q13. Which BGP state is the one where BGP initiates the TCP connection and sends an Open message to the sender?

- [ ] Passive
- [x] **Connect** *(Correct)*
- [ ] OpenSent
- [ ] Established


#### Q14. Which BGP attribute includes a complete list of all the ASNs that the prefix advertisement has traversed from its source AS?

- [ ] Local Preference (LocPrf)
- [ ] Multiple-exit discriminator (MED)
- [ ] Weight
- [x] **AS_Path** *(Correct)*


#### Q15. Refer to the exhibit. For which autonomous system would running BGP not be appropriate?

![Exam 4 Q15 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_07_i279423v1n1_279423.jpg)

- [ ] 65004
- [ ] 65005
- [x] **65003** *(Correct)*
- [ ] 65002

> **Explanation:** It is appropriate to use BGP when an autonomous system is multihomed, or has more than one connection to another autonomous system or to the Internet. BGP is not appropriate for single-homed autonomous systems. Autonomous system 65003 is a single-homed AS because it is only connected to one other autonomous system, 65002.


#### Q16. A company is deploying BGP multihoming to provide internet connection redundancy. Which method can be used to avoid the internet transit routing situation?

- [ ] deploying iBGP routing in all routers within the local AS
- [ ] ensuring that no IGP session is running on the local BGP routers
- [ ] designating a data center or a specific location to handle the internet transit traffic
- [x] **applying outbound BGP route policies that only allow for local BGP routes to be advertised** *(Correct)*

> **Explanation:** If an enterprise uses BGP to connect with more than one service provider, it runs the risk of its autonomous system (AS) becoming a transit AS. Because BGP uses path cost to select best path, a path through the internal BGP routers might appear with a better path cost, hence the risk of local AS providing transit routing to everyone in the internet. Transit routing can be avoided by applying outbound BGP route policies that only allow for local BGP routes to be advertised to other autonomous systems.


#### Q17. Refer to the exhibit. Which statement describes the condition when the BGP route-map TEST permit 40 command is processed and what is the result of processing?

![Exam 4 Q17 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_08_i351498v4n1_351497.png)

- [ ] Only networks that do not match ACL3 will match and be allowed.
- [ ] Incoming networks that match ACL1, ACL2, and ACL3 will match and be allowed.
- [ ] All incoming networks that do not match ACL1, ACL2, and ACL3 will match, but will be dropped because no action is specified.
- [x] **All incoming networks that do not match ACL1, ACL2, and ACL3 will match and be allowed.** *(Correct)*

> **Explanation:** A route map uses the command syntax route-map route-map-name [ permit | deny ] [ sequence-number ]. The rules that apply to route map statements are as follows: If a processing action is not provided, the default value permit is used. If a sequence number is not provided, the sequence number is incremented by 10 automatically. If a matching statement is not included, an implied all prefixes is associated with the statement. Processing within a route map stops after all optional actions have processed and after matching a conditional matching criterion.


#### Q18. A company is deploying BGP multihoming to provide network connection redundancy for several branch locations. One of the network design objectives is to provide deterministic routing among company locations during failover by providing a specific location to handle branch transit traffic. Which two design criteria should be applied to the specific facility? (Choose two.)

- [x] **The bandwidth can be sized according to the traffic needs.** *(Correct)*
- [ ] The facility should be in a central place from all company locations.
- [ ] OSPF is the preferred IGP for the facility.
- [x] **The routing pattern is bidirectional and predictable.** *(Correct)*
- [ ] BGP route policies should apply to only allow for local BGP routes to be advertised.

> **Explanation:** Multihomed environments should be configured so that branch routers cannot act as transit routers. In most designs, transit routing of traffic from another branch is undesirable, as WAN bandwidth may not be sized accordingly. If transit behavior is required, it should be restricted to the data centers or specific locations with these design criteria: Proper routing design can accommodate outages. Bandwidth can be sized accordingly. The routing pattern is bidirectional and predictable.


#### Q19. A network administrator is configuring a prefix list with the ip prefix-list command. What is the best practice in dealing with the sequence number in creating a prefix list?

- [x] **Sequence numbers should leave enough space to accommodate additional entries.** *(Correct)*
- [ ] Sequence numbers should start with 1.
- [ ] Sequence numbers should be no higher than 100.
- [ ] Sequence numbers should be incremented by 2.

> **Explanation:** Prefix lists are configured with the global configuration command ip prefix-list prefix-listname [ seq sequence-number ] { permit | deny } high-order-bit-pattern / high-order-bit-count [ ge ge-value ] [ le le-value ]. Because prefix lists cannot be re-sequenced, it is advisable to leave enough space for insertion of sequence numbers at a later time.


#### Q20. A network administrator is configuring a prefix list with the command

```ios
ipv6 prefix-list IPV6-1 seq 5 permit 2001:db8:abcd:30::/60 ge 61 le 63
```

Which two networks match the prefix match specification? (Choose two.)

- [ ] 2001:db8:abcd:30::/60
- [x] **2001:db8:abcd:34::/62** *(Correct)*
- [ ] 2001:db8:abcd:20::/62
- [x] **2001:db8:abcd:36::/63** *(Correct)*
- [ ] 2001:db8:abcd:60::/64

> **Explanation:** The prefix matching logic works the same for IPv6 networks as for IPv4 networks. The fourth hexadecimal group of the match specification is 0x0030, which is 00000000 00110000 in binary. To match /60 prefix length, the fourth hexadecimal group of a network must be between 00000000 00110000 and 00000000 00111111, that is, between 0x0030 and 0x003F. The prefix length must be between /61 and /63.


#### Q21. Question as presented: Match the route map component to the description. (Not all options are used.)

![Exam 4 Q21 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_09_2020-12-29_230347.jpg)

> **Explanation:** A route map has four components:

- [ ] Sequence number : Dictates the processing order of the route map.
- [ ] Conditional matching criteria : Identifies prefix characteristics (network, BGP path attribute, next hop, and so on) for a specific sequence.
- [ ] Processing action : Permits or denies the prefix.
- [ ] Optional action : Allows for manipulations, depending on how the route map is referenced on the router. Actions can include modification, addition, or removal of route characteristics.


#### Q22. Refer to the exhibit. Considering the route map configuration for BGP, which statement describes the condition for a network prefix to match the route map TEST ?

![Exam 4 Q22 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_10_i351499v2n1_351499.jpg)

- [ ] The network prefix needs to match both ACL1 and ACL2 independently of the processing action.
- [ ] If the processing action is permit, the network prefix needs to match either ACL1 or ACL2.
- [x] **The network prefix needs to match either ACL1 or ACL2 independently of the processing action.** *(Correct)*
- [ ] If the processing action is deny, the network prefix needs to match both ACL1 and ACL2.

> **Explanation:** In route map configuration, if there are multiple variables (ACLs, prefix lists, tags, and so on) configured for a specific route map sequence, only one variable must match for the prefix to qualify. The Boolean logic uses an OR operator for this configuration. The processing action is performed only after a match occurs.


#### Q23. Which BGP state is the one where BGP waits for a KEEPALIVE or NOTIFICATION message from a neighbor so that the BGP session can be moved to Established?

- [ ] Attempt
- [ ] Down
- [x] **OpenConfirm** *(Correct)*
- [ ] Init


#### Q24. Which three statements describe the weight attribute for BGP? (Choose three.)

- [x] **It is a Cisco-defined attribute.** *(Correct)*
- [ ] It is a nontransitive attribute that uses a 32-bit value called metric.
- [x] **It is not advertised to other routers.** *(Correct)*
- [x] **It is a 16-bit value assigned locally on the router.** *(Correct)*
- [ ] It is not advertised between eBGP peers and is typically used to influence the next-hop address for outbound traffic.
- [ ] It is a well-known discretionary path attribute and is included with path advertisements throughout an AS.

> **Explanation:** BGP weight is a Cisco-defined attribute and the first step for selecting the BGP best path. Weight is a 16-bit value (0 to 65,535) assigned locally on the router; it is not advertised to other routers.


#### Q25. Which BGP attribute can be configured on IBGP speakers so they will choose a desired path out of the autonomous system to an outside network?

- [x] **local preference** *(Correct)*
- [ ] next hop
- [ ] MED
- [ ] aggregate

> **Explanation:** The local preference attribute indicates the preference for exiting the AS to the destination network. The local preference is not advertised between eBGP peers and is typically used to influence the next-hop address for outbound traffic (that is, leaving an autonomous system). Local preference can be set for specific routes by using a route map or for all routes received from a specific neighbor. A higher value is preferred over a lower value.


#### Q26. A network administrator is configuring a prefix list to match networks for BGP route filtering. Which two networks match the prefix match specification 10.224.0.0/12 ge 24 le 28 ? (Choose two.)

- [ ] 10.240.10.0/24
- [ ] 10.224.10.0/12
- [x] **10.230.15.0/24** *(Correct)*
- [x] **10.239.255.240/28** *(Correct)*
- [ ] 10.192.20.0/26

> **Explanation:** Prefix lists provide another method of identifying networks in a routing protocol. A prefix list identifies a specific IP address, network, or network range and allows for the selection of multiple networks with a variety of prefix lengths by using a prefix match specification. A prefix match specification contains two parts: a high-order bit pattern and a high-order bit count, which determines the high-order bits in the bit pattern that are to be matched. The high-order bit pattern is also known as the network address and the high-order bit count as the mask length. The network portion of the matching networks is 10.224.0.0 and higher. The mask length of the matching networks must be greater than or equal to /24 and less than or equal to /28.


#### Q27. Refer to the exhibit. A network administrator is troubleshooting BGP configuration and wants to display only routes that originated in AS 40. Which regular expression should the administrator use in the command show bgp ipv4 unicast regex regex-pattern ?

![Exam 4 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_11_fix-Q.jpg)

- [ ] show bgp ipv4 unicast regex ^40_
- [ ] show bgp ipv4 unicast regex *40_
- [x] **show bgp ipv4 unicast regex _40$** *(Correct)*
- [ ] show bgp ipv4 unicast regex .40.

> **Explanation:** In troubleshooting BGP, regular expressions (regex) can be used to parse through the large number of available ASNs. Regular expressions are based on query modifiers used to select the appropriate content. The regex pattern 100_ indicates to only include the lines that contain the exact phrase of 100. Some regex query modifiers are as follows:

(underscore) – Matches a space ^ (caret) – Indicates the start of a string $ (dollar sign) – Indicates the end of a string . (period) – Matches a single character, including a space


#### Q28. Which two statements describe private BGP communities? (Choose two.)

- [x] **A private BGP community requires a route map configuration.** *(Correct)*
- [ ] Private BGP communities are used to signify no transit networks.
- [ ] An organization needs to register for a private BGP community.
- [ ] Private BGP communities are within the range of 0xFFFF0000 to 0xFFFFFFFF.
- [x] **A private BGP community uses the first 16 bits to represent its AS and the second 16 bits to represent a pattern.** *(Correct)*

> **Explanation:** Private BGP communities follow a convention where the first 16 bits represent the AS of the community organization, and the second 16 bits represent a pattern defined by the originating AS. A private BGP community pattern can vary from organization to organization, does not need to be registered, and can signify geographic locations for one AS while signifying a method of route advertisement in another AS. A private BGP community is set in a route map with the command set community bgpcommunity [ additive ].


#### Q29. Refer to the exhibit. Given the above configuration commands, which two statements are true? (Choose two.)

![Exam 4 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_12_2021-03-02_081459.jpg)

- [ ] RTA will set the atomic aggregate attribute to false.
- [x] **RTA will set the atomic aggregate attribute to true.** *(Correct)*
- [ ] RTA will send the supernet route as well as all other specific BGP routes that belong to that supernet.
- [ ] RTA will create the supernet route even if no other specific routes belonging to the supernet are in the route table.
- [x] **RTA will send the supernet route and suppress the more specific routes known to BGP.** *(Correct)*

> **Explanation:** Route summarization on BGP edge routers via dynamic method is configured by specifying an aggregation network prefix. The aggregate-address command advertises the aggregated route (the supernet) in addition to the specific original component network prefixes. By using the optional summary-only keyword, the component network prefixes in the summarized network range are suppressed. When a BGP router summarizes a route, it does not advertise the AS_Path information from before the aggregation. This effect is indicated by the atomic aggregate attribute. The atomic aggregate attribute indicates that a loss of path information has occurred.


#### Q30. Refer to the exhibit. A network administrator issues the show bgp ipv4 unicast command to check the routes in the BGP table. What does the indication of 0.0.0.0 under Next Hop mean?

![Exam 4 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_13_2021-03-02_081720.jpg)

- [ ] The route is the best route for the network prefix.
- [x] **The route is originated from a connected network to the router.** *(Correct)*
- [ ] The route is learned through a static route.
- [ ] The route is learned through IGP.

> **Explanation:** As the BGP prefix is installed into the Loc-RIB table, the following BGP PAs are set, depending on the RIB prefix type:

- [ ] Connected network : The next-hop BGP attribute is set to 0.0.0.0, the BGP origin attribute is set to i (IGP), and the BGP weight is set to 32,768.
- [ ] Static route or routing protocol : The next-hop BGP attribute is set to the next-hop IP address in the RIB, the BGP origin attribute is set to i (IGP), the BGP weight is set to 32,768, and the MED is set to the IGP metric.


#### Q31. A network administrator is configuring route summarization for received routes before advertising to the next peer with the commands:

```ios
R1(config)# router bgp 65500
R1(config-router)# aggregate-address 172.16.0.0 255.255.240.0 as-set summary-only
R1(config-router)# end
```

How will the aggregate route be advertised after the commands are entered?

- [ ] The aggregate route will be advertised together with the smaller component network prefixes.
- [ ] The advertised aggregate route will increase the hop counts as it indicates multiple autonomous systems.
- [ ] The aggregate route will be advertised as an atomic aggregate route.
- [x] **The aggregate route will be advertised with previous BGP path information.** *(Correct)*

> **Explanation:** Route summarization on BGP edge routers via dynamic method is configured by specifying an aggregation network prefix. The aggregate-address command advertises the aggregated route in addition to the specific original component network prefixes. By using the optional summary-only keyword, the component network prefixes in the summarized network range are suppressed. When a BGP router summarizes a route, it does not advertise the AS_Path information from before the aggregation. This is indicated by the atomic aggregate attribute. To keep the BGP path information history, the optional as-set keyword may be used with the aggregate-address command. The AS_Path settings from the original prefixes are stored in the AS_SET portion of the AS_Path. The AS_SET, which is displayed within brackets, only counts as one hop, even if multiple autonomous systems are listed.


#### Q32. Which BGP state is the one where an Open message has been sent from the originating router and is awaiting an Open message from the other router?

- [ ] ExStart
- [x] **OpenSent** *(Correct)*
- [ ] 2-way
- [ ] Passive


#### Q33. Refer to the exhibit. A network administrator is configuring BGP route filtering on R1. The objective is to advertise only locally originated routes to its neighbor to avoid undesirable transit connectivity. Which AS path ACL should the administrator configure?

![Exam 4 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_14_5-2021-03-02_082114.jpg)

- [ ] ip as-path access-list 1 permit [^$]
- [ ] ip as-path access-list 1 permit *$
- [x] **ip as-path access-list 1 permit ^$** *(Correct)*
- [ ] ip as-path access-list 1 permit _$

> **Explanation:** To restrict traffic to only locally originated traffic, configure the AS path ACL using the regex pattern ^$.


#### Q34. A network administrator is configuring an ACL to match networks for BGP route filtering. The administrator creates an ACE permit ip 10.0.64.0 0.0.63.0 255.255.255.0 0.0.0.192 . Which two networks match the ACE? (Choose two.)

- [ ] 10.0.128.0/25
- [x] **10.0.126.0/25** *(Correct)*
- [ ] 10.0.130.0/24
- [x] **10.0.64.0/24** *(Correct)*
- [ ] 10.0.63.0/26

> **Explanation:** One method for conditional matching of routes in BGP is through extended ACLs. When extended ACLs are used for this purpose, the source fields match against the network portion of the route, and the destination fields match against the network mask. The network portion of the matching networks is 10.0.64.0 through 10.0.127.0. The network mask portion is /24 through /26.


#### Q35. Refer to the exhibit. A network administrator is troubleshooting BGP configuration and wants to display only routes with AS 300 being the first AS in the AS_Path value. Which regular expression should the administrator use in the command show bgp ipv4 unicast regex regex-pattern ?

![Exam 4 Exhibit](ccnp_encor_v8_checkpoint_images/exam04_15_Q.7-2021-03-02_082455.jpg)

- [ ] show bgp ipv4 unicast regex $300
- [ ] show bgp ipv4 unicast regex .300.
- [ ] show bgp ipv4 unicast regex _300_
- [x] **show bgp ipv4 unicast regex ^300_** *(Correct)*

> **Explanation:** In troubleshooting BGP, Regular expressions (regex) can be used to parse through the large number of available ASNs. Regular expressions are based on query modifiers used to select the appropriate content. The regex pattern ^300_ indicates to only include the lines that list the exact phrase of 300 as the first AS. Some regex query modifiers are as follows: _ (underscore) - matches a space ^ (caret) - indicates the start of a string $ (dollar sign) - indicates the end of a string . (period) - matches a single character, including a space


#### Q36. Which BGP message is sent when an error is detected with the BGP session causing the BGP connection to close?

- [x] **Notification** *(Correct)*
- [ ] Database description
- [ ] Query
- [ ] Reply

> **Explanation:** A Notification message is sent when an error is detected with the BGP session, such as a hold timer expiring, neighbor capabilities change, or a BGP session reset is requested. This causes the BGP connection to close.


#### Q37. Which BGP attribute is used as a loop-prevention mechanism in BGP?

- [ ] Local Preference (LocPrf)
- [ ] Multiple-exit discriminator (MED)
- [ ] Origin
- [x] **AS_Path** *(Correct)*

---

## Exam 5: Modules 13–14 | Checkpoint Exam: Multicast and QoS

*Source: [https://itexamanswers.net/chapters-13-14-multicast-and-qos-exam-answers.html](https://itexamanswers.net/chapters-13-14-multicast-and-qos-exam-answers.html)*

- 224.0.1.49
- 224.0.0.1
- 224.0.0.40
- 224.0.1.39

> **Explanation:** The internet Assigned Numbers authority has assigned two group addresses, 224.0.0.39 and 224.0.1.40, for Auto-RP configuration in order to announce the RP in the multicast group.

#### Q2. Which is a characteristic of PIM sparse mode?

- [ ] It uses a pruning mechanism to stop the flow of unwanted multicast traffic on interfaces with no downstream neighbors.
- [x] **It requires an RP on the network to act as the root of the shared distribution tree.** *(Correct)*
- [ ] It builds the multicast tree by flooding traffic out all interfaces.
- [ ] It is designed for networks where receivers are located on every subnet in the network.

> **Explanation:** PIM sparse mode chooses one or more routers to operate as rendezvous points (RPs). An RP is a single common root placed at a chosen point of a shared distribution tree.


#### Q3. The bootstrap router (BSR) mechanism of automating the distribution of rendezvous point (RP) information uses which IP address to disseminate information to all protocol independent multicast (PIM) routers?

- [ ] 224.1.0.13
- [x] **224.0.0.13** *(Correct)*
- [ ] 224.1.1.13
- [ ] 224.0.1.13

> **Explanation:** BSR (bootstrap router) messages are forwarded out of every PIM-enabled interface and use the all PIM router address 224.0.0.13 with a TTL of 1.


#### Q4. A network administrator is troubleshooting an IP multicast problem. Where can the administrator view source S, group G, incoming interfaces (IIF), outgoing interfaces (OIFs), and RPF neighbor information for each multicast route?

- [ ] in unicast routing table
- [ ] in the routing information base
- [ ] in the multicast forwarding information base
- [x] **in the multicast routing information base** *(Correct)*

> **Explanation:** The multicast routing information base (MRIB) is a topology table that is also known as the multicast route table (mroute). The MRIB is built using PIM and the routing table. It contains the source S, group G, incoming interfaces (IIF), outgoing interfaces (OIFs), and RPF neighbor information for each multicast route as well as other multicast-related information. The command show ip mroute is used to display the full contents of the IP multicast routing table.


#### Q5. A network administrator statically assigns a multicast address of 239.255.8.5 to an application running on a server. The NIC on the server is with the MAC address of AB.54.C1.01.B8.9F. Which Layer 2 multicast address will receivers use on their interfaces in order to receive the multicast feed?

- [ ] 01:00:5E:01:B8:9F
- [ ] AB:54:C1:17:A8:02
- [x] **01:00:5E:7F:08:05** *(Correct)*
- [ ] AB:54:C1:7F:08:05

> **Explanation:** When a receiver wants to receive multicast feed from a particular multicast service, it will send a IGMP join message with the multicast IP address of the service and then reprogram the receiver interface with the matching multicast MAC address. To find the matching MAC address, do the following:

Convert the IP multicast address 239.255.8.5 to binary form, 11101111.11111111.00001000.00000101 Separate the 23 low-order binary bits from the converted address, 1111111.00001000.00000101 Convert these bits to hexadecimal: 7F:08:05 Because the first 24bits of a multicast MAC address are 01.00.5E, The resulting multicast MAC address is then 01:00:5E:7F:08:05.


#### Q6. Which notation is used to refer to the forwarding state in PIM shared trees?

- [x] **(*,G)** *(Correct)*
- [ ] (S,G)
- [ ] (*,S)
- [ ] (G,S)

> **Explanation:** In a shared tree uses a rendezvous point (RP) as the tree root instead of the multicast source. Multicast traffic is forwarded down the shared tree to the group address (G). For this reason the forwarding state is referred to as (*,G).


#### Q7. Which statement about IGMPv3 is true?

- [ ] It sends IGMP query messages with a TTL value of 1 addressed to the all-host group (224.0.0.1).
- [ ] It rejects any group-specific query message that is sent from the hosts that want to join a multicast group.
- [x] **It enables a multicast receiver to signal to the first hop router the multicast sources from which it expects to receive traffic.** *(Correct)*
- [ ] It does not accept a leave group message from the hosts that have already joined the multicast group.

> **Explanation:** IGMPv3 is an extension of IGMPv2 with added support for multicast source filtering done through the use of a new message type called Version 3 membership report. It supports applications that explicitly signal sources that want to receive multicast traffic by using the membership report in the Include or Exclude mode.


#### Q8. Which well-know multicast group is joined by all PIM-enabled routers to receive RP mappings?

- [ ] 224.0.0.2
- [ ] 224.0.0.13
- [x] **224.0.1.40** *(Correct)*
- [ ] 224.0.1.39

> **Explanation:** RP mapping agents advertise the RP mappings to the well-known multicast group address, 224.0.1.40 (Cisco-RP-Discovery). Advertisements are sent every 60 seconds by default, or when changes are detected. All PIM-enabled routers join 224.0.1.40 and store the RP mappings in cache.


#### Q9. An administrator has configured and enabled multicast together with PIM sparse mode on all VLANs on the network. Which feature helps to reduce multicast traffic being broadcast on the access layer switches?

- [ ] source registration
- [ ] PIM Pruning
- [x] **IGMP snooping** *(Correct)*
- [ ] SPT switchover

> **Explanation:** IGMP snooping stops multicast traffic from being broadcast on the access layer switches by examining IGMP joins that are sent by receivers and maintaining a table of interfaces to IGMP joins.


#### Q10. Which two IGMPv3 modes are used to signal membership to a multicast host group? (Choose two.)

- [ ] preclude
- [ ] join
- [x] **include** *(Correct)*
- [ ] rendezvous
- [x] **exclude** *(Correct)*
- [ ] leave

> **Explanation:** The two IGMP modes that are used to signal membership are Include mode (the receiver announces membership to a multicast group and provides a include list) and Exclude mode (receiver announces membership to multicast group and provides exclude list).


#### Q11. Which statement describes a characteristic of IP multicast routing?

- [ ] PIM hello messages are sent every 60 seconds by default out each PIM enabled interface.
- [x] **PIM dense mode flood and prune behavior repeats every three minutes.** *(Correct)*
- [ ] PIM sparse mode builds the multicast tree through flooding of traffic out every interface.
- [ ] PIM sparse mode and PIM dense mode require an RP on the network.

> **Explanation:** PIM dense mode is used in a multicast group that is densely populated across the network. PIM dense mode (PIM-DM) prunes expire after three minutes. This means that the flood and prune behavior of PIM dense mode repeats every three minutes and should be taken into account when designing a network for PIM-DM. A rendezvous point (RP) is required only in networks running Protocol Independent Multicast sparse mode (PIM-SM).


#### Q12. To which multicast group does a candidate RP send announcement messages to advertise its willingness to be an RP?

- [ ] 224.0.0.13
- [ ] 224.0.1.40
- [x] **224.0.1.39** *(Correct)*
- [ ] 224.0.0.2

> **Explanation:** A C-RP advertises its willingness to be an RP every 60 seconds via RP announcement messages to the reserved well-known multicast group 224.0.1.39 (Cisco-RP-Announce). RP mapping agents join group 224.0.1.39 to receive the RP announcements.


#### Q13. Which two statements about Protocol Independent Multicast (PIM) are true? (Choose two.)

- [x] **Three of the forwarding modes for PIM are PIM dense mode (PIM-DM), PIM sparse mode (PIM-SM), and PIM sparse-dense mode.** *(Correct)*
- [x] **PIM is a multicast routing protocol that makes packet-forwarding decisions independent of the unicast IP routing protocol that is running in the network.** *(Correct)*
- [ ] PIM should be configured on the device that hosts the source of the muticast traffic.
- [ ] PIM sparse mode is most useful when there are few senders, many receivers, and the volume of multicast traffic is high.
- [ ] PIM should be configured only on the first and the last hop routers in the multicast tree.
- [ ] PIM does not require an IGP protocol to be configured in the network.

> **Explanation:** PIM is a multicast routing protocol that routes multicast traffic between network segments by creating distribution trees. It makes packet-forwarding decisions independent of the unicast IP routing protocol that is running in the network. There are five operating PIM modes:

PIM dense mode (PIM-DM)

PIM sparse mode (PIM-SM)

PIM sparse dense Mode

PIM source specific multicast (PIM-SSM)

PIM bidirectional mode (Bidir-PIM)


#### Q14. Which two statements describe IGMP? (Choose two.)

- [ ] IGMPv2 supports multicast source filtering.
- [ ] IGMPv1 only supports queries sent to a predefined group.
- [x] **IGMPv3 provides support for SSM.** *(Correct)*
- [ ] An IGMPv2 router will only allow IGMPv2 hosts to execute a join request.
- [x] **Multicast flooding on a LAN segment can be mitigated by using IGMP snooping.** *(Correct)*

> **Explanation:** IGMPv3 is used to provide source filtering for Source Specific Multicast (SSM). IGMP snooping can be used to mitigate multicast flooding and optimize the forwarding of multicast traffic to interested receivers.


#### Q15. Which nonproprietary mechanism does PIM use to discover and announce RP set information for each group prefix for all the routers in a PIM domain?

- [ ] Static RP
- [x] **BSR** *(Correct)*
- [ ] RPF
- [ ] Auto-RP

> **Explanation:** The bootstrap router (BSR) mechanism is used by PIM to discover and announce RP set information for each group prefix for all the routers in a PIM domain. This mechanism provides a fault-tolerant, automated RP discovery and distribution mechanism.


#### Q16. What happens when an edge router using IntServ QoS determines that the data pathway cannot support the level of QoS requested?

- [ ] Data is forwarded along the pathway using IntServ but not provided preferential treatment.
- [ ] Data is forwarded along the pathway using DiffServ.
- [ ] Data is forwarded along the pathway using a best-effort approach.
- [x] **Data is not forwarded along the pathway.** *(Correct)*

> **Explanation:** When the IntServ QoS model is being used, if network devices along a data path can reserve the required bandwidth, the originating application can begin transmitting. If the requested resource reservation cannot be allocated along the path, the originating application does not send any data.


#### Q17. Question as presented: Match the state with its marking in a DSCP two token bucket mechanism environment. (Not all options apply.)

![Exam 5 Q17 Exhibit](ccnp_encor_v8_checkpoint_images/exam05_01_2020-12-30_104255.jpg)


#### Q18. What two fields are available in IPv4 and IPv6 headers to mark packets for QoS? (Choose two.)

- [x] **Traffic Class** *(Correct)*
- [ ] Class of Service
- [x] **Type of Service** *(Correct)*
- [ ] Priority
- [ ] VLAN ID

> **Explanation:** IPv4 uses an 8-bit Type of Service field to mark packets at Layer 3 and IPv6 uses an 8-bit Traffic Class field to mark packets at Layer 3. The fields are used by receiving devices to forward the packets based on the appropriate assigned QoS policy.


#### Q19. A network administrator has defined the trust boundary of a network. What is the function of trusted endpoints deployed across the network?

- [ ] Trusted endpoints are devices designed to provide network security features.
- [ ] Trusted endpoints provide monitoring and logging solutions.
- [x] **Trusted endpoints have the ability to mark application traffic.** *(Correct)*
- [ ] Trusted endpoints provide the ability to drop previously marked traffic during congestions.

> **Explanation:** Trusted endpoints are devices that have the capability to mark application traffic at Layer 2 or Layer 3. Trusted endpoints include the following: IP phones Wireless access points Videoconferencing gateways and systems IP conferencing stations and more


#### Q20. Which is a QoS model that a network engineer would implement to ensure a source to destination quality of service standard for a specified data flow?

- [ ] best effort
- [ ] low latency queuing
- [ ] differentiated services
- [ ] class-based weighted fair queuing
- [x] **integrated services** *(Correct)*

> **Explanation:** Best effort is the default packet forwarding design and provides no QoS. The differentiated services model enforces and applies QoS mechanisms on a hop-by-hop basis, not source to destination. Class-based weighted fair queuing and low latency queuing are queuing algorithms.


#### Q21. What would be the Tc value in ms for a 1 Gbps interface configured with a policer defined with a CIR of 150 Mbps and a Bc of 12 Mb?

- [ ] 10,000 ms
- [ ] 1000 ms
- [x] **100 ms** *(Correct)*
- [ ] 10 ms

> **Explanation:** The Tc value is calculated by using the formula Bc (bits)/ CIR (bps) X 1000 TC = (15 Mb/150 Mbps) X 1000 Tc = (15,000,000 bits/150,000,000 pbs) X 1000 Tc = 100 ms


#### Q22. What statement describes the Class of Service field?

- [x] **It is a Layer 2 field.** *(Correct)*
- [ ] It is a field that is 6 bits long.
- [ ] It is a field that is 8 bits long.
- [ ] It is a Layer 1 field.

> **Explanation:** The Class of Service is a 3-bit, Layer 2 field that is used as part of quality of service (QOS) between switches. The CoS is also one of the values used for classification and marking of traffic.


#### Q23. Which protocol operates at Layer 3 and is used for marking packets?

- [ ] CoS
- [ ] IntServ
- [x] **DSCP** *(Correct)*
- [ ] QoE

> **Explanation:** The differentiated services code point (DSCP) protocol is used to mark a 6-bit field within the DiffServ field that allows for classification of up to 64 values used for QoS.


#### Q24. What is the recommended maximum one-way latency when implementing video over IP for real-time video applications?

- [ ] Latency is not a factor for smooth video over IP implementation.
- [ ] Latency should be defined for voice traffic only (not for video).
- [x] **The recommended maximum one-way latency should not be more than 150 ms.** *(Correct)*
- [ ] When mixed video and voice packets are included in the video stream, the latency should be 300 ms.

> **Explanation:** Because voice traffic is very sensitive to delay and jitter, to avoid packet drops care must taken to be ensure a maximum one-way latency of not more then 150ms.


#### Q25. Which two procedures should be implemented when deploying VoIP in a campus network? (Choose two.)

- [ ] voice and data traffic in the same VLAN and mark the traffic for high priority treatment
- [ ] a traffic shaping QoS policy to guarantee minimum delay for the voice traffic
- [x] **packet marking for voice traffic with a 802.1p CoS value of 5** *(Correct)*
- [ ] priority queuing with voice traffic given the high-priority queue
- [x] **a voice class low-latency queuing (LLQ) QoS policy** *(Correct)*

> **Explanation:** Because voice traffic is very sensitive to latency and jitter, it would be better to keep it on a separate vlan and prioritize the traffic using QoS mechanisms. Such actions will ensure that the voice traffic has a dedicated bandwidth that is sufficient to meet its needs and the traffic is marked as priority over any other traffic.


#### Q26. Which statement is true about the Single-Rate Two-Color Markers algorithm?

- [ ] It uses a two bucket algorithm and traffic can be classified as conforming to, exceeding, or violating the CIR.
- [x] **It uses a single token bucket algorithm and traffic can be marked or dropped in both states (conforming to or exceeding the CIR).** *(Correct)*
- [ ] It uses a two bucket algorithm that causes fewer TCP transmissions and is more efficient for bandwidth utilization.
- [ ] It uses a single bucket algorithm and uses three colors or states to classify the traffic.

> **Explanation:** The Single-Rate Two-Color Markers use a single token algorithm while the Single-Rate Three-Color markers use the two token bucket algorithm.


#### Q27. Question as presented: Match the queuing algorithm with its description. (Not all options apply.)

![Exam 5 Exhibit](ccnp_encor_v8_checkpoint_images/exam05_02_2025-03-31_095359.jpg)

| This enables the creation of 256 queues, serving up to 256 traffic classes. Each queue is based on the bandwidth assigned to that class. | CBWFQ |
| --- | --- |
| This algorithm services all queues in sequence with only one packet being serviced in each queue at any given time. | Round Robin |
| This algorithm uses a set of 4 queues (high, medium, normal and low) and are served in strict priority order. | PQ |
| This can serve up to 256 classes of traffic and is combined with priority queueing to meet the requirements of real time traffic. | LLQ |
| This algorithm automatically divides the interface bandwidth by the number of flows (weighted by IP precedence) to allocate bandwidth fairly among all flows. | WFQ |


#### Q28. What is the value of the DSCP marker for video traffic on a WLAN?

- [x] **AF41** *(Correct)*
- [ ] O
- [ ] AF11
- [ ] EF

> **Explanation:** The traffic types and their associated DSCP values in a WLAN are as follows: Voice-EF Video-AF41 Best Effort-O Background-AF11


#### Q29. Which statement describes NBAR2?

- [ ] NBAR2 can identify a variety of protocols and applications by using up to Layer 6 data.
- [ ] NBAR2 supports only scavenger traffic.
- [x] **NBAR2 uses MQC to match traffic to specific protocols.** *(Correct)*
- [ ] NBAR2 does not require monthly protocol packs to identify new and emerging applications.

> **Explanation:** NBAR2 is a deep packet inspection engine that uses Layer 3 through 7 data to identify a variety of protocols. it can operate in either Protocol discovery mode or Modular QoS CLI (MQC) mode.


#### Q30. Match QoS techniques with the description. (Not all options are used.)

![Exam 5 Q30 Exhibit](ccnp_encor_v8_checkpoint_images/exam05_03_2020-12-30_210831.jpg)


#### Q31. Match the parameter with the correct description. (Not all options apply.)

![Exam 5 Q31 Exhibit](ccnp_encor_v8_checkpoint_images/exam05_04_2020-12-30_211211.jpg)


#### Q32. Match the operation to the appropriate QoS model.

![Exam 5 Q32 Exhibit](ccnp_encor_v8_checkpoint_images/exam05_05_2020-12-30_211445.jpg)

---

## Exam 6: Modules 15–16 | Checkpoint Exam: IP Services and VPNs

*Source: [https://itexamanswers.net/chapters-15-16-ip-services-and-vpns-exam-answers.html](https://itexamanswers.net/chapters-15-16-ip-services-and-vpns-exam-answers.html)*

#### Q1. Refer to the exhibit. Based on the output that is shown, what type of NAT has been implemented?

![Exam 6 Q1 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_01_i278362v1n2_212297v2.jpg)

- [ ] dynamic NAT with a pool of two public IP addresses
- [ ] static NAT with a NAT pool
- [x] **PAT using an external interface** *(Correct)*
- [ ] static NAT with one entry

> **Explanation:** The output shows that there are two inside global addresses that are the same but that have different port numbers. The only time port numbers are displayed is when PAT is being used. The same output would be indicative of PAT that uses an address pool. PAT with an address pool is appropriate when more than 4,000 simultaneous translations are needed by the company.


#### Q2. Match the steps with the actions that are involved when an internal host with IP address 192.168.10.10 attempts to send a packet to an external server at the IP address 209.165.200.254 across a router R1 that is running dynamic NAT. (Not all options are used.)

![Exam 6 Q2 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_02_2021-02-15_211148.jpg)

| step 1 | The host sends packets that request a connection to the server at the address 209.165.200.254. |
| --- | --- |
| step 2 | R1 checks the NAT configuration to determine if this packet should be translated. |
| step 3 | If there is no translation entry for this IP address, R1 determines that the source address 192.168.10.10 must be translated. |
| step 4 | R1 selects an available global address from the dynamic address pool. |
| step 5 | R1 replaces the address 192.168.10.10 with a translated inside global address. |

> **Explanation:** The translation of the IP addresses from 209.65.200.254 to 192.168.10.10 will take place when the reply comes back from the server.


#### Q3. Refer to the exhibit. What has to be done in order to complete the static NAT configuration on R1?

![Exam 6 Q3 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_03_i212257v1n1_212257.jpg)

- [ ] R1 should be configured with the command ip nat inside source static 209.165.200.200 192.168.11.11 .
- [x] **Interface S0/0/0 should be configured with the command ip nat outside .** *(Correct)*
- [ ] Interface Fa0/0 should be configured with the command no ip nat inside .
- [ ] R1 should be configured with the command ip nat inside source static 209.165.200.1 192.168.11.11 .

> **Explanation:** In order for NAT translations to work properly, both an inside and outside interface must be configured for NAT translation on the router.


#### Q4. Refer to the exhibit. Given the commands as shown, how many hosts on the internal LAN off R1 can have simultaneous NAT translations on R1?

![Exam 6 Q4 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_04_i215654v5n1_215654.jpg)

- [x] **1** *(Correct)*
- [ ] 255
- [ ] 244
- [ ] 10

> **Explanation:** The NAT configuration on R1 is static NAT which translates a single inside IP address, 192.168.0.10 into a single public IP address, 209.165.200.255. If more hosts need translation, then a NAT pool of inside global address or overloading should be configured.


#### Q5. What is a potential disadvantage when implementing HSRP as compared to GLBP?

- [x] **HSRP does not provide load balancing with multiple active routers.** *(Correct)*
- [ ] HSRP does not function in a multivendor environment.
- [ ] HSRP does not have the capability to support IPv6 addresses.
- [ ] HSRP provides default gateway failover only when the active router fails.

> **Explanation:** HSRP is a first-hop redundancy protocol that can utilize a group of routers, where a single router is acting as the default gateway and all other HSRP routers will maintain a backup status. GLBP supports load balancing, where multiple active routers can share the traffic load at a single time. Both HSRP and GLBP are Cisco proprietary. HSRP provides default gateway failover when pre-set conditions are met or when the active router fails, and HSRP can support IPv6 addressing.


#### Q6. What are three advantages of using private IP addresses and NAT? (Choose three.)

- [ ] creates multiple public IP addresses
- [ ] reduces CPU usage on customer routers
- [x] **hides private LAN addressing from outside devices that are connected to the Internet** *(Correct)*
- [ ] improves the performance of the router that is connected to the Internet
- [x] **conserves registered public IP addresses** *(Correct)*
- [x] **permits LAN expansion without additional public IP addresses** *(Correct)*

> **Explanation:** Private IP addresses are designed to be exclusively used for internal networks and they cannot be used on the Internet. Thus they are not visible directly from the Internet and they can be used freely by network administrators for internal networks. In order for the internal hosts to access the Internet, NAT is used to translate between private and public IP addresses. NAT takes an internal private IP address and translates it to a global public IP address before the packet is forwarded.


#### Q7. A network engineer wants to synchronize the time of a router with an NTP server at the IPv4 address 209.165.200.225. The exit interface of the router is configured with an IPv4 address of 192.168.212.11. Which global configuration command should be used to configure the NTP server as the time source for this router?

- [ ] ntp peer 209.165.200.225
- [ ] ntp peer 192.168.212.11
- [ ] ntp server 192.168.212.11
- [x] **ntp server 209.165.200.225** *(Correct)*

> **Explanation:** The global configuration command ntp server server ip-address will set the server at that address as the time source for the router. The ntp peer command which enables a router to both update the time of another similarly configured router, and also synchronize with that router if necessary, is not appropriate in this case.


#### Q8. Which router command is required to configure VRRP to support IPv6?

- [ ] standby 1 ipv6 FE80::1:1
- [x] **fhrp version vrrp v3** *(Correct)*
- [ ] standby 6 ipv6 autoconfig
- [ ] vrrp 22 address-family ipv6

> **Explanation:** VRRPv3 supports IPv4 and IPv6 and is configured globally using the fhrp version vrrp v3 command before the vrrp instance-id address-family ipv6 interface configuration command is applied. standby 6 ipv6 autoconfig and standby 1 ipv6 FE80::1:1 are HSRP commands.


#### Q9. A networking engineer is configuring an NTP client to have access to multiple NTP servers but wants one server to have priority over the others. Which command will achieve this?

- [ ] ntp server 2001:DB8:0:0:800:200C:417A version 4h
- [ ] ntp max-associations 1
- [x] **ntp server 203.0.113.1 prefer** *(Correct)*
- [ ] ntp master 1

> **Explanation:** The ntp server 2001:DB8:0:0:800:200C:417A version 4 command configures the NTP client to synchronize with the NTP server at the specified IPv6 address but does not give it priority over other available servers. The command ntp max-associations number sets the maximum number of NTP peer-and-client associations that the router will serve. The command ntp master 1 sets the router to be a stratum level 1 NTP server.


#### Q10. What is a feature or purpose of NTP peers?

- [ ] NTP peers are NTP clients that share a common NTP server.
- [ ] An NTP client that loses connection with an NTP server can synchronize the time with an NTP peer.
- [x] **NTP peers query each other to synchronize their clocks.** *(Correct)*
- [ ] An NTP peer that loses connection with another NTP peer loses all NTP synchronization.

> **Explanation:** An NTP peer that is configured with an authoritative time source treats its peer as an equal and adjusts its clock to synchronize with that peer.


#### Q11. Which two NTP details are displayed by issuing the show ntp associations command on a switch configured to use NTP? (Choose two.)

- [ ] reference time
- [x] **NTP server IP address** *(Correct)*
- [x] **reference clock IP address** *(Correct)*
- [ ] "Clock is synchronized" statement
- [ ] NTP uptime

> **Explanation:** NTP uptime, "Clock is synchronized" statement, and the reference time are displayed by the show ntp status command.


#### Q12. Refer to the exhibit. A network administrator has configured R2 for PAT. Why is the configuration incorrect?

![Exam 6 Q12 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_05_i215210v1n1_215210.jpg)

- [ ] The overload keyword should not have been applied.
- [ ] The ACL does not define the list of addresses to be translated.
- [ ] The static NAT entry is missing.
- [x] **NAT-POOL2 is bound to the wrong ACL.** *(Correct)*

> **Explanation:** In the exhibit, NAT-POOL 2 is bound to ACL 100, but it should be bound to the configured ACL 1. This will cause PAT to fail. 100, but it should be bound to the configured ACL 1. This will cause PAT to fail.


#### Q13. Refer to the exhibit. NAT is configured on RT1 and RT2. The PC is sending a request to the web server. What IPv4 address is the source IP address in the packet between RT2 and the web server?

![Exam 6 Q13 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_06_i246206v1n1_215826.jpg)

- [ ] 192.0.2.2
- [ ] 172.16.1.10
- [ ] 172.16.1.254
- [x] **209.165.200.245** *(Correct)*
- [ ] 203.0.113.10
- [ ] 192.168.1.5

> **Explanation:** Because the packet is between RT2 and the web server, the source IP address is the inside global address of PC, 209.165.200.245.


#### Q14. A network administrator would like to ensure that router R1 is always elected the active router for an HSRP group. Which set of commands would ensure the required results?

R1(config-if)# ip address 192.168.1.100 255.255.255.0 R1(config-if)# standby 1 ip 192.168.1.1 R1(config-if)# standby 1 priority 150 R1(config-if)# no shutdown

R1(config-if)# ip address 192.168.1.250 255.255.255.0 R1(config-if)# standby 1 ip 192.168.1.1 R1(config-if)# no shutdown

R1(config-if)# ip address 192.168.1.100 255.255.255.0 R1(config-if)# standby 1 ip 192.168.1.1 R1(config-if)# standby 1 priority 1 R1(config-if)# no shutdown

R1(config-if)# ip address 192.168.1.100 255.255.255.0 R1(config-if)# standby 1 ip 192.168.1.1 R1(config-if)# standby 1 priority 255 R1(config-if)# standby 1 preempt R1(config-if)# no shutdown

> **Explanation:** In order to configure HSRP, the standby command is used. The IP address given with the standby command is the virtual IP address used by hosts as a default gateway. A priority number of 255 is the highest that can be assigned and should be configured on the router that is to be the active router.


#### Q15. Refer to the exhibit. What two statements describe the NTP status of the router? (Choose two.)

![Exam 6 Q15 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_07_i279211v1n1_ntp-assoc3.jpg)

- [ ] The router is serving as an authoritative time source.
- [ ] The software clock for the router must be configured with the set clock command so that NTP will function properly.
- [x] **The router is attached to a stratum 2 device.** *(Correct)*
- [ ] The router is serving as a time source for the device at 192.168.1.1.
- [x] **The IP address of the time source for the router is 192.168.1.1.** *(Correct)*

> **Explanation:** The show ntp status command displays information about how NTP is operating on the device. The output shows that the router clock is synchronized with the NTP server with the address of 192.168.1.1. NTP is hierarchical. The router is a stratum 3 device, therefore it's time source is a stratum 2 device. Authoritative time sources in the NTP system are located at stratum 0.


#### Q16. Refer to the exhibit. A network administrator has just configured address translation and is verifying the configuration. What three things can the administrator verify? (Choose three.)

![Exam 6 Q16 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_08_i215839v1n1_NAT.jpg)

- [x] **A standard access list numbered 1 was used as part of the configuration process.** *(Correct)*
- [x] **Two types of NAT are enabled.** *(Correct)*
- [ ] One port on the router is not participating in the address translation.
- [x] **Address translation is working.** *(Correct)*
- [ ] Three addresses from the NAT pool are being used by hosts.
- [ ] The name of the NAT pool is refCount.

> **Explanation:** The show ip nat statistics , show ip nat translations , and debug ip nat commands are useful in determining if NAT is working and and also useful in troubleshooting problems that are associated with NAT. NAT is working, as shown by the hits and misses count. Because there are four misses, a problem might be evident. The standard access list numbered 1 is being used and the translation pool is named NAT as evidenced by the last line of the output. Both static NAT and NAT overload are used as seen in the Total translations line.


#### Q17. Refer to the exhibit. What statement is true about the output of the show standby command?

![Exam 6 Q17 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_09_i284502v1n1_i178241n1v1.jpg)

- [x] **The router is currently forwarding packets.** *(Correct)*
- [ ] This router is tracking two properly operating interfaces.
- [ ] The current priority of this router is 120.
- [ ] This router is in the HSRP down state because its tracked interfaces are down.

> **Explanation:** The output shows that the active router is local and indicates that this router is the active router and is currently forwarding packets.


#### Q18. Match the step number to the sequence of stages that occur during the HSRP failover process. (Not all options are used.)

![Exam 6 Q18 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_10_2020-12-30_221902.jpg)

> **Explanation:** Hot Standby Router Protocol (HSRP) is a Cisco-proprietary protocol that is designed to allow for transparent failover of a first-hop IPv4 device.


#### Q19. Refer to the exhibit. An organization has two remote sites which are connected by a GRE tunnel through an ISP cloud network. The organization has two routers (CPE1 and CPE2) at each of the remote sites which connect to the ISP routers, SP1 and SP2. Which two nodes are the GRE tunnel endpoints to connect the two remote sites? (Choose two.)

![Exam 6 Q19 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_11_i266304v4n1_266304.jpg)

- [ ] Host A
- [x] **CPE1** *(Correct)*
- [ ] SP1
- [ ] SP2
- [x] **CPE2** *(Correct)*
- [ ] Host B

> **Explanation:** The GRE tunnel is a private tunnel set up by the organization to connect the two remote sites across the ISP network. The organization would need to configure the two routers at the remote sites, CPE1 and CPE2, to the tunnel endpoints of the tunnel.


#### Q20. Which protocol creates a virtual point-to-point connection to tunnel unencrypted traffic between Cisco routers from a variety of protocols?

- [x] **GRE** *(Correct)*
- [ ] IKE
- [ ] OSPF
- [ ] IPsec

> **Explanation:** Generic Routing Encapsulation (GRE) is a tunneling protocol developed by Cisco that encapsulates multiprotocol traffic between remote Cisco routers. GRE does not encrypt data. OSPF is a open source routing protocol. IPsec is a suite of protocols that allow for the exchange of information that can be encrypted and verified. Internet Key Exchange (IKE) is a key management standard used with IPsec.


#### Q21. How many bytes of overhead are added to each IP packet while it is transported through a GRE tunnel?

- [ ] 8
- [ ] 32
- [ ] 16
- [x] **24** *(Correct)*

> **Explanation:** A packet that is sent over a GRE tunnel is encapsulated with a GRE header and the tunneling IP header, which combined add an additional 24 bytes to the original packet.


#### Q22. Refer to the exhibit. Which IP address is configured on the physical interface of the CORP router?

![Exam 6 Q22 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_12_i221355v1n1_Q4.jpg)

- [ ] 10.1.1.2
- [ ] 209.165.202.134
- [x] **209.165.202.133** *(Correct)*
- [ ] 10.1.1.1

> **Explanation:** The tunnel source and tunnel destination addresses reference the IP addresses of the physical interfaces on the local and remote routers respectively.


#### Q23. What is an IPsec protocol that provides data confidentiality and authentication for IP packets?

- [ ] IKE
- [ ] RSA
- [x] **ESP** *(Correct)*
- [ ] AH

> **Explanation:** AH (Authentication Header) does not provide confidentiality for IP packets but rather provides data authentication and integrity.ESP ( Encapsulating Security Payload) does provide confidentiality and authentication by encrypting the IP packet. RSA is a cryptosystem used in IKE (Internet Key Exchange) .


#### Q24. What two encryption algorithms are used in IPsec VPNs? (Choose two.)

- [ ] PSK
- [x] **3DES** *(Correct)*
- [ ] IKE
- [ ] DH
- [x] **AES** *(Correct)*

> **Explanation:** Advanced Encryption Algorithm (AES) and Triple DES (3DES) are encryption algorithms used for IPsec. DIffie-Hellman (DH), Pre-shared Keys (PSK), and Internet Key Exchange (IKE) are all encryption key mechanisms.


#### Q25. Which two identification methods are used by LISP instead of traditional IP addresses? (Choose two.)

- [ ] xTR
- [x] **RLOCs** *(Correct)*
- [ ] MRs
- [ ] PxTRs
- [x] **EIDs** *(Correct)*

> **Explanation:** As part of the routing architecture, LISP separates IP addresses into endpoint identifiers (EIDs) and routing locators (RLOCs) so that endpoints can roam from site to site and only the RLOC changes. The EID stays the same.


#### Q26. Which LISP header is used to provide a secure boundary between multiple organizations?

- [ ] outer LISP UDP header
- [ ] outer LISP IP header
- [x] **Instance ID** *(Correct)*
- [ ] RLOC

> **Explanation:** The 24-bit Instance ID field is a value used to provide device- and path-level network virtualization to prevent IP address duplication within a LISP site or provide a secure boundary between multiple organizations.


#### Q27. How is routing handled within a LISP site?

- [ ] through the use of virtual tunnels
- [ ] through the use of virtual controllers
- [x] **through the use of an interior routing protocol** *(Correct)*
- [ ] through the use of RLOCs

> **Explanation:** With any one particular LISP site, the process of routing packets between devices at that site is handled by any interior routing protocol such as RIP, OSPF, or EIGRP.


#### Q28. What is the purpose of a VNI when a company is using VXLANs?

- [ ] to map Layer 2 to Layer 3 packets
- [ ] to facilitate the discovery of underlay Layer 3 networks
- [x] **to uniquely identify overlay networks** *(Correct)*
- [ ] to create a database of EID-to-RLOC mappings

> **Explanation:** A 24-bit VXLAN network identifier (VNI) allows up to 16 million VXLAN segments, also known as overlay networks, to coexist within the same infrastructure.


#### Q29. What is the purpose of VTEPs when using VXLANs?

- [ ] propagate map replies to end devices
- [x] **originate or terminate tunnels** *(Correct)*
- [ ] identify virtual segments within an organization
- [ ] provide replies to internal devices when an external device is cloud-based

> **Explanation:** Virtual tunnel endpoints (VTEPs) originate or terminate VXLAN tunnels and map Layer 2 and Layer 3 packets to the VNI to be used in the overlay network.


#### Q30. What are three characteristics of the generic routing encapsulation (GRE) protocol? (Choose three.)

- [ ] Developed by the IETF, GRE is a secure tunneling protocol that was designed for Cisco routers.
- [x] **By default, GRE does not include any flow control mechanisms.** *(Correct)*
- [ ] GRE provides encapsulation for a single protocol type that is traveling through the VPN.
- [x] **GRE tunnels support multicast traffic.** *(Correct)*
- [ ] GRE uses AES for encryption unless otherwise specified.
- [x] **GRE creates additional overhead for packets that are traveling through the VPN.** *(Correct)*

> **Explanation:** GRE was developed by Cisco and encapsulates a wide variety of protocol packet types inside IP tunnels. GRE is stateless and does not include any flow control mechanisms by default. GRE is defined in an IETF standard. GRE does not include any strong security mechanisms to protect the traffic that crosses the site-to-site VPN. GRE supports routing protocols by using multicast traffic as a carrier protocol. GRE headers and the tunneling IP header create additional overhead for tunneled packets. GRE provides encapsulation for multiple protocol types inside an IP tunnel.


#### Q31. By the use of sequence numbers, which function of the IPsec security services prevents spoofing by verifying that each packet is non-duplicated and unique?

- [x] **anti-replay protection** *(Correct)*
- [ ] confidentiality
- [ ] authentication
- [ ] data integrity

> **Explanation:** Anti-replay protection is the ability to detect and reject replayed packets. By comparing sequence numbers, it helps prevent spoofing by verifying that each packet is unique and not duplicated. Authentication verifies the identity of the source of the data that is sent. Confidentiality is the process of taking all the data that one computer is sending to another and encoding it into a form that only the other computer will be able to decode. Data integrity is achieved by IPsec because the receiver can verify that the data was transmitted through the Internet without being changed or altered in any way.


#### Q32. Match the LISP term to the definition. (Not all options are used.)

![Exam 6 Q32 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_13_2020-12-30_222347.jpg)


#### Q33. What is the purpose of a proxy ETR used with LISP?

- [x] **to communicate with a non-LISP site** *(Correct)*
- [ ] to send map request packets to the MR on behalf of an ETR
- [ ] to perform a DNS lookup for any EID within an LISP site
- [ ] to register any EID addresses that are not within the mapping database

> **Explanation:** A proxy egress tunnel router (PETR) is a router that connects to a non-LISP site such as to the Internet or a data center when a LISP site needs to communicate to a non-LISP site.


#### Q34. Which algorithm is considered insecure for use in IPsec encryption?

- [ ] AES
- [x] **3DES** *(Correct)*
- [ ] SHA-1
- [ ] RSA

> **Explanation:** Both DES and 3DES are considered to be too insecure to be used in IPsec encryption. AES is the recommended encryption algorithm. SHA-1 is a hashing algorithm and RSA is used during the initial key exchange.


#### Q35. Refer to the exhibit. What algorithm is being used to provide public key exchange?

![Exam 6 Q35 Exhibit](ccnp_encor_v8_checkpoint_images/exam06_14_i272205v1n1_item.jpg)

- [ ] SHA
- [ ] RSA
- [x] **Diffie-Hellman** *(Correct)*
- [ ] AES

> **Explanation:** The IPsec framework uses various protocols and algorithms to provide data confidentiality, data integrity, authentication, and secure key exchange. DH (Diffie-Hellman) is an algorithm used for key exchange. DH is a public key exchange method and allows two IPsec peers to establish a shared secret key over an insecure channel.


#### Q36. What is the first step in establishing an IPsec VPN?

- [ ] creation of a secure tunnel to negotiate a security association policy
- [x] **detection of interesting traffic** *(Correct)*
- [ ] negotiation of ISAKMP policies
- [ ] creation of an IPsec tunnel between two IPsec peers

> **Explanation:** Before an IPsec tunnel can be configured, interesting traffic must be detected. Interesting traffic is defined by an access list permit statement. Once interesting traffic is detected, by matching the access list, IKE phase 1 negotiations can begin that will establish the tunnel.

---

## Exam 7: Modules 17–19 | Checkpoint Exam: Wireless Essentials

*Source: [https://itexamanswers.net/chapters-17-19-wireless-essentials-exam-answers.html](https://itexamanswers.net/chapters-17-19-wireless-essentials-exam-answers.html)*

- The power level of interest is one tenth of the reference value.
- The power level of interest is half the reference value.
- The power level of interest is ten times the reference value.
- The value of the two power levels is the same.
- The power level of interest is double the reference value.

> **Explanation:** According to the dB laws: Law of 0: If two power levels are the same, one is 0 dB greater than the other. Law of 3s: A value of 3 dB means that the power value of interest is double the reference value. A value of -3 dB means that the power value of interest is half the reference value. Law of 10s: A value of 10 dB means that the power level of interest is 10 times the reference value. A value of -10 dB means that the power level of interest is 1/10th of the reference value.

#### Q2. While reviewing wireless survey reports, an intern asks a wireless engineer about the term noise floor. What is the definition of noise floor?

- [ ] Noise floor is the decreasing of the signal amplitude as it travels through free space.
- [ ] Noise floor is the smallest signal strength of the recorded noise received by a receiver.
- [x] **Noise floor is the average signal strength of the noise being received by a receiver.** *(Correct)*
- [ ] Noise floor is the maximum signal strength of the recorded noise received by a receiver.

> **Explanation:** Noise is any other signal that is received on the same frequency as a signal of interest and noise floor is the average signal strength of that received noise.


#### Q3. Refer to the exhibit. It displays the sources of A, B, and C and the corresponding absolute power of each. In comparing source A and B , how much greater is the signal strength of source B than the signal strength of source A?

![Exam 7 Q3 Exhibit](ccnp_encor_v8_checkpoint_images/exam07_01_2021-01-04_153322.jpg)

- [x] **3 dB** *(Correct)*
- [ ] 0 dB
- [ ] 5 dB
- [ ] 10 dB
- [ ] 2 dB

> **Explanation:** Source B is double the value of source A. Each time you double a value, simply add 3 dB. Because 10 mW is double 5 mW, source B is 3 dB greater than the strength of source A.


#### Q4. What is a simple solution to overcome the negative effects of free space path loss?

- [ ] increase the cable length of the antenna
- [ ] decrease the antenna gain
- [x] **increase the transmitter output power** *(Correct)*
- [ ] decrease the transmitter output power

> **Explanation:** Increasing the antenna gain or increasing the transmitter output power can be simple ways to overcome free space path loss.


#### Q5. What technological factor limits the number of unique spatial streams that can be supported by a MIMO device?

- [ ] the number of radios
- [ ] the number of transmitters
- [ ] the number of receivers
- [x] **the processing capacity** *(Correct)*

> **Explanation:** A MIMO device can distribute spatial streams across multiple radio chains and does not have to assign a unique spatial stream to an individual transmitter/receiver. The number of possible spatial streams depends on the processing capacity and the transmitter feature set of the wireless device.


#### Q6. Which wireless technology allows data to be distributed across two or more radio chains in order to increase data throughput while operating on the same channel?

- [ ] narrowband
- [ ] direct sequence spread spectrum
- [x] **spatial multiplexing** *(Correct)*
- [ ] dynamic rate shifting

> **Explanation:** Spatial multiplexing allows faster data throughput by multiplexing or distributing data across two or more radio chains operating on the same channel but separated through spatial diversity.


#### Q7. Which term describes the decrease in signal strength of an RF even though there are no obstacles in the path between a transmitter and a receiver?

- [ ] transmit beamforming
- [x] **free space path loss** *(Correct)*
- [ ] link budget
- [ ] spatial multiplexing

> **Explanation:** Whenever an RF signal is transmitted from an antenna, the signal amplitude decreases as it travels through free space. Even if there are no obstacles in the path between the transmitter and receiver, the signal strength will weaken. This is known as free space path loss.


#### Q8. How does the 802.11ax amendment (Wi-Fi 6) differ from any other 802.11 wireless standard created before it?

- [ ] Wi-Fi 6 can utilize channel widths of 20, 40, 80, or 160 MHz.
- [ ] Wi-Fi 6 can support data rates in excess of 150 Mbps per spatial stream.
- [x] **Wi-Fi 6 can allow multiple devices simultaneous access to the wireless medium.** *(Correct)*
- [ ] Wi-Fi 6 can support both the 2.4 GHz and 5 GHz band.

> **Explanation:** In comparing 802.11ax (Wi-Fi 6) to previous 802.11 implementations, one of the key differences is that 802.11ax can use OFDMA to allocate air time for transmission by multiple devices simultaneously.


#### Q9. Which IEEE standard operates at wireless frequencies in both the 5 GHz and 2.4 GHz ranges?

- [ ] 802.11a
- [x] **802.11n** *(Correct)*
- [ ] 802.11b
- [ ] 802.11g

> **Explanation:** The 802.11n standard is backwards compatible with both the 802.11a and 802.11b standards and therefore operates at both 5 GHz and 2.4 GHz.


#### Q10. How does a change in frequency or cycles affect the wavelength of a wireless LAN signal?

- [x] **As the number of cycles decreases, the wavelength will increase.** *(Correct)*
- [ ] As the frequency increases, the wavelength will also increase.
- [ ] As the frequency decreases, the wavelength will also decrease.
- [ ] As the cycles of a wave become larger, the wavelength will cover less distance.

> **Explanation:** In measuring an RF signal, there is a correlation between frequency and wavelength. As the frequency increases, the wavelength decreases. When there are fewer cycles per second, the wavelength will cover a greater distance.


#### Q11. An engineer has identified two signals that are 180 degrees out of phase . What can be determined about these two signals?

- [ ] These two RF signals will add together as they are received.
- [ ] These two RF signals were produced at exactly the same time.
- [x] **These two RF signals will tend to cancel each other out as they are received.** *(Correct)*
- [ ] These two RF signals will have matching cycles and identical signals.

> **Explanation:** Signals designated as out of phase do not have matching cycles and are not identical. These signals may cancel each other out as they are received.


#### Q12. Which wireless network topology requires that all of the access points be located within a 100 meter radius of an access switch?

- [ ] centralized wireless network
- [ ] Mobility Express wireless network
- [ ] unified wireless network
- [x] **embedded wireless network** *(Correct)*

> **Explanation:** The embedded wireless network topology employs an embedded WLC within each access layer switch. Each AP would be connected to the access switch via twisted-pair cable and is subject to the 100 meter distance limitation.


#### Q13. What are two benefits of deploying a centralized wireless LAN topology? (Choose two.)

- [ ] decreasing the cable length requirement when utilizing lightweight access points in an embedded wireless network topology
- [x] **convenience of enforcing security policies for all wireless users** *(Correct)*
- [ ] lowering the investment cost when utilizing lightweight access points in a Mobility Express topology
- [x] **maximizing the number of APs that can join a single WLC** *(Correct)*
- [ ] decreasing the RTT between two wireless clients on a single access point

> **Explanation:** A centralized or unified wireless LAN topology utilizes a centralized WLC location that provides easy enforcement of security policies and the ability to maximize the number of APs that can join to it. The centralized topology also supports user mobility because all of the APs associate to the same WLC no matter how many APs the user device associates with while roaming.


#### Q14. What is a difference between autonomous APs that operate in a home environment and controller-based APs that operate in a corporate environment?

- [ ] Autonomous APs do not support PoE.
- [ ] Controller-based APs are known as lightweight APs and require an initial configuration to operate.
- [ ] Autonomous APs incorporate the functions of a router, switch, and AP into one device.​
- [x] **Controller-based APs can be automatically configured and managed by a WLAN controller.** *(Correct)*

> **Explanation:** Autonomous APs are standalone devices that are configured via Cisco CLI or a GUI. Controller-based APs are server-dependent devices that require no initial configuration to operate, because they are automatically configured and managed by a WLAN controller. Most autonomous and controller-based APs support PoE.


#### Q15. Which protocol and port number are used when an AP sends a unicast CAPWAP Discovery Request packet to the IP address of a controller? (Choose two.)

- [ ] 1645
- [x] **UDP** *(Correct)*
- [ ] IP
- [x] **5246** *(Correct)*
- [ ] 1812
- [ ] 43
- [ ] TCP

> **Explanation:** When attempting to discover a WLC, an access point can send a unicast CAPWAP Discovery Request to the IP address of a controller over UDP port 5246 or can send a broadcast over the local subnet.


#### Q16. Which type of topology supports the use of CAPWAP tunnels without the investment of a dedicated wireless LAN controller?

- [ ] embedded wireless network
- [ ] unified wireless network
- [ ] centralized wireless network
- [x] **Mobility Express** *(Correct)*

> **Explanation:** A Mobility Express topology uses a fully functional Cisco AP with software acting as a WLC instead of investing in a dedicated WLC device.


#### Q17. What information is needed by an AP for stateful switchover (SSO) using high availability with a standby WLC?

- [ ] the standby WLC
- [ ] the group name of the SSO pair
- [ ] the IP address of both the primary and standby WLC
- [x] **the active primary WLC** *(Correct)*

> **Explanation:** The AP will have a single CAPWAP tunnel to the active controller. The active unit keeps CAPWAP tunnels, AP states, client states, configurations, and image files all in sync with the hot standby unit. The active controller also synchronizes the state of each associated client that is in the RUN state with the hot standby controller.


#### Q18. Why would an AP that successfully discovers a WLAN controller be denied from joining that WLC?

- [ ] The name of the WLC is different from the pre-configured name on the Cisco lightweight AP.
- [x] **The WLC already has the maximum number of APs joined to it.** *(Correct)*
- [ ] The WLC has a software release downloaded on it that is different from the lightweight AP software.
- [ ] The WLC is configured to be the standby WLC in an SSO group.

> **Explanation:** A WLC will deny an AP from joining it if the maximum number of lightweight APs already joined to it has already been reached.


#### Q19. What type of wireless antenna is best suited for providing coverage in large open spaces, such as hallways or large conference rooms?

- [ ] directional
- [ ] Yagi
- [x] **omnidirectional** *(Correct)*
- [ ] dish

> **Explanation:** Omnidirectional antennas send the radio signals in a 360 degree pattern around the antenna. This provides coverage to devices situated anywhere around the access point. Dishes, directional, and Yagi antennas focus the radio signals in a single direction, making them less suitable for covering large, open areas.


#### Q20. A wireless engineer accesses the WLC and configures a lightweight access point to function as a sniffer. Which two functions will be performed by the lightweight access point in this mode? (Choose two.)

- [x] **The lightweight AP will forward captured traffic to a PC running network analyzer software.** *(Correct)*
- [ ] The lightweight AP will check for IDS events and determine the position of stations through location-based services.
- [x] **The lightweight AP will dedicate all of the physical radios to receiving 802.11 traffic from other sources.** *(Correct)*
- [ ] The lightweight AP will correlate MAC addresses heard on the wired network with those heard over the air to detect rogue devices.
- [ ] The lightweight AP will offer one or more functioning BSSs on a specific channel.

> **Explanation:** Once a special mode is activated on a lightweight AP, local mode and the corresponding BSSs will be disabled. A lightweight AP acting as a sniffer will dedicate all of the radios to receiving 802.11 traffic from other sources and forwarding that traffic to a PC that has network analyzer software installed.


#### Q21. How is the beamwidth of a wireless antenna measured on a plot?

- [ ] The beamwidth is determined by finding the weakest point on the plot and following it in either direction until the signal increases by 3 dB.
- [ ] The beamwidth is determined by finding the weakest point on the plot and following it in either direction until the signal decreases by 10 dB.
- [x] **The beamwidth is determined by finding the strongest point on the plot and following it in either direction until the signal decreases by 3 dB.** *(Correct)*
- [ ] The beamwidth is determined by finding the strongest point on the plot and following it in either direction until the signal decreases by 10 dB.

> **Explanation:** Beamwidth is viewed as a measure of focus for a particular antenna. Beamwidth is determined by finding the strongest point on the plot and following it in either direction until the signal is one-half of the strongest power or 3 dB less.


#### Q22. A wireless engineer is troubleshooting signal degradation between two wireless antennas connecting over a distance. If no physical obstructions are found to be blocking the wireless signal, what is most likely the issue?

- [x] **The polarization of the transmitting antenna does not match the polarization of the receiving antenna.** *(Correct)*
- [ ] The gain of the transmitting antenna does not match the gain of the receiving antenna.
- [ ] The transmitting and receiving antennas are mismatched and not providing a compatible radiation pattern.
- [ ] The polarization of the transmitting antenna is 3 dB less than the receiving antenna.

> **Explanation:** In order for two wireless antennas to not suffer from signal degradation, the polarization of the transmitting antenna should match the polarization of the receiving antenna.


#### Q23. What is the purpose of a wireless client sending a reassociation request to an AP?

- [ ] to respond to the beacon signal sent by the AP
- [x] **to roam from current AP to another AP** *(Correct)*
- [ ] to form a new association with the AP
- [ ] to find the SSID of the AP

> **Explanation:** When a client wants to join the BSS of an AP, it actively scans channels and sends probe requests to discover candidate APs. The client then selects one and tries to associate with it. A wireless client can send association request and reassociation request frames to the AP selected. Association requests are used to form a new association, while reassociation requests are used to roam from one AP to another, preserving the original association status of the client.


#### Q24. For its customers, a shopping center is deploying a wireless network that consists of 20 lightweight APs that are bound to a single WLC. Which type of roaming occurs when clients roam between APs on the shopping center network?

- [ ] intercontroller roaming
- [ ] Layer 2 roaming
- [ ] autonomous roaming
- [x] **intracontroller roaming** *(Correct)*

> **Explanation:** When a wireless client is roaming among APs that are bound to the same WLC controller, the roam occurs entirely within the controller. This is known as intracontroller roaming. Intercontroller roaming occurs when a client is roaming among APs that are bound to different WLC controllers. Layer 2 roaming is a type of the intercontroller roaming.


#### Q25. A company deploys a Cisco wireless network over a large campus. The wireless network uses lightweight APs and multiple WLCs. A network technician walks around the campus to verify that wireless clients can roam smoothly between APs bound to different WLCs and assigned different VLANs and IP subnets. The technician verifies that while the client roams around campus, the client retains the same VLAN and IP address assigned. Which roaming scenario is the technician verifying?

- [ ] intracontroller roaming
- [ ] local-to-local roaming
- [ ] Layer 2 roaming
- [x] **Layer 3 roaming** *(Correct)*

> **Explanation:** In a Cisco wireless network, when a client initiates an intercontroller roam, the two controllers involved can compare the VLAN numbers that are assigned to the respective WLAN interfaces. If the VLAN IDs are the same, the client undergoes a Layer 2 intercontroller roam (also called local-to-local roam) and can continue to use the original IP address on the new controller. If the two VLAN IDs differ, the controllers arrange a Layer 3 roam that will allow the client to keep using the same IP address.


#### Q26. A company deploys a Cisco wireless network over the campus. Wireless network access is needed for visitors to access the internet while on campus. What are two best practices in setting up APs and WLCs for secure wireless connections for visitors? (Choose two.)

- [ ] only using private IP addresses for APs and clients
- [ ] using static IP addressing for clients to better locate visitor clients
- [x] **putting the anchor controller specific for visitors behind firewall** *(Correct)*
- [x] **configuring a WLC to be a static anchor controller specific for visitors to associate** *(Correct)*
- [ ] deploying autonomous APs for visitors

> **Explanation:** In Layer 3 roaming, anchor and foreign controllers are normally determined automatically. When a client first associates with an AP and a controller, that controller becomes its anchor controller. When the client roams to a different controller, that controller can take on the foreign role. However, sometimes it is desirable to control which WLC to be the anchor controller. For example, guest users should not be allowed to associate with just any controller in the network. Guests might be forced onto a specific controller that is situated behind a firewall or contained in a protected environment. This objective can be achieved by configuring one controller to be a static anchor for a WLAN so that other controllers will direct clients toward it through Layer 3 roaming tunnels.


#### Q27. What is a difficulty in locating a wireless client based on the RSS value when received by only one AP?

- [x] **The orientation where the client is situated in relation to the AP cannot be determined.** *(Correct)*
- [ ] The RSS value is affected by the air temperature.
- [ ] The distance from the client to the AP cannot be accurately determined.
- [ ] The RSS value is affected by moisture in the air.

> **Explanation:** To improve the accuracy of locating a device, an AP can use the received signal strength (RSS) of a client device as a measure of the distance between the two. However, if the distance is measured from a single AP only, it is difficult to determine where the client is situated in relation to the AP. In the case of an indoor AP with an omnidirectional antenna, the client could be located anywhere along a circular path of fixed distance because the received signal strength would be consistent at all points on the circle.


#### Q28. Which two Cisco location solutions can work with Cisco management platforms to provide real-time location services for a wireless network? (Choose two.)

- [ ] Prime Infrastructure
- [x] **Mobility Services Engine** *(Correct)*
- [x] **DNA Space** *(Correct)*
- [ ] DNA Center
- [ ] Identity Services Engine

> **Explanation:** Cisco APs and WLCs can integrate with management platforms like Cisco Prime Infrastructure or DNA Center, along with location servers like Cisco Mobility Services Engine (MSE), Cisco Connected Mobile Experiences (CMX), or Cisco DNA Spaces to gather location information in real time and present that information in a relevant way.


#### Q29. What is a Cisco solution developed to improve the results of wireless device location based on RSS values received by multiple APs?

- [ ] integrating customized GPS service on campus
- [ ] using DNA Center to provide secondary location parameters
- [ ] optimizing the algorithm to use 7 APs for determining the location
- [x] **developing RF fingerprinting where each mapped area is compensated with a calibration template** *(Correct)*

> **Explanation:** The Cisco approach to improve the results of wireless device location based on RSS values received by multiple APs is to implement RF fingerprinting, where each mapped area is influenced by an RF calibration template that more closely resembles the actual signal attenuation experienced by the APs and clients.


#### Q30. Which tunneling technology is used to facilitate data exchange between a lightweight AP and a WLAN controller?

- [x] **CAPWAP tunnel** *(Correct)*
- [ ] IPsec tunnel
- [ ] GRE tunnel
- [ ] overlay tunnel

> **Explanation:** In a lightweight AP topology, APs are bound to wireless LAN controllers through CAPWAP tunnels.


#### Q31. Which technique is used by Cisco WLCs to minimize the time required on key exchanges during roaming by maintaining a database of clients and keys on behalf of bound APs, and providing those clients and keys to other controllers and bound APs as needed during roaming?

- [x] **Cisco Centralized Key Management (CCKM)** *(Correct)*
- [ ] intercontroller roaming
- [ ] key caching
- [ ] 802.11r support

> **Explanation:** Cisco controllers offer three techniques to minimize the time and effort spent on key exchanges during roams:

- [ ] Cisco Centralized Key Management ( CCKM ): One controller maintains a database of clients and keys on behalf of bound APs and provides the clients and keys to other controllers and bound APs as needed during client roams.
- [ ] Key caching : Each client maintains a list of keys used with prior AP associations and presents the keys as it roams.
- [ ] 802.11r : This 802.11 amendment addresses fast roaming or fast BSS transition. A client can cache a portion of the key of the authentication server and present that to future APs as it roams.


#### Q32. How is wireless client location determined based on RSS values when using three or more APs?

- [ ] comparing the RSS values to choose the location of the AP with the highest RSS received
- [ ] correlating the RSS values received by multiple APs to determine where the LAN switches that are connected to the APs intersect
- [x] **correlating the RSS values received by multiple APs to determine where they intersect** *(Correct)*
- [ ] comparing the RSS values received by multiple APs to choose the shortest straight distance

> **Explanation:** To locate a device more accurately, an AP can use the received signal strength (RSS) of a client device as a measure of the distance between the two. However, if the distance is measured from a single AP only, it is difficult to determine where the client is situated in relation to the AP. A better solution is to obtain the same measurement from three or more APs, then correlate the results and determine where they intersect.


#### Q33. What technology does a Cisco WLC use to provide Layer 3 roaming to a wireless client?

- [x] **a CAPWAP tunnel that tethers the client to the original anchor controller** *(Correct)*
- [ ] an IPsec tunnel to connect the client to the original AP
- [ ] a NAT translation to match the IP address in the roamed AP to the original AP
- [ ] a GRE tunnel to relay the data between the original AP and the roamed AP

> **Explanation:** A Layer 3 intercontroller roam consists of an extra CAPWAP tunnel that is built between the original controller with which the client associated (called the anchor controller) and the controller it has roamed to (called the foreign controller). The tunnel carries data to and from the client as if it is still associated with the original controller and IP subnet.

---

## Exam 8: Modules 20–21 | Checkpoint Exam: Wireless Security and Connectivity

*Source: [https://itexamanswers.net/chapters-20-21-wireless-security-and-connectivity-exam-answers.html](https://itexamanswers.net/chapters-20-21-wireless-security-and-connectivity-exam-answers.html)*

- authentication server
- authenticator
- supplicant
- agent

> **Explanation:** 802.1X port-based authentication defines specific roles for the devices in the network: Client (Supplicant) - The device that requests access to LAN and switch services Switch (Authenticator) - Controls physical access to the network based on the authentication status of the client Authentication server - Performs the actual authentication of the client

#### Q2. What method of wireless authentication is dependent on a RADIUS authentication server?

- [x] **WPA2 Enterprise** *(Correct)*
- [ ] WPA Personal
- [ ] WEP
- [ ] WPA2 Personal

> **Explanation:** WPA2 Enterprise relies on an external RADIUS server to authenticate clients when they attempt to connect. WEP and WPA/WPA2 Personal both use a pre-shared key that the clients must know in order to authenticate.


#### Q3. Which wireless encryption method is the most secure?

- [x] **WPA2 with AES** *(Correct)*
- [ ] WEP
- [ ] WPA2 with TKIP
- [ ] WPA

> **Explanation:** IEEE 802.11i and WPA2 both use the Advanced Encryption Standard (AES) for encryption. AES is currently considered the strongest encryption protocol. WPA2 does not use TKIP (Temporal Key Integrity Protocol). It is WPA that uses TKIP. Although WPA provides stronger encryption than WEP, it is is not as strong as WPA2 (AES).


#### Q4. A network administrator is configuring a RADIUS server connection on a Cisco 3500 series WLC. The configuration requires a shared secret password. What is the purpose for the shared secret password?

- [ ] It is used to authenticate and encrypt user data on the WLAN.
- [ ] It allows users to authenticate and access the WLAN.
- [ ] It is used by the RADIUS server to authenticate WLAN users.
- [x] **It is used to encrypt the messages between the WLC and the RADIUS server.** *(Correct)*

> **Explanation:** The RADIUS protocol uses security features to protect communications between the RADIUS server and clients. A shared secret is the password used between the WLC and the RADIUS server. It is not for end users.


#### Q5. Which WLAN security protocol avoids attacks by strengthening the key exchange between clients and APs using a method known as Simultaneous Authentication of Equals?

- [ ] WEP
- [x] **WPA3-Personal** *(Correct)*
- [ ] WPA-Personal
- [ ] WPA2-Personal

> **Explanation:** With WPA-Personal and WPA2-Personal modes, a malicious user can eavesdrop and capture the four-way handshake between a client and an AP. WPA3-Personal avoids such attacks by strengthening the key exchange between clients and APs through a method knows as SAE (Simultaneous Authentication of Equals).


#### Q6. Which configuration is supported as the authentication server for implementation of 802.1X on Cisco devices?

- [ ] TACACS+ security system with EAP extensions
- [x] **RADIUS security system with EAP extensions** *(Correct)*
- [ ] RADIUS security system with 3DES extensions
- [ ] TACACS+ security system

> **Explanation:** The RADIUS security system with EAP extensions is the only supported authentication server to be used in 802.1X port-based authentication.


#### Q7. A network administrator of a small advertising company is configuring WLAN security on a Cisco WLC. The administrator decides to use the WPA2 PSK authentication method. On which OSI layer does WPA2 PSK provide security?

- [ ] Layer 1
- [x] **Layer 2** *(Correct)*
- [ ] Layer 3
- [ ] Layer 7

> **Explanation:** Protocols such as WPA2 (PSK and Enterprise) and 802.1x are used to provide Layer 2 WLAN security by requiring successful authentication before access to the WLAN is allowed.


#### Q8. Which WLAN security measure requires a special backend authentication server?

- [x] **EAP** *(Correct)*
- [ ] WPA
- [ ] WEP
- [ ] pre-shared key

> **Explanation:** In an WLAN (802.1x) environment with EAP, the actual client authentication is done using a back-end server like Radius even though the client is able to authenticate with the AP.


#### Q9. What advantage does WPA2 have over WPA?

- [ ] WPA2 uses a 32-bit WEP key for encryption.
- [ ] WPA2 allows the caching of key information.
- [ ] WPA2 uses static key management.
- [x] **WPA2 uses AES instead of TKIP.** *(Correct)*

> **Explanation:** WPA2 uses the encryption algorithm AES (Advanced Encryption Standard) which is a stronger algorithm than WPA is, which uses TKIP (Temporal Key Integrity Protocol.) WPA was created to replace WEP (Wired Equivalent Privacy) which was easily compromised. However, the WPA TKIP had to take into account the older devices still using WEP on the network and as a result still had some of the WEP vulnerabilities. This was overcome with the creation of WPA2.


#### Q10. Match the wireless security settings to the description. (Not all options are used.)

![Exam 8 Q10 Exhibit](ccnp_encor_v8_checkpoint_images/exam08_01_2021-01-05_150648.jpg)

- [ ] WPA2-Personal - The Advanced Encryption Standard (AES) cipher and preshared keys (PSKs) are used to encrypt communications.
- [ ] WPA2-Enterprise - Authentication is passed from the access point to a centralized authentication RADIUS server.
- [ ] Open - Data is sent unencrypted with no authentication.


#### Q11. A network administrator of a small advertising company is configuring WLAN security by using the WPA2 PSK method. Which credential do office users need in order to connect their laptops to the WLAN?

- [ ] the company username and password through Active Directory service
- [ ] a user passphrase
- [x] **a key that matches the key on the AP** *(Correct)*
- [ ] a username and password configured on the AP

> **Explanation:** When a WLAN is configured with WPA2 PSK, wireless users must know the pre-shared key to associate and authenticate with the AP.


#### Q12. A network administrator is configuring a WLAN with WPA2 Enterprise on a Cisco 3500 series WLC. Client authentications will be handled by a RADIUS server. Which tab should the administrator use to add the RADIUS server information?

- [x] **SECURITY** *(Correct)*
- [ ] WLANs
- [ ] WIRELESS
- [ ] MANAGEMENT

> **Explanation:** To configure the WLC with the RADIUS server information, click the SECURITY tab > RADIUS > Authentication . Click New... to add the RADIUS server information.


#### Q13. Which situation is an example of EAP deployment?

- [ ] when both the AP and client are configured with the same key or secret word for authentication by the AP
- [ ] when a wireless client sends its MAC address to the AP for authentication after being validated by the internal database of the AP
- [ ] when unauthenticated clients associate with the AP
- [x] **when a client communicates with a RADIUS server for authenticated access to the network through the AP** *(Correct)*

> **Explanation:** In a 802.1x WLAN environment, WPA2 with EAP (Extensible Authentication Protocol) allows for a back-end authentication server like Radius. In this environment, even though the supplicant is authenticated by the AP, the actual authentication process is carried out by the back-end Radius server through the WLAN controller.


#### Q14. Which three statements concerning wireless network security are accurate? (Choose three.)

- [x] **A wireless client first associates with an AP and then authenticates for network access.** *(Correct)*
- [ ] WPA2-Personal prevents attackers from being able to use a key to unencrypt data that was already transmitted over the air.
- [ ] Every device using the WLAN must be configured with an identical pre-shared key, unless PSK with ISE is used.
- [ ] WPA versions use a three-way handshake procedure to exchange a pre-shared key between a client and an AP.
- [x] **Open authentication uses no client or AP verification.** *(Correct)*
- [x] **WPA1, WPA2, and WPA3 support both PSK or 802.1x client authentication modes.** *(Correct)*

> **Explanation:** A wireless client first authenticates with an AP and then associates for network access. WPA versions use a four-way handshake procedure to exchange a pre-shared key between a client and an AP. WPA3-Personal prevents attackers from being able to use a key to unencrypt data that was already transmitted over the air.


#### Q15. A network administrator is configuring security for new WLANs on a Cisco WLC. Which client authentication mode should the administrator use for a large scale deployment?

- [ ] WPA2
- [x] **802.1x** *(Correct)*
- [ ] 802.11
- [ ] AES

> **Explanation:** To secure wireless connections on a WLAN, you can leverage one of the three WPA versions (WPA1, WPA2, or WPA3). All three WPA versions support two client authentication modes: Pre-Shared Key (PSK) or personal mode for smaller scale deployments 802.1x or enterprise mode for larger scale deployments


#### Q16. A network administrator is adding a new WLAN with Open Authentication on a Cisco 3500 series WLC. Which tab should the administrator use to create it?

- [x] **General** *(Correct)*
- [ ] QoS
- [ ] Security
- [ ] Advanced

> **Explanation:** To create a WLAN with Open Authentication, first create a new WLAN and map it to the correct VLAN. The General tab should be accessed, the SSID string should be entered, the appropriate controller interface applied, and the status changed to Enabled.


#### Q17. A recently hired network engineer is new to the Cisco lightweight APs that the company uses. Which tool should the engineer use for managing and monitoring the wireless network?

- [ ] debug output from the lightweight AP prompt
- [ ] Layer 2 switch configuration for the switches to which the APs connect
- [x] **WLC GUI** *(Correct)*
- [ ] Wireshark

> **Explanation:** The WLC GUI is used to monitor and troubleshoot wireless issues. The default screen shows the network summary information that includes connected APs and client information.


#### Q18. A network technician has received complaints from users in a particular area. Upon investigation, the technician notices a poor air quality value for the AP in that area. Which WLC GUI tab should the technician use next to determine if there are any neighbor or rogue APs interfering with the one AP?

- [ ] EVENT LOG
- [ ] TOOLS
- [x] **RF TROUBLESHOOT** *(Correct)*
- [ ] CLIENTS

> **Explanation:** If a technician selects a particular AP within the WLC GUI, four tabs appear across the top: CLIENTS , RF TROUBLESHOOT , CLEAN AIR , and TOOLS . If the performance summary for a particular AP shows a poor air quality value, the RF TROUBLESHOOT tab can be used to see neighbor and rogue APs as well as the specific AP channels that could cause issues. If the AP supports both 2.4 and 5 GHz frequencies, information can be shown for each of them.


#### Q19. Users are complaining about the wireless connectivity in a particular area for a company that uses lightweight APs and wireless LAN controllers. The technician that handles the wireless networks notices that the particular AP has a poor air quality value. The technician uses the CLEAN AIR tab to further investigate and notices that there is an active interferer listed that has a duty cycle of 100%. What should the technician do next?

- [ ] Reboot the AP.
- [x] **Track down the offending device that is using the particular frequency causing the interference.** *(Correct)*
- [ ] Use the EVENT LOG tab to monitor clients as they attempt to join the wireless network.
- [ ] Use a different VLAN for that particular AP.

> **Explanation:** When an AP is an issue, one of the best places to start is the WLC GUI. A particular AP can be selected, and the performance summary shows an overall view of the resources being used, clients, and the status of a particular AP. On the CLEAN AIR tab, the duty cycle shows the percentage of time the offending device is transmitting. A duty cycle value of 100% means the offending device can affect the channel all the time. The technician should track down the offending device or select a different RF channel for the AP.


#### Q20. A company uses lightweight APs. Which criterion must be in place before an AP can successfully accept clients for a particular WLAN?

- [ ] The AP must be physically connected to the WLC.
- [ ] The AP must have wireless connectivity with a distribution layer switch.
- [x] **The AP must have connectivity to an access layer switch.** *(Correct)*
- [ ] The AP must have wireless connectivity with an AAA server.

> **Explanation:** In order to be shown in the list of active APs in the wireless LAN controller (WLC) GUI, an AP must be connected to an access layer switch and have connectivity with the WLC.


#### Q21. In addition to signal-to-noise ratio, what is used by a Cisco wireless LAN controller to determine which AP will respond to a client request to associate?

- [ ] security protocol
- [ ] LAP
- [ ] client MAC
- [ ] WEP version
- [x] **RSSI** *(Correct)*

> **Explanation:** RSSI stands for Received Signal Strength Indicator. It is an estimated measure of power level that a RF client device is receiving from an access point or router. The greater the RSSI value, the stronger the signal.


#### Q22. What are two common issues that could cause a specific user to have problems when trying to connect to the wireless network within a company that uses lightweight APs? (Choose two.)

- [ ] interference from cellular carriers
- [ ] AP to WLC connectivity
- [x] **distance from the AP** *(Correct)*
- [x] **authentication** *(Correct)*
- [ ] interference from FM radio stations

> **Explanation:** When a single client is having wireless issues in the corporate environment, check the distance from the client to the AP, client authentication, and that the client has IP addressing information.


#### Q23. What is the function provided by CAPWAP protocol in a corporate wireless network?

- [ ] CAPWAP provides connectivity between an access point using IPv6 addressing and a wireless client using IPv4 addressing.
- [ ] CAPWAP provides the encryption of wireless user traffic between an access point and a wireless client.
- [x] **CAPWAP provides the encapsulation and forwarding of wireless user traffic between an access point and a wireless LAN controller.** *(Correct)*
- [ ] CAPWAP creates a tunnel on Transmission Control Protocol (TCP) ports in order to allow a WLC to configure an autonomous access point.

> **Explanation:** CAPWAP is an IEEE standard protocol that enables a WLC to manage multiple APs and WLANs. CAPWAP is also responsible for the encapsulation and forwarding of WLAN client traffic between an AP and a WLC.


#### Q24. Several users from the same area cannot connect to the wireless network. The company uses lightweight APs and WLCs. What is one of the first things that the technician should check?

- [ ] client authentication
- [ ] authentication server issues
- [ ] sources of RF interference
- [x] **the AP** *(Correct)*

> **Explanation:** When users from the same area report an issue, check the AP to see that it is working or is misconfigured.


#### Q25. A network engineer is working with a user to troubleshoot connectivity of a laptop to a lightweight AP. The user has rebooted the laptop, and the network engineer is checking the connection status of the client from the WLC GUI. The client connection status dot is showing black on the DHCP step, just as it did before the reboot. What can the network engineer learn from this output?

- [ ] The DHCP server is down.
- [ ] The laptop has successfully received IP addressing information or has been statically configured.
- [x] **The WLC controller has not received client IP addressing information from the DHCP server.** *(Correct)*
- [ ] The switch to which the AP connects needs an IP helper address configured.
- [ ] The client is configured for a static IP address.

> **Explanation:** The client connection status on the WLC GUI shows a dot for particular steps used by a client when joining a wireless network. The dot can be black if a step is unsuccessful and green if the step is successful. The DHCP step shows whether the WLC has learned the client IP address from a DHCP server.


#### Q26. A network administrator is configuring a WLC to provide WLAN access to users in an office building. When testing the newly created WLAN, the administrator does not see the SSID from a wireless device. What is a possible cause?

- [ ] The APs have not been configured for the new WLAN.
- [x] **The new WLAN needs to be enabled.** *(Correct)*
- [ ] The RADIUS server is not operational.
- [ ] The WLAN security setting is incorrect.

> **Explanation:** After a new WLAN is created and configured on a WLC, it should be enabled before it can be accessed by users.


#### Q27. A network technician is checking the status of a live AP on the WLC. On the Access Point View screen, the technician notices that the AP is using channel 11 and the channel utilization is 35%. However, the technician notices that there is no wireless client associated with the AP. What is a possible explanation for the channel utilization?

- [ ] The CAPWAP tunnel between the AP and the WLC is down.
- [x] **Nearby APs and clients are also using channel 11.** *(Correct)*
- [ ] The AP is operating in FlexConnect mode.
- [ ] The radio has malfunctioned and is preventing clients from association to the AP.

> **Explanation:** The channel utilization indicates how much of the available airtime is being consumed. If the wireless network is not well deployed, other APs and clients may use the same channel 11 somewhere nearby. If those devices are busy transmitting on channel 11 and this AP is within range to receive their signals, the AP will note that the channel is in use.


#### Q28. A network technician is checking the status of a live AP on the WLC. On the Access Point View screen, the technician notices that the AP is using channel 11 and the noise level is -30 dBm. Which conclusion can be drawn with the information?

- [ ] The radio is malfunctioning.
- [ ] Too many wireless clients are connected to the AP.
- [x] **There are some non-802.11 devices around that interfere with the WLAN signal.** *(Correct)*
- [ ] Wireless clients are transmitting a large amount of media data through the AP.

> **Explanation:** On the Access Point View screen, a technician can check the operating status of connected APs. One important indicator is the noise level on a channel. Noise is usually considered to be the energy received from non-802.11 sources. Ideally, the noise level should be as low as possible, usually around −90 or −100 dBm, so that 802.11 signals can be received intelligibly and accurately.


#### Q29. Users report that accesses to the wireless network inside a meeting room are not successful even after repeated attempts. A network technician verifies that the meeting room space is served by a lightweight AP and the radio is working. What is a likely cause of the problem?

- [ ] The AP is operating in FlexConnect mode.
- [x] **The AP has lost connectivity to the WLC.** *(Correct)*
- [ ] The radio signal is too weak.
- [ ] Too many users are trying to connect to the AP.

> **Explanation:** Successfully operating a lightweight AP and providing a working BSS require the following:

- [ ] The AP must have connectivity to the access layer switch.
- [ ] The AP must have connectivity to the WLC, unless it is operating in FlexConnect mode.

The facts that no wireless clients can associate with the LAP and that the radio is working suggest that the AP has lost the connection to the WLC.


#### Q30. A network administrator opens the Client View screen on the WLC to review the performance data of a wireless client. The administrator notices that the client has a connection score value of 78%. What can the administrator conclude from this information?

- [ ] The client has a received signal strength of 78% at the AP.
- [ ] The client is using its wireless connection only 78% of the time.
- [x] **The client is currently using a data rate that is 78% of its maximum capability.** *(Correct)*
- [ ] The client is currently in the bottom 78% of all wireless clients in data usage.

> **Explanation:** The connection score shown in the Client View window is determined by dividing the current data rate of the client by the lower maximum supported date rate. It is a measure of how much of its maximum capability it is using. If the client had a maximum rate of 100 Mbps, then a connection score of 78% would mean the client is currently using 78 Mbps.


#### Q31. A network administrator receives a complaint from a laptop user of slow web accesses through the wireless network. The administrator reviews the information in the Client View screen of the WLC and finds that the connection speed of the client is 30 Mbps and it has a connection score of 21%. What is likely the problem?

- [ ] Other APs on the network are over utilizing the channel.
- [ ] The AP has a defective radio.
- [ ] There are too many wireless users on the network.
- [x] **The client is too far from the AP.** *(Correct)*

> **Explanation:** The connection score shown in the Client View window is determined by dividing the current data rate of the client by the lower maximum supported date rate of either the client or the AP. A connection score of 21% results from the client current data rate of 30 Mbps divided by the maximum data rate which would be 144 Mbps (30 / 144 = .21). This indicates that the client is too far away from the associated AP.


#### Q32. A network administrator of a college is configuring WLAN security with WPA2 Enterprise authentication. Which server is required when deploying this type of authentication?

- [ ] AAA
- [ ] DHCP
- [x] **RADIUS** *(Correct)*
- [ ] SNMP

> **Explanation:** WAP2 Enterprise provides stronger secure user authentication than WPA2 PSK does. Instead of using a pre-shared key for all users to access a WLAN, WPA2 Enterprise requires that users enter their own username and password credentials to be authenticated before they can access the WLAN. The RADIUS server is required for deploying WPA2 Enterprise authentication.


#### Q33. Which two hybrid modes can cause compatibility issues when configured on a WLAN controller? (Choose two.)

- [x] **WPA with AES** *(Correct)*
- [ ] WPA3 with CCMK
- [ ] WPA2 with CCMK
- [ ] WPA2 with AES
- [x] **WPA2 with TKIP** *(Correct)*

> **Explanation:** The WLAN will only be as secure as the weakest security suite you configure on it. Ideally, you should use WPA2 or WPA3 with AES/CCMP and try to avoid any other hybrid mode. Hybrid modes such as WPA with AES and WPA2 with TKIP can cause compatibility issues.

---

## Exam 9: Modules 22–24 | Checkpoint Exam: Network Design and Monitoring

*Source: [https://itexamanswers.net/chapters-22-24-network-design-and-monitoring-exam-answers.html](https://itexamanswers.net/chapters-22-24-network-design-and-monitoring-exam-answers.html)*

#### Q1. Which network design solution will best extend access layer connectivity to host devices?

- [ ] implementing redundancy
- [ ] implementing EtherChannel
- [x] **implementing wireless connectivity** *(Correct)*
- [ ] implementing routing protocols

> **Explanation:** EtherChannel allows more data to be moved at the access layer, but does not provide network expansion. Redundancy is used to provide failover solutions but does not focus on network expansion. Routing protocols are not used to provide network expansion at the access layer. Wireless connectivity provides network access to a large number of users at the access layer.


#### Q2. A network designer must provide a rationale to a customer for a design which will move an enterprise from a flat network topology to a hierarchical network topology. Which two features of the hierarchical design make it the better choice? (Choose two.)

- [x] **simpler deployment for additional switch equipment** *(Correct)*
- [x] **easier to provide redundant links to ensure higher availability** *(Correct)*
- [ ] lower bandwidth requirements
- [ ] less required equipment to provide the same performance levels
- [ ] reduced cost for equipment and user training

> **Explanation:** A hierarchical design for switches helps network administrators when planning and deploying a network expansion, performing fault isolation when a problem occurs, and providing resiliency when traffic levels are high. A good hierarchical design has redundancy when it can be afforded so that one switch does not cause all networks to be down.


#### Q3. What are three benefits of employing a hierarchical network design? (Choose three.)

- [ ] Use of a hierarchical design allows replacement of redundant devices with high-capacity network equipment.
- [ ] The hierarchical model allows the use of high-performance switches at all design layers, thus allowing for a fully-meshed topology.
- [x] **Hierarchically designed networks can more easily be expanded to suit future needs.** *(Correct)*
- [x] **Hierarchical design models enhance existing bandwidth through the use of link aggregation.** *(Correct)*
- [ ] A hierarchical design uses firewalls instead of complicated port-based and distribution layer security policies.
- [x] **The hierarchical model allows for specialized functionality at each layer, simplifying device management.** *(Correct)*

> **Explanation:** Hierarchical design provides fault containment by constraining the network changes to a subset of the network, which affects fewer systems and makes it easy to manage as well as improve resiliency. In a modular layer design, network components can be placed or taken out of service with little or no impact to the rest of the network and this facilitates troubleshooting, problem isolation, and network management.


#### Q4. At the distribution layer of a hierarchical network, what are two advantages of using Layer 3 devices instead of Layer 2 switches? (Choose two.)

- [ ] creates fewer IP subnets to configure and manage
- [x] **provides connectivity between different VLANs** *(Correct)*
- [x] **enables traffic filtering based on subnet addresses** *(Correct)*
- [ ] provides reliable connectivity to end users
- [ ] reduces the number of redundant links required

> **Explanation:** Communication between endpoints on different access layer switches occurs through the distribution layer. The distribution layer provides a boundary between the Layer 2 domain of the access layer and the Layer 3 domain of the core. This boundary provides two key functions for the LAN. On the Layer 2 side, the distribution layer creates a boundary for Spanning Tree Protocol (STP), limiting propagation of Layer 2 faults. On the Layer 3 side, the distribution layer provides a logical point to summarize IP routing information when it enters the core layer. The summarization reduces IP route tables for easier troubleshooting and reduces protocol overhead for faster recovery from failures.


#### Q5. Which three characteristics are typically associated with the core layer in the Cisco hierarchical network design model? (Choose three.)

- [ ] packet manipulation
- [ ] monitoring of DMZ traffic
- [x] **connectivity to the data center** *(Correct)*
- [x] **redundant paths** *(Correct)*
- [x] **rapid forwarding of traffic** *(Correct)*

> **Explanation:** The core layer is the backbone and aggregation point for multiple networks and provides scalability, high availability, and fast convergence to the network. It can provide high-speed connectivity for large enterprises with multiple campus networks distributed worldwide and it can also provide interconnectivity between the end-user/endpoint campus access layer and other network blocks such as the data center, the private cloud, the public cloud, the WAN, Internet edge, and network services. Packet filtering is a function of the distribution layer.


#### Q6. Refer to the exhibit. Which switching technology would allow each access layer switch link to be aggregated to provide more bandwidth between each Layer 2 switch and the Layer 3 switch?

![Exam 9 Q6 Exhibit](ccnp_encor_v8_checkpoint_images/exam09_01_i217659v1n1_217659.jpg)

- [ ] HSRP
- [x] **EtherChannel** *(Correct)*
- [ ] trunking
- [ ] PortFast

> **Explanation:** PortFast is used to reduce the amount of time that a port spends going through the spanning-tree algorithm, so that devices can start sending data sooner. Trunking can be implemented in conjunction with EtherChannel, but trunking alone does not aggregate switch links. HSRP is used to load-balance traffic across two different connections to Layer 3 devices for default gateway redundancy. HSRP does not aggregate links at either Layer 2 or Layer 3 as EtherChannel does.


#### Q7. Refer to the exhibit. Which type of Cisco hierarchical LAN design model is used at school site 1?

![Exam 9 Q7 Exhibit](ccnp_encor_v8_checkpoint_images/exam09_02_i220063v1n1_220063.jpg)

- [ ] three-tier
- [ ] 7 layer
- [ ] 3 layer
- [x] **two-tier collapsed core** *(Correct)*

> **Explanation:** In the two-tier collapsed core model, the distribution layer and the core layer are combined into one. The switch that connects the site to the NOC is serving as both a distribution layer switch and a core layer switch. The NOC is designed with other network devices that are not shown, such as the firewall, as part of an Internet edge design.


#### Q8. A network engineer is attempting to explain StackWise technology to a client who wants to deploy a simplified campus design. Which explanation accurately describes this technology?

- [ ] It allows the switch to deliver power to end devices by using existing Ethernet cabling.
- [ ] It allows up to eight ports to be bound together to increase available bandwidth.
- [ ] It allows the switch capabilities and ports to be expanded by the addition of line cards.
- [x] **It allows multiple switches to function as a single logical switch.** *(Correct)*

> **Explanation:** The simplified campus design relies on switch clustering such as the Virtual Switching System (VSS) and stacking technologies such as Stackwise in which multiple physical switches act as a single logical switch.


#### Q9. On a campus network, personnel who are located in a five site college have access to servers found in one location. In which network block of the campus network architecture would these servers be found?

- [ ] WAN edge
- [x] **data center** *(Correct)*
- [ ] Internet edge
- [ ] network services

> **Explanation:** In this hierarchical model, the distribution/core layer provides connectivity to the WAN edge block, the Internet edge block, the network services block, and data center. The WAN edge block is used to connect to remote data centers, remote branches or other campus networks. The Internet edge block is used for regular Internet access, ecommerce, to connect to remote branches, and remote VPN access. The data center/server room block is where business critical servers are placed to serve up websites, corporate e-mail, business applications, storage, big data processing, and backup services. The network services edge is where devices providing network services reside such as the Wireless LAN Controllers (WLCs), Identity Services Engine (ISE), Telepresence Manager, and Cisco Unified Communications Manager (CUCM).


#### Q10. In a new network design, an organization has decided to manage all of its wireless access points using a wireless network controller. In which network design block of the campus network architecture would the centralized wireless network controllers be found?

- [x] **network services** *(Correct)*
- [ ] internet edge
- [ ] data center
- [ ] WAN edge

> **Explanation:** In this hierarchical model, the distribution/core layer provides connectivity to the WAN edge block, the Internet edge block, the network services block, and data center. The WAN edge block is used to connect to remote data centers, remote branches or other campus networks. The internet edge block is used for regular Internet access, ecommerce, to connect to remote branches, and remote VPN access. The data center/server room block is where business critical servers are placed to serve up websites, corporate e-mail, business applications, storage, big data processing, and backup services. The network services edge is where devices providing network services reside such as the Wireless LAN Controllers (WLCs), Identity Services Engine (ISE), Telepresence Manager, and Cisco Unified Communications Manager (CUCM).


#### Q11. A network engineer has to decide between a Layer 2 Access Layer (STP-based) and a Layer 3 Access Layer (Routed access) campus design option. Which statement must be considered for a decision to be made?

- [ ] The Routed access option is the best cost-effective solution.
- [ ] The STP based access option supports spanning VLANs across multiple access switches, whereas the Routed access option does not.
- [x] **The Routed access option offers easier troubleshooting than the STP-based option.** *(Correct)*
- [ ] The STP based option does not require FHRP, whereas the Routed access option does.

> **Explanation:** The Routed access design has a number of advantages over the STP-based design:

No FHRP required – no need for FHRP protocols such as HSRP and VRRP. No STP required - since there are no L2 links to block, this design removes the need for STP. Easier troubleshooting - It offers common end-to-end troubleshooting tools (such as ping and traceroute).

The Routed access is an excellent design for many environments, but it has the same limitation as the STP-based design, in which it does not support spanning VLANs across multiple access switches. Additionally, it might not be the most cost-effective solution because access layer switches with Layer 3 routing capability might cost more than Layer 2 switches do.


#### Q12. What is the description for a Syslog Level 3 event?

- [x] **error condition** *(Correct)*
- [ ] critical condition
- [ ] immediate action needed
- [ ] warning condition

> **Explanation:** Syslog messages include a severity level with a value between 0 and 7, with a lower number being more severe. Each level also has an associated keyword and description.


#### Q13. Match the SD-Access fabric device role to the description. (Not all options are used.)

![Exam 9 Q13 Exhibit](ccnp_encor_v8_checkpoint_images/exam09_03_2021-02-15_100859.jpg)

- [ ] fabric edge node : connects wired endpoints to the SDA fabric
- [ ] connects APs and wireless endpoints to the SDA fabric
- [ ] fabric control plane node : provides endpoint-to-location (EID-to-RLOC) mapping
- [ ] fabric border node : connects external Layer 3 networks to the SDA fabric


#### Q14. Which protocol or service can be configured to send unsolicited messages to alert the network administrator about a network event such as an extremely high CPU utilization on a router?

- [ ] syslog
- [x] **SNMP** *(Correct)*
- [ ] NTP
- [ ] NetFlow

> **Explanation:** SNMP can be used to collect and store information such as device CPU utilization. Syslog is used to access and store system messages. Cisco developed NetFlow for the purpose of gathering statistics on packets that are flowing through Cisco routers and multilayer switches. NTP is used to allow network devices to synchronize time settings.


#### Q15. An administrator issued the following commands on router R1:

```ios
R1(config)# logging 192.168.10.2
R1(config)# logging trap 5
```

What conclusion can be drawn from this configuration?

- [ ] The only messages that appear on the syslog server are those with severity level of 5​.
- [x] **Messages with severity level of 6 or higher appear only on the router console output.** *(Correct)*
- [ ] Messages with severity level of 5 or higher appear on the router console output and are sent to the syslog server.
- [ ] The only messages that appear on the syslog server are those with severity level of 4 or lower​.

> **Explanation:** When these commands are issued, the only messages that appear on the syslog server are those with severity level of 5 or lower. The messages with severity level of 6 or higher appear on the router console output, but do not appear on the syslog server output because the logging trap command limits by severity level the syslog messages that are sent to the syslog server.


#### Q16. What is the description for a Syslog Level 1 event?

- [ ] system unusable
- [x] **immediate action needed** *(Correct)*
- [ ] error condition
- [ ] critical condition

> **Explanation:** Syslog messages include a severity level with a value between 0 and 7, with a lower number being more severe. Each level also has an associated keyword and description.


#### Q17. What is the purpose of ERSPAN?

- [x] **to mirror traffic from a remote location** *(Correct)*
- [ ] to log information from monitored network devices
- [ ] to provide standardization for traffic sent from network devices to a logging server
- [ ] to analyze the type and frequency of specific data types for QoS purposes

> **Explanation:** Encapsulated Remote Switched Port Analyzer (ERSPAN) is used to route monitored traffic from one network to another through Layer 3 routing instead of Layer 2 port mirroring as other SPAN technologies do.


#### Q18. What is a primary function of the Cisco IOS IP Service Level Agreements feature?

- [x] **to measure network performance and discover a network failure as early as possible** *(Correct)*
- [ ] to detect potential network attacks
- [ ] to adjust network device configurations to avoid congestion
- [ ] to provide network connectivity for customers

> **Explanation:** The Cisco IOS IP Service Level Agreements (SLAs) feature is a useful tool to discover a network failure as early as possible. It uses generated traffic to measure network performance in real time. The results can help network administrators detect signs of network issues at an early stage.


#### Q19. What is a tool in the Cisco DNA Center that can apply machine learning in order to diagnose network issues and offer guided remediation steps to fix issues?

- [x] **DNA Assurance** *(Correct)*
- [ ] syslog
- [ ] RSPAN
- [ ] SNMP
- [ ] ERSPAN

> **Explanation:** DNA Assurance is part of the Cisco DNA Center. The Cisco DNA Center has the ability to apply machine learning to diagnose network issues and offer guided remediation steps used to fix an issue. The ASSURANCE page shows the overall health of the network including wired and wireless client data as well as access to dashboards, issues, and a way to drill down on single users and their problems.


#### Q20. What is the description for a Syslog Level 5 event?

- [x] **normal, but significant condition** *(Correct)*
- [ ] debugging message
- [ ] warning condition
- [ ] informational message


#### Q21. What is the description for a Syslog Level 6 event?

- [ ] normal, but significant condition
- [x] **informational message** *(Correct)*
- [ ] debugging message
- [ ] warning condition


#### Q22. Which layer of the Cisco SD-Access Architecture contains the underlay and the overlay networks?

- [ ] controller
- [x] **network** *(Correct)*
- [ ] management
- [ ] physical

> **Explanation:** The network layer of the Cisco SD-Access Architecture contains the underlay and the overlay network which together deliver data packets to and from the network devices participating in SD-Access.


#### Q23. Which two statements describe the SD-Access overlay network? (Choose two.)

- [ ] It provides underlay and fabric automation and orchestration.
- [x] **It is a virtualized network interconnecting all network devices.** *(Correct)*
- [x] **It has three planes of operation: control, data, and policy.** *(Correct)*
- [ ] It is the underlying physical layer transporting data between network devices.
- [ ] It includes all devices that actively participate in the SD-Access fabric.

> **Explanation:** The SD-Access overlay network, also known as the SD-Access fabric, is a virtual network that interconnects all of the network devices to form a fabric of interconnected nodes. The overlay network includes three planes of operation: the control plane, the data plane, and the policy plane.


#### Q24. What is the role of the fabric edge node in the SD-Access fabric overlay?

- [x] **connecting wired endpoints to the SDA fabric** *(Correct)*
- [ ] providing endpoint-to-location (EID-to-RLOC) mapping to the SDA fabric
- [ ] connecting APs and wireless endpoints
- [ ] connecting external Layer 3 networks to the SDA fabric

> **Explanation:** There are five basic device roles in the SDA fabric overlay. The role of the fabric edge node is to connect wired endpoints to the SDA fabric.


#### Q25. Match the layer of the Cisco SD-Access Architecture with the description.

![Exam 9 Exhibit](ccnp_encor_v8_checkpoint_images/exam09_04_2025-03-31_105338.jpg)

- [ ] abstracts all the complexities and dependencies of the other layers
- [ ] includes all devices that actively participate in the SD-Access fabric
- [ ] contains the NCP, NDP and ISE subsystems
- [ ] consists of the SD-Access fabric and underlay network


#### Q26. Which IGP is used in the automated underlay model of the Cisco SD-Access architecture?

- [ ] OSPF
- [ ] BGP
- [x] **IS-IS** *(Correct)*
- [ ] EIGRP

> **Explanation:** In an automated underlay model, the Cisco DNA Center LAN automation feature creates a Layer 3 routed access campus design through the use of IS-IS.


#### Q27. Which tunneling technology is used by the SD-Access fabric data plane to create the overlay network for the SD-Access fabric?

- [x] **VXLAN** *(Correct)*
- [ ] MPLS
- [ ] LISP
- [ ] GRE

> **Explanation:** The overlay network is built by the SD-Access fabric data plane over an underlay network by using VXLAN tunneling technology. Using VXLAN allows the SD-Access fabric to support Layer 2 and Layer 3 virtual topologies (overlays) and the ability to operate over any IP-based network.


#### Q28. What is the responsibility of the ISE subsystem within the Cisco SD-Access Architecture controller layer?

- [ ] It provides all the underlay and fabric automation and orchestration services for the physical and network layers.
- [x] **It provides all the identity and policy services for the physical layer and network layer.** *(Correct)*
- [ ] It analyzes and correlates network events and identifies historical trends.
- [ ] It provides network operational status and other information to the management layer.

> **Explanation:** There are three control layer subsystems in the Cisco SD-Access Architecture. Cisco Network Control Platform (NCP) - provides underlay and fabric automation and orchestration Cisco Network Data Platform (NDP) - analyzes and correlates network events Cisco Identity Services Engine (ISE) - provides identity and policy services


#### Q29. What function is provided by the vManage Network Management System in the Cisco SD-WAN solution?

- [x] **Providing the single pane of glass (GUI) for the SD-WAN solution.** *(Correct)*
- [ ] Managing software images, maintenance updates, version compliance, and the deployment of device images.
- [ ] Providing the best application quality of experience (QoE) for SaaS applications.
- [ ] Authenticating the vSmart controllers and the SD-WAN routers and orchestrates connectivity between them.

> **Explanation:** The vManage NMS enables centralized provisioning and simplifies network changes.


#### Q30. What are three functions of the Cisco SD-WAN vBond orchestrator? (Choose three.)

- [ ] delivering quality of experience (QoE) for SaaS applications
- [ ] providing a single pane of glass network management system
- [x] **providing a control plane connection over DTLS tunnels to communicate with SD-WAN routers** *(Correct)*
- [ ] forecasting and what-if analysis
- [x] **providing NAT traversal between SD-WAN routers** *(Correct)*
- [x] **providing load balancing of SD-WAN routers** *(Correct)*

> **Explanation:** There are three components of the vBond orchestrator: The control plane connection over DTLS tunnels for communication with SD-WAN routers NAT traversal to connect SD-WAN routers and vSmart controllers Load balancing of SD-WAN routers across the vSmart controllers


#### Q31. In a domain with multiple vSmart controllers, which Cisco SD-WAN solution performs automatic load balancing of SD-WAN routers across multiple controllers?

- [x] **vBond orchestrator** *(Correct)*
- [ ] vManage Network Management System
- [ ] vSmart controller
- [ ] Cloud OnRamp

> **Explanation:** The three major components of the vBond orchestrator are as follows: The control plane connection over DTLS tunnels for communication with SD-WAN routers NAT traversal to connect SD-WAN routers and vSmart controllers Load balancing of SD-WAN routers across the vSmart controllers


#### Q32. Refer to the exhibit. A junior network engineer is handed a print-out of the network information shown. Which protocol or service originated the information shown in the graphic?

![Exam 9 Q32 Exhibit](ccnp_encor_v8_checkpoint_images/exam09_05_i305290v1n1_Exhibit2.jpg)

- [x] **Syslog** *(Correct)*
- [ ] RADIUS
- [ ] NetFlow
- [ ] TACACS+

> **Explanation:** Syslog clients send log entries to a syslog server. The syslog server concentrates and stores log entries. Log entries are categorized by seven severity levels: emergencies (0), alerts (1), critical (2), errors (3), warnings (4), notifications (5), informational (6), and debugging (7).


#### Q33. Refer to the exhibit. Host H3 is having trouble communicating with host H1. The network administrator suspects a problem exists with the H3 workstation and wants to prove that there is no problem with the R2 configuration. What tool could the network administrator use on router R2 to prove that communication exists to host H1 from the interface on R2, which is the interface that H3 uses when communicating with remote networks?

![Exam 9 Q33 Exhibit](ccnp_encor_v8_checkpoint_images/exam09_06_i350256v1n4_208086.jpg)

- [ ] Telnet
- [ ] show cdp neighbors
- [x] **an extended ping** *(Correct)*
- [ ] traceroute

> **Explanation:** An extended ping allows an administrator to select specific ping features. For example in this situation, the network administrator could do an extended ping and specify a source address of the gigabit Ethernet port on the router. The destination address would be the IP address of host H1. If the ping succeeds connectivity exists from the Ethernet router interface on R2 to device H1.


#### Q34. In the data gathering process, which type of device will listen for traffic, but only gather traffic statistics?

- [x] **NetFlow collector** *(Correct)*
- [ ] SNMP agent
- [ ] NMS
- [ ] syslog server

> **Explanation:** A NetFlow collector is the device that receives traffic statistics from networking devices. NetFlow only gathers traffic statistics, unlike syslog and SNMP which can collect various network events.


#### Q35. Which type of information can an administrator obtain with the show ip cache flow command?

- [ ] the NetFlow version that is enabled
- [x] **the protocol that uses the largest volume of traffic​** *(Correct)*
- [ ] whether NetFlow is configured on the correct interface and in the correct direction
- [ ] the configuration of the export parameters

> **Explanation:** The show ip cache flow command provides information about the flow of data through the network, not specific information about configuration.


#### Q36. Which network monitoring tool can provide a complete audit trail of basic information of all IP flows on a Cisco router and forward the data to a device?

- [x] **NetFlow** *(Correct)*
- [ ] SIEM
- [ ] SPAN
- [ ] Wireshark

> **Explanation:** NetFlow is a Cisco technology that provides statistics on packets flowing through a Cisco router or multilayer switch.


#### Q37. Which monitoring technology mirrors traffic flowing through a switch to an analysis device connected to another switch port?

- [ ] SIEM
- [x] **SPAN** *(Correct)*
- [ ] NetFlow
- [ ] SNMP

> **Explanation:** When enabled on a switch, SPAN or port mirroring, copies frames sent and received by the switch and forwards them to another port, known as a Switch Port Analyzer port, which has a analysis device attached.


#### Q38. Refer to the exhibit. Which command or set of commands will configure SW_A to copy all traffic for the server to the packet analyzer?

![Exam 9 Q38 Exhibit](ccnp_encor_v8_checkpoint_images/exam09_07_i279217v1n1_279217.jpg)

Sw_A(config)# monitor session 5 source interface gi0/1 Sw_A(config)# monitor session 6 destination interface fa0/7

Sw_A(config)# monitor session 1 destination interface fa0/7

Sw_A(config)# monitor session 5 source interface gi0/1 Sw_A(config)# monitor session 5 destination interface fa0/7

Sw_A(config)# monitor session 1 destination interface gi0/1 Sw_A(config)# monitor session 1 source interface fa0/1

Sw_A(config)# monitor session 1 source interface fa0/7

> **Explanation:** The local SPAN configuration requires two statements to identify the source and destination ports for the mirrored traffic. The statements must use the same session number. In this example, the source port is the port connected to the server (Gi0/1) and the destination port is the port attached to the packet analyzer (Fa0/7).


#### Q39. Refer to the exhibit. The RSPAN configuration for each switch is shown. The network administrator has configured RSPAN to allow the monitoring of traffic to a corporate server. Unfortunately, the administrator is unable to sniff any traffic from the link. Why is the administrator unable to sniff traffic?

![Exam 9 Q39 Exhibit](ccnp_encor_v8_checkpoint_images/exam09_08_i278744v7n1_SPAN1.jpg)

- [x] **VLAN 100 has not been properly configured as an RSPAN VLAN.** *(Correct)*
- [ ] Only VLAN 1 can be used as the RSPAN VLAN.
- [ ] The source and destination interfaces are reversed on SW2.
- [ ] The session numbers on the two switches do not match.
- [ ] The remote interface on SW1 should be identified as fa0/3.

> **Explanation:** Both switches need the VLAN configuration mode command of remote-span to be added.


#### Q40. Refer to the exhibit. Host A is monitoring data and RSPAN is configured on Sw_A with the following commands:

![Exam 9 Q40 Exhibit](ccnp_encor_v8_checkpoint_images/exam09_09_i278745v8n1_SPAN2.jpg)

```ios
Sw_A# show running-config

...output omitted...

monitor session 5 source interface gi0/1
monitor session 5 destination remote vlan 75

...output omitted...

vlan 75
name RSPAN
remote span
```

Which set of commands would complete the RSPAN configuration?

Sw_B(config)# monitor session 5 source remote vlan 75 Sw_B(config)# monitor session 5 destination interface gi0/12 Sw_B(config)# vlan 75 Sw_B(config-vlan)# name RSPAN Sw_B(config-vlan)# remote-span

Sw_B(config)# monitor session 5 source interface gi0/12 Sw_B(config)# monitor session 5 destination remote vlan 75 Sw_B(config)# vlan 75 Sw_B(config-vlan)# name RSPAN Sw_B(config-vlan)# remote-span

Sw_B(config)# monitor session 5 source interface Gi0/1 Sw_B(config)# monitor session 5 destination remote vlan 75 Sw_B(config)# vlan 75 Sw_B(config-vlan)# name RSPAN Sw_B(config-vlan)# remote-span

Sw_B(config)# monitor session 5 source remote vlan 75 Sw_B(config)# monitor session 5 destination interface gi0/7 Sw_B(config)# vlan 75 Sw_B(config-vlan)# name RSPAN Sw_B(config-vlan)# remote-span

> **Explanation:** The Sw_B configuration is almost identical to the Sw_A configuration except the destination interface for the monitor session is Gi0/12 (the port to which host A connects).


#### Q41. A network administrator is using the Cisco DNA Center to monitor network health and to troubleshoot network issues. Which area should the administrator use to perform these tasks?

- [x] **ASSURANCE** *(Correct)*
- [ ] PROVISION
- [ ] PLATFORM
- [ ] POLICY

> **Explanation:** The Cisco DNA Center has five main areas: Design - Model the entire network, from sites and buildings to devices and links, both physical and virtual, across campus, branch, WAN and cloud. Policy - Use policies to automate and simplify network management, reducing cost and risk while speeding rollout of new and enhanced services. Provision - Provide new services to users with ease, speed, and security across your enterprise network, regardless of network size and complexity. Assurance - Use proactive monitoring and insights from the network, devices, and applications to predict problems faster and ensure that policy and configuration changes achieve the business intent and the user experience you want. Platform - Use APIs to integrate with the preferred IT systems to create end-to-end solutions and add support for multi-vendor devices.


#### Q42. Refer to the exhibit. Based on the output generated by the show monitor session 1 command, how will SPAN operate on the switch?


#### Q1. JPG

- [x] **All traffic received on VLAN 10 or transmitted from VLAN 20 is forwarded to FastEthernet 0/1.** *(Correct)*
- [ ] All traffic transmitted from VLAN 10 or received on VLAN 20 is forwarded to FastEthernet 0/1.
- [ ] Native VLAN traffic received on VLAN 10 or transmitted from VLAN 20 is forwarded to FastEthernet 0/1.
- [ ] Native VLAN traffic transmitted from VLAN 10 or received on VLAN 20 is forwarded to FastEthernet 0/1.

> **Explanation:** The show monitor session command is used to verify how SPAN is configured (what ports are involved in the traffic mirroring).


#### Q43. What is the description for a Syslog Level 0 event?

- [ ] error condition
- [ ] critical condition
- [x] **system unusable** *(Correct)*
- [ ] immediate action needed


#### Q44. What is the description for a Syslog Level 4 event?

- [ ] normal, but significant condition
- [ ] Error condition
- [x] **warning condition** *(Correct)*
- [ ] Immediate action needed


#### Q45. What is the description for a Syslog Level 7 event?

- [x] **debugging message** *(Correct)*
- [ ] normal, but significant condition
- [ ] informational message
- [ ] warning condition

---

## Exam 10: Modules 25–26 | Checkpoint Exam: Access Control and Infrastructure Security

*Source: [https://itexamanswers.net/chapters-25-26-access-control-and-infrastructure-security-exam-answers.html](https://itexamanswers.net/chapters-25-26-access-control-and-infrastructure-security-exam-answers.html)*

- cloud
- data center
- WAN
- edge

> **Explanation:** The network edge is the ingress and egress point for traffic to and from the internet. It is the most important place in the network (PIN) for e-commerce and is also the highest-risk PIN.

#### Q2. What threat protection actions are involved in the "before" phase of the attack continuum?

- [ ] defining the abilities and actions that are required when an attack gets through
- [x] **establishing policies and implementing prevention measures to reduce risks** *(Correct)*
- [ ] detecting, containing, and remediating attacks
- [ ] conducting threat analysis and incident response

> **Explanation:** Threat protection activities before a network attack include establishing the policies and implementing prevention solutions that can reduce risk.


#### Q3. Question as presented: Match the Cisco Safe security concepts to the description. (Not all options are used.)

![Exam 10 Q3 Exhibit](ccnp_encor_v8_checkpoint_images/exam10_01_2021-01-06_055056.jpg)

- [ ] segmentation - establishes boundaries for both data and users
- [ ] management - coordinates policies, objects, and alerting
- [ ] security intelligence - enables an infrastructure to enforce policy dynamically
- [ ] provides threat visibility through network traffic telemetry


#### Q4. Question as presented: Match the Cisco SAFE component with the description. (Not all options are used.)

![Exam 10 Q4 Exhibit](ccnp_encor_v8_checkpoint_images/exam10_02_2021-01-06_055804.jpg)

- [ ] a technology that provides the first line of defense by blocking requests to malicious Internet destinations
- [ ] an elite team of security experts who create threat intelligence for Cisco products
- [ ] a security policy management platform that provides highly secure network access control to users and devices
- [ ] a collector and aggregator of network telemetry data that performs network security analysis and monitoring


#### Q5. Which solution provides comprehensive network and data protection for organizations before, during, and after a malware attack?

- [ ] Cisco Umbrella
- [ ] Cisco ISE
- [x] **Cisco AMP** *(Correct)*
- [ ] Cisco Stealthwatch

> **Explanation:** Cisco Advanced Malware Protection (AMP) is a malware analysis and protection solution that provides comprehensive protection for organizations across the full attack continuum: before, during, and after.


#### Q6. Which solution provides VPN access for clients and performs an assessment of the VPN client security posture compliance?

- [ ] Cisco Umbrella
- [ ] Cisco AMP
- [ ] Cisco Talos
- [x] **Cisco AnyConnect** *(Correct)*

> **Explanation:** Cisco AnyConnect is a client software product that provides VPN access to clients and also is capable of assessing endpoint compliance with antivirus, antispyware, and firewall software installed on the host.


#### Q7. What security capability is provided by applying Cisco WSA web reputation filters before an attack?

- [x] **prevents client devices from accessing dangerous websites containing malware or phishing links** *(Correct)*
- [ ] uses URL filtering to shut down access to websites known to host malware
- [ ] provides administrators with granular control over web and mobile application usage behavior
- [ ] inspects the network continuously for instances of undetected malware and breaches

> **Explanation:** Cisco Web Security Appliance (WSA) provides a variety of protections across the attack continuum before, during, and after an attack. Before an attack Cisco WSA uses web reputation filters to prevent client devices from accessing dangerous websites containing malware or phishing links and to block those that fall below a defined security threshold.


#### Q8. Which security appliance passively monitors and analyzes network traffic for potential network intrusion attacks and logs the attacks for analysis?

- [ ] next-generation firewall
- [ ] web security appliance
- [x] **intrusion detection system** *(Correct)*
- [ ] intrusion prevention system

> **Explanation:** An intrusion detection system (IDS) is a system that passively monitors and analyzes network traffic for potential network intrusion attacks and logs the intrusion attack data for security analysis.


#### Q9. According to Gartner, Inc. what three capabilities must a next-generation firewall (NGFW) provide in addition to standard firewall features? (Choose three.)

- [x] **the ability to perform application-level inspection** *(Correct)*
- [ ] real-time contextual awareness
- [ ] incident response and forensics
- [x] **the ability to leverage external security intelligence** *(Correct)*
- [x] **an integrated IPS** *(Correct)*
- [ ] the ability to identify users who click malicious URLs

> **Explanation:** In addition to IPS functionality, Gartner Inc. states a next-generation firewall (NGFW) should include the following capabilities:

- [ ] An integrated IPS
- [ ] Application-level inspection
- [ ] The ability to leverage external security intelligence to address evolving security threats


#### Q10. Match the security platform to the description. (Not all options are used.) Place the options in the following order:

![Exam 10 Q10 Exhibit](ccnp_encor_v8_checkpoint_images/exam10_03_2025-05-17_151005.jpg)

| Categories: | Options: |
| --- | --- |
| a centralized management platform that aggregates and correlates threat events | Cisco Firepower Management Center |
| a security policy management platform that provides highly secure network access control (NAC) | Cisco Identity Services Engine |
| a collector and aggregator of network telemetry data | Cisco Stealthwatch |


#### Q11. Which secure access solution can be implemented to authenticate endpoints that do not support 802.1x or MAB?

- [ ] Cisco TrustSec
- [ ] Cisco Identity-Based Network Services
- [x] **web authentication** *(Correct)*
- [ ] Enhanced Flexible Authentication

> **Explanation:** Some endpoints that need access to the network may not have 802.1x supplicants and may not know the MAC address to perform MAB. This can be a problem for contractors or visitors that need internet access. In such cases web authentication can be implemented to present a user with web portal requesting a username and password.


#### Q12. Which EAP method makes use of the Protected Extensible Authentication Protocol (PEAP)?

- [ ] EAP challenge-based authentication method
- [x] **EAP tunneled TLS authentication method** *(Correct)*
- [ ] EAP TLS authentication method
- [ ] EAP inner authentication method

> **Explanation:** PEAP is used in EAP tunneled TLS authentication methods. PEAP forms an encrypted TLS tunnel between the supplicant and the authentication server and uses an EAP authentication inner method to authenticate the supplicant through the outer PEAP TLS tunnel.


#### Q13. What message is sent every 30 seconds by the 802.1x authenticator to an endpoint to initiate the MAB authentication process?

- [ ] RADIUS access-accept
- [x] **EAPoL identity request** *(Correct)*
- [ ] RADIUS access-request
- [ ] EAPoL start

> **Explanation:** The authenticator initiates the 802.1x MAB authentication process by sending an EAPoL identity request message to the endpoint every 30 seconds to determine if it has a supplicant.


#### Q14. What are the three phases of TrustSec configuration? (Choose three.)

- [ ] access-request
- [ ] start
- [x] **ingress classification** *(Correct)*
- [x] **propagation** *(Correct)*
- [ ] access-accept
- [x] **egress enforcement** *(Correct)*

> **Explanation:** TrustSec configuration occurs in three phases: Ingress classification - where SGT tags are assigned to users and resources Propagation - where mappings to the TrustSec devices are made based on SGT tags Egress enforcement - where policies are enforced at the egress point of the TrustSec network


#### Q15. Which set of access control entries would allow all users on the 192.168.10.0/24 network to access a web server that is located at 172.17.80.1, but would not allow them to use Telnet?

access-list 103 permit tcp 192.168.10.0 0.0.0.255 host 172.17.80.1 eq 80 access-list 103 deny tcp ​192.168.10.0 0.0.0.255 any eq 23

access-list 103 permit tcp 192.168.10.0 0.0.0.255 any eq 80 access-list 103 deny tcp 192.168.10.0 0.0.0.255 any eq 23

access-list 103 deny tcp host 192.168.10.0 any eq 23 access-list 103 permit tcp host 192.168.10.1 eq 80

access-list 103 permit 192.168.10.0 0.0.0.255 host 172.17.80.1 access-list 103 deny tcp 192.168.10.0 0.0.0.255 any eq telnet​​

> **Explanation:** For an extended ACL to meet these requirements the following need to be included in the access control entries: identification number in the range 100-199 or 2000-2699 permit or deny parameter protocol source address and wildcard destination address and wildcard port number or name


#### Q16. Which three statements describe ACL processing of packets? (Choose three.)

- [ ] A packet that has been denied by one ACE can be permitted by a subsequent ACE.
- [x] **An implicit deny any rejects any packet that does not match any ACE.** *(Correct)*
- [ ] A packet that does not match the conditions of any ACE will be forwarded by default.
- [x] **Each statement is checked only until a match is detected or until the end of the ACE list.** *(Correct)*
- [ ] Each packet is compared to the conditions of every ACE in the ACL before a forwarding decision is made.
- [x] **A packet can either be rejected or forwarded as directed by the ACE that is matched.** *(Correct)*

> **Explanation:** When packets are checked against an access list, each ACE in the access list is checked in sequence until a match is detected. At the end of all access lists is an implicit deny any ACE. Packets will be dropped or forwarded as directed by the matching ACE.


#### Q17. Refer to the exhibit. An ACL was configured on R1 with the intention of denying traffic from subnet 172.16.4.0/24 into subnet 172.16.3.0/24. All other traffic into subnet 172.16.3.0/24 should be permitted. This standard ACL was then applied outbound on interface G0/0/0. Which conclusion can be drawn from this configuration?​

![Exam 10 Q17 Exhibit](ccnp_encor_v8_checkpoint_images/exam10_04_i351359v5n1_351359.jpg)

- [ ] An extended ACL must be used in this situation.
- [ ] Only traffic from the 172.16.4.0/24 subnet is blocked, and all other traffic is allowed.​
- [ ] The ACL should be applied outbound on all interfaces of R1.
- [x] **All traffic will be blocked, not just traffic from the 172.16.4.0/24 subnet.** *(Correct)*
- [ ] The ACL should be applied to the GigabitEthernet 0/0/0 interface of R1 inbound to accomplish the requirements.

> **Explanation:** Because of the implicit deny at the end of all ACLs, the access-list 1 permit any command must be included to ensure that only traffic from the 172.16.4.0/24 subnet is blocked and that all other traffic is allowed.​


#### Q18. What are two limitations of PACLs? (Choose two.)

- [ ] only support numbered ACLs
- [ ] only support extended ACLs
- [ ] can only filter Layer 2 traffic
- [x] **no support of ACLs that filter IPv6 packets** *(Correct)*
- [x] **no filtering of outbound traffic** *(Correct)*

> **Explanation:** PACLs have some limitations and restrictions. PACLs do not support filtering of outbound traffic on an interface and they do not support ACLs filtering IPv6. Also, PACLs do not support Layer 2 control packets like STP, CDP, or VTP and are only supported in hardware.


#### Q19. An administrator defined a local user account with a secret password on router R1 for use with SSH. Which three additional steps are required to configure R1 to accept only encrypted SSH connections? (Choose three.)

- [ ] Configure DNS on the router.
- [ ] Enable inbound vty Telnet sessions.
- [x] **Configure the IP domain name on the router.** *(Correct)*
- [x] **Configure a host name other than "Router".** *(Correct)*
- [ ] Generate two-way pre-shared keys.
- [x] **Generate crypto keys.** *(Correct)*

> **Explanation:** There are three steps to configure SSH support on a Cisco router: Step 1: Configure a hostname. Step 2: Configure a domain name. Step 3: Generate crypto keys.


#### Q20. Which command produces an encrypted password that is easily reversible?

- [ ] username {username} secret {password}
- [ ] username {username} algorithm-type sha256 {password}
- [ ] enable secret {password}
- [x] **service password-encryption** *(Correct)*

> **Explanation:** The service password-encryption command uses a Cisco proprietary Vignere cypher algorithm which is weak and easily reversible. The enable secret and the username secret commands encrypt passwords using the MD5 hashing algorithm and the username algorithm-type sha 256 command uses a SHA-256 hashed secret and is considered uncrackable.


#### Q21. Which is the preferred method for securing device terminal lines?

- [ ] a password configured directly on the terminal lines
- [ ] username-based authentication
- [x] **AAA authentication** *(Correct)*
- [ ] username-based authentication restricted with an ACL

> **Explanation:** The preferred method for securing device terminal lines is to use an AAA server. Username-based authentication is recommended as a backup. Configuring a password directly on the line is not recommended.


#### Q22. What protocol is used to encapsulate the EAP data between the authenticator and authentication server performing 802.1X authentication?

- [ ] SSH
- [ ] TACACS+
- [x] **RADIUS** *(Correct)*
- [ ] MD5

> **Explanation:** Encapsulation of EAP data between the authenticator and the authentication server is performed using RADIUS.


#### Q23. Which statement describes a difference between RADIUS and TACACS+?

- [ ] RADIUS separates authentication and authorization, whereas TACACS+ combines them as one process.
- [ ] RADIUS does not support EAP for 802.1x, whereas TACACS+ does.
- [x] **RADIUS encrypts only the password, whereas TACACS+ encrypts all communication.** *(Correct)*
- [ ] RADIUS uses TCP, whereas TACACS+ uses UDP.

> **Explanation:** TACACS+ uses TCP, encrypts the entire packet (not just the password), and separates authentication and authorization into two distinct processes. Both protocols are supported by the Cisco Secure ACS software.


#### Q24. What is a feature of a Cisco IOS Zone-Based Policy Firewall?

- [ ] Router management interfaces must be manually assigned to the self zone.
- [x] **A router interface can belong to only one zone at a time.** *(Correct)*
- [ ] Service policies are applied in interface configuration mode.
- [ ] The pass action works in multiple directions.

> **Explanation:** The pass action allows traffic in only one direction. Interfaces automatically become members of the self zone. Interfaces are assigned to a zone in interface configuration mode, but most configuration takes place in global configuration mode and associated submodes. An interface can belong to only one zone at a time.


#### Q25. Which statement describes Cisco IOS Zone-Based Policy Firewall operation?

- [x] **The pass action works in only one direction.** *(Correct)*
- [ ] Router management interfaces must be manually assigned to the self zone.
- [ ] A router interface can belong to multiple zones.
- [ ] Service policies are applied in interface configuration mode.

> **Explanation:** The pass action allows traffic only in one direction. Interfaces automatically become members of the self zone. Interfaces are assigned to zones in interface configuration mode, but most configuration takes place in global configuration mode and associated submodes. Interfaces can belong to only one zone at any time.


#### Q26. What are two characteristics of the ZBFW default zone? (Choose two.)

- [ ] By default, all IP addresses on a router are included in the default zone.
- [x] **It is a system built zone.** *(Correct)*
- [ ] By default, interfaces in the default zone are permitted to communicate with interfaces in other zones.
- [ ] All traffic is permitted by default to and from the default zone.
- [x] **Interfaces that are not members of other zones are placed in this zone by default.** *(Correct)*

> **Explanation:** The default zone is a system-level zone. If an interface is not configured as part of another security zone, it is placed in the default zone automatically. Interfaces in different zones are not permitted to communicate by default.


#### Q27. What is the Control Plane Policing (CoPP) feature designed to accomplish?

- [ ] disable control plane services to reduce overall traffic
- [ ] manage services provided by the control plane
- [ ] direct all excess traffic away from the route processor
- [x] **prevent unnecessary traffic from overwhelming the route processor** *(Correct)*

> **Explanation:** Control Plane Policing (CoPP) does not manage or disable any services. It does not direct traffic away from the route processor, but rather it prevents unnecessary traffic from getting to the route processor.


#### Q28. Which command can be issued to protect a Cisco router from unauthorized automatic remote configuration?

- [ ] no cdp enable
- [ ] no service pad
- [x] **no service config** *(Correct)*
- [ ] no ip proxy-arp

> **Explanation:** Service configuration allows Cisco devices to be configured automatically from remote devices using TFTP. By disabling this service with the no service config command, the threat of an unauthorized automatic device configuration can be mitigated.


#### Q29. Which vulnerability can be mitigated by disabling CDP and LLDP on a Cisco device?

- [x] **advertising detailed information about a device** *(Correct)*
- [ ] automatic remote configuration
- [ ] half-open or orphaned TCP connections
- [ ] answering APR requests intended for other devices

> **Explanation:** Both CDP and LLDP are topology discovery tools and can advertise detailed information about a device. To prevent a Cisco device from sending CDP and LLDP packets onto the network, both protocols should be disabled.


#### Q30. Which type of threat defense is provided by Cisco Umbrella?

- [x] **blocking requests to malicious Internet destinations** *(Correct)*
- [ ] monitoring and analyzing network traffic for potential network intrusion attacks
- [ ] identifying and blocking zero-day threats that manage to infiltrate the network
- [ ] blocking hidden malware from both suspicious and legitimate websites

> **Explanation:** Cisco Umbrella serves as a first line of defense for an organization by blocking requests to malicious internet destinations.


#### Q31. Which Cisco solution is used by Cisco Web Security Appliance to detect and correlate threats in real time?

- [ ] Cisco Umbrella
- [x] **Cisco Talos** *(Correct)*
- [ ] Cisco Threat Grid
- [ ] Cisco ISE

> **Explanation:** Cisco Web Security Appliance (WSA) is a web gateway that offers a wide range of security protection. It leverages Cisco Talos for real-time intelligence so that is can stay ahead of the evolving threat landscape and protect against the latest exploits.


#### Q32. Refer to the exhibit. Which two ACLs, if applied to the G0/1 interface of R2, would permit only the two LAN networks attached to R1 to access the network that connects to R2 G0/1 interface? (Choose two.)

![Exam 10 Q32 Exhibit](ccnp_encor_v8_checkpoint_images/exam10_05_i351358v2n1_282152.jpg)

access-list 4 permit 192.168.10.0 0.0.0.255

access-list 5 permit 192.168.10.0 0.0.0.63 access-list 5 permit 192.168.10.64 0.0.0.63

access-list 3 permit 192.168.10.128 0.0.0.63

access-list 1 permit 192.168.10.0 0.0.0.127

access-list 2 permit host 192.168.10.9 access-list 2 permit host 192.168.10.69

> **Explanation:** The permit 192.168.10.0 0.0.0.127 command ignores bit positions 1 through 7, which means that addresses 192.168.10.0 through 192.168.10.127 are allowed through. The two ACEs of permit 192.168.10.0 0.0.0.63 and permit 192.168.10.64 0.0.0.63 allow the same address range through the router.

---

## Exam 11: Modules 27–29 | Checkpoint Exam: Virtualization, Automation, and Programmability

*Source: [https://itexamanswers.net/chapters-27-29-virtualization-automation-and-programmability-exam-answers.html](https://itexamanswers.net/chapters-27-29-virtualization-automation-and-programmability-exam-answers.html)*

- Guest OS
- container image
- container
- virtual machine

> **Explanation:** A virtual machine is a software emulation of a physical server including a CPU, memory, network interface, and operating system.

#### Q2. What component enables VMs within a virtualized server environment to communicate with each other and with external networks?

- [ ] guest OS
- [ ] container engine
- [x] **vSwitch** *(Correct)*
- [ ] hypervisor

> **Explanation:** In a virtualized server the vSwitch is connected to external networks through physical NICs (pNICs) and to VMs through virtual NICs (vNICs).


#### Q3. What are three responsibilities of the the NFV virtualized infrastructure manager? (Choose three.)

- [ ] performing all FCAPS functions for VNFs
- [x] **managing and controlling NFVI hardware resources** *(Correct)*
- [x] **performing life cycle management of all NFVI resources** *(Correct)*
- [ ] creating, maintaining, and tearing down VNF network services
- [ ] creating an end-to-end network
- [x] **collecting performance measurements and fault information** *(Correct)*

> **Explanation:** Within the ETSI NFV architectural framework, it is the virtualized infrastructure manager that is responsible for managing and controlling the NFVI hardware resources of compute, storage, and network, and the virtualized resources.


#### Q4. Which two components of the ETSI NFV architectural framework make up the NFV management and orchestration (MANO)? (Choose two.)

- [ ] Virtualized Infrastructure Manager
- [ ] NFV infrastructure
- [x] **VNF manager** *(Correct)*
- [ ] OSS/BSS
- [x] **NFV orchestrator** *(Correct)*

> **Explanation:** In the ETSI NFV architectural framework the NFV orchestrator and VNF manager together are known as NFV management and orchestration (MANO).


#### Q5. In an Open vSwitch (OVS) architecture, which component resides in the kernel space and forwards packets from the network stack to the vNIC of the VM?

- [ ] emulated PCIe device
- [x] **vSwitch** *(Correct)*
- [ ] pNIC driver
- [ ] pNIC

> **Explanation:** The vSwitch is responsible for moving data from the network stack and sending it to the vNIC of the VM.


#### Q6. What term is used to define the software process that creates VMs and performs hardware abstraction to support VMs?

- [x] **hypervisor** *(Correct)*
- [ ] Virtualized Infrastructure Manager (VIM)
- [ ] container
- [ ] element manager

> **Explanation:** The hypervisor is virtualization software that performs hardware abstraction. It allows multiple VMs to run concurrently in the virtual environment.


#### Q7. What function does Cisco DNA Center provide as part of a Cisco enterprise NFV solution?

- [ ] VNF life cycle management, monitoring, device programmability, and hardware acceleration
- [ ] communication between different VNFs and to the outside world
- [ ] CPU, memory, and storage resources to run NVFs and applications
- [x] **VNF management and orchestration** *(Correct)*

> **Explanation:** The Cisco DNA Center provides the VNF management and orchestration (MANO) functionality to the Cisco Enterprise NFV solution.


#### Q8. Question as presented: Match each VNF term to its description. Place the options in the following order:

![Exam 11 Q8 Exhibit](ccnp_encor_v8_checkpoint_images/exam11_01_2025-06-11_154125.jpg)

| interrupt request (IRQ) | peripheral device |
| --- | --- |
| kernel | hardware signal sent to the CPU by an I/O device |
| I/O device | memory access method |
| direct memory access (DMA) | core part of an operating system |


#### Q9. What is a limitation when PCI Passthrough is deployed?

- [ ] CPU utilization in increased.
- [x] **VNFs cannot share pNICs.** *(Correct)*
- [ ] Traffic between VNFs must be switched by an external switch.
- [ ] A dedicated CPU core is required to poll pNICs and process incoming data.

> **Explanation:** PCI Passthrough was developed to increase packet throughput in an OVS environment. However, the downside to PCI Passthrough is that each pNIC is dedicated to a single VNF.


#### Q10. What is the function provided by the OSS/BSS components of the ETSI NFV architectural framework?

- [ ] They collect performance measurements and fault information.
- [x] **They support network systems and services that run business operations.** *(Correct)*
- [ ] They perform all FCAPS functions for VNFs.
- [ ] They perform life cycle management of all NFVI resources.

> **Explanation:** In the ETSI NFV achitectureal framework, the operations support system (OSS) supports network systems and services while the business support system (BSS) runs business operations.


#### Q11. Which two HTTP functions correspond to the UPDATE function in CRUD? (Choose two.)

- [x] **PUT** *(Correct)*
- [ ] DELETE
- [x] **PATCH** *(Correct)*
- [ ] GET
- [ ] POST

> **Explanation:** CRUD is an acronym that stands for CREATE, READ, UPDATE, and DELETE. The HTTP functions that correspond to CRUD functions are as follows: GET -> READ POST -> CREATE PUT/PATCH -> UPDATE DELETE -> DELETE


#### Q12. What are two syntax rules for writing a JSON array? (Choose two.)

- [ ] A semicolon separates the key and list of values.
- [ ] A space must separate each value in the array.
- [ ] The array can include only one value type.
- [x] **Values are enclosed in square brackets.** *(Correct)*
- [x] **Each value in the array is separated by a comma.** *(Correct)*

> **Explanation:** A JSON array is a collection of ordered values within square brackets [ ]. The values in the array are separated by a comma. For example "users" : ["bob", "alice", "eve"].


#### Q13. Refer to the exhibit. Which data format is used to represent the data for network automation applications?

![Exam 11 Q13 Exhibit](ccnp_encor_v8_checkpoint_images/exam11_02_i349060v2n1_347060.jpg)

- [ ] YAML
- [x] **XML** *(Correct)*
- [ ] JSON
- [ ] HTML

> **Explanation:** Common data formats that are used in many applications including network automation and programmability include these:

JavaScript Object Notation (JSON) - In JSON, the data known as an object is one or more key/value pairs enclosed in braces { }. Keys must be strings within double quotation marks " ". Keys and values are separated by a colon. eXtensible Markup Language (XML) - In XML, the data is enclosed within a related set of tags data. YAML Ain’t Markup Language (YAML) - In YAML, the data known as an object is one or more key value pairs. Key value pairs are separated by a colon without the use of quotation marks. YAML uses indentation to define its structure, without the use of brackets or commas.


#### Q14. Which API does the Cisco DNA Center controller use for user authentication?

- [ ] Fabric Device
- [ ] Network Device
- [ ] Authentication
- [x] **Token** *(Correct)*

> **Explanation:** The HTTP POST function is used to send the credentials to the Cisco DNA Center controller. The Cisco DNA Center uses basic authentication to pass a username and password to the Cisco DNA Center Token API to authenticate users.


#### Q15. Refer to the exhibit. What is the meaning of the config false statement under the observed-speed leaf node?

![Exam 11 Q15 Exhibit](ccnp_encor_v8_checkpoint_images/exam11_03_i351621v1n4_351619.jpg)

- [ ] The value of the leaf node is a comment string.
- [ ] The value of the leaf node is the default value.
- [x] **The value of the leaf node cannot be configured.** *(Correct)*
- [ ] The value of the leaf node has not been configured yet.

> **Explanation:** The leaf named observed-speed cannot be configured due to the config false command. The speeds in this leaf are auto-detected (observed); hence, it is not a configurable leaf.


#### Q16. Which statement describes the function of GitHub?

- [ ] It is an online game site.
- [ ] It is a service provider for virtualized servers and applications.
- [x] **It is a hosted web-based repository for code.** *(Correct)*
- [ ] It is an online storage service for personal files.

> **Explanation:** GitHub is a hosted web-based repository for code. It has capabilities for bug tracking, version control, and task management. Using GitHub is one of the easiest ways to track changes in program files, collaborate with other developers, and share code with the online community.


#### Q17. Which type of API is used to carry configuration changes from a network controller to individual network devices in network automation applications?

- [ ] lower layer
- [x] **southbound** *(Correct)*
- [ ] eastbound
- [ ] northbound

> **Explanation:** In network automation applications, when a network operator makes a change to the configuration of a network device in the management software of the controller, those changes are pushed down to the individual devices by using a southbound API. These devices can be routers, switches, or even wireless access points.


#### Q18. Refer to the exhibit. Which data format is used to represent the data for network automation applications?

![Exam 11 Q18 Exhibit](ccnp_encor_v8_checkpoint_images/exam11_04_i349059v2n1_347059.jpg)

- [x] **YAML** *(Correct)*
- [ ] JSON
- [ ] HTML
- [ ] XML

> **Explanation:** Common data formats that are used in many applications including network automation and programmability include these: - JavaScript Object Notation (JSON) - In JSON, the data known as an object is one or more key/value pairs enclosed in braces { }. Keys must be strings within double quotation marks " ". Keys and values are separated by a colon. - eXtensible Markup Language (XML) - In XML, the data is enclosed within a related set of tags

```ios
data
```

. - YAML Ain’t Markup Language (YAML) - In YAML, the data known as an object is one or more key value pairs. Key value pairs are separated by a colon without the use of quotation marks. YAML uses indentation to define its structure, without the use of brackets or commas.


#### Q19. A network administrator is checking and making configuration changes on a network device from home. What are two ways to secure the connection between the command-line interface (CLI) of the network device and the remote workstation used by the administrator? (Choose two.)

- [ ] through a Telnet connection
- [x] **through an SSH connection** *(Correct)*
- [ ] through a virtual terminal application
- [ ] through an HTTP interface
- [x] **through a VPN connection** *(Correct)*

> **Explanation:** The connection between a remote workstation and a network device in a company location can be secured by establishing an SSH or VPN connection first, because both solutions provide encrypted data transmission.


#### Q20. What is the characteristic of the Postman application that relates to using APIs?

- [ ] It provides a GUI to interact with remote workstations.
- [ ] It is a web-based application to connect to various network devices.
- [ ] It is a web-based email client.
- [x] **It uses a console-based approach to interact with APIs.** *(Correct)*

> **Explanation:** Postman is an application that makes it possible to interact with APIs using a console-based approach. Postman allows for the use of various data types and formats to interact with REST-based APIs.


#### Q21. The following program was created in Python.

```ios
user_input = int( input(" What is 3 * 2? "))

if (user_input = 6):

print (" Correct!")

else: print (" Incorrect...")
```

Why does the program result in an error?

- [x] **There should be double equal signs when checking conditional equality.** *(Correct)*
- [ ] The quotation mark is not needed in the print function.
- [ ] 3 * 2 does not equal 6.
- [ ] The user_input variable was not defined.

> **Explanation:** A single equal sign is used to assign a variable. This program should use double equal signs to check equality.


#### Q22. In a hosted Chef type of deployment, where is the Chef server located?

- [ ] on a LAN located near to the other chef components
- [x] **in the cloud** *(Correct)*
- [ ] on a workstation
- [ ] in the enterprise core

> **Explanation:** There are several types of deployment models for the Chef server. Chef Solo: The Chef server is hosted locally on the workstation. Chef client and server: This is a typical Chef deployment with distributed components. Hosted Chef: The Chef server is hosted in the cloud. Private Chef: All Chef components are within the same enterprise network.


#### Q23. Which term is used to describe a set of instructions for execution by the configuration management tool Puppet?

- [x] **Manifest** *(Correct)*
- [ ] Playbook
- [ ] Cookbook
- [ ] Pillar

> **Explanation:** The configuration management tool Puppet uses the name Manifest to describe the set of instructions to be executed.


#### Q24. Question as presented: Match the automation tool with the description.

![Exam 11 Exhibit](ccnp_encor_v8_checkpoint_images/exam11_05_2025-03-31_144551.jpg)

| SaltStack | configuration management tool built on Python |
| --- | --- |
| Chef | configuration management tool written in Ruby |
| Ansible | automation tool that uses playbooks written in YAML |
| Embedded Event Manager | software component of the Cisco IOS that automates tasks |


#### Q25. What is the SaltStack agent called that runs on nodes?

- [ ] station
- [ ] reactor
- [x] **minion** *(Correct)*
- [ ] chef

> **Explanation:** The SaltStack agent that runs on nodes is called a minion. SaltStack grains run on the minions to gather information and report back to the SaltStack master.


#### Q26. A student is studying in preparation for an interview for a job in programming and network automation. What is a characteristic of Ansible ?

- [x] **It is an agentless automation tool.** *(Correct)*
- [ ] It is a programming interface that communicates from a network controller to its management software.
- [ ] It is a hosted web-based repository that uses version control for storing and sharing code.
- [ ] It is a free online tool that can check the format of programmed files to verify that they have valid syntax.

Case 2:

- [ ] It is a markup programming language.
- [ ] It is a free online tool that can check the format of programmed files to verify that they have valid syntax.
- [ ] It is a hosted web-based repository that uses version control for storing and sharing code.
- [x] **It is a simple, open source automation tool that is capable of automating cloud provisioning, deployment of applications, and configuration management.** *(Correct)*


#### Q27. Which statement describes the Cisco Embedded Event Manager?

- [ ] It is a security policy management platform that provides highly secure network access control (NAC) to users and devices.
- [ ] It is a centralized management platform that aggregates and correlates threat events.
- [ ] It is a collector and aggregator of network telemetry data that performs network security analysis and monitoring.
- [x] **It is a Cisco IOS tool that allows engineers to build task automation software applets.** *(Correct)*

> **Explanation:** The Cisco Embedded Event Manager (EEM) is a Cisco IOS tool that uses software applets to automate tasks on a Cisco device. EEM is completely contained within the local device and needs no external scripting or monitoring device.


#### Q28. Which configuration management tool uses an agentless approach?

- [x] **Ansible** *(Correct)*
- [ ] Chef
- [ ] SaltStack
- [ ] Puppet

> **Explanation:** Ansible uses an agentless approach. Chef, Puppet, and SaltStack are agent-based.


#### Q29. Question as presented: Match the Ansible Playbook structure component to the use case.

![Exam 11 Exhibit](ccnp_encor_v8_checkpoint_images/exam11_06_2025-03-31_144803.jpg)

| task | issues show commands to retrieve output |
| --- | --- |
| playbook | enforces configuration and/or deployment steps |
| play | applies policies or configurations to a group of hosts |


#### Q30. In which type of deployment is the Chef server hosted in the cloud?

- [ ] private Chef
- [x] **hosted Chef** *(Correct)*
- [ ] Chef Solo
- [ ] Chef Client and Server

> **Explanation:** There are several types of deployment models for the Chef server. Chef Solo: The Chef server is hosted locally on the workstation. Chef Client and Server: This is a typical Chef deployment with distributed components. Hosted Chef: The Chef server is hosted in the cloud. Private Chef: All Chef components are within the same enterprise network.


#### Q31. What is a characteristic of the Cisco Embedded Event Manager?

- [ ] It uses playbooks written in YAML to deploy configuration changes.
- [x] **It is a software component of the Cisco IOS.** *(Correct)*
- [ ] It is built on Python and has a Python programming interface.
- [ ] It is an open source tool based on the Ruby language.

> **Explanation:** The Cisco Embedded Event Manager (EEM) is a Cisco IOS tool that uses software applets to automate tasks on a Cisco device. EEM is completely contained within the local device and needs no external scripting or monitoring device.


#### Q32. Which language is used to write Ansible playbooks?

- [ ] YANG
- [x] **YAML** *(Correct)*
- [ ] Python
- [ ] JSON

> **Explanation:** Ansible playbooks are written in YAML, which uses dictionaries similar to JSON in the use of key/value pairs.


#### Q33. A student is studying in preparation for an interview for a job in programming and network automation. What is a characteristic of Chef?

- [ ] It is a free online tool that can check the format of programmed files to verify that they have valid syntax.
- [ ] It is a hosted web-based repository that uses version control for storing and sharing code.
- [x] **It is an open source configuration management tool that is designed to automate configurations and operations of a network and server environment.** *(Correct)*
- [ ] It is a markup programming language.


#### Q34. A student is studying in preparation for an interview for a job in programming and network automation. What is a characteristic of GitHub ?

- [ ] It is an application that can interact with APIs using a console-based approach and allows various data types and formats to interact with REST-based APIs.
- [x] **It is a hosted web-based repository that uses version control for storing and sharing code.** *(Correct)*
- [ ] It is an acronym that describes functions that most applications or databases use to store or alter data.
- [ ] It is a data format that stores all of its information in key/value pairs and surrounds each object with curly braces.


#### Q35. A student is studying in preparation for an interview for a job in programming and network automation. What is a characteristic of CRUD?

- [ ] It is a data model that describes what can be configured, monitored, executed, and reset on a device.
- [ ] It is a markup programming language.
- [ ] It is a free online tool that can check the format of programmed files to verify that they have valid syntax.
- [x] **It is an acronym that describes functions that most applications or databases use to store or alter data.** *(Correct)*

> **Explanation:** CRUD is an acronym that stands for CREATE, READ, UPDATE, and DELETE. For example, in a SQL database, the CRUD functions are used to interact with or manipulate thedata stored in the database.


#### Q36. What is a characteristic of a virtual machine?

- [ ] It is lightweight and small in size.
- [ ] It leverages the kernel of the host OS for fast load times.
- [x] **It is equipped with a guest OS.** *(Correct)*
- [ ] It includes only components required to run an application.

> **Explanation:** A virtual machne ts a software emulation of a physical server including a CPU, memory, network interface, and guest operating system


#### Q37. What is JSON?

- [ ] It is a database.
- [ ] It is a compiled programming language.
- [x] **It is a data format for storing and transporting data.** *(Correct)*
- [ ] It is a scripting language.

> **Explanation:** JavaScript Object Notation (JSON) is a data format used by applications to store and transport data.


#### Q38. A student is studying in preparation for an interview for a job in programming and network automation. What is a characteristic of SaltStack SSH ?

- [ ] It is a programming interface that takes changes made to the management software and pushes the changes down to the individual devices.
- [ ] It is an acronym that describes functions that most applications or databases use to store or alter data.
- [ ] It is a programming interface that communicates from a network controller to its management software.
- [x] **It is an agentless option of a configuration management tool that allows users to run commands without having to install an agent on the remote device or node.** *(Correct)*


#### Q39. A student is studying in preparation for an interview for a job in programming and network automation. What is a characteristic of Puppet ?

- [ ] It is a free online tool that can check the format of programmed files to verify that they have valid syntax.
- [x] **It is a configuration management and automation tool with a downloadable Cisco module to support Cisco devices.** *(Correct)*
- [ ] It is a hosted web-based repository that uses version control for storing and sharing code.
- [ ] It is a markup programming language.

---

## Exam 12: ENCOR Skills Assessment (Scenario 1 and 2)

*Source: [https://itexamanswers.net/ccnp-v8-encor-skills-assessment-scenario-1-2-exam-answers.html](https://itexamanswers.net/ccnp-v8-encor-skills-assessment-scenario-1-2-exam-answers.html)*

- Scenario 2
- Scenario 1

- ENCOR Skills Assessment (Scenario 2) Topology Addressing Table Objectives Background / Scenario Required Resources Instructions Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing Part 2: Configure VRF and Static Routing Part 3: Configure L2 Network Part 4: Configure Security Device Configurations (Answers) Part 2: VRF and Static Routing (student configures) Part 3 Switching (student configures) Part 4: Security (Student configures) Device Configurations (Final)
- ENCOR Skills Assessment (Scenario 1) Topology Addressing Table Objectives Background / Scenario Required Resources Instructions Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing Part 2: Configure the Layer 2 Network and Host Support Part 3: Configure Routing Protocols Part 4: Configure First Hop Redundancy Part 5: Security Part 6: Configure Network Management Features Part 7: Cleanup Device Configurations (Answers) Part 2 Commands Part 3 Commands (Routing Protocols) Part 4 Commands (FHRP/SLA) Part 5 Commands (Security) Part 6 Commands (Net Management) Device Configurations (Final)
- ENCOR Skills Assessment (Scenario 1) Topology Addressing Table Objectives Background / Scenario Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing Part 2: Configure the Layer 2 Network and Host Support Part 3: Configure Routing Protocols Part 4: Configure First Hop Redundancy Part 5: Security Part 6: Configure Network Management Features Part 7: Cleanup Device Configurations (Answers) Part 2 Commands Part 3 Commands (Routing Protocols) Part 4 Commands (FHRP/SLA) Part 5 Commands (Security) Part 6 Commands (Net Management) Device Configurations (Final)

### ENCOR Skills Assessment (Scenario 2)

Instructor Note: Red font color or gray highlights indicate text that appears in the instructor copy only.

#### Topology

![Exam 12 Topology](ccnp_encor_v8_checkpoint_images/exam12_01_8.7.21.jpg)

#### Addressing Table

| Device | Interface | IPv4 Address | IPv6 Address | IPv6 Link-Local |
| --- | --- | --- | --- | --- |
| R1 | G0/0/0.1 | 10.0.12.1/24 | 2001:db8:acad:12::1/64 | fe80::1:1 |
| G0/0/0.2 | 10.0.12.1/24 | 2001:db8:acad:12::1/64 | fe80::1:2 |  |
| G0/0/1.1 | 10.0.113.1/24 | 2001:db8:acad:113::1/64 | fe80::1:3 |  |
| G0/0/1.2 | 10.0.108.1/24 | 2001:db8:acad:108::1/64 | fe80::1:4 |  |
| R2 | G0/0/0.1 | 10.0.12.2/24 | 2001:db8:acad:12::2/64 | fe80::2:1 |
| G0/0/0.2 | 10.0.12.2/24 | 2001:db8:acad:12::2/64 | fe80::2:2 |  |
| G0/0/1.1 | 10.0.23.2/24 | 2001:db8:acad:23::2/64 | fe80::2:3 |  |
| G0/0/1.2 | 10.0.23.2/24 | 2001:db8:acad:23::2/64 | fe80::2:4 |  |
| R3 | G0/0/0.1 | 10.0.23.3/24 | 2001:db8:acad:23::3/64 | fe80::3:1 |
| G0/0/0.2 | 10.0.23.3/24 | 2001:db8:acad:23::3/64 | fe80::3:2 |  |
| G0/0/1.1 | 10.0.213.1/24 | 2001:db8:acad:213::1/64 | fe80::3:3 |  |
| G0/0/1.2 | 10.0.208.1/24 | 2001:db8:acad:208::1/64 | fe80::3:4 |  |
| PC1 | NIC | 10.0.113.50/24 | 2001:db8:acad:113::50/64 | EUI-64 |
| PC2 | NIC | 10.0.213.50/24 | 2001:db8:acad:213::50/64 | EUI-64 |
| PC3 | NIC | 10.0.108.50/24 | 2001:db8:acad:108::50/64 | EUI-64 |
| PC4 | NIC | 10.0.208.50/24 | 2001:db8:acad:208::50/64 | EUI-64 |

#### Objectives

- Part 1: Build the Network and Configure Basic Device Settings.
- Part 2: Configure VRF and Static Routing
- Part 3: Configure L2 Network
- Part 4: Configure Security
- Part 5: Cleanup

#### Background / Scenario

In this skills assessment, you are responsible for completing the multi-VRF configuration of the network supporting “General Users” and “Special Users”. Upon completion, there should be full end-to-end reachability and the two groups should not be able to communicate with each other. Be sure to verify that your configurations meet the provided specifications and that the devices perform as required.

Note: The routers used with CCNP hands-on labs are Cisco 4221s with Cisco IOS XE Release 16.9.4 (universalk9 image). The switches used in the labs are Cisco Catalyst 3650s with Cisco IOS XE Release 16.9.4 (universalk9 image) and Cisco Catalyst 2960s with Cisco IOS Release 15.2(2) (lanbasek9 image). Other routers, switches, and Cisco IOS versions can be used. Depending on the model and Cisco IOS version, the commands available and the output produced might vary from what is shown in the labs.

Note: Make sure that the switches have been erased and have no startup configurations. If you are unsure, contact your instructor.

Note: The default Switch Database Manager (SDM) template on a Catalyst 2960 does not support IPv6. You must change the default SDM template to the dual-ipv4-and-ipv6 default template using the sdm prefer dual-ipv4-and-ipv6 default global configuration command. Changing the template will require a reboot.

Instructor Note: Refer to the Instructor Lab Manual for the procedures to initialize and reload devices. Instructor Note: This skills assessment presumes that Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing is not a graded or timed component of the exercise. Instructor Note: In the interest of time, it may be appropriate to modify some of the requirements from “all devices” to a select device.

#### Required Resources

- 3 Routers (Cisco 4221 with Cisco IOS XE Release 16.9.4 universal image or comparable)
- 2 Switches (Cisco 3650 with Cisco IOS XE release 16.9.4 universal image or comparable)
- 1 Switch (Cisco 2960 with Cisco IOS release 15.2 lanbase image or comparable)
- 4 PCs (Choice of operating system with a terminal emulation program)
- Console cables to configure the Cisco IOS devices via the console ports
- Ethernet cables as shown in the topology

#### Instructions

#### Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing

In Part 1, you will set up the network topology and configure basic settings.

Attach the devices as shown in the topology diagram, and cable as necessary.

a. Console into each device, enter global configuration mode, and apply the basic settings. The startup configurations for each device are provided below.

Router R1

```ios
hostname R1
ipv6 unicast-routing
no ip domain lookup
banner motd # R1, ENCOR Skills Assessment, Scenario 2 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
```

Router R2

```ios
hostname R2
ipv6 unicast-routing
no ip domain lookup
banner motd # R2, ENCOR Skills Assessment, Scenario 2 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
```

Router R3

```ios
hostname R3
ipv6 unicast-routing
no ip domain lookup
banner motd # R3, ENCOR Skills Assessment, Scenario 2 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
```

Switch D1

```ios
hostname D1
ip routing
ipv6 unicast-routing
no ip domain lookup
banner motd # D1, ENCOR Skills Assessment, Scenario 2 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 8
 name General-Users
 exit
vlan 13
 name Special-Users
 exit
```

Switch D2

```ios
hostname D2
ip routing
ipv6 unicast-routing
no ip domain lookup
banner motd # D2, ENCOR Skills Assessment, Scenario 2 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 8
 name General-Users
 exit
vlan 13
 name Special-Users
 exit
```

Switch A1

```ios
hostname A1
ipv6 unicast-routing
no ip domain lookup
banner motd # A1, ENCOR Skills Assessment, Scenario 2 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 8
 name General-Users
 exit
```

b. Save the running configuration to startup-config on all devices.

c. Configure PC1, PC2, PC3, and PC4 host addressing as shown in the addressing table.

#### Part 2: Configure VRF and Static Routing

In this part of the Skills Assessment, you will configure VRF-Lite on all three routers and the appropriate static routes to support end-to-end reachability. At the end of this part, R1 should be able to ping R3 in each VRF.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 2.1 | On R1, R2, and R3, configure VRF-Lite VRFs as shown in the topology diagram. | Configure two VRFs: • General-Users • Special-Users The VRFs must support IPv4 and IPv6. | 12 |
| 2.2 | On R1, R2, and R3, configure IPv4 and IPv6 interfaces on each VRF as detailed in the addressing table above. | All routers will use Router-On-A-Stick on their G0/0/1.x interfaces to support separation of the VRFs. Sub-interface 1: • In the Special Users VRF • Use dot1q encapsulation 13 • IPv4 and IPv6 GUA and link-local addresses • Enable the interfaces Sub-interface 2: • In the General Users VRF • Use dot1q encapsulation 8 • IPv4 and IPv6 GUA and link-local addresses • Enable the interfaces | 12 |
| 2.3 | On R1 and R3, configure default static routes pointing to R2. | Configure VRF static routes for both IPv4 and IPv6 in both VRFs. | 8 |
| 2.4 | Verify connectivity in each VRF. | From R1, verify connectivity to R3: • ping vrf General-Users 10.0.208.1 • ping vrf General-Users 2001:db8:acad:208::1 • ping vrf Special-Users 10.0.213.1 • ping vrf Special-Users 2001:db8:acad:213::1 | 4 |

Note: R1 will not be able to ping PC2 or PC 4 yet.

Instructor Verification:

Verify VRF configuration and address assignment using the show ip vrf interfaces command. (Tasks 2.1 and 2.2)

```ios
R1# show ip vrf interfaces
Interface              IP-Address      VRF                              Protocol
Gi0/0/0.2              10.0.12.1       General-Users                    up
Gi0/0/1.2              10.0.108.1      General-Users                    up
Gi0/0/0.1              10.0.12.1       Special-Users                    up
Gi0/0/1.1              10.0.113.1      Special-Users                    up

R2# show ip vrf interfaces
Interface              IP-Address      VRF                              Protocol
Gi0/0/1.2              10.0.23.2       General-Users                    up
Gi0/0/0.2              10.0.12.2       General-Users                    up
Gi0/0/1.1              10.0.23.2       Special-Users                    up
Gi0/0/0.1              10.0.12.2       Special-Users                    up

R3# show ip vrf interfaces
Interface              IP-Address      VRF                              Protocol
Gi0/0/0.2              10.0.23.3       General-Users                    up
Gi0/0/1.2              10.0.208.1      General-Users                    up
Gi0/0/0.1              10.0.23.3       Special-Users                    up
Gi0/0/1.1              10.0.213.1      Special-Users                    up
```

Verify the static routes (Task 2.3)

```ios
R1# show run | inc route
ip route vrf General-Users 0.0.0.0 0.0.0.0 10.0.12.2
ip route vrf Special-Users 0.0.0.0 0.0.0.0 10.0.12.2
ipv6 route vrf General-Users ::/0 2001:DB8:ACAD:12::2
ipv6 route vrf Special-Users ::/0 2001:DB8:ACAD:12::2

R2# show run | inc route
ip route vrf General-Users 10.0.108.0 255.255.255.0 10.0.12.1
ip route vrf General-Users 10.0.208.0 255.255.255.0 10.0.23.3
ip route vrf Special-Users 10.0.113.0 255.255.255.0 10.0.12.1
ip route vrf Special-Users 10.0.213.0 255.255.255.0 10.0.23.3
ipv6 route vrf General-Users 2001:DB8:ACAD:108::/64 2001:DB8:ACAD:12::1
ipv6 route vrf Special-Users 2001:DB8:ACAD:113::/64 2001:DB8:ACAD:12::1
ipv6 route vrf General-Users 2001:DB8:ACAD:208::/64 2001:DB8:ACAD:23::3
ipv6 route vrf Special-Users 2001:DB8:ACAD:213::/64 2001:DB8:ACAD:23::3

R3# show run | inc route
ip route vrf General-Users 0.0.0.0 0.0.0.0 10.0.23.2
ip route vrf Special-Users 0.0.0.0 0.0.0.0 10.0.23.2
ipv6 route vrf Special-Users ::/0 2001:DB8:ACAD:23::2
ipv6 route vrf General-Users ::/0 2001:DB8:ACAD:23::2
```

Verify IPv4 and IPv6 pings of R3 from R1; all pings should be successful. (Task 2.4)

```ios
R1# ping vrf General-Users 10.0.208.1
Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 10.0.208.1, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/1 ms

R1# ping vrf General-Users 2001:db8:acad:208::1
Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 2001:DB8:ACAD:208::1, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/1 ms

R1# ping vrf Special-Users 10.0.213.1
Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 10.0.213.1, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/2 ms

R1# ping vrf Special-Users 2001:db8:acad:213::1
Type escape sequence to abort.
Sending 5, 100-byte ICMP Echos to 2001:DB8:ACAD:213::1, timeout is 2 seconds:
!!!!!
Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/1 ms
```

#### Part 3: Configure L2 Network

In this part, you will configure the switches to support host connectivity.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 3.1 | On D1, D2, and A1, disable all interfaces. | On D1 and D2, shutdown G1/0/1 to G1/0/24. On A1, shutdown F0/1 – F0/24, G0/1 – G0/2. | 2 |
| 3.2 | On D1 and D2, configure the trunk links to R1 and R3. | Configure and enable the G1/0/11 link as a trunk link. | 4 |
| 3.3 | On D1 and A1, configure the EtherChannel. | On D1, configure and enable: • Interface G1/0/5 and G1/0/6 • Port Channel 1 using PAgP On A1, configure enable: • Interface F0/1 and F0/2 • Port Channel 1 using PAgP | 8 |
| 3.4 | On D1, D2, and A1, configure access ports for PC1, PC2, PC3, and PC4. | Configure and enable the access ports as follows: • On D1, configure interface G1/0/23 as an access port in VLAN 13 and enable Portfast. • On D2, configure interface G1/0/23 as an access port in VLAN 13 and enable Portfast. • On D2, configure interface G1/0/24 as an access port in VLAN 8 and enable Portfast. • On A1, configure interface F0/23 as an access port in VLAN 8 and enable Portfast. | 6 |
| 3.5 | Verify PC to PC connectivity. | From PC1, verify IPv4 and IPv6 connectivity to PC2. From PC3, verify IPv4 and IPv6 connectivity to PC4. | 4 |

Instructor Verification:

Issue the command show interfaces trunk to verify trunk connectivity and settings.

```ios
D1# show interfaces trunk

Port        Mode             Encapsulation  Status        Native vlan
Gi1/0/11    on               802.1q         trunking      1
Po1         on               802.1q         trunking      1
Port        Vlans allowed on trunk
Gi1/0/11    1-4094
Po1         1-4094

Port        Vlans allowed and active in management domain
Gi1/0/11    1,8,13
Po1         1,8,13

Port        Vlans in spanning tree forwarding state and not pruned
Gi1/0/11    1,8,13
Po1         1,8,13
```

Issue the command show etherchannel summary to verify the etherchannel settings.

```ios
D1# show etherchannel summary
Flags:  D - down        P - bundled in port-channel
        I - stand-alone s - suspended
        H - Hot-standby (LACP only)
        R - Layer3      S - Layer2
        U - in use      f - failed to allocate aggregator

        M - not in use, minimum links not met
        u - unsuitable for bundling
        w - waiting to be aggregated
        d - default port

        A - formed by Auto LAG

Number of channel-groups in use: 1
Number of aggregators:           1

Group  Port-channel  Protocol    Ports
------+-------------+-----------+-----------------------------------------------
1      Po1(SU)         PAgP        Gi1/0/5(P)    Gi1/0/6(P)
```

Issue the command show run interface g1/0/23 or show run interface f0/23 to validate host port settings.

```ios
D1# show run interface g1/0/23
Building configuration...

Current configuration : 114 bytes
!
interface GigabitEthernet1/0/23
 switchport access vlan 13
 switchport mode access
 spanning-tree portfast
```

Verify that PC1 can reach PC2. IPv4 and IPv6 pings from PC1 to PC2 are successful.

Verify that PC3 can reach PC4. IPv4 and IPv6 pings from PC3 to PC4 are successful.

Note: PC1 and PC2 cannot ping PC3 or PC4.

#### Part 4: Configure Security

In this part you will configure various security mechanisms on the devices in the topology.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 5.1 | On all devices, secure privileged EXE mode. | Configure an enable secret as follows: • Algorithm type: SCRYPT • Password: cisco12345cisco . | 6 |
| 5.2 | On all devices, create a local user account. | Configure a local user: • Name: admin • Privilege level: 15 • Algorithm type: SCRYPT • Password: cisco12345cisco . | 6 |
| 5.3 | On all devices, enable AAA and enable AAA authentication. | Enable AAA authentication using the local database on all lines. | 2 |

Instructor Verification:

Issue the command show run | include aaa|username to verify that the AAA settings are configured.

```ios
D2# show run | include aaa|username
aaa new-model
aaa authentication login default local
aaa session-id common
username admin privilege 15 secret 9 $9$XjgowiPNCh.RRk$CwCEW/a6DqO12aRmLFaBfhhJPW.V/7KuJaqHS5m4RmU
```

#### Device Configurations (Answers)

Listed below are the configuration commands used to create the skills assessment

#### Part 2: VRF and Static Routing (student configures)

```ios
vrf definition General-Users
 address-family ipv4
 address-family ipv6
 exit
 vrf definition Special-Users
 address-family ipv4
 address-family ipv6
 exit
 interface g0/0/0.1
  encapsulation dot1q 13
  vrf forwarding Special-Users
  ip address 10.0.12.1 255.255.255.0
  ipv6 address fe80::1:1 link-local
  ipv6 address 2001:db8:acad:12::1/64
  no shutdown
  exit
 interface g0/0/0.2
  encapsulation dot1q 8
  vrf forwarding General-Users
  ip address 10.0.12.1 255.255.255.0
  ipv6 address fe80::1:2 link-local
  ipv6 address 2001:db8:acad:12::1/64
  no shutdown
  exit
 interface g0/0/0
  no ip address
  no shutdown
  exit
 interface g0/0/1.1
  encapsulation dot1q 13
  vrf forwarding Special-Users
  ip address 10.0.113.1 255.255.255.0
  ipv6 address fe80::1:3 link-local
  ipv6 address 2001:db8:acad:113::1/64
  no shutdown
  exit
 interface g0/0/1.2
  encapsulation dot1q 8
  vrf forward General-Users
  ip address 10.0.108.1 255.255.255.0
  ipv6 address fe80::1:4 link-local
  ipv6 address 2001:db8:acad:108::1/64
  no shutdown
  exit
 interface g0/0/1
  no ip address
  no shutdown
  exit
 ip route vrf Special-Users 0.0.0.0 0.0.0.0 10.0.12.2
 ip route vrf General-Users 0.0.0.0 0.0.0.0 10.0.12.2
 ipv6 route vrf Special-Users ::/0 2001:db8:acad:12::2
 ipv6 route vrf General-Users ::/0 2001:db8:acad:12::2
 end
```

```ios
vrf definition General-Users
 address-family ipv4
 address-family ipv6
 exit
 vrf definition Special-Users
 address-family ipv4
 address-family ipv6
 exit
 interface g0/0/0.1
  encapsulation dot1q 13
  vrf forwarding Special-Users
  ip address 10.0.12.2 255.255.255.0
  ipv6 address fe80::2:1 link-local
  ipv6 address 2001:db8:acad:12::2/64
  no shutdown
  exit
 interface g0/0/0.2
  encapsulation dot1q 8
  vrf forwarding General-Users
  ip address 10.0.12.2 255.255.255.0
  ipv6 address fe80::2:2 link-local
  ipv6 address 2001:db8:acad:12::2/64
  no shutdown
  exit
 interface g0/0/0
  no ip address
  no shutdown
  exit
 interface g0/0/1.1
  encapsulation dot1q 13
  vrf forwarding Special-Users
  ip address 10.0.23.2 255.255.255.0
  ipv6 address fe80::2:3 link-local
  ipv6 address 2001:db8:acad:23::2/64
  no shutdown
  exit
 interface g0/0/1.2
  encapsulation dot1q 8
  vrf forwarding General-Users
  ip address 10.0.23.2 255.255.255.0
  ipv6 address fe80::2:4 link-local
  ipv6 address 2001:db8:acad:23::2/64
  no shutdown
  exit
 interface g0/0/1
  no ip address
  no shutdown
  exit
 ip route vrf Special-Users 10.0.113.0 255.255.255.0 10.0.12.1
 ip route vrf Special-Users 10.0.213.0 255.255.255.0 10.0.23.3
 ipv6 route vrf Special-Users 2001:db8:acad:113::/64 2001:db8:acad:12::1
 ipv6 route vrf Special-Users 2001:db8:acad:213::/64 2001:db8:acad:23::3
 ip route vrf General-Users 10.0.108.0 255.255.255.0 10.0.12.1
 ip route vrf General-Users 10.0.208.0 255.255.255.0 10.0.23.3
 ipv6 route vrf General-Users 2001:db8:acad:108::/64 2001:db8:acad:12::1
 ipv6 route vrf General-Users 2001:db8:acad:208::/64 2001:db8:acad:23::3
 end
```

```ios
vrf definition General-Users
 address-family ipv4
 address-family ipv6
 exit
 vrf definition Special-Users
 address-family ipv4
 address-family ipv6
 exit
interface g0/0/0.1
  encapsulation dot1q 13
  vrf forwarding Special-Users
  ip address 10.0.23.3 255.255.255.0
  ipv6 address fe80::3:1 link-local
  ipv6 address 2001:db8:acad:23::3/64
  no shutdown
  exit
 interface g0/0/0.2
  encapsulation dot1q 8
  vrf forwarding General-Users
  ip address 10.0.23.3 255.255.255.0
  ipv6 address fe80::3:2 link-local
  ipv6 address 2001:db8:acad:23::3/64
  no shutdown
  exit
 interface g0/0/0
  no ip address
  no shutdown
  exit
 interface g0/0/1.1
  encapsulation dot1q 13
  vrf forwarding Special-Users
  ip address 10.0.213.1 255.255.255.0
  ipv6 address fe80::3:3 link-local
  ipv6 address 2001:db8:acad:213::1/64
  no shutdown
  exit
 interface g0/0/1.2
  encapsulation dot1q 8
  vrf forward General-Users
  ip address 10.0.208.1 255.255.255.0
  ipv6 address fe80::3:4 link-local
  ipv6 address 2001:db8:acad:208::1/64
  no shutdown
  exit
interface g0/0/1
  no ip address
  no shutdown
  exit
ip route vrf Special-Users 0.0.0.0 0.0.0.0 10.0.23.2
 ip route vrf General-Users 0.0.0.0 0.0.0.0 10.0.23.2
 ipv6 route vrf Special-Users ::/0 2001:db8:acad:23::2
 ipv6 route vrf General-Users ::/0 2001:db8:acad:23::2
```

#### Part 3 Switching (student configures)

```ios
interface range g1/0/1-24
 shutdown
 exit
interface g1/0/11
 switchport mode trunk
 no shutdown
 exit
!
interface g1/0/23
 switchport mode access
 switchport access vlan 13
 spanning-tree portfast
 no shutdown
 exit
interface range g1/0/5-6
 switchport mode trunk
 channel-group 1 mode desirable
 no shutdown
 exit
```

```ios
interface range g1/0/1-24
 shutdown
 exit
interface g1/0/11
 switchport mode trunk
 no shutdown
 exit
!
interface g1/0/23
 switchport mode access
 switchport access vlan 13
 spanning-tree portfast
 no shutdown
 exit
interface g1/0/24
 switchport mode access
 switchport access vlan 8
 spanning-tree portfast
 no shutdown
 exit
```

```ios
interface range f0/1-24, g0/1-2
 shutdown
 exit
interface f0/23
 switchport mode access
 switchport access vlan 8
 spanning-tree portfast
 no shutdown
 exit
interface range f0/1-2
 switchport mode trunk
 channel-group 1 mode desirable
 no shutdown
 exit
```

#### Part 4: Security (Student configures)

```ios
-------------------------------------
All devices:
enable algorithm-type scrypt secret cisco12345cisco
username admin privilege 15 algorithm-type scrypt secret cisco12345cisco
aaa new-model
aaa authentication login default local
end
```

#### Device Configurations (Final)

```ios
R1# show run
Building configuration...


Current configuration : 2434 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R1
!
boot-start-marker
boot-end-marker
!
!
vrf definition General-Users
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
vrf definition Special-Users
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
enable secret 9 $9$zoLy2xVn9zcnb.$CFCHOBcQkjBm2C8a7VzDkhM2DCYnF9/aSc4B/FRXO2k
!
aaa new-model
!
aaa authentication login default local
!
aaa session-id common
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username admin privilege 15 secret 9 $9$5N85J1uzgRjVpE$z4mPVfXwPae5qgqpwIC6UgVMGb8Ryf1h9oNg79qhLDc
!
redundancy
 mode none
!
interface GigabitEthernet0/0/0
 no ip address
 negotiation auto
!
interface GigabitEthernet0/0/0.1
 encapsulation dot1Q 13
 vrf forwarding Special-Users
 ip address 10.0.12.1 255.255.255.0
 ipv6 address FE80::1:1 link-local
 ipv6 address 2001:DB8:ACAD:12::1/64
!
interface GigabitEthernet0/0/0.2
 encapsulation dot1Q 8
 vrf forwarding General-Users
 ip address 10.0.12.1 255.255.255.0
 ipv6 address FE80::1:2 link-local
 ipv6 address 2001:DB8:ACAD:12::1/64
!
interface GigabitEthernet0/0/1
 no ip address
 negotiation auto
!
interface GigabitEthernet0/0/1.1
 encapsulation dot1Q 13
 vrf forwarding Special-Users
 ip address 10.0.113.1 255.255.255.0
 ipv6 address FE80::1:3 link-local
 ipv6 address 2001:DB8:ACAD:113::1/64
!
interface GigabitEthernet0/0/1.2
 encapsulation dot1Q 8
 vrf forwarding General-Users
 ip address 10.0.108.1 255.255.255.0
 ipv6 address FE80::1:4 link-local
 ipv6 address 2001:DB8:ACAD:108::1/64
!
interface Serial0/1/0
 no ip address
!
interface Serial0/1/1
 no ip address
!
ip forward-protocol nd
no ip http server
ip http secure-server
ip route vrf General-Users 0.0.0.0 0.0.0.0 10.0.12.2
ip route vrf Special-Users 0.0.0.0 0.0.0.0 10.0.12.2
!
ipv6 route vrf General-Users ::/0 2001:DB8:ACAD:12::2
ipv6 route vrf Special-Users ::/0 2001:DB8:ACAD:12::2
!
control-plane
!
banner motd ^C R1, ENCOR Skills Assessment, Scenario 2 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
 login
!
end
```

```ios
R2# show run
Building configuration...


Current configuration : 2674 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R2
!
boot-start-marker
boot-end-marker
!
!
vrf definition General-Users
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
enable secret 9 $9$zoLy2xVn9zcnb.$CFCHOBcQkjBm2C8a7VzDkhM2DCYnF9/aSc4B/FRXO2k
!
vrf definition Special-Users
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
aaa new-model
!
aaa authentication login default local
!
aaa session-id common
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username admin privilege 15 secret 9 $9$5N85J1uzgRjVpE$z4mPVfXwPae5qgqpwIC6UgVMGb8Ryf1h9oNg79qhLDc
!
redundancy
 mode none
!
interface GigabitEthernet0/0/0
 no ip address
 negotiation auto
!
interface GigabitEthernet0/0/0.1
 encapsulation dot1Q 13
 vrf forwarding Special-Users
 ip address 10.0.12.2 255.255.255.0
 ipv6 address FE80::2:1 link-local
 ipv6 address 2001:DB8:ACAD:12::2/64
!
interface GigabitEthernet0/0/0.2
 encapsulation dot1Q 8
 vrf forwarding General-Users
 ip address 10.0.12.2 255.255.255.0
 ipv6 address FE80::2:2 link-local
 ipv6 address 2001:DB8:ACAD:12::2/64
!
interface GigabitEthernet0/0/1
 no ip address
 negotiation auto
!
interface GigabitEthernet0/0/1.1
 encapsulation dot1Q 13
 vrf forwarding Special-Users
 ip address 10.0.23.2 255.255.255.0
 ipv6 address FE80::2:3 link-local
 ipv6 address 2001:DB8:ACAD:23::2/64
!
interface GigabitEthernet0/0/1.2
 encapsulation dot1Q 8
 vrf forwarding General-Users
 ip address 10.0.23.2 255.255.255.0
 ipv6 address FE80::2:4 link-local
 ipv6 address 2001:DB8:ACAD:23::2/64
!
ip forward-protocol nd
no ip http server
ip http secure-server
ip route vrf General-Users 10.0.108.0 255.255.255.0 10.0.12.1
ip route vrf General-Users 10.0.208.0 255.255.255.0 10.0.23.3
ip route vrf Special-Users 10.0.113.0 255.255.255.0 10.0.12.1
ip route vrf Special-Users 10.0.213.0 255.255.255.0 10.0.23.3
!
ipv6 route vrf General-Users 2001:DB8:ACAD:108::/64 2001:DB8:ACAD:12::1
ipv6 route vrf Special-Users 2001:DB8:ACAD:113::/64 2001:DB8:ACAD:12::1
ipv6 route vrf General-Users 2001:DB8:ACAD:208::/64 2001:DB8:ACAD:23::3
ipv6 route vrf Special-Users 2001:DB8:ACAD:213::/64 2001:DB8:ACAD:23::3
!
control-plane
!
banner motd ^C R2, ENCOR Skills Assessment, Scenario 2 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
 login
!
end
```

```ios
R3# show run
Building configuration...


Current configuration : 2434 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R3
!
boot-start-marker
boot-end-marker
!
vrf definition General-Users
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
vrf definition Special-Users
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
enable secret 9 $9$PwSQjbwwojphpx$kxgrCz2K13dVjqVMGVfM1OkVGxXrjPNlKnV1o3abOTM
!
aaa new-model
!
aaa authentication login default local
!
aaa session-id common
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username admin privilege 15 secret 9 $9$ILYL84y3fxGxkx$WJfkbltPJt6.SeJjc6/VqwkVwTimtfdZX6qMMZOh0TI
!
redundancy
 mode none
!
interface GigabitEthernet0/0/0
 no ip address
 negotiation auto
!
interface GigabitEthernet0/0/0.1
 encapsulation dot1Q 13
 vrf forwarding Special-Users
 ip address 10.0.23.3 255.255.255.0
 ipv6 address FE80::3:1 link-local
 ipv6 address 2001:DB8:ACAD:23::3/64
!
interface GigabitEthernet0/0/0.2
 encapsulation dot1Q 8
 vrf forwarding General-Users
 ip address 10.0.23.3 255.255.255.0
 ipv6 address FE80::3:2 link-local
 ipv6 address 2001:DB8:ACAD:23::3/64
!
interface GigabitEthernet0/0/1
 no ip address
 negotiation auto
!
interface GigabitEthernet0/0/1.1
 encapsulation dot1Q 13
 vrf forwarding Special-Users
 ip address 10.0.213.1 255.255.255.0
 ipv6 address FE80::3:3 link-local
 ipv6 address 2001:DB8:ACAD:213::1/64
!
interface GigabitEthernet0/0/1.2
 encapsulation dot1Q 8
 vrf forwarding General-Users
 ip address 10.0.208.1 255.255.255.0
 ipv6 address FE80::3:4 link-local
 ipv6 address 2001:DB8:ACAD:208::1/64
!
interface Serial0/1/0
 no ip address
!
interface Serial0/1/1
 no ip address
!
ip forward-protocol nd
no ip http server
ip http secure-server
ip route vrf General-Users 0.0.0.0 0.0.0.0 10.0.23.2
ip route vrf Special-Users 0.0.0.0 0.0.0.0 10.0.23.2
!
ipv6 route vrf General-Users ::/0 2001:DB8:ACAD:23::2
ipv6 route vrf Special-Users ::/0 2001:DB8:ACAD:23::2
!
control-plane
!
banner motd ^C R3, ENCOR Skills Assessment, Scenario 2 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
 login
!
end
```

```ios
D1# show run
Building configuration...

Current configuration : 6728 bytes
!
version 16.9
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
! Call-home is enabled by Smart-Licensing.
service call-home
no platform punt-keepalive disable-kernel-core
!
hostname D1
!
vrf definition Mgmt-vrf
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
enable secret 9 $9$KO1AyAeTmlkCWU$BjMAxCL19u6FHKKf/81lRNmFhlBHC.rR0Bbw7.i9iNA
!
aaa new-model
!
aaa authentication login default local
!
aaa session-id common
switch 1 provision ws-c3650-24ps
!
ip routing
!
no ip domain lookup
!
login on-success log
ipv6 unicast-routing
!
license boot level ipservicesk9
!
diagnostic bootup level minimal
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
!
username admin privilege 15 secret 9 $9$x8R/b5GOdIKyqU$ewYxQctKHyXyOSHvPXM6.WvzvhfrIkCoxPygXDmyTxQ
!
redundancy
 mode sso
!
transceiver type all
 monitoring
!
class-map match-any system-cpp-police-topology-control
  description Topology control
class-map match-any system-cpp-police-sw-forward
  description Sw forwarding, L2 LVX data, LOGGING
class-map match-any system-cpp-default
  description Inter FED, EWLC control, EWLC data
class-map match-any system-cpp-police-sys-data
  description Learning cache ovfl, High Rate App, Exception, EGR Exception, NFLSAMPLED DATA, RPF Failed
class-map match-any system-cpp-police-punt-webauth
  description Punt Webauth
class-map match-any system-cpp-police-l2lvx-control
  description L2 LVX control packets
class-map match-any system-cpp-police-forus
  description Forus Address resolution and Forus traffic
class-map match-any system-cpp-police-multicast-end-station
  description MCAST END STATION
class-map match-any system-cpp-police-multicast
  description Transit Traffic and MCAST Data
class-map match-any system-cpp-police-l2-control
  description L2 control
class-map match-any system-cpp-police-dot1x-auth
  description DOT1X Auth
class-map match-any system-cpp-police-data
  description ICMP redirect, ICMP_GEN and BROADCAST
class-map match-any system-cpp-police-stackwise-virt-control
  description Stackwise Virtual
class-map match-any non-client-nrt-class
class-map match-any system-cpp-police-routing-control
  description Routing control and Low Latency
class-map match-any system-cpp-police-protocol-snooping
  description Protocol snooping
class-map match-any system-cpp-police-dhcp-snooping
  description DHCP snooping
class-map match-any system-cpp-police-system-critical
  description System Critical and Gold Pkt
!
policy-map system-cpp-policy
!
interface Port-channel1
 switchport mode trunk
!
interface GigabitEthernet0/0
 vrf forwarding Mgmt-vrf
 no ip address
 negotiation auto
!
interface GigabitEthernet1/0/1
 shutdown
!
interface GigabitEthernet1/0/2
 shutdown
!
interface GigabitEthernet1/0/3
 shutdown
!
interface GigabitEthernet1/0/4
 shutdown
!
interface GigabitEthernet1/0/5
 switchport mode trunk
 channel-group 1 mode desirable
!
interface GigabitEthernet1/0/6
 switchport mode trunk
 channel-group 1 mode desirable
!
interface GigabitEthernet1/0/7
 shutdown
!
interface GigabitEthernet1/0/8
 shutdown
!
interface GigabitEthernet1/0/9
 shutdown
!
interface GigabitEthernet1/0/10
 shutdown
!
interface GigabitEthernet1/0/11
 switchport mode trunk
!
interface GigabitEthernet1/0/12
 shutdown
!
interface GigabitEthernet1/0/13
 shutdown
!
interface GigabitEthernet1/0/14
 shutdown
!
interface GigabitEthernet1/0/15
 shutdown
!
interface GigabitEthernet1/0/16
 shutdown
!
interface GigabitEthernet1/0/17
 shutdown
!
interface GigabitEthernet1/0/18
 shutdown
!
interface GigabitEthernet1/0/19
 shutdown
!
interface GigabitEthernet1/0/20
 shutdown
!
interface GigabitEthernet1/0/21
 shutdown
!
interface GigabitEthernet1/0/22
 shutdown
!
interface GigabitEthernet1/0/23
 switchport access vlan 13
 switchport mode access
 spanning-tree portfast
!
interface GigabitEthernet1/0/24
 shutdown
!
interface GigabitEthernet1/1/1
!
interface GigabitEthernet1/1/2
!
interface GigabitEthernet1/1/3
!
interface GigabitEthernet1/1/4
!
interface Vlan1
 no ip address
!
ip forward-protocol nd
ip http server
ip http secure-server
!
control-plane
 service-policy input system-cpp-policy
!
banner motd ^C D1, ENCOR Skills Assessment, Scenario 2 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
 login
line vty 5 15
 login
!
end
```

```ios
D2# show run
Building configuration...

Current configuration : 6653 bytes
!
version 16.9
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
! Call-home is enabled by Smart-Licensing.
service call-home
no platform punt-keepalive disable-kernel-core
!
hostname D2
!
!
vrf definition Mgmt-vrf
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
enable secret 9 $9$wOqJe6W8Yasi9k$7Mq8sTne4AGIivudnv6v4G.e30OcRAuXoSGcAa0DohY
!
aaa new-model
!
aaa authentication login default local
!
aaa session-id common
switch 1 provision ws-c3650-24ps
!
ip routing
!
no ip domain lookup
!
login on-success log
ipv6 unicast-routing
!
license boot level ipservicesk9!
!
diagnostic bootup level minimal
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
!
username admin privilege 15 secret 9 $9$1q0osHH4lstBHU$1DhwuWo4f1j.rLppTRRsOB86WpZaJIHSeukQ1a4uPA6
!
redundancy
 mode sso
!
transceiver type all
 monitoring
!
class-map match-any system-cpp-police-topology-control
  description Topology control
class-map match-any system-cpp-police-sw-forward
  description Sw forwarding, L2 LVX data, LOGGING
class-map match-any system-cpp-default
  description Inter FED, EWLC control, EWLC data
class-map match-any system-cpp-police-sys-data
  description Learning cache ovfl, High Rate App, Exception, EGR Exception, NFLSAMPLED DATA, RPF Failed
class-map match-any system-cpp-police-punt-webauth
  description Punt Webauth
class-map match-any system-cpp-police-l2lvx-control
  description L2 LVX control packets
class-map match-any system-cpp-police-forus
  description Forus Address resolution and Forus traffic
class-map match-any system-cpp-police-multicast-end-station
  description MCAST END STATION
class-map match-any system-cpp-police-multicast
  description Transit Traffic and MCAST Data
class-map match-any system-cpp-police-l2-control
  description L2 control
class-map match-any system-cpp-police-dot1x-auth
  description DOT1X Auth
class-map match-any system-cpp-police-data
  description ICMP redirect, ICMP_GEN and BROADCAST
class-map match-any system-cpp-police-stackwise-virt-control
  description Stackwise Virtual
class-map match-any non-client-nrt-class
class-map match-any system-cpp-police-routing-control
  description Routing control and Low Latency
class-map match-any system-cpp-police-protocol-snooping
  description Protocol snooping
class-map match-any system-cpp-police-dhcp-snooping
  description DHCP snooping
class-map match-any system-cpp-police-system-critical
  description System Critical and Gold Pkt
!
policy-map system-cpp-policy
!
interface GigabitEthernet0/0
 vrf forwarding Mgmt-vrf
 no ip address
 negotiation auto
!
interface GigabitEthernet1/0/1
 shutdown
!
interface GigabitEthernet1/0/2
 shutdown
!
interface GigabitEthernet1/0/3
 shutdown
!
interface GigabitEthernet1/0/4
 shutdown
!
interface GigabitEthernet1/0/5
 shutdown
!
interface GigabitEthernet1/0/6
 shutdown
!
interface GigabitEthernet1/0/7
 shutdown
!
interface GigabitEthernet1/0/8
 shutdown
!
interface GigabitEthernet1/0/9
 shutdown
!
interface GigabitEthernet1/0/10
 shutdown
!
interface GigabitEthernet1/0/11
 switchport mode trunk
!
interface GigabitEthernet1/0/12
 shutdown
!
interface GigabitEthernet1/0/13
 shutdown
!
interface GigabitEthernet1/0/14
 shutdown
!
interface GigabitEthernet1/0/15
 shutdown
!
interface GigabitEthernet1/0/16
 shutdown
!
interface GigabitEthernet1/0/17
 shutdown
!
interface GigabitEthernet1/0/18
 shutdown
!
interface GigabitEthernet1/0/19
 shutdown
!
interface GigabitEthernet1/0/20
 shutdown
!
interface GigabitEthernet1/0/21
 shutdown
!
interface GigabitEthernet1/0/22
 shutdown
!
interface GigabitEthernet1/0/23
 switchport access vlan 13
 switchport mode access
 spanning-tree portfast
!
interface GigabitEthernet1/0/24
 switchport access vlan 8
 switchport mode access
 spanning-tree portfast
!
interface GigabitEthernet1/1/1
!
interface GigabitEthernet1/1/2
!
interface GigabitEthernet1/1/3
!
interface GigabitEthernet1/1/4
!
interface Vlan1
 no ip address
!
ip forward-protocol nd
ip http server
ip http secure-server
!
control-plane
 service-policy input system-cpp-policy
!
banner motd ^C D2, ENCOR Skills Assessment, Scenario 2 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
 login
line vty 5 15
 login
!
end
```

```ios
A1# show run
Building configuration...

Current configuration : 1926 bytes
!
version 15.2
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
no service password-encryption
!
hostname A1
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$a7qnivVydjhJqa$ehWSSxHj7jf6s7gjbuVc4PLGJY0dv2k.VtPqL1cn0vs
!
username admin privilege 15 secret 9 $9$itvXO10OdR7sMq$9ffgjFDlEL2j8T3040Eb21fA/2Cyjb2tHF5rZrWtZKY
aaa new-model
!
aaa authentication login default local
!
aaa session-id common
system mtu routing 1500
!
no ip domain-lookup
ipv6 unicast-routing
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
!
vlan internal allocation policy ascending
!
interface Port-channel1
 switchport mode trunk
!
interface FastEthernet0/1
 switchport mode trunk
 channel-group 1 mode desirable
!
interface FastEthernet0/2
 switchport mode trunk
 channel-group 1 mode desirable
!
interface FastEthernet0/3
 shutdown
!
interface FastEthernet0/4
 shutdown
!
interface FastEthernet0/5
 shutdown
!
interface FastEthernet0/6
 shutdown
!
interface FastEthernet0/7
 shutdown
!
interface FastEthernet0/8
 shutdown
!
interface FastEthernet0/9
 shutdown
!
interface FastEthernet0/10
 shutdown
!
interface FastEthernet0/11
 shutdown
!
interface FastEthernet0/12
 shutdown
!
interface FastEthernet0/13
 shutdown
!
interface FastEthernet0/14
 shutdown
!
interface FastEthernet0/15
 shutdown
!
interface FastEthernet0/16
 shutdown
!
interface FastEthernet0/17
 shutdown
!
interface FastEthernet0/18
 shutdown
!
interface FastEthernet0/19
 shutdown
!
interface FastEthernet0/20
 shutdown
!
interface FastEthernet0/21
 shutdown
!
interface FastEthernet0/22
 shutdown
!
interface FastEthernet0/23
 switchport access vlan 8
 switchport mode access
 spanning-tree portfast edge
!
interface FastEthernet0/24
 shutdown
!
interface GigabitEthernet0/1
 shutdown
!
interface GigabitEthernet0/2
 shutdown
!
interface Vlan1
 no ip address
!
ip http server
ip http secure-server
!
banner motd ^C A1, ENCOR Skills Assessment, Scenario 2 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
line vty 0 4
 login
line vty 5 15
 login
!
end
```

### ENCOR Skills Assessment (Scenario 1)

Instructor Note: Red font color or gray highlights indicate text that appears in the instructor copy only.

#### Topology

![Exam 12 Topology](ccnp_encor_v8_checkpoint_images/exam12_02_2021-05-09_104730.jpg)

#### Addressing Table

| Device | Interface | IPv4 Address | IPv6 Address | IPv6 Link-Local |
| --- | --- | --- | --- | --- |
| R1 | G0/0/0 | 209.165.200.225/27 | 2001:db8:200::1/64 | fe80::1:1 |
| G0/0/1 | 10.0.10.1/24 | 2001:db8:100:1010::1/64 | fe80::1:2 |  |
| S0/1/0 | 10.0.13.1/24 | 2001:db8:100:1013::1/64 | fe80::1:3 |  |
| R2 | G0/0/0 | 209.165.200.226/27 | 2001:db8:200::2/64 | fe80::2:1 |
| Loopback0 | 2.2.2.2/32 | 2001:db8:2222::1/128 | fe80::2:3 |  |
| R3 | G0/0/1 | 10.0.11.1/24 | 2001:db8:100:1011::1/64 | fe80::3:2 |
| S0/1/0 | 10.0.13.3/24 | 2001:db8:100:1013::3/64 | fe80::3:3 |  |
| D1 | G1/0/11 | 10.0.10.2/24 | 2001:db8:100:1010::2/64 | fe80::d1:1 |
| VLAN 100 | 10.0.100.1/24 | 2001:db8:100:100::1/64 | fe80::d1:2 |  |
| VLAN 101 | 10.0.101.1/24 | 2001:db8:100:101::1/64 | fe80::d1:3 |  |
| VLAN 102 | 10.0.102.1/24 | 2001:db8:100:102::1/64 | fe80::d1:4 |  |
| D2 | G1/0/11 | 10.0.11.2/24 | 2001:db8:100:1011::2/64 | fe80::d2:1 |
| VLAN 100 | 10.0.100.2/24 | 2001:db8:100:100::2/64 | fe80::d2:2 |  |
| VLAN 101 | 10.0.101.2/24 | 2001:db8:100:101::2/64 | fe80::d2:3 |  |
| VLAN 102 | 10.0.102.2/24 | 2001:db8:100:102::2/64 | fe80::d2:4 |  |
| A1 | VLAN 100 | 10.0.100.3/23 | 2001:db8:100:100::3/64 | fe80::a1:1 |
| PC1 | NIC | 10.0.100.5/24 | 2001:db8:100:100::5/64 | EUI-64 |
| PC2 | NIC | DHCP | SLAAC | EUI-64 |
| PC3 | NIC | DHCP | SLAAC | EUI-64 |
| PC4 | NIC | 10.0.100.6/24 | 2001:db8:100:100::6/64 | EUI-64 |

#### Objectives

- Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing
- Part 2: Configure the Layer 2 Network and Host Support
- Part 3: Configure Routing Protocols
- Part 4: Configure First-Hop Redundancy
- Part 5: Configure Security
- Part 6: Configure Network Management Features
- Part 7: Cleanup

#### Background / Scenario

In this skills assessment, you are responsible for completing the configuration of the network so there is full end-to-end reachability, so the hosts have reliable default gateway support, and so that management protocols are operational within the “Company Network” part of the topology. Be careful to verify that your configurations meet the provided specifications and that the devices perform as required.

Note: The routers used with CCNP hands-on labs are Cisco 4221 routers with Cisco IOS XE Release 16.9.4 (universalk9 image). The switches used in the labs are Cisco Catalyst 3650 switches with Cisco IOS XE Release 16.9.4 (universalk9 image) and Cisco Catalyst 2960s with Cisco IOS Release 15.2(2) (lanbasek9 image). Other routers, switches, and Cisco IOS versions can be used. Depending on the model and Cisco IOS version, the commands available and the output produced might vary from what is shown in the labs.

Note: Make sure that the switches have been erased and have no startup configurations. If you are unsure, contact your instructor.

Note: The default Switch Database Manager (SDM) template on a Catalyst 2960 does not support IPv6. You must change the default SDM template to the dual-ipv4-and-ipv6 default template using the sdm prefer dual-ipv4-and-ipv6 default global configuration command. Changing the template will require a reboot.

Instructor Note: Refer to the Instructor Lab Manual for the procedures to initialize and reload devices.

Instructor Note: This skills assessment presumes that Part 1: Build the Network and Configure Basic Device Settings is not a graded or timed component of the exercise.

Instructor Note: The Configure Security task requires the student to implement a AAA solution using a RADIUS server. Cisco Networking Academy provides a AAA Server VM. If this VM is not available, make sure to modify the instructions and scoring rubric to reflect Local AAA.

Instructor Note: In the interest of time, it may be appropriate to modify some of the requirements from “all devices” to a select device.

#### Required Resources

- 3 Routers (Cisco 4221 with Cisco IOS XE Release 16.9.4 universal image or comparable)
- 2 Switches (Cisco 3650 with Cisco IOS XE release 16.9.4 universal image or comparable)
- 1 Switch (Cisco 2960 with Cisco IOS release 15.2 lanbase image or comparable)
- 4 PCs (Choice of operating system with a terminal emulation program)
- Console cables to configure the Cisco IOS devices via the console ports
- Ethernet and serial cables as shown in the topology

#### Instructions

#### Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing

In Part 1, you will set up the network topology and configure basic settings and interface addressing.

Attach the devices as shown in the topology diagram, and cable as necessary.

a. Console into each device, enter global configuration mode, and apply the basic settings. The startup configurations for each device are provided below. Router R1

```ios
hostname R1
ipv6 unicast-routing
no ip domain lookup
banner motd # R1, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
interface g0/0/0
 ip address 209.165.200.225 255.255.255.224
 ipv6 address fe80::1:1 link-local
 ipv6 address 2001:db8:200::1/64
 no shutdown
 exit
interface g0/0/1
 ip address 10.0.10.1 255.255.255.0
 ipv6 address fe80::1:2 link-local
 ipv6 address 2001:db8:100:1010::1/64
 no shutdown
 exit
interface s0/1/0
 ip address 10.0.13.1 255.255.255.0
 ipv6 address fe80::1:3 link-local
 ipv6 address 2001:db8:100:1013::1/64
 no shutdown
 exit
```

Router R2

```ios
hostname R2
ipv6 unicast-routing
no ip domain lookup
banner motd # R2, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
interface g0/0/0
 ip address 209.165.200.226 255.255.255.224
 ipv6 address fe80::2:1 link-local
 ipv6 address 2001:db8:200::2/64
 no shutdown
 exit
interface Loopback 0
 ip address 2.2.2.2 255.255.255.255
 ipv6 address fe80::2:3 link-local
 ipv6 address 2001:db8:2222::1/128
 no shutdown
 exit
```

Router R3

```ios
hostname R3
ipv6 unicast-routing
no ip domain lookup
banner motd # R3, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
interface g0/0/1
 ip address 10.0.11.1 255.255.255.0
 ipv6 address fe80::3:2 link-local
 ipv6 address 2001:db8:100:1011::1/64
 no shutdown
 exit
interface s0/1/0
 ip address 10.0.13.3 255.255.255.0
 ipv6 address fe80::3:3 link-local
 ipv6 address 2001:db8:100:1010::2/64
 no shutdown
 exit
```

Switch D1

```ios
hostname D1
ip routing
ipv6 unicast-routing
no ip domain lookup
banner motd # D1, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 100
 name Management
 exit
vlan 101
 name UserGroupA
 exit
vlan 102
 name UserGroupB
 exit
vlan 999
 name NATIVE
 exit
interface g1/0/11
 no switchport
 ip address 10.0.10.2 255.255.255.0
 ipv6 address fe80::d1:1 link-local
 ipv6 address 2001:db8:100:1010::2/64
 no shutdown
 exit
interface vlan 100
 ip address 10.0.100.1 255.255.255.0
 ipv6 address fe80::d1:2 link-local
 ipv6 address 2001:db8:100:100::1/64
 no shutdown
 exit
interface vlan 101
 ip address 10.0.101.1 255.255.255.0
 ipv6 address fe80::d1:3 link-local
 ipv6 address 2001:db8:100:101::1/64
 no shutdown
 exit
interface vlan 102
 ip address 10.0.102.1 255.255.255.0
 ipv6 address fe80::d1:4 link-local
 ipv6 address 2001:db8:100:102::1/64
 no shutdown
 exit
ip dhcp excluded-address 10.0.101.1 10.0.101.109
ip dhcp excluded-address 10.0.101.141 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.109
ip dhcp excluded-address 10.0.102.141 10.0.102.254
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
 exit
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
 exit
interface range g1/0/1-10, g1/0/12-24, g1/1/1-4
 shutdown
 exit
```

Switch D2

```ios
hostname D2
ip routing
ipv6 unicast-routing
no ip domain lookup
banner motd # D2, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 100
 name Management
 exit
vlan 101
 name UserGroupA
 exit
vlan 102
 name UserGroupB
 exit
vlan 999
 name NATIVE
 exit
interface g1/0/11
 no switchport
 ip address 10.0.11.2 255.255.255.0
 ipv6 address fe80::d1:1 link-local
 ipv6 address 2001:db8:100:1011::2/64
 no shutdown
 exit
interface vlan 100
 ip address 10.0.100.2 255.255.255.0
 ipv6 address fe80::d2:2 link-local
 ipv6 address 2001:db8:100:100::2/64
 no shutdown
 exit
interface vlan 101
 ip address 10.0.101.2 255.255.255.0
 ipv6 address fe80::d2:3 link-local
 ipv6 address 2001:db8:100:101::2/64
 no shutdown
 exit
interface vlan 102
 ip address 10.0.102.2 255.255.255.0
 ipv6 address fe80::d2:4 link-local
 ipv6 address 2001:db8:100:102::2/64
 no shutdown
 exit
ip dhcp excluded-address 10.0.101.1 10.0.101.209
ip dhcp excluded-address 10.0.101.241 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.209
ip dhcp excluded-address 10.0.102.241 10.0.102.254
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
 exit
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
 exit
interface range g1/0/1-10, g1/0/12-24, g1/1/1-4
 shutdown
 exit
```

Switch A1

```ios
hostname A1
no ip domain lookup
banner motd # A1, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 100
 name Management
 exit
vlan 101
 name UserGroupA
 exit
vlan 102
 name UserGroupB
 exit
vlan 999
 name NATIVE
 exit
interface vlan 100
 ip address 10.0.100.3 255.255.255.0
 ipv6 address fe80::a1:1 link-local
 ipv6 address 2001:db8:100:100::3/64
 no shutdown
 exit
interface range f0/5-22
 shutdown
 exit
```

b. Save the running configuration to startup-config on all devices. c. Configure PC 1 and PC 4 host addressing as shown in the addressing table. Assign a default gateway address of 10.0.100.254 which will be the HSRP virtual IP address used in Part 4.

#### Part 2: Configure the Layer 2 Network and Host Support

In this part of the Skills Assessment, you will complete the Layer 2 network configuration and set up basic host support. At the end of this part, all the switches should be able to communicate. PC2 and PC3 should receive addressing from DHCP and SLAAC.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 2.1 | Onall switches, configure IEEE 802.1Q trunk interfaces on interconnectingswitch links | Enable 802.1Q trunk links between: D1 and D2 D1 and A1 D2 and A1 | 6 |
| 2.2 | On all switches, change the nativeVLAN on trunk links. | Use VLAN 999 as the native VLAN. | 6 |
| 2.3 | On all switches, enable theRapid Spanning-Tree Protocol. | Use Rapid Spanning Tree. | 3 |
| 2.4 | On D1 and D2, configure the appropriate RSTP root bridges based on the information in the topology diagram. D1 and D2 must provide backup in case of root bridge failure. | Configure D1 and D2 as root forthe appropriate VLANs with mutually supporting priorities in case of switchfailure. | 2 |
| 2.5 | On all switches, create LACP EtherChannels as shown in thetopology diagram. | Use the following channel numbers: D1 to D2 – Port channel 12 D1 to A1 – Port channel 1 D2 to A1 – Port channel 2 | 3 |
| 2.6 | On all switches, configure host accessports connecting to PC1, PC2, PC3, and PC4. | Configure access ports with appropriate VLAN settings as shown in the topology diagram. Host ports should transition immediately to forwarding state. | 4 |
| 2.7 | Verify IPv4 DHCP services. | PC2 and PC3 are DHCP clients and should be receiving valid IPv4 addresses. | 1 |
| 2.8 | Verify local LAN connectivity. | PC1 should successfully ping: D1: 10.0.100.1 D2: 10.0.100.2 PC4: 10.0.100.6 PC2 should successfully ping: D1: 10.0.102.1 D2: 10.0.102.2 PC3 should successfully ping: D1: 10.0.101.1 D2: 10.0.101.2 PC4 should successfully ping: D1: 10.0.100.1 D2: 10.0.100.2 PC1: 10.0.100.5 | 1 |

Instructor Verification: Issue show interfaces trunk command on D1; output should appear as below. Verify tasks 2.1, 2.2, and 2.5 on Switch D1.

```ios
D1# show interface trunk

Port        Mode             Encapsulation  Status        Native vlan
Po1         on               802.1q         trunking      999
Po12        on               802.1q         trunking      999

Port        Vlans allowed on trunk
Po1         1-4094
Po12        1-4094

Port        Vlans allowed and active in management domain
Po1         1,100-102,999
Po12        1,100-102,999

Port        Vlans in spanning tree forwarding state and not pruned
Po1         1,100-102,999
Po12        1,100-102,999
```

Issue show run | include spanning-tree command on D1; output show appear as below. Verify tasks 2.3 and 2.4 on Switch D1.

```ios
D1# show run | include spanning-tree
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 24576
spanning-tree vlan 101 priority 28672
 spanning-tree portfast
```

Issue show run interface g1/0/23 command on D1; output should appear as below. Verify task 2.6 on Switch D1.

```ios
D1# show run interface g1/0/23
Building configuration...

Current configuration : 115 bytes
!
interface GigabitEthernet1/0/23
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast
end
```

Issue show interfaces trunk command on D2; output should appear as below. Verify task 2.5 on Switch D2.

```ios
D2# show interfaces trunk

Port        Mode             Encapsulation  Status        Native vlan
Po2         on               802.1q         trunking      999
Po12        on               802.1q         trunking      999

Port        Vlans allowed on trunk
Po2         1-4094
Po12        1-4094

Port        Vlans allowed and active in management domain
Po2         1,100-102,999
Po12        1,100-102,999

Port        Vlans in spanning tree forwarding state and not pruned
Po2         1,100-102,999
Po12        1,100-102,999
```

Issue show run | include spanning-tree command on D2; output should appear as below. Verify tasks 2.3 and 2.4 on Switch D2.

```ios
D2# show run | include spanning-tree
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 28672
spanning-tree vlan 101 priority 24576
 spanning-tree portfast
```

Issue show run interface g1/0/23 command on D2; output should appear as below. Verify task 2.6 on Switch D2.

```ios
D2# show run interface g1/0/23
Building configuration...

Current configuration : 115 bytes
!
interface GigabitEthernet1/0/23
 switchport access vlan 102
 switchport mode access
 spanning-tree portfast
```

Issue show run interface f0/23 and show run interface f0/24 commands on A1; output should appear as below. Verify task 2.6 on Switch A1.

```ios
A1# show run interface f0/23
Building configuration...

Current configuration : 115 bytes
!
interface FastEthernet0/23
 switchport access vlan 101
 switchport mode access
 spanning-tree portfast edge
end

A1# show run interface f0/24
Building configuration...

Current configuration : 115 bytes
!
interface FastEthernet0/24
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast edge
end
```

#### Part 3: Configure Routing Protocols

In this part, you will configure IPv4 and IPv6 routing protocols. At the end of this part, the network should be fully converged. IPv4 and IPv6 pings to the Loopback 0 interface from D1 and D2 should be successful.

Note: Pings from the hosts will not be successful because their default gateways are pointing to the HSRP address which will be enabled in Part 4.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 3.1 | On the “Company Network” (i.e.,R1, R3, D1, and D2), configure single-area OSPFv2 in area 0. | Use OSPF Process ID 4 and assign the following router-IDs: R1: 0.0.4.1 R3: 0.0.4.3 D1: 0.0.4.131 D2: 0.0.4.132 On R1, R3, D1, and D2, advertise all directly connected networks / VLANs in Area 0. On R1, do not advertise the R1 – R2 network. On R1, propagate a default route. Note that the default route will be provided by BGP. Disable OSPFv2 advertisements on: D1: All interfaces except G1/0/11 D2: All interfaces except G1/0/11 | 8 |
| 3.2 | On the “Company Network” (i.e.,R1, R3, D1, and D2), configure classic single-area OSPFv3 in area 0. | Use OSPF Process ID 6 and assign the following router-IDs: R1: 0.0.6.1 R3: 0.0.6.3 D1: 0.0.6.131 D2: 0.0.6.132 On R1, R3, D1, and D2, advertise all directly connected networks / VLANs in Area 0. On R1, do not advertise the R1 – R2 network. On R1, propagate a default route. Note that the default route will be provided by BGP. Disable OSPFv3 advertisements on: D1: All interfaces except G1/0/11 D2: All interfaces except G1/0/11 | 8 |
| 3.3 | On R2 in the “ISP Network”, configureMP-BGP. | Configure two default static routes via interface Loopback 0: An IPv4 default static route. An IPv6 default static route. Configure R2 in BGP ASN 500 and use the router-id 2.2.2.2. Configure and enable an IPv4 and IPv6 neighbor relationship with R1 in ASN 300. In IPv4 address family, advertise: The Loopback 0 IPv4 network (/32). The default route (0.0.0.0/0). In IPv6 address family, advertise: The Loopback 0 IPv4 network (/128). The default route (::/0). | 4 |
| 3.4 | On R1 in the “ISP Network”,configure MP-BGP. | Configure two static summary routes to interface Null 0: A summary IPv4 route for 10.0.0.0/8. A summary IPv6 route for 2001:db8:100::/48. Configure R1 in BGP ASN 300 and use the router-id 1.1.1.1. Configure an IPv4 and IPv6 neighbor relationship with R2 in ASN 500. In IPv4 address family: Disable the IPv6 neighbor relationship. Enable the IPv4 neighbor relationship. Advertise the 10.0.0.0/8 network. In IPv6 address family: Disable the IPv4 neighbor relationship. Enable the IPv6 neighbor relationship. Advertise the 2001:db8:100::/48 network. | 4 |

Instructor Verification: Issue show run | section ^router ospf on R1, R3, D1, and D2; output should appear as below. Verify task 3.1 on each device.

```ios
R1# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.1
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 default-information originate

R3# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.3
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0

D1# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0

D2# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
```

Issue show run | section ^ipv6 router and show ipv6 ospf interface brief on R1, R3, D1, and D2; output should appear as below. Verify task 3.2 on each device.

```ios
R1# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.1
 default-information originate
R1# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Se0/1/0      6     0               7          49    P2P   1/1
Gi0/0/1      6     0               6          1     DR    1/1

R3# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.3
R3# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Se0/1/0      6     0               7          50    P2P   1/1
Gi0/0/1      6     0               6          1     DR    1/1

D1# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
D1# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Vl102        6     0               41         1     DR    0/0
Vl101        6     0               40         1     DR    0/0
Vl100        6     0               39         1     DR    0/0
Gi1/0/11     6     0               38         1     BDR   1/1

D2# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
D2# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Vl102        6     0               41         1     DR    0/0
Vl101        6     0               40         1     DR    0/0
Vl100        6     0               39         1     DR    0/0
Gi1/0/11     6     0               38         1     BDR   1/1
```

Issue show run | section bgp and show run | include route on R2; output should appear as below. Verify task 3.3.

```ios
R2# show run | section router bgp
router bgp 500
 bgp router-id 2.2.2.2
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::1 remote-as 300
 neighbor 209.165.200.225 remote-as 300
 !
 address-family ipv4
  network 0.0.0.0
  network 2.2.2.2 mask 255.255.255.255
  no neighbor 2001:DB8:200::1 activate
  neighbor 209.165.200.225 activate
 exit-address-family
 !
 address-family ipv6
  network ::/0
  network 2001:DB8:2222::/128
  neighbor 2001:DB8:200::1 activate
 exit-address-family

R2# show run | include route
router bgp 500
 bgp route-id 2.2.2.2
ip route 0.0.0.0 0.0.0.0 Loopback0
ipv6 route ::/0 Loopback0
```

Issue show run | section bgp on R1; output should appear as below. Verify task 3.4.

```ios
R1# show run | section bgp
router bgp 300
 bgp router-id 1.1.1.1
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::2 remote-as 500
 neighbor 209.165.200.226 remote-as 500
 !
 address-family ipv4
  network 10.0.0.0
  no neighbor 2001:DB8:200::2 activate
  neighbor 209.165.200.226 activate
 exit-address-family
 !
 address-family ipv6
  network 2001:DB8:100::/48
  neighbor 2001:DB8:200::2 activate
 exit-address-family
```

Verify Routing Tables: Issue show ip route | include O|B on R1; output should appear as below. Verify that OSPF and BGP for IPv4 are working properly.

```ios
R1# show ip route | include O|B
Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area
       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2
       E1 - OSPF external type 1, E2 - OSPF external type 2
       o - ODR, P - periodic downloaded static route, H - NHRP, l - LISP
B*    0.0.0.0/0 [20/0] via 209.165.200.2, 01:51:16
B        2.2.2.2 [20/0] via 209.165.200.2, 01:51:16
O        10.0.11.0/24 [110/50] via 10.0.13.3, 01:24:41, Serial0/1/0
O        10.0.100.0/24 [110/2] via 10.0.10.2, 01:49:44, GigabitEthernet0/0/1
O        10.0.101.0/24 [110/2] via 10.0.10.2, 01:49:44, GigabitEthernet0/0/1
O        10.0.102.0/24 [110/2] via 10.0.10.2, 01:49:44, GigabitEthernet0/0/1
```

Issue show ipv6 route command on R1; should appear as below. Verify that OSPFv3 for IPv6 is working properly.

```ios
R1# show ipv6 route
IPv6 Routing Table - default - 13 entries
Codes: C - Connected, L - Local, S - Static, U - Per-user Static route
       B - BGP, R - RIP, H - NHRP, I1 - ISIS L1
       I2 - ISIS L2, IA - ISIS interarea, IS - ISIS summary, D - EIGRP
       EX - EIGRP external, ND - ND Default, NDp - ND Prefix, DCE - Destination
       NDr - Redirect, RL - RPL, O - OSPF Intra, OI - OSPF Inter
       OE1 - OSPF ext 1, OE2 - OSPF ext 2, ON1 - OSPF NSSA ext 1
       ON2 - OSPF NSSA ext 2, a - Application
B   ::/0 [20/0]
     via FE80::2:1, GigabitEthernet0/0/0
S   2001:DB8:100::/48 [1/0]
     via Null0, directly connected
O   2001:DB8:100:100::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:101::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:102::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
C   2001:DB8:100:1010::/64 [0/0]
     via GigabitEthernet0/0/1, directly connected
L   2001:DB8:100:1010::1/128 [0/0]
     via GigabitEthernet0/0/1, receive
O   2001:DB8:100:1011::/64 [110/50]
     via FE80::3:3, Serial0/1/0
C   2001:DB8:100:1013::/64 [0/0]
     via Serial0/1/0, directly connected
L   2001:DB8:100:1013::1/128 [0/0]
     via Serial0/1/0, receive
C   2001:DB8:200::/64 [0/0]
     via GigabitEthernet0/0/0, directly connected
L   2001:DB8:200::1/128 [0/0]
     via GigabitEthernet0/0/0, receive
L   FF00::/8 [0/0]
     via Null0, receive
```

Issue show ip route ospf | begin Gateway command on R3; output should appear as below. Verify that OSPF for IPv4 is working properly.

```ios
R3# show ip route ospf | begin Gateway
Gateway of last resort is 10.0.13.1 to network 0.0.0.0

O*E2  0.0.0.0/0 [110/1] via 10.0.13.1, 01:56:36, Serial0/1/0
      10.0.0.0/8 is variably subnetted, 8 subnets, 2 masks
O        10.0.10.0/24 [110/51] via 10.0.13.1, 01:56:47, Serial0/1/0
O        10.0.100.0/24 [110/2] via 10.0.11.2, 01:30:02, GigabitEthernet0/0/1
O        10.0.101.0/24 [110/2] via 10.0.11.2, 01:30:02, GigabitEthernet0/0/1
O        10.0.102.0/24 [110/2] via 10.0.11.2, 01:30:02, GigabitEthernet0/0/1
```

Issue the show ipv6 route ospf command on R3; output should appear as below. Verify that OSPFv3 for IPv6 is working properly.

```ios
R3# show ipv6 route ospf
IPv6 Routing Table - default - 10 entries
Codes: C - Connected, L - Local, S - Static, U - Per-user Static route
       B - BGP, R - RIP, H - NHRP, I1 - ISIS L1
       I2 - ISIS L2, IA - ISIS interarea, IS - ISIS summary, D - EIGRP
       EX - EIGRP external, ND - ND Default, NDp - ND Prefix, DCE - Destination
       NDr - Redirect, RL - RPL, O - OSPF Intra, OI - OSPF Inter
       OE1 - OSPF ext 1, OE2 - OSPF ext 2, ON1 - OSPF NSSA ext 1
       ON2 - OSPF NSSA ext 2, a - Application
OE2 ::/0 [110/1], tag 6
     via FE80::1:3, Serial0/1/0
O   2001:DB8:100:100::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:101::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:102::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:1013::/64 [110/99]
     via FE80::1:3, Serial0/1/0
```

#### Part 4: Configure First Hop Redundancy

In this part, you will configure HSRP version 2 to provide first-hop redundancy for hosts in the “Company Network”.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 4.1 | On D1, create IP SLAs that test the reachability of R1interface G0/0/1. | Create two IP SLAs. Use SLA number 4 for IPv4. Use SLA number 6 for IPv6. The IP SLAs will test availability of R1 G0/0/1 interface every 5 seconds. Schedule the SLA for immediate implementation with no end time. Create an IP SLA object for IP SLA 4 and one for IP SLA 6. Use track number 4 for IP SLA 4. Use track number 6 for IP SLA 6. The tracked objects should notify D1 if the IP SLA state changes from down to up after 10 seconds, or from up to down after 15 seconds. | 2 |
| 4.2 | On D2, create IP SLAs that testthe reachability of R3 interface G0/0/1. | Create two IP SLAs. Use SLA number 4 for IPv4. Use SLA number 6 for IPv6. The IP SLAs will test availability of R3 G0/0/1 interface every 5 seconds. Schedule the SLA for immediate implementation with no end time. Create an IP SLA object for IP SLA 4 and one for IP SLA 6. Use track number 4 for IP SLA 4. Use track number 6 for IP SLA 6. The tracked objects should notify D1 if the IP SLA state changes from down to up after 10 seconds, or from up to down after 15 seconds. | 2 |
| 4.3 | On D1, configure HSRPv2. | D1 is the primary router for VLANs 100 and 102; therefore, their priority will also be changed to 150. Configure HSRP version 2. Configure IPv4 HSRP group 104 for VLAN 100: Assign the virtual IP address 10.0.100.254 . Set the group priority to 150 . Enable preemption. Track object 4 and decrement by 60. Configure IPv4 HSRP group 114 for VLAN 101: Assign the virtual IP address 10.0.101.254 . Enable preemption. Track object 4 to decrement by 60. Configure IPv4 HSRP group 124 for VLAN 102: Assign the virtual IP address 10.0.102.254 . Set the group priority to 150 . Enable preemption. Track object 4 to decrement by 60. Configure IPv6 HSRP group 106 for VLAN 100: Assign the virtual IP address using ipv6 autoconfig . Set the group priority to 150 . Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 116 for VLAN 101: Assign the virtual IP address using ipv6 autoconfig . Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 126 for VLAN 102: Assign the virtual IP address using ipv6 autoconfig . Set the group priority to 150 . Enable preemption. Track object 6 and decrement by 60. | 8 |
| On D2, configure HSRPv2. | D2 is the primary router for VLAN 101; therefore, the priority will also be changed to 150. Configure HSRP version 2. Configure IPv4 HSRP group 104 for VLAN 100: Assign the virtual IP address 10.0.100.254 . Enable preemption. Track object 4 and decrement by 60. Configure IPv4 HSRP group 114 for VLAN 101: Assign the virtual IP address 10.0.101.254 . Set the group priority to 150 . Enable preemption. Track object 4 to decrement by 60. Configure IPv4 HSRP group 124 for VLAN 102: Assign the virtual IP address 10.0.102.254 . Enable preemption. Track object 4 to decrement by 60. Configure IPv6 HSRP group 106 for VLAN 100: Assign the virtual IP address using ipv6 autoconfig . Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 116 for VLAN 101: Assign the virtual IP address using ipv6 autoconfig . Set the group priority to 150. Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 126 for VLAN 102: Assign the virtual IP address using ipv6 autoconfig . Enable preemption. Track object 6 and decrement by 60. |  |  |

Instructor Verification: Issue the show run | section ip sla command on D1; output should appear as below. Verify task 4.1 and bullet 3 of task 4.3 for Switch D1.

```ios
D1# show run | section ip sla
track 4 ip sla 4
 delay down 10 up 15
track 6 ip sla 6
 delay down 10 up 15
ip sla 4
 icmp-echo 10.0.10.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1010::1
 frequency 5
ip sla schedule 6 life forever start-time now
```

Issue the show standby brief command on D1; output should appear as below. Verify task 4.3.

```ios
D1# show standby brief
                     P indicates configured to preempt.
                     |
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Vl100       104  150 P Active  local           10.0.100.2      10.0.100.254
Vl100       106  150 P Active  local           FE80::D2:2      FE80::5:73FF:FEA0:6A
Vl101       114  100 P Standby 10.0.101.2      local           10.0.101.254
Vl101       116  100 P Standby FE80::D2:3      local           FE80::5:73FF:FEA0:74
Vl102       124  150 P Active  local           10.0.102.2      10.0.102.254
Vl102       126  150 P Active  local           FE80::D2:4      FE80::5:73FF:FEA0:7E
```

Issue the show run | section ip sla command on D2; output should appear as below. Verify task 4.2 and bullet 3 of task 4.3 for Switch D2.

```ios
D2# show run | section ip sla
track 4 ip sla 4
 delay down 10 up 15
track 6 ip sla 6
 delay down 10 up 15
ip sla 4
 icmp-echo 10.0.11.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1011::1
 frequency 5
ip sla schedule 6 life forever start-time now
```

#### Part 5: Security

In this part you will configure various security mechanisms on the devices in the topology.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 5.1 | On all devices, secure privileged EXEC using the SCRYPTencryption algorithm. | Password: cisco12345cisco | 3 |
| 5.2 | On all devices, create a localuser and secure it using the SCRYPT encryption algorithm. | SCRYPT encrypted account specifics: Local user name: sadmin Privilege level 15 Password: cisco12345cisco | 3 |
| 5.3 | On all devices (except R2), enableAAA. | Enable AAA. | 2 |
| 5.4 | On all devices (except R2),configure the RADIUS server specifics. | RADIUS server specifics: RADIUS server IP address is 10.0.100.6. RADIUS server UDP ports 1812 and 1813. Password: $trongPass | 2 |
| 5.5 | On all devices (except R2),configure the AAA authenticationmethod list. | AAA authentication specifics: Use the default method list Validate against the RADIUS server group Otherwise, use the local database. | 2 |
| 5.6 | Verify the AAA service on alldevices (except R2). | Log out and log in to all devices (except R2) using the username raduser and the password upass123 . You should be successful. | 2 |

Instructor Verification: Issue show run | include secret on each device; output should appear as below. Verify task 5.1 and 5.2.

```ios
R1# show run | include secret
enable secret 9 $9$0C3pnVdgrnhnY9$uzGA.WZfcLg5IhuyJu22mIf.YyZ/83VgqbO3rXBDuwo
username sadmin privilege 15 secret 9 $9$XCO4pzqbRT.3EP$ymouLOQI5/o0FOkYDtA1ztejFra67MnkJJ5Y3bhyQe6
```

Issue show run aaa | exclude ! on all devices except R2; output should appear as below. Verify tasks 5.3, 5.4 and 5.5.

```ios
R1# show run aaa | exclude !
aaa authentication login default group radius local
username sadmin privilege 15 secret 9 $9$XCO4pzqbRT.3EP$ymouLOQI5/o0FOkYDtA1ztejFra67MnkJJ5Y3bhyQe6
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
aaa new-model
aaa session-id common
```

Telnet from PC3 in the topology to any device other than R2. Log in using the username raduser and password upass123 . Successful login verify that AAA is working and task 5.6.

#### Part 6: Configure Network Management Features

In this part, you will configure various network management features.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 6.1 | On all devices, set the local clock to the current UTC time. | Setthe local clock to the current UTC time. | 3 |
| 6.2 | Configure R2 as an NTP master. | Configure R2 as an NTP master at stratum level 3. | 1 |
| 6.3 | Configure NTP on R1, R3, D1, D2,and A1. | Configure NTP as follows: R1 must synchronize with R2. R3, D1, and A1 to synchronize time with R1. D2 to synchronize time with R3. | 5 |
| 6.4 | Configure Syslog on all devicesexcept R2. | Syslogs should be sent to PC1 at 10.0.100.5 at the WARNING level. | 5 |
| 6.5 | Configure SNMPv2c on all devicesexcept R2. | SNMPv2 specifics: Only Read-Only SNMP will be used. Limit SNMP access to PC1’s IP address. Configure the SNMP contact value to your name. Set the community string to ENCORSA . On R3, D1, and D2, enable traps config and ospf to be sent. On R1, enable traps bgp, config, and ospf to be sent. On A1, enable traps config to be sent. | 10 |

Instructor Verification: Verify the current UTC time. Issue the show clock command on R2; output should indicate the correct current UTC time. This verifies task 6.1 on R2. Issue the show run | include ntp command on R2; output should appear as below. This verifies task 6.2.

```ios
R2#
show run | include ntp

ntp master 3
```

Issue the show ntp status | include stratum command on R1; output should appear as below. This verifies task 6.3 on router R1.

```ios
R1#
show ntp status | include stratum

Clock is synchronized, stratum 4, reference is 2.2.2.2
```

Issue the show ntp status | include stratum command on R3, D1, D2, and A1. Output should appear as below. This verifies task 6.3 on these devices.

```ios
A1#
show ntp status | include stratum

Clock is synchronized, stratum 5, reference is 10.0.10.1
```

Issue the show run | include logging command on all devices except R2; output should appear as below. This verifies task 6.4 on these devices.

```ios
R1#
show run | include logging

logging trap warnings
logging host 10.0.100.5
 logging synchronous
```

Issue the show ip access-list SNMP-NMS command on all devices except R2; output should appear as below. This confirms task 6.5.

```ios
D1#
show ip access-list SNMP-NMS

Standard IP access list SNMP-NMS
    10 permit 10.0.100.5
```

Issue the show run | include snmp command on all devices except R2; output should appear as below. This verifies bullet 2 of task 6.5.

```ios
R1#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server enable traps bgp
snmp-server host 10.0.100.5 version 2c ENCORSA

R3#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA

D1#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA

D2#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA

A1#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
```

#### Part 7: Cleanup

NOTE: DO NOT PROCEED WITH CLEANUP UNTIL YOUR INSTRUCTOR HAS GRADED YOUR SKILLS ASSESSMENT AND HAS INFORMED YOU THAT YOU MAY BEGIN CLEANUP.

Unless directed otherwise by the instructor, restore host computer network connectivity, and then turn off power to the host computers.

Remove NVRAM configuration files (if saved) and vlan databases from all devices before turning them off or reloading them.

#### Device Configurations (Answers)

Listed below are the configuration commands used to create the skills assessment

#### Part 2 Commands

```ios
interface range g1/0/1-4
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 12 mode active
 no shutdown
 exit
interface range g1/0/5-6
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 1 mode active
 no shutdown
 exit
spanning-tree mode rapid-pvst
spanning-tree vlan 100,102 root primary
spanning-tree vlan 101 root secondary
interface g1/0/23
 switchport mode access
 switchport access vlan 100
 spanning-tree portfast
 no shutdown
 exit
end
```

```ios
interface range g1/0/1-4
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 12 mode active
 no shutdown
 exit
interface range g1/0/5-6
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 2 mode active
 no shutdown
 exit
!
spanning-tree mode rapid-pvst
spanning-tree vlan 101 root primary
spanning-tree vlan 100,102 root secondary
!
interface g1/0/23
 switchport mode access
 switchport access vlan 102
 spanning-tree portfast
 no shutdown
 exit
end
```

```ios
spanning-tree mode rapid-pvst
interface range f0/1-2
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 1 mode active
 no shutdown
 exit
interface range f0/3-4
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 2 mode active
 no shutdown
 exit
interface f0/23
 switchport mode access
 switchport access vlan 101
 spanning-tree portfast
 no shutdown
 exit
interface f0/24
 switchport mode access
 switchport access vlan 100
 spanning-tree portfast
 no shutdown
 exit
end
```

#### Part 3 Commands (Routing Protocols)

```ios
router ospf 4
 router-id 0.0.4.1
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 default-information originate
 exit
ipv6 router ospf 6
 router-id 0.0.6.1
 default-information originate
 exit
interface g0/0/1
 ipv6 ospf 6 area 0
 exit
interface s0/1/0
 ipv6 ospf 6 area 0
 exit
!
ip route 10.0.0.0 255.0.0.0 null0
ipv6 route 2001:db8:100::/48 null0
!
router bgp 300
 bgp router-id 1.1.1.1
 neighbor 209.165.200.226 remote-as 500
 neighbor 2001:db8:200::2 remote-as 500
 address-family ipv4 unicast
  neighbor 209.165.200.226 activate
  no neighbor 2001:db8:200::2 activate
  network 10.0.0.0 mask 255.0.0.0
  exit-address-family
 address-family ipv6 unicast
  no neighbor 209.165.200.226 activate
  neighbor 2001:db8:200::2 activate
  network 2001:db8:100::/48
  exit-address-family
```

```ios
ip route 0.0.0.0 0.0.0.0 loopback 0
ipv6 route ::/0 loopback 0
router bgp 500
 bgp router-id 2.2.2.2
 neighbor 209.165.200.225 remote-as 300
 neighbor 2001:db8:200::1 remote-as 300
 address-family ipv4
  neighbor 209.165.200.225 activate
  no neighbor 2001:db8:200::1 activate
  network 2.2.2.2 mask 255.255.255.255
  network 0.0.0.0
  exit-address-family
 address-family ipv6
  no neighbor 209.165.200.225 activate
  neighbor 2001:db8:200::1 activate
  network 2001:db8:2222::/128
  network ::/0
  exit-address-family
```

```ios
router ospf 4
 router-id 0.0.4.3
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 exit
ipv6 router ospf 6
 router-id 0.0.6.3
 exit
interface g0/0/1
 ipv6 ospf 6 area 0
 exit
interface s0/1/0
 ipv6 ospf 6 area 0
 exit
end
```

```ios
router ospf 4
 router-id 0.0.4.131
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
 network 10.0.10.0 0.0.0.255 area 0
 passive-interface default
 no passive-interface g1/0/11
 exit
ipv6 router ospf 6
 router-id 0.0.6.131
 passive-interface default
 no passive-interface g1/0/11
 exit
interface g1/0/11
 ipv6 ospf 6 area 0
 exit
interface vlan 100
 ipv6 ospf 6 area 0
 exit
interface vlan 101
 ipv6 ospf 6 area 0
 exit
interface vlan 102
 ipv6 ospf 6 area 0
 exit
end
```

```ios
router ospf 4
 router-id 0.0.4.132
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
 network 10.0.11.0 0.0.0.255 area 0
 passive-interface default
 no passive-interface g1/0/11
 exit
ipv6 router ospf 6
 router-id 0.0.6.132
 passive-interface default
 no passive-interface g1/0/11
 exit
interface g1/0/11
 ipv6 ospf 6 area 0
 exit
interface vlan 100
 ipv6 ospf 6 area 0
 exit
interface vlan 101
 ipv6 ospf 6 area 0
 exit
interface vlan 102
 ipv6 ospf 6 area 0
 exit
end
```

#### Part 4 Commands (FHRP/SLA)

```ios
ip sla 4
 icmp-echo 10.0.10.1
 frequency 5
 exit
ip sla 6
 icmp-echo 2001:db8:100:1010::1
 frequency 5
 exit
ip sla schedule 4 life forever start-time now
ip sla schedule 6 life-forever start-time now
track 4 ip sla 4
 delay down 10 up 15
 exit
track 6 ip sla 6
 delay down 10 up 15
 exit
interface vlan 100
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 priority 150
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 priority 150
 standby 106 preempt
 standby 106 track 6 decrement 60
 exit
interface vlan 101
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 preempt
 standby 116 track 6 decrement 60
 exit
interface vlan 102
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 priority 150
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 priority 150
 standby 126 preempt
 standby 126 track 6 decrement 60
 exit
end
```

```ios
ip sla 4
 icmp-echo 10.0.11.1
 frequency
exit
ip sla 6
 icmp-echo 2001:db8:100:1011::1
 frequency
exit
ip sla schedule 4 life forever start-time now
ip sla schedule 6 life forever start-time now
track 4 ip sla 4
 delay down 10 up 15
 exit
track 6 ip sla 6
 delay down 10 up 15
 exit
interface vlan 100
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 preempt
 standby 106 track 6 decrement 60
 exit
interface vlan 101
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 priority 150
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 priority 150
 standby 116 preempt
 standby 116 track 6 decrement 60
 exit
interface vlan 102
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 preempt
 standby 126 track 6 decrement 60
 exit
end
```

#### Part 5 Commands (Security)

```ios
enable algorithm-type SCRYPT secret cisco12345cisco
username sadmin privilege 15 algorithm-type SCRYPT secret cisco12345cisco

! All devices except R2:
aaa new-model
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
 exit
aaa authentication login default group radius local
end
```

#### Part 6 Commands (Net Management)

Set local clock to UTC on all devices.

```ios
ntp master 3
end
```

```ios
! enable and enter password

 ntp server 2.2.2.2
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps bgp
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

#### Device Configurations (Final)

```ios
R1# show run
Building configuration...


Current configuration : 3406 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R1
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$0C3pnVdgrnhnY9$uzGA.WZfcLg5IhuyJu22mIf.YyZ/83VgqbO3rXBDuwo
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username sadmin privilege 15 secret 9 $9$XCO4pzqbRT.3EP$ymouLOQI5/o0FOkYDtA1ztejFra67MnkJJ5Y3bhyQe6
!
redundancy
 mode none
!
interface GigabitEthernet0/0/0
 ip address 209.165.200.225 255.255.255.224
 negotiation auto
 ipv6 address FE80::1:1 link-local
 ipv6 address 2001:DB8:200::1/64
!
interface GigabitEthernet0/0/1
 ip address 10.0.10.1 255.255.255.0
 negotiation auto
 ipv6 address FE80::1:2 link-local
 ipv6 address 2001:DB8:100:1010::1/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/0
 ip address 10.0.13.1 255.255.255.0
 ipv6 address FE80::1:3 link-local
 ipv6 address 2001:DB8:100:1013::1/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/1
 no ip address
!
router ospf 4
 router-id 0.0.4.1
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 default-information originate
!
router bgp 300
 bgp router-id 1.1.1.1
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::2 remote-as 500
 neighbor 209.165.200.226 remote-as 500
 !
 address-family ipv4
  network 10.0.0.0
  no neighbor 2001:DB8:200::2 activate
  neighbor 209.165.200.226 activate
 exit-address-family
 !
 address-family ipv6
  network 2001:DB8:100::/48
  neighbor 2001:DB8:200::2 activate
 exit-address-family
!
ip forward-protocol nd
no ip http server
ip http secure-server
ip route 10.0.0.0 255.0.0.0 Null0
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
logging trap warnings
logging host 10.0.100.5
ipv6 route 2001:DB8:100::/48 Null0
ipv6 router ospf 6
 router-id 0.0.6.1
 default-information originate
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server enable traps bgp
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
!
banner motd ^C R1, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
!
ntp server 2.2.2.2
!
end
```

```ios
R2# show run
Building configuration...


Current configuration : 2029 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R2
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$kWM5eeaWgcjgDk$klw0rmhA2j9zzPN13oTIYc/.yk9aczrrDxNq4rUNf5c
!
no aaa new-model
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username sadmin privilege 15 secret 9 $9$xfCWZaD1xuZ5Q.$rje2SE7dafmrTg87ls/vn.PNtMXbaL3kfmN3Jr08yNU
!
redundancy
 mode none
!
interface Loopback0
 ip address 2.2.2.2 255.255.255.255
 ipv6 address FE80::2:3 link-local
 ipv6 address 2001:DB8:2222::1/128
!
interface GigabitEthernet0/0/0
 ip address 209.165.200.226 255.255.255.224
 negotiation auto
 ipv6 address FE80::2:1 link-local
 ipv6 address 2001:DB8:200::2/64
!
interface GigabitEthernet0/0/1
 no ip address
 negotiation auto
!
router bgp 500
 bgp router-id 2.2.2.2
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::1 remote-as 300
 neighbor 209.165.200.225 remote-as 300
 !
 address-family ipv4
  network 0.0.0.0
  network 2.2.2.2 mask 255.255.255.255
  no neighbor 2001:DB8:200::1 activate
  neighbor 209.165.200.225 activate
 exit-address-family
 !
 address-family ipv6
  network ::/0
  network 2001:DB8:2222::/128
  neighbor 2001:DB8:200::1 activate
 exit-address-family
!
ip forward-protocol nd
no ip http server
ip http secure-server
ip route 0.0.0.0 0.0.0.0 Loopback0
!
ipv6 route ::/0 Loopback0
!
control-plane
!
banner motd ^C R2, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
 login
!
ntp master 3
!
end
```

```ios
R3# show run
Building configuration...


Current configuration : 2765 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R3
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$X1WR7NQHvbYXHY$HevkjyeTexlsUxwhnwaZWeh/VEB3CIoGxlPSJ9O.F6o
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username sadmin privilege 15 secret 9 $9$y02cJ/kvRKO7DI$eYITN996n5QFlG2zu7OoHu2RLPwbw/8v8lO4nv/n8Aw
!
redundancy
 mode none
!
interface GigabitEthernet0/0/0
 no ip address
 negotiation auto
!
interface GigabitEthernet0/0/1
 ip address 10.0.11.1 255.255.255.0
 negotiation auto
 ipv6 address FE80::3:2 link-local
 ipv6 address 2001:DB8:100:1011::1/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/0
 ip address 10.0.13.3 255.255.255.0
 ipv6 address FE80::3:3 link-local
 ipv6 address 2001:DB8:100:1010::2/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/1
 no ip address
!
router ospf 4
 router-id 0.0.4.3
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
!
ip forward-protocol nd
no ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
logging trap warnings
logging host 10.0.100.5
ipv6 router ospf 6
 router-id 0.0.6.3
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
!
banner motd ^C R3, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
!
ntp server 10.0.10.1
!
end
```

```ios
D1# show run
Building configuration...

Current configuration : 8260 bytes
!
version 16.9
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
no platform punt-keepalive disable-kernel-core
!
hostname D1
!
vrf definition Mgmt-vrf
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
enable secret 9 $9$RWOFeoZQQ/zqJk$rEnKpZ9Dx6asfA/16o3cPHR3hYQvn2gFiZuybdaFo82
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
switch 1 provision ws-c3650-24ps
!
ip routing
!
no ip domain lookup
ip dhcp excluded-address 10.0.101.1 10.0.101.109
ip dhcp excluded-address 10.0.101.141 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.109
ip dhcp excluded-address 10.0.102.141 10.0.102.254
!
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
!
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
!
login on-success log
ipv6 unicast-routing
!
license boot level ipservicesk9
!
diagnostic bootup level minimal
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 24576
spanning-tree vlan 101 priority 28672
!
username sadmin privilege 15 secret 9 $9$yBNV4PYk3Zdpak$N2uvIju4cfG5jQsynRkIv0EHas6ivCZRAtkztAnLiVo
!
redundancy
 mode sso
!
transceiver type all
 monitoring
!
track 4 ip sla 4
 delay down 10 up 15
!
track 6 ip sla 6
 delay down 10 up 15
!
class-map match-any system-cpp-police-topology-control
  description Topology control
class-map match-any system-cpp-police-sw-forward
  description Sw forwarding, L2 LVX data, LOGGING
class-map match-any system-cpp-default
  description Inter FED, EWLC control, EWLC data
class-map match-any system-cpp-police-sys-data
  description Learning cache ovfl, High Rate App, Exception, EGR Exception, NFLSAMPLED DATA, RPF Failed
class-map match-any system-cpp-police-punt-webauth
  description Punt Webauth
class-map match-any system-cpp-police-l2lvx-control
  description L2 LVX control packets
class-map match-any system-cpp-police-forus
  description Forus Address resolution and Forus traffic
class-map match-any system-cpp-police-multicast-end-station
  description MCAST END STATION
class-map match-any system-cpp-police-multicast
  description Transit Traffic and MCAST Data
class-map match-any system-cpp-police-l2-control
  description L2 control
class-map match-any system-cpp-police-dot1x-auth
  description DOT1X Auth
class-map match-any system-cpp-police-data
  description ICMP redirect, ICMP_GEN and BROADCAST
class-map match-any system-cpp-police-stackwise-virt-control
  description Stackwise Virtual
class-map match-any non-client-nrt-class
class-map match-any system-cpp-police-routing-control
  description Routing control and Low Latency
class-map match-any system-cpp-police-protocol-snooping
  description Protocol snooping
class-map match-any system-cpp-police-dhcp-snooping
  description DHCP snooping
class-map match-any system-cpp-police-system-critical
  description System Critical and Gold Pkt
!
policy-map system-cpp-policy
!
!
interface Port-channel1
 switchport trunk native vlan 999
 switchport mode trunk
!
interface Port-channel12
 switchport trunk native vlan 999
 switchport mode trunk
!
interface GigabitEthernet0/0
 vrf forwarding Mgmt-vrf
 no ip address
 negotiation auto
!
interface GigabitEthernet1/0/1
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/2
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/3
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/4
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/5
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface GigabitEthernet1/0/6
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface GigabitEthernet1/0/7
 shutdown
!
interface GigabitEthernet1/0/8
 shutdown
!
interface GigabitEthernet1/0/9
 shutdown
!
interface GigabitEthernet1/0/10
 shutdown
!
interface GigabitEthernet1/0/11
 no switchport
 ip address 10.0.10.2 255.255.255.0
 ipv6 address FE80::D1:1 link-local
 ipv6 address 2001:DB8:100:1010::2/64
 ipv6 ospf 6 area 0
!
interface GigabitEthernet1/0/12
 shutdown
!
interface GigabitEthernet1/0/13
 shutdown
!
interface GigabitEthernet1/0/14
 shutdown
!
interface GigabitEthernet1/0/15
 shutdown
!
interface GigabitEthernet1/0/16
 shutdown
!
interface GigabitEthernet1/0/17
 shutdown
!
interface GigabitEthernet1/0/18
 shutdown
!
interface GigabitEthernet1/0/19
 shutdown
!
interface GigabitEthernet1/0/20
 shutdown
!
interface GigabitEthernet1/0/21
 shutdown
!
interface GigabitEthernet1/0/22
 shutdown
!
interface GigabitEthernet1/0/23
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast
!
interface GigabitEthernet1/0/24
 shutdown
!
interface GigabitEthernet1/1/1
 shutdown
!
interface GigabitEthernet1/1/2
 shutdown
!
interface GigabitEthernet1/1/3
 shutdown
!
interface GigabitEthernet1/1/4
 shutdown
!
interface Vlan1
 no ip address
!
interface Vlan100
 ip address 10.0.100.1 255.255.255.0
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 priority 150
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 priority 150
 standby 106 preempt
 standby 106 track 6 decrement 60
 ipv6 address FE80::D1:2 link-local
 ipv6 address 2001:DB8:100:100::1/64
 ipv6 ospf 6 area 0
!
interface Vlan101
 ip address 10.0.101.1 255.255.255.0
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 preempt
 standby 116 track 6 decrement 60
 ipv6 address FE80::D1:3 link-local
 ipv6 address 2001:DB8:100:101::1/64
 ipv6 ospf 6 area 0
!
interface Vlan102
 ip address 10.0.102.1 255.255.255.0
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 priority 150
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 priority 150
 standby 126 preempt
 standby 126 track 6 decrement 60
 ipv6 address FE80::D1:4 link-local
 ipv6 address 2001:DB8:100:102::1/64
 ipv6 ospf 6 area 0
!
router ospf 4
 router-id 0.0.4.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
!
ip forward-protocol nd
ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
!
ip sla 4
 icmp-echo 10.0.10.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1010::1
 frequency 5
ip sla schedule 6 life forever start-time now
logging trap warnings
logging host 10.0.100.5
ipv6 router ospf 6
 router-id 0.0.6.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
snmp ifmib ifindex persist
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
 service-policy input system-cpp-policy
!
banner motd ^C D1, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 stopbits 1
line aux 0
 stopbits 1
line vty 5 15
!
ntp server 10.0.10.1
!
end
```

```ios
D2# show run
Building configuration...

Current configuration : 8208 bytes
!
version 16.9
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
no platform punt-keepalive disable-kernel-core
!
hostname D2
!
vrf definition Mgmt-vrf
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
enable secret 9 $9$CQubYNwHPhsPpE$QWfTfAlfzmWD3ELHkcFNzlDlp24FkpjLnGBRMPbUNow
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
switch 1 provision ws-c3650-24ps
!
ip routing
!
no ip domain lookup
ip dhcp excluded-address 10.0.101.1 10.0.101.209
ip dhcp excluded-address 10.0.101.241 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.209
ip dhcp excluded-address 10.0.102.241 10.0.102.254
!
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
!
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
!
login on-success log
ipv6 unicast-routing
!
license boot level ipservicesk9
!
diagnostic bootup level minimal
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 28672
spanning-tree vlan 101 priority 24576
!
username sadmin privilege 15 secret 9 $9$0bnG9yhbASQv9k$geQoMT2qxu1ItBXC5pl/SOR2YeWhqDOW0lsMIsicQDw
!
redundancy
 mode sso
!
transceiver type all
 monitoring
!
track 4 ip sla 4
 delay down 10 up 15
!
track 6 ip sla 6
 delay down 10 up 15
!
class-map match-any system-cpp-police-topology-control
  description Topology control
class-map match-any system-cpp-police-sw-forward
  description Sw forwarding, L2 LVX data, LOGGING
class-map match-any system-cpp-default
  description Inter FED, EWLC control, EWLC data
class-map match-any system-cpp-police-sys-data
  description Learning cache ovfl, High Rate App, Exception, EGR Exception, NFLSAMPLED DATA, RPF Failed
class-map match-any system-cpp-police-punt-webauth
  description Punt Webauth
class-map match-any system-cpp-police-l2lvx-control
  description L2 LVX control packets
class-map match-any system-cpp-police-forus
  description Forus Address resolution and Forus traffic
class-map match-any system-cpp-police-multicast-end-station
  description MCAST END STATION
class-map match-any system-cpp-police-multicast
  description Transit Traffic and MCAST Data
class-map match-any system-cpp-police-l2-control
  description L2 control
class-map match-any system-cpp-police-dot1x-auth
  description DOT1X Auth
class-map match-any system-cpp-police-data
  description ICMP redirect, ICMP_GEN and BROADCAST
class-map match-any system-cpp-police-stackwise-virt-control
  description Stackwise Virtual
class-map match-any non-client-nrt-class
class-map match-any system-cpp-police-routing-control
  description Routing control and Low Latency
class-map match-any system-cpp-police-protocol-snooping
  description Protocol snooping
class-map match-any system-cpp-police-dhcp-snooping
  description DHCP snooping
class-map match-any system-cpp-police-system-critical
  description System Critical and Gold Pkt
!
policy-map system-cpp-policy
!
interface Port-channel2
 switchport trunk native vlan 999
 switchport mode trunk
!
interface Port-channel12
 switchport trunk native vlan 999
 switchport mode trunk
!
interface GigabitEthernet0/0
 vrf forwarding Mgmt-vrf
 no ip address
 negotiation auto
!
interface GigabitEthernet1/0/1
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/2
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/3
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/4
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/5
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface GigabitEthernet1/0/6
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface GigabitEthernet1/0/7
 shutdown
!
interface GigabitEthernet1/0/8
 shutdown
!
interface GigabitEthernet1/0/9
 shutdown
!
interface GigabitEthernet1/0/10
 shutdown
!
interface GigabitEthernet1/0/11
 no switchport
 ip address 10.0.11.2 255.255.255.0
 ipv6 address FE80::D1:1 link-local
 ipv6 address 2001:DB8:100:1011::2/64
 ipv6 ospf 6 area 0
!
interface GigabitEthernet1/0/12
 shutdown
!
interface GigabitEthernet1/0/13
 shutdown
!
interface GigabitEthernet1/0/14
 shutdown
!
interface GigabitEthernet1/0/15
 shutdown
!
interface GigabitEthernet1/0/16
 shutdown
!
interface GigabitEthernet1/0/17
 shutdown
!
interface GigabitEthernet1/0/18
 shutdown
!
interface GigabitEthernet1/0/19
 shutdown
!
interface GigabitEthernet1/0/20
 shutdown
!
interface GigabitEthernet1/0/21
 shutdown
!
interface GigabitEthernet1/0/22
 shutdown
!
interface GigabitEthernet1/0/23
 switchport access vlan 102
 switchport mode access
 spanning-tree portfast
!
interface GigabitEthernet1/0/24
 shutdown
!
interface GigabitEthernet1/1/1
 shutdown
!
interface GigabitEthernet1/1/2
 shutdown
!
interface GigabitEthernet1/1/3
 shutdown
!
interface GigabitEthernet1/1/4
 shutdown
!
interface Vlan1
 no ip address
!
interface Vlan100
 ip address 10.0.100.2 255.255.255.0
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 preempt
 standby 106 track 6 decrement 60
 ipv6 address FE80::D2:2 link-local
 ipv6 address 2001:DB8:100:100::2/64
 ipv6 ospf 6 area 0
!
interface Vlan101
 ip address 10.0.101.2 255.255.255.0
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 priority 150
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 priority 150
 standby 116 preempt
 standby 116 track 6 decrement 60
 ipv6 address FE80::D2:3 link-local
 ipv6 address 2001:DB8:100:101::2/64
 ipv6 ospf 6 area 0
!
interface Vlan102
 ip address 10.0.102.2 255.255.255.0
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 preempt
 standby 126 track 6 decrement 60
 ipv6 address FE80::D2:4 link-local
 ipv6 address 2001:DB8:100:102::2/64
 ipv6 ospf 6 area 0
!
router ospf 4
 router-id 0.0.4.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
!
ip forward-protocol nd
ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
!
ip sla 4
 icmp-echo 10.0.11.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1011::1
 frequency 5
ip sla schedule 6 life forever start-time now
logging trap warnings
logging host 10.0.100.5
ipv6 router ospf 6
 router-id 0.0.6.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
 service-policy input system-cpp-policy
!
banner motd ^C D2, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 stopbits 1
line aux 0
 stopbits 1
line vty 5 15
!
ntp server 10.0.10.1
!
end
```

```ios
A1# show run
Building configuration...

Current configuration : 3102 bytes
!
version 15.2
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
no service password-encryption
!
hostname A1
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$W4yJyY0jfUFGt3$hgWzRhouqq81DGKiSw3oN3ICGIRFKI1TF9C4Qo2BoGk
!
username sadmin privilege 15 secret 9 $9$rlz/oiC6xETwLL$4MFl7ezehKgosutkpnwabhdf83xQOcDXYyW.dvyoneY
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
system mtu routing 1500
!
no ip domain-lookup
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
!
vlan internal allocation policy ascending
!
interface Port-channel1
 switchport trunk native vlan 999
 switchport mode trunk
!
interface Port-channel2
 switchport trunk native vlan 999
 switchport mode trunk
!
interface FastEthernet0/1
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface FastEthernet0/2
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface FastEthernet0/3
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface FastEthernet0/4
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface FastEthernet0/5
 shutdown
!
interface FastEthernet0/6
 shutdown
!
interface FastEthernet0/7
 shutdown
!
interface FastEthernet0/8
 shutdown
!
interface FastEthernet0/9
 shutdown
!
interface FastEthernet0/10
 shutdown
!
interface FastEthernet0/11
 shutdown
!
interface FastEthernet0/12
 shutdown
!
interface FastEthernet0/13
 shutdown
!
interface FastEthernet0/14
 shutdown
!
interface FastEthernet0/15
 shutdown
!
interface FastEthernet0/16
 shutdown
!
interface FastEthernet0/17
 shutdown
!
interface FastEthernet0/18
 shutdown
!
interface FastEthernet0/19
 shutdown
!
interface FastEthernet0/20
 shutdown
!
interface FastEthernet0/21
 shutdown
!
interface FastEthernet0/22
 shutdown
!
interface FastEthernet0/23
 switchport access vlan 101
 switchport mode access
 spanning-tree portfast edge
!
interface FastEthernet0/24
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast edge
!
interface GigabitEthernet0/1
!
interface GigabitEthernet0/2
!
interface Vlan1
 no ip address
 shutdown
!
interface Vlan100
 ip address 10.0.100.3 255.255.255.0
 ipv6 address FE80::A1:1 link-local
 ipv6 address 2001:DB8:100:100::3/64
!
ip default-gateway 10.0.100.254
ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
!
logging trap warnings
logging host 10.0.100.5
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
banner motd ^C A1, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
line vty 5 15
!
ntp server 10.0.10.1
end
```

### ENCOR Skills Assessment (Scenario 1)

Instructor Note: Red font color or gray highlights indicate text that appears in the instructor copy only.

#### Topology

![Exam 12 Topology](ccnp_encor_v8_checkpoint_images/exam12_02_2021-05-09_104730.jpg)

#### Addressing Table

| Device | Interface | IPv4 Address | IPv6 Address | IPv6 Link-Local |
| --- | --- | --- | --- | --- |
| R1 | G0/0/0 | 209.165.200.225/27 | 2001:db8:200::1/64 | fe80::1:1 |
| G0/0/1 | 10.0.10.1/24 | 2001:db8:100:1010::1/64 | fe80::1:2 |  |
| S0/1/0 | 10.0.13.1/24 | 2001:db8:100:1013::1/64 | fe80::1:3 |  |
| R2 | G0/0/0 | 209.165.200.226/27 | 2001:db8:200::2/64 | fe80::2:1 |
| Loopback0 | 2.2.2.2/32 | 2001:db8:2222::1/128 | fe80::2:3 |  |
| R3 | G0/0/1 | 10.0.11.1/24 | 2001:db8:100:1011::1/64 | fe80::3:2 |
| S0/1/0 | 10.0.13.3/24 | 2001:db8:100:1013::3/64 | fe80::3:3 |  |
| D1 | G1/0/11 | 10.0.10.2/24 | 2001:db8:100:1010::2/64 | fe80::d1:1 |
| VLAN 100 | 10.0.100.1/24 | 2001:db8:100:100::1/64 | fe80::d1:2 |  |
| VLAN 101 | 10.0.101.1/24 | 2001:db8:100:101::1/64 | fe80::d1:3 |  |
| VLAN 102 | 10.0.102.1/24 | 2001:db8:100:102::1/64 | fe80::d1:4 |  |
| D2 | G1/0/11 | 10.0.11.2/24 | 2001:db8:100:1011::2/64 | fe80::d2:1 |
| VLAN 100 | 10.0.100.2/24 | 2001:db8:100:100::2/64 | fe80::d2:2 |  |
| VLAN 101 | 10.0.101.2/24 | 2001:db8:100:101::2/64 | fe80::d2:3 |  |
| VLAN 102 | 10.0.102.2/24 | 2001:db8:100:102::2/64 | fe80::d2:4 |  |
| A1 | VLAN 100 | 10.0.100.3/23 | 2001:db8:100:100::3/64 | fe80::a1:1 |
| PC1 | NIC | 10.0.100.5/24 | 2001:db8:100:100::5/64 | EUI-64 |
| PC2 | NIC | DHCP | SLAAC | EUI-64 |
| PC3 | NIC | DHCP | SLAAC | EUI-64 |
| PC4 | NIC | 10.0.100.6/24 | 2001:db8:100:100::6/64 | EUI-64 |

#### Objectives

- Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing
- Part 2: Configure the Layer 2 Network and Host Support
- Part 3: Configure Routing Protocols
- Part 4: Configure First-Hop Redundancy
- Part 5: Configure Security
- Part 6: Configure Network Management Features
- Part 7: Cleanup

#### Background / Scenario

In this skills assessment, you are responsible for completing the configuration of the network so there is full end-to-end reachability, so the hosts have reliable default gateway support, and so that management protocols are operational within the “Company Network” part of the topology. Be careful to verify that your configurations meet the provided specifications and that the devices perform as required. Note: The routers used with CCNP hands-on labs are Cisco 4221 routers with Cisco IOS XE Release 16.9.4 (universalk9 image). The switches used in the labs are Cisco Catalyst 3650 switches with Cisco IOS XE Release 16.9.4 (universalk9 image) and Cisco Catalyst 2960s with Cisco IOS Release 15.2(2) (lanbasek9 image). Other routers, switches, and Cisco IOS versions can be used. Depending on the model and Cisco IOS version, the commands available and the output produced might vary from what is shown in the labs. Note: Make sure that the switches have been erased and have no startup configurations. If you are unsure, contact your instructor. Note: The default Switch Database Manager (SDM) template on a Catalyst 2960 does not support IPv6. You must change the default SDM template to the dual-ipv4-and-ipv6 default template using the sdm prefer dual-ipv4-and-ipv6 default global configuration command. Changing the template will require a reboot. Instructor Note: Refer to the Instructor Lab Manual for the procedures to initialize and reload devices. Instructor Note: This skills assessment presumes that Part 1: Build the Network and Configure Basic Device Settings is not a graded or timed component of the exercise. Instructor Note: The Configure Security task requires the student to implement a AAA solution using a RADIUS server. Cisco Networking Academy provides a AAA Server VM. If this VM is not available, make sure to modify the instructions and scoring rubric to reflect Local AAA. Instructor Note: In the interest of time, it may be appropriate to modify some of the requirements from “all devices” to a select device. Required Resources • 3 Routers (Cisco 4221 with Cisco IOS XE Release 16.9.4 universal image or comparable) • 2 Switches (Cisco 3650 with Cisco IOS XE release 16.9.4 universal image or comparable) • 1 Switch (Cisco 2960 with Cisco IOS release 15.2 lanbase image or comparable) • 4 PCs (Choice of operating system with a terminal emulation program) • Console cables to configure the Cisco IOS devices via the console ports • Ethernet and serial cables as shown in the topology

#### Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing

In Part 1, you will set up the network topology and configure basic settings and interface addressing.

Attach the devices as shown in the topology diagram, and cable as necessary.

a. Console into each device, enter global configuration mode, and apply the basic settings. The startup configurations for each device are provided below. Router R1

```ios
hostname R1
ipv6 unicast-routing
no ip domain lookup
banner motd # R1, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
interface g0/0/0
 ip address 209.165.200.225 255.255.255.224
 ipv6 address fe80::1:1 link-local
 ipv6 address 2001:db8:200::1/64
 no shutdown
 exit
interface g0/0/1
 ip address 10.0.10.1 255.255.255.0
 ipv6 address fe80::1:2 link-local
 ipv6 address 2001:db8:100:1010::1/64
 no shutdown
 exit
interface s0/1/0
 ip address 10.0.13.1 255.255.255.0
 ipv6 address fe80::1:3 link-local
 ipv6 address 2001:db8:100:1013::1/64
 no shutdown
 exit
```

Router R2

```ios
hostname R2
ipv6 unicast-routing
no ip domain lookup
banner motd # R2, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
interface g0/0/0
 ip address 209.165.200.226 255.255.255.224
 ipv6 address fe80::2:1 link-local
 ipv6 address 2001:db8:200::2/64
 no shutdown
 exit
interface Loopback 0
 ip address 2.2.2.2 255.255.255.255
 ipv6 address fe80::2:3 link-local
 ipv6 address 2001:db8:2222::1/128
 no shutdown
 exit
```

Router R3

```ios
hostname R3
ipv6 unicast-routing
no ip domain lookup
banner motd # R3, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
interface g0/0/1
 ip address 10.0.11.1 255.255.255.0
 ipv6 address fe80::3:2 link-local
 ipv6 address 2001:db8:100:1011::1/64
 no shutdown
 exit
interface s0/1/0
 ip address 10.0.13.3 255.255.255.0
 ipv6 address fe80::3:3 link-local
 ipv6 address 2001:db8:100:1010::2/64
 no shutdown
 exit
```

Switch D1

```ios
hostname D1
ip routing
ipv6 unicast-routing
no ip domain lookup
banner motd # D1, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 100
 name Management
 exit
vlan 101
 name UserGroupA
 exit
vlan 102
 name UserGroupB
 exit
vlan 999
 name NATIVE
 exit
interface g1/0/11
 no switchport
 ip address 10.0.10.2 255.255.255.0
 ipv6 address fe80::d1:1 link-local
 ipv6 address 2001:db8:100:1010::2/64
 no shutdown
 exit
interface vlan 100
 ip address 10.0.100.1 255.255.255.0
 ipv6 address fe80::d1:2 link-local
 ipv6 address 2001:db8:100:100::1/64
 no shutdown
 exit
interface vlan 101
 ip address 10.0.101.1 255.255.255.0
 ipv6 address fe80::d1:3 link-local
 ipv6 address 2001:db8:100:101::1/64
 no shutdown
 exit
interface vlan 102
 ip address 10.0.102.1 255.255.255.0
 ipv6 address fe80::d1:4 link-local
 ipv6 address 2001:db8:100:102::1/64
 no shutdown
 exit
ip dhcp excluded-address 10.0.101.1 10.0.101.109
ip dhcp excluded-address 10.0.101.141 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.109
ip dhcp excluded-address 10.0.102.141 10.0.102.254
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
 exit
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
 exit
interface range g1/0/1-10, g1/0/12-24, g1/1/1-4
 shutdown
 exit
```

Switch D2

```ios
hostname D2
ip routing
ipv6 unicast-routing
no ip domain lookup
banner motd # D2, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 100
 name Management
 exit
vlan 101
 name UserGroupA
 exit
vlan 102
 name UserGroupB
 exit
vlan 999
 name NATIVE
 exit
interface g1/0/11
 no switchport
 ip address 10.0.11.2 255.255.255.0
 ipv6 address fe80::d1:1 link-local
 ipv6 address 2001:db8:100:1011::2/64
 no shutdown
 exit
interface vlan 100
 ip address 10.0.100.2 255.255.255.0
 ipv6 address fe80::d2:2 link-local
 ipv6 address 2001:db8:100:100::2/64
 no shutdown
 exit
interface vlan 101
 ip address 10.0.101.2 255.255.255.0
 ipv6 address fe80::d2:3 link-local
 ipv6 address 2001:db8:100:101::2/64
 no shutdown
 exit
interface vlan 102
 ip address 10.0.102.2 255.255.255.0
 ipv6 address fe80::d2:4 link-local
 ipv6 address 2001:db8:100:102::2/64
 no shutdown
 exit
ip dhcp excluded-address 10.0.101.1 10.0.101.209
ip dhcp excluded-address 10.0.101.241 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.209
ip dhcp excluded-address 10.0.102.241 10.0.102.254
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
 exit
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
 exit
interface range g1/0/1-10, g1/0/12-24, g1/1/1-4
 shutdown
 exit
```

Switch A1

```ios
hostname A1
no ip domain lookup
banner motd # A1, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 100
 name Management
 exit
vlan 101
 name UserGroupA
 exit
vlan 102
 name UserGroupB
 exit
vlan 999
 name NATIVE
 exit
interface vlan 100
 ip address 10.0.100.3 255.255.255.0
 ipv6 address fe80::a1:1 link-local
 ipv6 address 2001:db8:100:100::3/64
 no shutdown
 exit
interface range f0/5-22
 shutdown
 exit
```

b. Save the running configuration to startup-config on all devices. c. Configure PC 1 and PC 4 host addressing as shown in the addressing table. Assign a default gateway address of 10.0.100.254 which will be the HSRP virtual IP address used in Part 4.

#### Part 2: Configure the Layer 2 Network and Host Support

In this part of the Skills Assessment, you will complete the Layer 2 network configuration and set up basic host support. At the end of this part, all the switches should be able to communicate. PC2 and PC3 should receive addressing from DHCP and SLAAC.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 2.1 | Onall switches, configure IEEE 802.1Q trunk interfaces on interconnectingswitch links | Enable 802.1Q trunk links between: D1 and D2 D1 and A1 D2 and A1 | 6 |
| 2.2 | On all switches, change the nativeVLAN on trunk links. | Use VLAN 999 as the native VLAN. | 6 |
| 2.3 | On all switches, enable theRapid Spanning-Tree Protocol. | Use Rapid Spanning Tree. | 3 |
| 2.4 | On D1 and D2, configure the appropriate RSTP root bridges based on the information in the topology diagram. D1 and D2 must provide backup in case of root bridge failure. | Configure D1 and D2 as root forthe appropriate VLANs with mutually supporting priorities in case of switchfailure. | 2 |
| 2.5 | On all switches, create LACP EtherChannels as shown in thetopology diagram. | Use the following channel numbers: D1 to D2 – Port channel 12 D1 to A1 – Port channel 1 D2 to A1 – Port channel 2 | 3 |
| 2.6 | On all switches, configure host accessports connecting to PC1, PC2, PC3, and PC4. | Configure access ports with appropriate VLAN settings as shown in the topology diagram. Host ports should transition immediately to forwarding state. | 4 |
| 2.7 | Verify IPv4 DHCP services. | PC2 and PC3 are DHCP clients and should be receiving valid IPv4 addresses. | 1 |
| 2.8 | Verify local LAN connectivity. | PC1 should successfully ping: D1: 10.0.100.1 D2: 10.0.100.2 PC4: 10.0.100.6 PC2 should successfully ping: D1: 10.0.102.1 D2: 10.0.102.2 PC3 should successfully ping: D1: 10.0.101.1 D2: 10.0.101.2 PC4 should successfully ping: D1: 10.0.100.1 D2: 10.0.100.2 PC1: 10.0.100.5 | 1 |

Instructor Verification: Issue show interfaces trunk command on D1; output should appear as below. Verify tasks 2.1, 2.2, and 2.5 on Switch D1.

```ios
D1# show interface trunk

Port        Mode             Encapsulation  Status        Native vlan
Po1         on               802.1q         trunking      999
Po12        on               802.1q         trunking      999

Port        Vlans allowed on trunk
Po1         1-4094
Po12        1-4094

Port        Vlans allowed and active in management domain
Po1         1,100-102,999
Po12        1,100-102,999

Port        Vlans in spanning tree forwarding state and not pruned
Po1         1,100-102,999
Po12        1,100-102,999
```

Issue show run | include spanning-tree command on D1; output show appear as below. Verify tasks 2.3 and 2.4 on Switch D1.

```ios
D1# show run | include spanning-tree
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 24576
spanning-tree vlan 101 priority 28672
 spanning-tree portfast
```

Issue show run interface g1/0/23 command on D1; output should appear as below. Verify task 2.6 on Switch D1.

```ios
D1# show run interface g1/0/23
Building configuration...

Current configuration : 115 bytes
!
interface GigabitEthernet1/0/23
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast
end
```

Issue show interfaces trunk command on D2; output should appear as below. Verify task 2.5 on Switch D2.

```ios
D2# show interfaces trunk

Port        Mode             Encapsulation  Status        Native vlan
Po2         on               802.1q         trunking      999
Po12        on               802.1q         trunking      999

Port        Vlans allowed on trunk
Po2         1-4094
Po12        1-4094

Port        Vlans allowed and active in management domain
Po2         1,100-102,999
Po12        1,100-102,999

Port        Vlans in spanning tree forwarding state and not pruned
Po2         1,100-102,999
Po12        1,100-102,999
```

Issue show run | include spanning-tree command on D2; output should appear as below. Verify tasks 2.3 and 2.4 on Switch D2.

```ios
D2# show run | include spanning-tree
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 28672
spanning-tree vlan 101 priority 24576
 spanning-tree portfast
```

Issue show run interface g1/0/23 command on D2; output should appear as below. Verify task 2.6 on Switch D2.

```ios
D2# show run interface g1/0/23
Building configuration...

Current configuration : 115 bytes
!
interface GigabitEthernet1/0/23
 switchport access vlan 102
 switchport mode access
 spanning-tree portfast
```

Issue show run interface f0/23 and show run interface f0/24 commands on A1; output should appear as below. Verify task 2.6 on Switch A1.

```ios
A1# show run interface f0/23
Building configuration...

Current configuration : 115 bytes
!
interface FastEthernet0/23
 switchport access vlan 101
 switchport mode access
 spanning-tree portfast edge
end

A1# show run interface f0/24
Building configuration...

Current configuration : 115 bytes
!
interface FastEthernet0/24
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast edge
end
```

#### Part 3: Configure Routing Protocols

In this part, you will configure IPv4 and IPv6 routing protocols. At the end of this part, the network should be fully converged. IPv4 and IPv6 pings to the Loopback 0 interface from D1 and D2 should be successful.

Note: Pings from the hosts will not be successful because their default gateways are pointing to the HSRP address which will be enabled in Part 4.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 3.1 | On the “Company Network” (i.e.,R1, R3, D1, and D2), configure single-area OSPFv2 in area 0. | Use OSPF Process ID 4 and assign the following router-IDs: R1: 0.0.4.1 R3: 0.0.4.3 D1: 0.0.4.131 D2: 0.0.4.132 On R1, R3, D1, and D2, advertise all directly connected networks / VLANs in Area 0. On R1, do not advertise the R1 – R2 network. On R1, propagate a default route. Note that the default route will be provided by BGP. Disable OSPFv2 advertisements on: D1: All interfaces except G1/0/11 D2: All interfaces except G1/0/11 | 8 |
| 3.2 | On the “Company Network” (i.e.,R1, R3, D1, and D2), configure classic single-area OSPFv3 in area 0. | Use OSPF Process ID 6 and assign the following router-IDs: R1: 0.0.6.1 R3: 0.0.6.3 D1: 0.0.6.131 D2: 0.0.6.132 On R1, R3, D1, and D2, advertise all directly connected networks / VLANs in Area 0. On R1, do not advertise the R1 – R2 network. On R1, propagate a default route. Note that the default route will be provided by BGP. Disable OSPFv3 advertisements on: D1: All interfaces except G1/0/11 D2: All interfaces except G1/0/11 | 8 |
| 3.3 | On R2 in the “ISP Network”, configureMP-BGP. | Configure two default static routes via interface Loopback 0: An IPv4 default static route. An IPv6 default static route. Configure R2 in BGP ASN 500 and use the router-id 2.2.2.2. Configure and enable an IPv4 and IPv6 neighbor relationship with R1 in ASN 300. In IPv4 address family, advertise: The Loopback 0 IPv4 network (/32). The default route (0.0.0.0/0). In IPv6 address family, advertise: The Loopback 0 IPv4 network (/128). The default route (::/0). | 4 |
| 3.4 | On R1 in the “ISP Network”,configure MP-BGP. | Configure two static summary routes to interface Null 0: A summary IPv4 route for 10.0.0.0/8. A summary IPv6 route for 2001:db8:100::/48. Configure R1 in BGP ASN 300 and use the router-id 1.1.1.1. Configure an IPv4 and IPv6 neighbor relationship with R2 in ASN 500. In IPv4 address family: Disable the IPv6 neighbor relationship. Enable the IPv4 neighbor relationship. Advertise the 10.0.0.0/8 network. In IPv6 address family: Disable the IPv4 neighbor relationship. Enable the IPv6 neighbor relationship. Advertise the 2001:db8:100::/48 network. | 4 |

Instructor Verification: Issue show run | section ^router ospf on R1, R3, D1, and D2; output should appear as below. Verify task 3.1 on each device.

```ios
R1# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.1
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 default-information originate

R3# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.3
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0

D1# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0

D2# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
```

Issue show run | section ^ipv6 router and show ipv6 ospf interface brief on R1, R3, D1, and D2; output should appear as below. Verify task 3.2 on each device.

```ios
R1# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.1
 default-information originate
R1# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Se0/1/0      6     0               7          49    P2P   1/1
Gi0/0/1      6     0               6          1     DR    1/1

R3# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.3
R3# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Se0/1/0      6     0               7          50    P2P   1/1
Gi0/0/1      6     0               6          1     DR    1/1

D1# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
D1# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Vl102        6     0               41         1     DR    0/0
Vl101        6     0               40         1     DR    0/0
Vl100        6     0               39         1     DR    0/0
Gi1/0/11     6     0               38         1     BDR   1/1

D2# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
D2# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Vl102        6     0               41         1     DR    0/0
Vl101        6     0               40         1     DR    0/0
Vl100        6     0               39         1     DR    0/0
Gi1/0/11     6     0               38         1     BDR   1/1
```

Issue show run | section bgp and show run | include route on R2; output should appear as below. Verify task 3.3.

```ios
R2# show run | section router bgp
router bgp 500
 bgp router-id 2.2.2.2
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::1 remote-as 300
 neighbor 209.165.200.225 remote-as 300
 !
 address-family ipv4
  network 0.0.0.0
  network 2.2.2.2 mask 255.255.255.255
  no neighbor 2001:DB8:200::1 activate
  neighbor 209.165.200.225 activate
 exit-address-family
 !
 address-family ipv6
  network ::/0
  network 2001:DB8:2222::/128
  neighbor 2001:DB8:200::1 activate
 exit-address-family

R2# show run | include route
router bgp 500
 bgp route-id 2.2.2.2
ip route 0.0.0.0 0.0.0.0 Loopback0
ipv6 route ::/0 Loopback0
```

Issue show run | section bgp on R1; output should appear as below. Verify task 3.4.

```ios
R1# show run | section bgp
router bgp 300
 bgp router-id 1.1.1.1
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::2 remote-as 500
 neighbor 209.165.200.226 remote-as 500
 !
 address-family ipv4
  network 10.0.0.0
  no neighbor 2001:DB8:200::2 activate
  neighbor 209.165.200.226 activate
 exit-address-family
 !
 address-family ipv6
  network 2001:DB8:100::/48
  neighbor 2001:DB8:200::2 activate
 exit-address-family
```

Verify Routing Tables: Issue show ip route | include O|B on R1; output should appear as below. Verify that OSPF and BGP for IPv4 are working properly.

```ios
R1# show ip route | include O|B
Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area
       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2
       E1 - OSPF external type 1, E2 - OSPF external type 2
       o - ODR, P - periodic downloaded static route, H - NHRP, l - LISP
B*    0.0.0.0/0 [20/0] via 209.165.200.2, 01:51:16
B        2.2.2.2 [20/0] via 209.165.200.2, 01:51:16
O        10.0.11.0/24 [110/50] via 10.0.13.3, 01:24:41, Serial0/1/0
O        10.0.100.0/24 [110/2] via 10.0.10.2, 01:49:44, GigabitEthernet0/0/1
O        10.0.101.0/24 [110/2] via 10.0.10.2, 01:49:44, GigabitEthernet0/0/1
O        10.0.102.0/24 [110/2] via 10.0.10.2, 01:49:44, GigabitEthernet0/0/1
```

Issue show ipv6 route command on R1; should appear as below. Verify that OSPFv3 for IPv6 is working properly.

```ios
R1# show ipv6 route
IPv6 Routing Table - default - 13 entries
Codes: C - Connected, L - Local, S - Static, U - Per-user Static route
       B - BGP, R - RIP, H - NHRP, I1 - ISIS L1
       I2 - ISIS L2, IA - ISIS interarea, IS - ISIS summary, D - EIGRP
       EX - EIGRP external, ND - ND Default, NDp - ND Prefix, DCE - Destination
       NDr - Redirect, RL - RPL, O - OSPF Intra, OI - OSPF Inter
       OE1 - OSPF ext 1, OE2 - OSPF ext 2, ON1 - OSPF NSSA ext 1
       ON2 - OSPF NSSA ext 2, a - Application
B   ::/0 [20/0]
     via FE80::2:1, GigabitEthernet0/0/0
S   2001:DB8:100::/48 [1/0]
     via Null0, directly connected
O   2001:DB8:100:100::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:101::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:102::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
C   2001:DB8:100:1010::/64 [0/0]
     via GigabitEthernet0/0/1, directly connected
L   2001:DB8:100:1010::1/128 [0/0]
     via GigabitEthernet0/0/1, receive
O   2001:DB8:100:1011::/64 [110/50]
     via FE80::3:3, Serial0/1/0
C   2001:DB8:100:1013::/64 [0/0]
     via Serial0/1/0, directly connected
L   2001:DB8:100:1013::1/128 [0/0]
     via Serial0/1/0, receive
C   2001:DB8:200::/64 [0/0]
     via GigabitEthernet0/0/0, directly connected
L   2001:DB8:200::1/128 [0/0]
     via GigabitEthernet0/0/0, receive
L   FF00::/8 [0/0]
     via Null0, receive
```

Issue show ip route ospf | begin Gateway command on R3; output should appear as below. Verify that OSPF for IPv4 is working properly.

```ios
R3# show ip route ospf | begin Gateway
Gateway of last resort is 10.0.13.1 to network 0.0.0.0

O*E2  0.0.0.0/0 [110/1] via 10.0.13.1, 01:56:36, Serial0/1/0
      10.0.0.0/8 is variably subnetted, 8 subnets, 2 masks
O        10.0.10.0/24 [110/51] via 10.0.13.1, 01:56:47, Serial0/1/0
O        10.0.100.0/24 [110/2] via 10.0.11.2, 01:30:02, GigabitEthernet0/0/1
O        10.0.101.0/24 [110/2] via 10.0.11.2, 01:30:02, GigabitEthernet0/0/1
O        10.0.102.0/24 [110/2] via 10.0.11.2, 01:30:02, GigabitEthernet0/0/1
```

Issue the show ipv6 route ospf command on R3; output should appear as below. Verify that OSPFv3 for IPv6 is working properly.

```ios
R3# show ipv6 route ospf
IPv6 Routing Table - default - 10 entries
Codes: C - Connected, L - Local, S - Static, U - Per-user Static route
       B - BGP, R - RIP, H - NHRP, I1 - ISIS L1
       I2 - ISIS L2, IA - ISIS interarea, IS - ISIS summary, D - EIGRP
       EX - EIGRP external, ND - ND Default, NDp - ND Prefix, DCE - Destination
       NDr - Redirect, RL - RPL, O - OSPF Intra, OI - OSPF Inter
       OE1 - OSPF ext 1, OE2 - OSPF ext 2, ON1 - OSPF NSSA ext 1
       ON2 - OSPF NSSA ext 2, a - Application
OE2 ::/0 [110/1], tag 6
     via FE80::1:3, Serial0/1/0
O   2001:DB8:100:100::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:101::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:102::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:1013::/64 [110/99]
     via FE80::1:3, Serial0/1/0
```

#### Part 4: Configure First Hop Redundancy

In this part, you will configure HSRP version 2 to provide first-hop redundancy for hosts in the “Company Network”.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 4.1 | On D1, create IP SLAs that test the reachability of R1interface G0/0/1. | Create two IP SLAs. Use SLA number 4 for IPv4. Use SLA number 6 for IPv6. The IP SLAs will test availability of R1 G0/0/1 interface every 5 seconds. Schedule the SLA for immediate implementation with no end time. Create an IP SLA object for IP SLA 4 and one for IP SLA 6. Use track number 4 for IP SLA 4. Use track number 6 for IP SLA 6. The tracked objects should notify D1 if the IP SLA state changes from down to up after 10 seconds, or from up to down after 15 seconds. | 2 |
| 4.2 | On D2, create IP SLAs that testthe reachability of R3 interface G0/0/1. | Create two IP SLAs. Use SLA number 4 for IPv4. Use SLA number 6 for IPv6. The IP SLAs will test availability of R3 G0/0/1 interface every 5 seconds. Schedule the SLA for immediate implementation with no end time. Create an IP SLA object for IP SLA 4 and one for IP SLA 6. Use track number 4 for IP SLA 4. Use track number 6 for IP SLA 6. The tracked objects should notify D1 if the IP SLA state changes from down to up after 10 seconds, or from up to down after 15 seconds. | 2 |
| 4.3 | On D1, configure HSRPv2. | D1 is the primary router for VLANs 100 and 102; therefore, their priority will also be changed to 150. Configure HSRP version 2. Configure IPv4 HSRP group 104 for VLAN 100: Assign the virtual IP address 10.0.100.254 . Set the group priority to 150 . Enable preemption. Track object 4 and decrement by 60. Configure IPv4 HSRP group 114 for VLAN 101: Assign the virtual IP address 10.0.101.254 . Enable preemption. Track object 4 to decrement by 60. Configure IPv4 HSRP group 124 for VLAN 102: Assign the virtual IP address 10.0.102.254 . Set the group priority to 150 . Enable preemption. Track object 4 to decrement by 60. Configure IPv6 HSRP group 106 for VLAN 100: Assign the virtual IP address using ipv6 autoconfig . Set the group priority to 150 . Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 116 for VLAN 101: Assign the virtual IP address using ipv6 autoconfig . Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 126 for VLAN 102: Assign the virtual IP address using ipv6 autoconfig . Set the group priority to 150 . Enable preemption. Track object 6 and decrement by 60. | 8 |
| On D2, configure HSRPv2. | D2 is the primary router for VLAN 101; therefore, the priority will also be changed to 150. Configure HSRP version 2. Configure IPv4 HSRP group 104 for VLAN 100: Assign the virtual IP address 10.0.100.254 . Enable preemption. Track object 4 and decrement by 60. Configure IPv4 HSRP group 114 for VLAN 101: Assign the virtual IP address 10.0.101.254 . Set the group priority to 150 . Enable preemption. Track object 4 to decrement by 60. Configure IPv4 HSRP group 124 for VLAN 102: Assign the virtual IP address 10.0.102.254 . Enable preemption. Track object 4 to decrement by 60. Configure IPv6 HSRP group 106 for VLAN 100: Assign the virtual IP address using ipv6 autoconfig . Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 116 for VLAN 101: Assign the virtual IP address using ipv6 autoconfig . Set the group priority to 150. Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 126 for VLAN 102: Assign the virtual IP address using ipv6 autoconfig . Enable preemption. Track object 6 and decrement by 60. |  |  |

Instructor Verification: Issue the show run | section ip sla command on D1; output should appear as below. Verify task 4.1 and bullet 3 of task 4.3 for Switch D1.

```ios
D1# show run | section ip sla
track 4 ip sla 4
 delay down 10 up 15
track 6 ip sla 6
 delay down 10 up 15
ip sla 4
 icmp-echo 10.0.10.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1010::1
 frequency 5
ip sla schedule 6 life forever start-time now
```

Issue the show standby brief command on D1; output should appear as below. Verify task 4.3.

```ios
D1# show standby brief
                     P indicates configured to preempt.
                     |
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Vl100       104  150 P Active  local           10.0.100.2      10.0.100.254
Vl100       106  150 P Active  local           FE80::D2:2      FE80::5:73FF:FEA0:6A
Vl101       114  100 P Standby 10.0.101.2      local           10.0.101.254
Vl101       116  100 P Standby FE80::D2:3      local           FE80::5:73FF:FEA0:74
Vl102       124  150 P Active  local           10.0.102.2      10.0.102.254
Vl102       126  150 P Active  local           FE80::D2:4      FE80::5:73FF:FEA0:7E
```

Issue the show run | section ip sla command on D2; output should appear as below. Verify task 4.2 and bullet 3 of task 4.3 for Switch D2.

```ios
D2# show run | section ip sla
track 4 ip sla 4
 delay down 10 up 15
track 6 ip sla 6
 delay down 10 up 15
ip sla 4
 icmp-echo 10.0.11.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1011::1
 frequency 5
ip sla schedule 6 life forever start-time now
```

#### Part 5: Security

In this part you will configure various security mechanisms on the devices in the topology.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 5.1 | On all devices, secure privileged EXEC using the SCRYPTencryption algorithm. | Password: cisco12345cisco | 3 |
| 5.2 | On all devices, create a localuser and secure it using the SCRYPT encryption algorithm. | SCRYPT encrypted account specifics: Local user name: sadmin Privilege level 15 Password: cisco12345cisco | 3 |
| 5.3 | On all devices (except R2), enableAAA. | Enable AAA. | 2 |
| 5.4 | On all devices (except R2),configure the RADIUS server specifics. | RADIUS server specifics: RADIUS server IP address is 10.0.100.6. RADIUS server UDP ports 1812 and 1813. Password: $trongPass | 2 |
| 5.5 | On all devices (except R2),configure the AAA authenticationmethod list. | AAA authentication specifics: Use the default method list Validate against the RADIUS server group Otherwise, use the local database. | 2 |
| 5.6 | Verify the AAA service on alldevices (except R2). | Log out and log in to all devices (except R2) using the username raduser and the password upass123 . You should be successful. | 2 |

Instructor Verification: Issue show run | include secret on each device; output should appear as below. Verify task 5.1 and 5.2.

```ios
R1# show run | include secret
enable secret 9 $9$0C3pnVdgrnhnY9$uzGA.WZfcLg5IhuyJu22mIf.YyZ/83VgqbO3rXBDuwo
username sadmin privilege 15 secret 9 $9$XCO4pzqbRT.3EP$ymouLOQI5/o0FOkYDtA1ztejFra67MnkJJ5Y3bhyQe6
```

Issue show run aaa | exclude ! on all devices except R2; output should appear as below. Verify tasks 5.3, 5.4 and 5.5.

```ios
R1# show run aaa | exclude !
aaa authentication login default group radius local
username sadmin privilege 15 secret 9 $9$XCO4pzqbRT.3EP$ymouLOQI5/o0FOkYDtA1ztejFra67MnkJJ5Y3bhyQe6
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
aaa new-model
aaa session-id common
```

Telnet from PC3 in the topology to any device other than R2. Log in using the username raduser and password upass123 . Successful login verify that AAA is working and task 5.6.

#### Part 6: Configure Network Management Features

In this part, you will configure various network management features.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 6.1 | On all devices, set the local clock to the current UTC time. | Setthe local clock to the current UTC time. | 3 |
| 6.2 | Configure R2 as an NTP master. | Configure R2 as an NTP master at stratum level 3. | 1 |
| 6.3 | Configure NTP on R1, R3, D1, D2,and A1. | Configure NTP as follows: R1 must synchronize with R2. R3, D1, and A1 to synchronize time with R1. D2 to synchronize time with R3. | 5 |
| 6.4 | Configure Syslog on all devicesexcept R2. | Syslogs should be sent to PC1 at 10.0.100.5 at the WARNING level. | 5 |
| 6.5 | Configure SNMPv2c on all devicesexcept R2. | SNMPv2 specifics: Only Read-Only SNMP will be used. Limit SNMP access to PC1’s IP address. Configure the SNMP contact value to your name. Set the community string to ENCORSA . On R3, D1, and D2, enable traps config and ospf to be sent. On R1, enable traps bgp, config, and ospf to be sent. On A1, enable traps config to be sent. | 10 |

Instructor Verification: Verify the current UTC time. Issue the show clock command on R2; output should indicate the correct current UTC time. This verifies task 6.1 on R2. Issue the show run | include ntp command on R2; output should appear as below. This verifies task 6.2.

```ios
R2#
show run | include ntp

ntp master 3
```

Issue the show ntp status | include stratum command on R1; output should appear as below. This verifies task 6.3 on router R1.

```ios
R1#
show ntp status | include stratum

Clock is synchronized, stratum 4, reference is 2.2.2.2
```

Issue the show ntp status | include stratum command on R3, D1, D2, and A1. Output should appear as below. This verifies task 6.3 on these devices.

```ios
A1#
show ntp status | include stratum

Clock is synchronized, stratum 5, reference is 10.0.10.1
```

Issue the show run | include logging command on all devices except R2; output should appear as below. This verifies task 6.4 on these devices.

```ios
R1#
show run | include logging

logging trap warnings
logging host 10.0.100.5
 logging synchronous
```

Issue the show ip access-list SNMP-NMS command on all devices except R2; output should appear as below. This confirms task 6.5.

```ios
D1#
show ip access-list SNMP-NMS

Standard IP access list SNMP-NMS
    10 permit 10.0.100.5
```

Issue the show run | include snmp command on all devices except R2; output should appear as below. This verifies bullet 2 of task 6.5.

```ios
R1#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server enable traps bgp
snmp-server host 10.0.100.5 version 2c ENCORSA

R3#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA

D1#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA

D2#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA

A1#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
```

#### Part 7: Cleanup

NOTE: DO NOT PROCEED WITH CLEANUP UNTIL YOUR INSTRUCTOR HAS GRADED YOUR SKILLS ASSESSMENT AND HAS INFORMED YOU THAT YOU MAY BEGIN CLEANUP.

Unless directed otherwise by the instructor, restore host computer network connectivity, and then turn off power to the host computers.

Remove NVRAM configuration files (if saved) and vlan databases from all devices before turning them off or reloading them.

#### Device Configurations (Answers)

Listed below are the configuration commands used to create the skills assessment

#### Part 2 Commands

```ios
interface range g1/0/1-4
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 12 mode active
 no shutdown
 exit
interface range g1/0/5-6
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 1 mode active
 no shutdown
 exit
spanning-tree mode rapid-pvst
spanning-tree vlan 100,102 root primary
spanning-tree vlan 101 root secondary
interface g1/0/23
 switchport mode access
 switchport access vlan 100
 spanning-tree portfast
 no shutdown
 exit
end
```

```ios
interface range g1/0/1-4
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 12 mode active
 no shutdown
 exit
interface range g1/0/5-6
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 2 mode active
 no shutdown
 exit
!
spanning-tree mode rapid-pvst
spanning-tree vlan 101 root primary
spanning-tree vlan 100,102 root secondary
!
interface g1/0/23
 switchport mode access
 switchport access vlan 102
 spanning-tree portfast
 no shutdown
 exit
end
```

```ios
spanning-tree mode rapid-pvst
interface range f0/1-2
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 1 mode active
 no shutdown
 exit
interface range f0/3-4
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 2 mode active
 no shutdown
 exit
interface f0/23
 switchport mode access
 switchport access vlan 101
 spanning-tree portfast
 no shutdown
 exit
interface f0/24
 switchport mode access
 switchport access vlan 100
 spanning-tree portfast
 no shutdown
 exit
end
```

#### Part 3 Commands (Routing Protocols)

```ios
router ospf 4
 router-id 0.0.4.1
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 default-information originate
 exit
ipv6 router ospf 6
 router-id 0.0.6.1
 default-information originate
 exit
interface g0/0/1
 ipv6 ospf 6 area 0
 exit
interface s0/1/0
 ipv6 ospf 6 area 0
 exit
!
ip route 10.0.0.0 255.0.0.0 null0
ipv6 route 2001:db8:100::/48 null0
!
router bgp 300
 bgp router-id 1.1.1.1
 neighbor 209.165.200.226 remote-as 500
 neighbor 2001:db8:200::2 remote-as 500
 address-family ipv4 unicast
  neighbor 209.165.200.226 activate
  no neighbor 2001:db8:200::2 activate
  network 10.0.0.0 mask 255.0.0.0
  exit-address-family
 address-family ipv6 unicast
  no neighbor 209.165.200.226 activate
  neighbor 2001:db8:200::2 activate
  network 2001:db8:100::/48
  exit-address-family
```

```ios
ip route 0.0.0.0 0.0.0.0 loopback 0
ipv6 route ::/0 loopback 0
router bgp 500
 bgp router-id 2.2.2.2
 neighbor 209.165.200.225 remote-as 300
 neighbor 2001:db8:200::1 remote-as 300
 address-family ipv4
  neighbor 209.165.200.225 activate
  no neighbor 2001:db8:200::1 activate
  network 2.2.2.2 mask 255.255.255.255
  network 0.0.0.0
  exit-address-family
 address-family ipv6
  no neighbor 209.165.200.225 activate
  neighbor 2001:db8:200::1 activate
  network 2001:db8:2222::/128
  network ::/0
  exit-address-family
```

```ios
router ospf 4
 router-id 0.0.4.3
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 exit
ipv6 router ospf 6
 router-id 0.0.6.3
 exit
interface g0/0/1
 ipv6 ospf 6 area 0
 exit
interface s0/1/0
 ipv6 ospf 6 area 0
 exit
end
```

```ios
router ospf 4
 router-id 0.0.4.131
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
 network 10.0.10.0 0.0.0.255 area 0
 passive-interface default
 no passive-interface g1/0/11
 exit
ipv6 router ospf 6
 router-id 0.0.6.131
 passive-interface default
 no passive-interface g1/0/11
 exit
interface g1/0/11
 ipv6 ospf 6 area 0
 exit
interface vlan 100
 ipv6 ospf 6 area 0
 exit
interface vlan 101
 ipv6 ospf 6 area 0
 exit
interface vlan 102
 ipv6 ospf 6 area 0
 exit
end
```

```ios
router ospf 4
 router-id 0.0.4.132
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
 network 10.0.11.0 0.0.0.255 area 0
 passive-interface default
 no passive-interface g1/0/11
 exit
ipv6 router ospf 6
 router-id 0.0.6.132
 passive-interface default
 no passive-interface g1/0/11
 exit
interface g1/0/11
 ipv6 ospf 6 area 0
 exit
interface vlan 100
 ipv6 ospf 6 area 0
 exit
interface vlan 101
 ipv6 ospf 6 area 0
 exit
interface vlan 102
 ipv6 ospf 6 area 0
 exit
end
```

#### Part 4 Commands (FHRP/SLA)

```ios
ip sla 4
 icmp-echo 10.0.10.1
 frequency 5
 exit
ip sla 6
 icmp-echo 2001:db8:100:1010::1
 frequency 5
 exit
ip sla schedule 4 life forever start-time now
ip sla schedule 6 life-forever start-time now
track 4 ip sla 4
 delay down 10 up 15
 exit
track 6 ip sla 6
 delay down 10 up 15
 exit
interface vlan 100
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 priority 150
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 priority 150
 standby 106 preempt
 standby 106 track 6 decrement 60
 exit
interface vlan 101
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 preempt
 standby 116 track 6 decrement 60
 exit
interface vlan 102
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 priority 150
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 priority 150
 standby 126 preempt
 standby 126 track 6 decrement 60
 exit
end
```

```ios
ip sla 4
 icmp-echo 10.0.11.1
 frequency
exit
ip sla 6
 icmp-echo 2001:db8:100:1011::1
 frequency
exit
ip sla schedule 4 life forever start-time now
ip sla schedule 6 life forever start-time now
track 4 ip sla 4
 delay down 10 up 15
 exit
track 6 ip sla 6
 delay down 10 up 15
 exit
interface vlan 100
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 preempt
 standby 106 track 6 decrement 60
 exit
interface vlan 101
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 priority 150
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 priority 150
 standby 116 preempt
 standby 116 track 6 decrement 60
 exit
interface vlan 102
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 preempt
 standby 126 track 6 decrement 60
 exit
end
```

#### Part 5 Commands (Security)

```ios
enable algorithm-type SCRYPT secret cisco12345cisco
username sadmin privilege 15 algorithm-type SCRYPT secret cisco12345cisco

! All devices except R2:
aaa new-model
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
 exit
aaa authentication login default group radius local
end
```

#### Part 6 Commands (Net Management)

Set local clock to UTC on all devices.

```ios
ntp master 3
end
```

```ios
! enable and enter password

 ntp server 2.2.2.2
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps bgp
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

#### Device Configurations (Final)

```ios
R1# show run
Building configuration...


Current configuration : 3406 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R1
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$0C3pnVdgrnhnY9$uzGA.WZfcLg5IhuyJu22mIf.YyZ/83VgqbO3rXBDuwo
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username sadmin privilege 15 secret 9 $9$XCO4pzqbRT.3EP$ymouLOQI5/o0FOkYDtA1ztejFra67MnkJJ5Y3bhyQe6
!
redundancy
 mode none
!
interface GigabitEthernet0/0/0
 ip address 209.165.200.225 255.255.255.224
 negotiation auto
 ipv6 address FE80::1:1 link-local
 ipv6 address 2001:DB8:200::1/64
!
interface GigabitEthernet0/0/1
 ip address 10.0.10.1 255.255.255.0
 negotiation auto
 ipv6 address FE80::1:2 link-local
 ipv6 address 2001:DB8:100:1010::1/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/0
 ip address 10.0.13.1 255.255.255.0
 ipv6 address FE80::1:3 link-local
 ipv6 address 2001:DB8:100:1013::1/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/1
 no ip address
!
router ospf 4
 router-id 0.0.4.1
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 default-information originate
!
router bgp 300
 bgp router-id 1.1.1.1
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::2 remote-as 500
 neighbor 209.165.200.226 remote-as 500
 !
 address-family ipv4
  network 10.0.0.0
  no neighbor 2001:DB8:200::2 activate
  neighbor 209.165.200.226 activate
 exit-address-family
 !
 address-family ipv6
  network 2001:DB8:100::/48
  neighbor 2001:DB8:200::2 activate
 exit-address-family
!
ip forward-protocol nd
no ip http server
ip http secure-server
ip route 10.0.0.0 255.0.0.0 Null0
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
logging trap warnings
logging host 10.0.100.5
ipv6 route 2001:DB8:100::/48 Null0
ipv6 router ospf 6
 router-id 0.0.6.1
 default-information originate
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server enable traps bgp
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
!
banner motd ^C R1, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
!
ntp server 2.2.2.2
!
end
```

```ios
R2# show run
Building configuration...


Current configuration : 2029 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R2
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$kWM5eeaWgcjgDk$klw0rmhA2j9zzPN13oTIYc/.yk9aczrrDxNq4rUNf5c
!
no aaa new-model
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username sadmin privilege 15 secret 9 $9$xfCWZaD1xuZ5Q.$rje2SE7dafmrTg87ls/vn.PNtMXbaL3kfmN3Jr08yNU
!
redundancy
 mode none
!
interface Loopback0
 ip address 2.2.2.2 255.255.255.255
 ipv6 address FE80::2:3 link-local
 ipv6 address 2001:DB8:2222::1/128
!
interface GigabitEthernet0/0/0
 ip address 209.165.200.226 255.255.255.224
 negotiation auto
 ipv6 address FE80::2:1 link-local
 ipv6 address 2001:DB8:200::2/64
!
interface GigabitEthernet0/0/1
 no ip address
 negotiation auto
!
router bgp 500
 bgp router-id 2.2.2.2
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::1 remote-as 300
 neighbor 209.165.200.225 remote-as 300
 !
 address-family ipv4
  network 0.0.0.0
  network 2.2.2.2 mask 255.255.255.255
  no neighbor 2001:DB8:200::1 activate
  neighbor 209.165.200.225 activate
 exit-address-family
 !
 address-family ipv6
  network ::/0
  network 2001:DB8:2222::/128
  neighbor 2001:DB8:200::1 activate
 exit-address-family
!
ip forward-protocol nd
no ip http server
ip http secure-server
ip route 0.0.0.0 0.0.0.0 Loopback0
!
ipv6 route ::/0 Loopback0
!
control-plane
!
banner motd ^C R2, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
 login
!
ntp master 3
!
end
```

```ios
R3# show run
Building configuration...


Current configuration : 2765 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R3
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$X1WR7NQHvbYXHY$HevkjyeTexlsUxwhnwaZWeh/VEB3CIoGxlPSJ9O.F6o
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username sadmin privilege 15 secret 9 $9$y02cJ/kvRKO7DI$eYITN996n5QFlG2zu7OoHu2RLPwbw/8v8lO4nv/n8Aw
!
redundancy
 mode none
!
interface GigabitEthernet0/0/0
 no ip address
 negotiation auto
!
interface GigabitEthernet0/0/1
 ip address 10.0.11.1 255.255.255.0
 negotiation auto
 ipv6 address FE80::3:2 link-local
 ipv6 address 2001:DB8:100:1011::1/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/0
 ip address 10.0.13.3 255.255.255.0
 ipv6 address FE80::3:3 link-local
 ipv6 address 2001:DB8:100:1010::2/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/1
 no ip address
!
router ospf 4
 router-id 0.0.4.3
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
!
ip forward-protocol nd
no ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
logging trap warnings
logging host 10.0.100.5
ipv6 router ospf 6
 router-id 0.0.6.3
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
!
banner motd ^C R3, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
!
ntp server 10.0.10.1
!
end
```

```ios
D1# show run
Building configuration...

Current configuration : 8260 bytes
!
version 16.9
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
no platform punt-keepalive disable-kernel-core
!
hostname D1
!
vrf definition Mgmt-vrf
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
enable secret 9 $9$RWOFeoZQQ/zqJk$rEnKpZ9Dx6asfA/16o3cPHR3hYQvn2gFiZuybdaFo82
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
switch 1 provision ws-c3650-24ps
!
ip routing
!
no ip domain lookup
ip dhcp excluded-address 10.0.101.1 10.0.101.109
ip dhcp excluded-address 10.0.101.141 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.109
ip dhcp excluded-address 10.0.102.141 10.0.102.254
!
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
!
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
!
login on-success log
ipv6 unicast-routing
!
license boot level ipservicesk9
!
diagnostic bootup level minimal
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 24576
spanning-tree vlan 101 priority 28672
!
username sadmin privilege 15 secret 9 $9$yBNV4PYk3Zdpak$N2uvIju4cfG5jQsynRkIv0EHas6ivCZRAtkztAnLiVo
!
redundancy
 mode sso
!
transceiver type all
 monitoring
!
track 4 ip sla 4
 delay down 10 up 15
!
track 6 ip sla 6
 delay down 10 up 15
!
class-map match-any system-cpp-police-topology-control
  description Topology control
class-map match-any system-cpp-police-sw-forward
  description Sw forwarding, L2 LVX data, LOGGING
class-map match-any system-cpp-default
  description Inter FED, EWLC control, EWLC data
class-map match-any system-cpp-police-sys-data
  description Learning cache ovfl, High Rate App, Exception, EGR Exception, NFLSAMPLED DATA, RPF Failed
class-map match-any system-cpp-police-punt-webauth
  description Punt Webauth
class-map match-any system-cpp-police-l2lvx-control
  description L2 LVX control packets
class-map match-any system-cpp-police-forus
  description Forus Address resolution and Forus traffic
class-map match-any system-cpp-police-multicast-end-station
  description MCAST END STATION
class-map match-any system-cpp-police-multicast
  description Transit Traffic and MCAST Data
class-map match-any system-cpp-police-l2-control
  description L2 control
class-map match-any system-cpp-police-dot1x-auth
  description DOT1X Auth
class-map match-any system-cpp-police-data
  description ICMP redirect, ICMP_GEN and BROADCAST
class-map match-any system-cpp-police-stackwise-virt-control
  description Stackwise Virtual
class-map match-any non-client-nrt-class
class-map match-any system-cpp-police-routing-control
  description Routing control and Low Latency
class-map match-any system-cpp-police-protocol-snooping
  description Protocol snooping
class-map match-any system-cpp-police-dhcp-snooping
  description DHCP snooping
class-map match-any system-cpp-police-system-critical
  description System Critical and Gold Pkt
!
policy-map system-cpp-policy
!
!
interface Port-channel1
 switchport trunk native vlan 999
 switchport mode trunk
!
interface Port-channel12
 switchport trunk native vlan 999
 switchport mode trunk
!
interface GigabitEthernet0/0
 vrf forwarding Mgmt-vrf
 no ip address
 negotiation auto
!
interface GigabitEthernet1/0/1
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/2
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/3
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/4
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/5
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface GigabitEthernet1/0/6
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface GigabitEthernet1/0/7
 shutdown
!
interface GigabitEthernet1/0/8
 shutdown
!
interface GigabitEthernet1/0/9
 shutdown
!
interface GigabitEthernet1/0/10
 shutdown
!
interface GigabitEthernet1/0/11
 no switchport
 ip address 10.0.10.2 255.255.255.0
 ipv6 address FE80::D1:1 link-local
 ipv6 address 2001:DB8:100:1010::2/64
 ipv6 ospf 6 area 0
!
interface GigabitEthernet1/0/12
 shutdown
!
interface GigabitEthernet1/0/13
 shutdown
!
interface GigabitEthernet1/0/14
 shutdown
!
interface GigabitEthernet1/0/15
 shutdown
!
interface GigabitEthernet1/0/16
 shutdown
!
interface GigabitEthernet1/0/17
 shutdown
!
interface GigabitEthernet1/0/18
 shutdown
!
interface GigabitEthernet1/0/19
 shutdown
!
interface GigabitEthernet1/0/20
 shutdown
!
interface GigabitEthernet1/0/21
 shutdown
!
interface GigabitEthernet1/0/22
 shutdown
!
interface GigabitEthernet1/0/23
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast
!
interface GigabitEthernet1/0/24
 shutdown
!
interface GigabitEthernet1/1/1
 shutdown
!
interface GigabitEthernet1/1/2
 shutdown
!
interface GigabitEthernet1/1/3
 shutdown
!
interface GigabitEthernet1/1/4
 shutdown
!
interface Vlan1
 no ip address
!
interface Vlan100
 ip address 10.0.100.1 255.255.255.0
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 priority 150
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 priority 150
 standby 106 preempt
 standby 106 track 6 decrement 60
 ipv6 address FE80::D1:2 link-local
 ipv6 address 2001:DB8:100:100::1/64
 ipv6 ospf 6 area 0
!
interface Vlan101
 ip address 10.0.101.1 255.255.255.0
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 preempt
 standby 116 track 6 decrement 60
 ipv6 address FE80::D1:3 link-local
 ipv6 address 2001:DB8:100:101::1/64
 ipv6 ospf 6 area 0
!
interface Vlan102
 ip address 10.0.102.1 255.255.255.0
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 priority 150
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 priority 150
 standby 126 preempt
 standby 126 track 6 decrement 60
 ipv6 address FE80::D1:4 link-local
 ipv6 address 2001:DB8:100:102::1/64
 ipv6 ospf 6 area 0
!
router ospf 4
 router-id 0.0.4.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
!
ip forward-protocol nd
ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
!
ip sla 4
 icmp-echo 10.0.10.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1010::1
 frequency 5
ip sla schedule 6 life forever start-time now
logging trap warnings
logging host 10.0.100.5
ipv6 router ospf 6
 router-id 0.0.6.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
snmp ifmib ifindex persist
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
 service-policy input system-cpp-policy
!
banner motd ^C D1, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 stopbits 1
line aux 0
 stopbits 1
line vty 5 15
!
ntp server 10.0.10.1
!
end
```

```ios
D2# show run
Building configuration...

Current configuration : 8208 bytes
!
version 16.9
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
no platform punt-keepalive disable-kernel-core
!
hostname D2
!
vrf definition Mgmt-vrf
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
enable secret 9 $9$CQubYNwHPhsPpE$QWfTfAlfzmWD3ELHkcFNzlDlp24FkpjLnGBRMPbUNow
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
switch 1 provision ws-c3650-24ps
!
ip routing
!
no ip domain lookup
ip dhcp excluded-address 10.0.101.1 10.0.101.209
ip dhcp excluded-address 10.0.101.241 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.209
ip dhcp excluded-address 10.0.102.241 10.0.102.254
!
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
!
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
!
login on-success log
ipv6 unicast-routing
!
license boot level ipservicesk9
!
diagnostic bootup level minimal
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 28672
spanning-tree vlan 101 priority 24576
!
username sadmin privilege 15 secret 9 $9$0bnG9yhbASQv9k$geQoMT2qxu1ItBXC5pl/SOR2YeWhqDOW0lsMIsicQDw
!
redundancy
 mode sso
!
transceiver type all
 monitoring
!
track 4 ip sla 4
 delay down 10 up 15
!
track 6 ip sla 6
 delay down 10 up 15
!
class-map match-any system-cpp-police-topology-control
  description Topology control
class-map match-any system-cpp-police-sw-forward
  description Sw forwarding, L2 LVX data, LOGGING
class-map match-any system-cpp-default
  description Inter FED, EWLC control, EWLC data
class-map match-any system-cpp-police-sys-data
  description Learning cache ovfl, High Rate App, Exception, EGR Exception, NFLSAMPLED DATA, RPF Failed
class-map match-any system-cpp-police-punt-webauth
  description Punt Webauth
class-map match-any system-cpp-police-l2lvx-control
  description L2 LVX control packets
class-map match-any system-cpp-police-forus
  description Forus Address resolution and Forus traffic
class-map match-any system-cpp-police-multicast-end-station
  description MCAST END STATION
class-map match-any system-cpp-police-multicast
  description Transit Traffic and MCAST Data
class-map match-any system-cpp-police-l2-control
  description L2 control
class-map match-any system-cpp-police-dot1x-auth
  description DOT1X Auth
class-map match-any system-cpp-police-data
  description ICMP redirect, ICMP_GEN and BROADCAST
class-map match-any system-cpp-police-stackwise-virt-control
  description Stackwise Virtual
class-map match-any non-client-nrt-class
class-map match-any system-cpp-police-routing-control
  description Routing control and Low Latency
class-map match-any system-cpp-police-protocol-snooping
  description Protocol snooping
class-map match-any system-cpp-police-dhcp-snooping
  description DHCP snooping
class-map match-any system-cpp-police-system-critical
  description System Critical and Gold Pkt
!
policy-map system-cpp-policy
!
interface Port-channel2
 switchport trunk native vlan 999
 switchport mode trunk
!
interface Port-channel12
 switchport trunk native vlan 999
 switchport mode trunk
!
interface GigabitEthernet0/0
 vrf forwarding Mgmt-vrf
 no ip address
 negotiation auto
!
interface GigabitEthernet1/0/1
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/2
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/3
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/4
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/5
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface GigabitEthernet1/0/6
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface GigabitEthernet1/0/7
 shutdown
!
interface GigabitEthernet1/0/8
 shutdown
!
interface GigabitEthernet1/0/9
 shutdown
!
interface GigabitEthernet1/0/10
 shutdown
!
interface GigabitEthernet1/0/11
 no switchport
 ip address 10.0.11.2 255.255.255.0
 ipv6 address FE80::D1:1 link-local
 ipv6 address 2001:DB8:100:1011::2/64
 ipv6 ospf 6 area 0
!
interface GigabitEthernet1/0/12
 shutdown
!
interface GigabitEthernet1/0/13
 shutdown
!
interface GigabitEthernet1/0/14
 shutdown
!
interface GigabitEthernet1/0/15
 shutdown
!
interface GigabitEthernet1/0/16
 shutdown
!
interface GigabitEthernet1/0/17
 shutdown
!
interface GigabitEthernet1/0/18
 shutdown
!
interface GigabitEthernet1/0/19
 shutdown
!
interface GigabitEthernet1/0/20
 shutdown
!
interface GigabitEthernet1/0/21
 shutdown
!
interface GigabitEthernet1/0/22
 shutdown
!
interface GigabitEthernet1/0/23
 switchport access vlan 102
 switchport mode access
 spanning-tree portfast
!
interface GigabitEthernet1/0/24
 shutdown
!
interface GigabitEthernet1/1/1
 shutdown
!
interface GigabitEthernet1/1/2
 shutdown
!
interface GigabitEthernet1/1/3
 shutdown
!
interface GigabitEthernet1/1/4
 shutdown
!
interface Vlan1
 no ip address
!
interface Vlan100
 ip address 10.0.100.2 255.255.255.0
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 preempt
 standby 106 track 6 decrement 60
 ipv6 address FE80::D2:2 link-local
 ipv6 address 2001:DB8:100:100::2/64
 ipv6 ospf 6 area 0
!
interface Vlan101
 ip address 10.0.101.2 255.255.255.0
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 priority 150
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 priority 150
 standby 116 preempt
 standby 116 track 6 decrement 60
 ipv6 address FE80::D2:3 link-local
 ipv6 address 2001:DB8:100:101::2/64
 ipv6 ospf 6 area 0
!
interface Vlan102
 ip address 10.0.102.2 255.255.255.0
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 preempt
 standby 126 track 6 decrement 60
 ipv6 address FE80::D2:4 link-local
 ipv6 address 2001:DB8:100:102::2/64
 ipv6 ospf 6 area 0
!
router ospf 4
 router-id 0.0.4.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
!
ip forward-protocol nd
ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
!
ip sla 4
 icmp-echo 10.0.11.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1011::1
 frequency 5
ip sla schedule 6 life forever start-time now
logging trap warnings
logging host 10.0.100.5
ipv6 router ospf 6
 router-id 0.0.6.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
 service-policy input system-cpp-policy
!
banner motd ^C D2, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 stopbits 1
line aux 0
 stopbits 1
line vty 5 15
!
ntp server 10.0.10.1
!
end
```

```ios
A1# show run
Building configuration...

Current configuration : 3102 bytes
!
version 15.2
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
no service password-encryption
!
hostname A1
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$W4yJyY0jfUFGt3$hgWzRhouqq81DGKiSw3oN3ICGIRFKI1TF9C4Qo2BoGk
!
username sadmin privilege 15 secret 9 $9$rlz/oiC6xETwLL$4MFl7ezehKgosutkpnwabhdf83xQOcDXYyW.dvyoneY
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
system mtu routing 1500
!
no ip domain-lookup
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
!
vlan internal allocation policy ascending
!
interface Port-channel1
 switchport trunk native vlan 999
 switchport mode trunk
!
interface Port-channel2
 switchport trunk native vlan 999
 switchport mode trunk
!
interface FastEthernet0/1
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface FastEthernet0/2
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface FastEthernet0/3
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface FastEthernet0/4
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface FastEthernet0/5
 shutdown
!
interface FastEthernet0/6
 shutdown
!
interface FastEthernet0/7
 shutdown
!
interface FastEthernet0/8
 shutdown
!
interface FastEthernet0/9
 shutdown
!
interface FastEthernet0/10
 shutdown
!
interface FastEthernet0/11
 shutdown
!
interface FastEthernet0/12
 shutdown
!
interface FastEthernet0/13
 shutdown
!
interface FastEthernet0/14
 shutdown
!
interface FastEthernet0/15
 shutdown
!
interface FastEthernet0/16
 shutdown
!
interface FastEthernet0/17
 shutdown
!
interface FastEthernet0/18
 shutdown
!
interface FastEthernet0/19
 shutdown
!
interface FastEthernet0/20
 shutdown
!
interface FastEthernet0/21
 shutdown
!
interface FastEthernet0/22
 shutdown
!
interface FastEthernet0/23
 switchport access vlan 101
 switchport mode access
 spanning-tree portfast edge
!
interface FastEthernet0/24
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast edge
!
interface GigabitEthernet0/1
!
interface GigabitEthernet0/2
!
interface Vlan1
 no ip address
 shutdown
!
interface Vlan100
 ip address 10.0.100.3 255.255.255.0
 ipv6 address FE80::A1:1 link-local
 ipv6 address 2001:DB8:100:100::3/64
!
ip default-gateway 10.0.100.254
ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
!
logging trap warnings
logging host 10.0.100.5
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
banner motd ^C A1, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
line vty 5 15
!
ntp server 10.0.10.1
end
```

---

## Exam 13: CCNP ENCOR v8 Hands On Skills Exam

*Source: [https://itexamanswers.net/ccnp-encor-v8-hands-on-skills-exam-answers.html](https://itexamanswers.net/ccnp-encor-v8-hands-on-skills-exam-answers.html)*

- CCNP ENCOR v8 Hands On Skills Exam Answers ENCOR Skills Assessment
- Topology
- Addressing Table
- Objectives
- Instructions Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing Part 2: Configure the Layer 2 Network and Host Support Part 3: Configure Routing Protocols Part 4: Configure First Hop Redundancy Part 5: Security Part 6: Configure Network Management Features Part 7: Cleanup
- Device Configurations (Answers) Part 2 Commands Part 3 Commands (Routing Protocols) Part 4 Commands (FHRP/SLA) Part 5 Commands (Security) Part 6 Commands (Net Management) Device Configurations (Final)

#### CCNP ENCOR v8 Hands On Skills Exam Answers

#### ENCOR Skills Assessment

#### Topology

![Exam 13 Topology](ccnp_encor_v8_checkpoint_images/exam13_01_2021-05-09_104730.jpg)

#### Addressing Table

| Device | Interface | IPv4 Address | IPv6 Address | IPv6 Link-Local |
| --- | --- | --- | --- | --- |
| R1 | G0/0/0 | 209.165.200.225/27 | 2001:db8:200::1/64 | fe80::1:1 |
| G0/0/1 | 10.0.10.1/24 | 2001:db8:100:1010::1/64 | fe80::1:2 |  |
| S0/1/0 | 10.0.13.1/24 | 2001:db8:100:1013::1/64 | fe80::1:3 |  |
| R2 | G0/0/0 | 209.165.200.226/27 | 2001:db8:200::2/64 | fe80::2:1 |
| Loopback0 | 2.2.2.2/32 | 2001:db8:2222::1/128 | fe80::2:3 |  |
| R3 | G0/0/1 | 10.0.11.1/24 | 2001:db8:100:1011::1/64 | fe80::3:2 |
| S0/1/0 | 10.0.13.3/24 | 2001:db8:100:1013::3/64 | fe80::3:3 |  |
| D1 | G1/0/11 | 10.0.10.2/24 | 2001:db8:100:1010::2/64 | fe80::d1:1 |
| VLAN 100 | 10.0.100.1/24 | 2001:db8:100:100::1/64 | fe80::d1:2 |  |
| VLAN 101 | 10.0.101.1/24 | 2001:db8:100:101::1/64 | fe80::d1:3 |  |
| VLAN 102 | 10.0.102.1/24 | 2001:db8:100:102::1/64 | fe80::d1:4 |  |
| D2 | G1/0/11 | 10.0.11.2/24 | 2001:db8:100:1011::2/64 | fe80::d2:1 |
| VLAN 100 | 10.0.100.2/24 | 2001:db8:100:100::2/64 | fe80::d2:2 |  |
| VLAN 101 | 10.0.101.2/24 | 2001:db8:100:101::2/64 | fe80::d2:3 |  |
| VLAN 102 | 10.0.102.2/24 | 2001:db8:100:102::2/64 | fe80::d2:4 |  |
| A1 | VLAN 100 | 10.0.100.3/23 | 2001:db8:100:100::3/64 | fe80::a1:1 |
| PC1 | NIC | 10.0.100.5/24 | 2001:db8:100:100::5/64 | EUI-64 |
| PC2 | NIC | DHCP | SLAAC | EUI-64 |
| PC3 | NIC | DHCP | SLAAC | EUI-64 |
| PC4 | NIC | 10.0.100.6/24 | 2001:db8:100:100::6/64 | EUI-64 |

#### Objectives

- Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing
- Part 2: Configure the Layer 2 Network and Host Support
- Part 3: Configure Routing Protocols
- Part 4: Configure First-Hop Redundancy
- Part 5: Configure Security
- Part 6: Configure Network Management Features
- Part 7: Cleanup

#### Instructions

#### Part 1: Build the Network and Configure Basic Device Settings and Interface Addressing

In Part 1, you will set up the network topology and configure basic settings and interface addressing.

Attach the devices as shown in the topology diagram, and cable as necessary.

a. Console into each device, enter global configuration mode, and apply the basic settings. The startup configurations for each device are provided below. Router R1

```ios
hostname R1
ipv6 unicast-routing
no ip domain lookup
banner motd # R1, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
interface g0/0/0
 ip address 209.165.200.225 255.255.255.224
 ipv6 address fe80::1:1 link-local
 ipv6 address 2001:db8:200::1/64
 no shutdown
 exit
interface g0/0/1
 ip address 10.0.10.1 255.255.255.0
 ipv6 address fe80::1:2 link-local
 ipv6 address 2001:db8:100:1010::1/64
 no shutdown
 exit
interface s0/1/0
 ip address 10.0.13.1 255.255.255.0
 ipv6 address fe80::1:3 link-local
 ipv6 address 2001:db8:100:1013::1/64
 no shutdown
 exit
```

Router R2

```ios
hostname R2
ipv6 unicast-routing
no ip domain lookup
banner motd # R2, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
interface g0/0/0
 ip address 209.165.200.226 255.255.255.224
 ipv6 address fe80::2:1 link-local
 ipv6 address 2001:db8:200::2/64
 no shutdown
 exit
interface Loopback 0
 ip address 2.2.2.2 255.255.255.255
 ipv6 address fe80::2:3 link-local
 ipv6 address 2001:db8:2222::1/128
 no shutdown
 exit
```

Router R3

```ios
hostname R3
ipv6 unicast-routing
no ip domain lookup
banner motd # R3, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
interface g0/0/1
 ip address 10.0.11.1 255.255.255.0
 ipv6 address fe80::3:2 link-local
 ipv6 address 2001:db8:100:1011::1/64
 no shutdown
 exit
interface s0/1/0
 ip address 10.0.13.3 255.255.255.0
 ipv6 address fe80::3:3 link-local
 ipv6 address 2001:db8:100:1010::2/64
 no shutdown
 exit
```

Switch D1

```ios
hostname D1
ip routing
ipv6 unicast-routing
no ip domain lookup
banner motd # D1, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 100
 name Management
 exit
vlan 101
 name UserGroupA
 exit
vlan 102
 name UserGroupB
 exit
vlan 999
 name NATIVE
 exit
interface g1/0/11
 no switchport
 ip address 10.0.10.2 255.255.255.0
 ipv6 address fe80::d1:1 link-local
 ipv6 address 2001:db8:100:1010::2/64
 no shutdown
 exit
interface vlan 100
 ip address 10.0.100.1 255.255.255.0
 ipv6 address fe80::d1:2 link-local
 ipv6 address 2001:db8:100:100::1/64
 no shutdown
 exit
interface vlan 101
 ip address 10.0.101.1 255.255.255.0
 ipv6 address fe80::d1:3 link-local
 ipv6 address 2001:db8:100:101::1/64
 no shutdown
 exit
interface vlan 102
 ip address 10.0.102.1 255.255.255.0
 ipv6 address fe80::d1:4 link-local
 ipv6 address 2001:db8:100:102::1/64
 no shutdown
 exit
ip dhcp excluded-address 10.0.101.1 10.0.101.109
ip dhcp excluded-address 10.0.101.141 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.109
ip dhcp excluded-address 10.0.102.141 10.0.102.254
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
 exit
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
 exit
interface range g1/0/1-10, g1/0/12-24, g1/1/1-4
 shutdown
 exit
```

Switch D2

```ios
hostname D2
ip routing
ipv6 unicast-routing
no ip domain lookup
banner motd # D2, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 100
 name Management
 exit
vlan 101
 name UserGroupA
 exit
vlan 102
 name UserGroupB
 exit
vlan 999
 name NATIVE
 exit
interface g1/0/11
 no switchport
 ip address 10.0.11.2 255.255.255.0
 ipv6 address fe80::d1:1 link-local
 ipv6 address 2001:db8:100:1011::2/64
 no shutdown
 exit
interface vlan 100
 ip address 10.0.100.2 255.255.255.0
 ipv6 address fe80::d2:2 link-local
 ipv6 address 2001:db8:100:100::2/64
 no shutdown
 exit
interface vlan 101
 ip address 10.0.101.2 255.255.255.0
 ipv6 address fe80::d2:3 link-local
 ipv6 address 2001:db8:100:101::2/64
 no shutdown
 exit
interface vlan 102
 ip address 10.0.102.2 255.255.255.0
 ipv6 address fe80::d2:4 link-local
 ipv6 address 2001:db8:100:102::2/64
 no shutdown
 exit
ip dhcp excluded-address 10.0.101.1 10.0.101.209
ip dhcp excluded-address 10.0.101.241 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.209
ip dhcp excluded-address 10.0.102.241 10.0.102.254
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
 exit
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
 exit
interface range g1/0/1-10, g1/0/12-24, g1/1/1-4
 shutdown
 exit
```

Switch A1

```ios
hostname A1
no ip domain lookup
banner motd # A1, ENCOR Skills Assessment, Scenario 1 #
line con 0
 exec-timeout 0 0
 logging synchronous
 exit
vlan 100
 name Management
 exit
vlan 101
 name UserGroupA
 exit
vlan 102
 name UserGroupB
 exit
vlan 999
 name NATIVE
 exit
interface vlan 100
 ip address 10.0.100.3 255.255.255.0
 ipv6 address fe80::a1:1 link-local
 ipv6 address 2001:db8:100:100::3/64
 no shutdown
 exit
interface range f0/5-22
 shutdown
 exit
```

b. Save the running configuration to startup-config on all devices. c. Configure PC 1 and PC 4 host addressing as shown in the addressing table. Assign a default gateway address of 10.0.100.254 which will be the HSRP virtual IP address used in Part 4.

#### Part 2: Configure the Layer 2 Network and Host Support

In this part of the Skills Assessment, you will complete the Layer 2 network configuration and set up basic host support. At the end of this part, all the switches should be able to communicate. PC2 and PC3 should receive addressing from DHCP and SLAAC.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 2.1 | Onall switches, configure IEEE 802.1Q trunk interfaces on interconnectingswitch links | Enable 802.1Q trunk links between: D1 and D2 D1 and A1 D2 and A1 | 6 |
| 2.2 | On all switches, change the nativeVLAN on trunk links. | Use VLAN 999 as the native VLAN. | 6 |
| 2.3 | On all switches, enable theRapid Spanning-Tree Protocol. | Use Rapid Spanning Tree. | 3 |
| 2.4 | On D1 and D2, configure the appropriate RSTP root bridges based on the information in the topology diagram. D1 and D2 must provide backup in case of root bridge failure. | Configure D1 and D2 as root forthe appropriate VLANs with mutually supporting priorities in case of switchfailure. | 2 |
| 2.5 | On all switches, create LACP EtherChannels as shown in thetopology diagram. | Use the following channel numbers: D1 to D2 – Port channel 12 D1 to A1 – Port channel 1 D2 to A1 – Port channel 2 | 3 |
| 2.6 | On all switches, configure host accessports connecting to PC1, PC2, PC3, and PC4. | Configure access ports with appropriate VLAN settings as shown in the topology diagram. Host ports should transition immediately to forwarding state. | 4 |
| 2.7 | Verify IPv4 DHCP services. | PC2 and PC3 are DHCP clients and should be receiving valid IPv4 addresses. | 1 |
| 2.8 | Verify local LAN connectivity. | PC1 should successfully ping: D1: 10.0.100.1 D2: 10.0.100.2 PC4: 10.0.100.6 PC2 should successfully ping: D1: 10.0.102.1 D2: 10.0.102.2 PC3 should successfully ping: D1: 10.0.101.1 D2: 10.0.101.2 PC4 should successfully ping: D1: 10.0.100.1 D2: 10.0.100.2 PC1: 10.0.100.5 | 1 |

Instructor Verification: Issue show interfaces trunk command on D1; output should appear as below. Verify tasks 2.1, 2.2, and 2.5 on Switch D1.

```ios
D1# show interface trunk

Port        Mode             Encapsulation  Status        Native vlan
Po1         on               802.1q         trunking      999
Po12        on               802.1q         trunking      999

Port        Vlans allowed on trunk
Po1         1-4094
Po12        1-4094

Port        Vlans allowed and active in management domain
Po1         1,100-102,999
Po12        1,100-102,999

Port        Vlans in spanning tree forwarding state and not pruned
Po1         1,100-102,999
Po12        1,100-102,999
```

Issue show run | include spanning-tree command on D1; output show appear as below. Verify tasks 2.3 and 2.4 on Switch D1.

```ios
D1# show run | include spanning-tree
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 24576
spanning-tree vlan 101 priority 28672
 spanning-tree portfast
```

Issue show run interface g1/0/23 command on D1; output should appear as below. Verify task 2.6 on Switch D1.

```ios
D1# show run interface g1/0/23
Building configuration...

Current configuration : 115 bytes
!
interface GigabitEthernet1/0/23
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast
end
```

Issue show interfaces trunk command on D2; output should appear as below. Verify task 2.5 on Switch D2.

```ios
D2# show interfaces trunk

Port        Mode             Encapsulation  Status        Native vlan
Po2         on               802.1q         trunking      999
Po12        on               802.1q         trunking      999

Port        Vlans allowed on trunk
Po2         1-4094
Po12        1-4094

Port        Vlans allowed and active in management domain
Po2         1,100-102,999
Po12        1,100-102,999

Port        Vlans in spanning tree forwarding state and not pruned
Po2         1,100-102,999
Po12        1,100-102,999
```

Issue show run | include spanning-tree command on D2; output should appear as below. Verify tasks 2.3 and 2.4 on Switch D2.

```ios
D2# show run | include spanning-tree
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 28672
spanning-tree vlan 101 priority 24576
 spanning-tree portfast
```

Issue show run interface g1/0/23 command on D2; output should appear as below. Verify task 2.6 on Switch D2.

```ios
D2# show run interface g1/0/23
Building configuration...

Current configuration : 115 bytes
!
interface GigabitEthernet1/0/23
 switchport access vlan 102
 switchport mode access
 spanning-tree portfast
```

Issue show run interface f0/23 and show run interface f0/24 commands on A1; output should appear as below. Verify task 2.6 on Switch A1.

```ios
A1# show run interface f0/23
Building configuration...

Current configuration : 115 bytes
!
interface FastEthernet0/23
 switchport access vlan 101
 switchport mode access
 spanning-tree portfast edge
end

A1# show run interface f0/24
Building configuration...

Current configuration : 115 bytes
!
interface FastEthernet0/24
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast edge
end
```

#### Part 3: Configure Routing Protocols

In this part, you will configure IPv4 and IPv6 routing protocols. At the end of this part, the network should be fully converged. IPv4 and IPv6 pings to the Loopback 0 interface from D1 and D2 should be successful.

Note: Pings from the hosts will not be successful because their default gateways are pointing to the HSRP address which will be enabled in Part 4.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 3.1 | On the “Company Network” (i.e.,R1, R3, D1, and D2), configure single-area OSPFv2 in area 0. | Use OSPF Process ID 4 and assign the following router-IDs: R1: 0.0.4.1 R3: 0.0.4.3 D1: 0.0.4.131 D2: 0.0.4.132 On R1, R3, D1, and D2, advertise all directly connected networks / VLANs in Area 0. On R1, do not advertise the R1 – R2 network. On R1, propagate a default route. Note that the default route will be provided by BGP. Disable OSPFv2 advertisements on: D1: All interfaces except G1/0/11 D2: All interfaces except G1/0/11 | 8 |
| 3.2 | On the “Company Network” (i.e.,R1, R3, D1, and D2), configure classic single-area OSPFv3 in area 0. | Use OSPF Process ID 6 and assign the following router-IDs: R1: 0.0.6.1 R3: 0.0.6.3 D1: 0.0.6.131 D2: 0.0.6.132 On R1, R3, D1, and D2, advertise all directly connected networks / VLANs in Area 0. On R1, do not advertise the R1 – R2 network. On R1, propagate a default route. Note that the default route will be provided by BGP. Disable OSPFv3 advertisements on: D1: All interfaces except G1/0/11 D2: All interfaces except G1/0/11 | 8 |
| 3.3 | On R2 in the “ISP Network”, configureMP-BGP. | Configure two default static routes via interface Loopback 0: An IPv4 default static route. An IPv6 default static route. Configure R2 in BGP ASN 500 and use the router-id 2.2.2.2. Configure and enable an IPv4 and IPv6 neighbor relationship with R1 in ASN 300. In IPv4 address family, advertise: The Loopback 0 IPv4 network (/32). The default route (0.0.0.0/0). In IPv6 address family, advertise: The Loopback 0 IPv4 network (/128). The default route (::/0). | 4 |
| 3.4 | On R1 in the “ISP Network”,configure MP-BGP. | Configure two static summary routes to interface Null 0: A summary IPv4 route for 10.0.0.0/8. A summary IPv6 route for 2001:db8:100::/48. Configure R1 in BGP ASN 300 and use the router-id 1.1.1.1. Configure an IPv4 and IPv6 neighbor relationship with R2 in ASN 500. In IPv4 address family: Disable the IPv6 neighbor relationship. Enable the IPv4 neighbor relationship. Advertise the 10.0.0.0/8 network. In IPv6 address family: Disable the IPv4 neighbor relationship. Enable the IPv6 neighbor relationship. Advertise the 2001:db8:100::/48 network. | 4 |

Instructor Verification: Issue show run | section ^router ospf on R1, R3, D1, and D2; output should appear as below. Verify task 3.1 on each device.

```ios
R1# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.1
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 default-information originate

R3# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.3
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0

D1# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0

D2# show run | section ^router ospf
router ospf 4
 router-id 0.0.4.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
```

Issue show run | section ^ipv6 router and show ipv6 ospf interface brief on R1, R3, D1, and D2; output should appear as below. Verify task 3.2 on each device.

```ios
R1# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.1
 default-information originate
R1# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Se0/1/0      6     0               7          49    P2P   1/1
Gi0/0/1      6     0               6          1     DR    1/1

R3# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.3
R3# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Se0/1/0      6     0               7          50    P2P   1/1
Gi0/0/1      6     0               6          1     DR    1/1

D1# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
D1# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Vl102        6     0               41         1     DR    0/0
Vl101        6     0               40         1     DR    0/0
Vl100        6     0               39         1     DR    0/0
Gi1/0/11     6     0               38         1     BDR   1/1

D2# show run | section ^ipv6 router
ipv6 router ospf 6
 router-id 0.0.6.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
D2# show ipv6 ospf interface brief
Interface    PID   Area            Intf ID    Cost  State Nbrs F/C
Vl102        6     0               41         1     DR    0/0
Vl101        6     0               40         1     DR    0/0
Vl100        6     0               39         1     DR    0/0
Gi1/0/11     6     0               38         1     BDR   1/1
```

Issue show run | section bgp and show run | include route on R2; output should appear as below. Verify task 3.3.

```ios
R2# show run | section router bgp
router bgp 500
 bgp router-id 2.2.2.2
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::1 remote-as 300
 neighbor 209.165.200.225 remote-as 300
 !
 address-family ipv4
  network 0.0.0.0
  network 2.2.2.2 mask 255.255.255.255
  no neighbor 2001:DB8:200::1 activate
  neighbor 209.165.200.225 activate
 exit-address-family
 !
 address-family ipv6
  network ::/0
  network 2001:DB8:2222::/128
  neighbor 2001:DB8:200::1 activate
 exit-address-family

R2# show run | include route
router bgp 500
 bgp route-id 2.2.2.2
ip route 0.0.0.0 0.0.0.0 Loopback0
ipv6 route ::/0 Loopback0
```

Issue show run | section bgp on R1; output should appear as below. Verify task 3.4.

```ios
R1# show run | section bgp
router bgp 300
 bgp router-id 1.1.1.1
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::2 remote-as 500
 neighbor 209.165.200.226 remote-as 500
 !
 address-family ipv4
  network 10.0.0.0
  no neighbor 2001:DB8:200::2 activate
  neighbor 209.165.200.226 activate
 exit-address-family
 !
 address-family ipv6
  network 2001:DB8:100::/48
  neighbor 2001:DB8:200::2 activate
 exit-address-family
```

Verify Routing Tables: Issue show ip route | include O|B on R1; output should appear as below. Verify that OSPF and BGP for IPv4 are working properly.

```ios
R1# show ip route | include O|B
Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP
       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area
       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2
       E1 - OSPF external type 1, E2 - OSPF external type 2
       o - ODR, P - periodic downloaded static route, H - NHRP, l - LISP
B*    0.0.0.0/0 [20/0] via 209.165.200.2, 01:51:16
B        2.2.2.2 [20/0] via 209.165.200.2, 01:51:16
O        10.0.11.0/24 [110/50] via 10.0.13.3, 01:24:41, Serial0/1/0
O        10.0.100.0/24 [110/2] via 10.0.10.2, 01:49:44, GigabitEthernet0/0/1
O        10.0.101.0/24 [110/2] via 10.0.10.2, 01:49:44, GigabitEthernet0/0/1
O        10.0.102.0/24 [110/2] via 10.0.10.2, 01:49:44, GigabitEthernet0/0/1
```

Issue show ipv6 route command on R1; should appear as below. Verify that OSPFv3 for IPv6 is working properly.

```ios
R1# show ipv6 route
IPv6 Routing Table - default - 13 entries
Codes: C - Connected, L - Local, S - Static, U - Per-user Static route
       B - BGP, R - RIP, H - NHRP, I1 - ISIS L1
       I2 - ISIS L2, IA - ISIS interarea, IS - ISIS summary, D - EIGRP
       EX - EIGRP external, ND - ND Default, NDp - ND Prefix, DCE - Destination
       NDr - Redirect, RL - RPL, O - OSPF Intra, OI - OSPF Inter
       OE1 - OSPF ext 1, OE2 - OSPF ext 2, ON1 - OSPF NSSA ext 1
       ON2 - OSPF NSSA ext 2, a - Application
B   ::/0 [20/0]
     via FE80::2:1, GigabitEthernet0/0/0
S   2001:DB8:100::/48 [1/0]
     via Null0, directly connected
O   2001:DB8:100:100::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:101::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:102::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
C   2001:DB8:100:1010::/64 [0/0]
     via GigabitEthernet0/0/1, directly connected
L   2001:DB8:100:1010::1/128 [0/0]
     via GigabitEthernet0/0/1, receive
O   2001:DB8:100:1011::/64 [110/50]
     via FE80::3:3, Serial0/1/0
C   2001:DB8:100:1013::/64 [0/0]
     via Serial0/1/0, directly connected
L   2001:DB8:100:1013::1/128 [0/0]
     via Serial0/1/0, receive
C   2001:DB8:200::/64 [0/0]
     via GigabitEthernet0/0/0, directly connected
L   2001:DB8:200::1/128 [0/0]
     via GigabitEthernet0/0/0, receive
L   FF00::/8 [0/0]
     via Null0, receive
```

Issue show ip route ospf | begin Gateway command on R3; output should appear as below. Verify that OSPF for IPv4 is working properly.

```ios
R3# show ip route ospf | begin Gateway
Gateway of last resort is 10.0.13.1 to network 0.0.0.0

O*E2  0.0.0.0/0 [110/1] via 10.0.13.1, 01:56:36, Serial0/1/0
      10.0.0.0/8 is variably subnetted, 8 subnets, 2 masks
O        10.0.10.0/24 [110/51] via 10.0.13.1, 01:56:47, Serial0/1/0
O        10.0.100.0/24 [110/2] via 10.0.11.2, 01:30:02, GigabitEthernet0/0/1
O        10.0.101.0/24 [110/2] via 10.0.11.2, 01:30:02, GigabitEthernet0/0/1
O        10.0.102.0/24 [110/2] via 10.0.11.2, 01:30:02, GigabitEthernet0/0/1
```

Issue the show ipv6 route ospf command on R3; output should appear as below. Verify that OSPFv3 for IPv6 is working properly.

```ios
R3# show ipv6 route ospf
IPv6 Routing Table - default - 10 entries
Codes: C - Connected, L - Local, S - Static, U - Per-user Static route
       B - BGP, R - RIP, H - NHRP, I1 - ISIS L1
       I2 - ISIS L2, IA - ISIS interarea, IS - ISIS summary, D - EIGRP
       EX - EIGRP external, ND - ND Default, NDp - ND Prefix, DCE - Destination
       NDr - Redirect, RL - RPL, O - OSPF Intra, OI - OSPF Inter
       OE1 - OSPF ext 1, OE2 - OSPF ext 2, ON1 - OSPF NSSA ext 1
       ON2 - OSPF NSSA ext 2, a - Application
OE2 ::/0 [110/1], tag 6
     via FE80::1:3, Serial0/1/0
O   2001:DB8:100:100::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:101::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:102::/64 [110/2]
     via FE80::D1:1, GigabitEthernet0/0/1
O   2001:DB8:100:1013::/64 [110/99]
     via FE80::1:3, Serial0/1/0
```

#### Part 4: Configure First Hop Redundancy

In this part, you will configure HSRP version 2 to provide first-hop redundancy for hosts in the “Company Network”.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 4.1 | On D1, create IP SLAs that test the reachability of R1interface G0/0/1. | Create two IP SLAs. Use SLA number 4 for IPv4. Use SLA number 6 for IPv6. The IP SLAs will test availability of R1 G0/0/1 interface every 5 seconds. Schedule the SLA for immediate implementation with no end time. Create an IP SLA object for IP SLA 4 and one for IP SLA 6. Use track number 4 for IP SLA 4. Use track number 6 for IP SLA 6. The tracked objects should notify D1 if the IP SLA state changes from down to up after 10 seconds, or from up to down after 15 seconds. | 2 |
| 4.2 | On D2, create IP SLAs that testthe reachability of R3 interface G0/0/1. | Create two IP SLAs. Use SLA number 4 for IPv4. Use SLA number 6 for IPv6. The IP SLAs will test availability of R3 G0/0/1 interface every 5 seconds. Schedule the SLA for immediate implementation with no end time. Create an IP SLA object for IP SLA 4 and one for IP SLA 6. Use track number 4 for IP SLA 4. Use track number 6 for IP SLA 6. The tracked objects should notify D1 if the IP SLA state changes from down to up after 10 seconds, or from up to down after 15 seconds. | 2 |
| 4.3 | On D1, configure HSRPv2. | D1 is the primary router for VLANs 100 and 102; therefore, their priority will also be changed to 150. Configure HSRP version 2. Configure IPv4 HSRP group 104 for VLAN 100: Assign the virtual IP address 10.0.100.254 . Set the group priority to 150 . Enable preemption. Track object 4 and decrement by 60. Configure IPv4 HSRP group 114 for VLAN 101: Assign the virtual IP address 10.0.101.254 . Enable preemption. Track object 4 to decrement by 60. Configure IPv4 HSRP group 124 for VLAN 102: Assign the virtual IP address 10.0.102.254 . Set the group priority to 150 . Enable preemption. Track object 4 to decrement by 60. Configure IPv6 HSRP group 106 for VLAN 100: Assign the virtual IP address using ipv6 autoconfig . Set the group priority to 150 . Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 116 for VLAN 101: Assign the virtual IP address using ipv6 autoconfig . Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 126 for VLAN 102: Assign the virtual IP address using ipv6 autoconfig . Set the group priority to 150 . Enable preemption. Track object 6 and decrement by 60. | 8 |
| On D2, configure HSRPv2. | D2 is the primary router for VLAN 101; therefore, the priority will also be changed to 150. Configure HSRP version 2. Configure IPv4 HSRP group 104 for VLAN 100: Assign the virtual IP address 10.0.100.254 . Enable preemption. Track object 4 and decrement by 60. Configure IPv4 HSRP group 114 for VLAN 101: Assign the virtual IP address 10.0.101.254 . Set the group priority to 150 . Enable preemption. Track object 4 to decrement by 60. Configure IPv4 HSRP group 124 for VLAN 102: Assign the virtual IP address 10.0.102.254 . Enable preemption. Track object 4 to decrement by 60. Configure IPv6 HSRP group 106 for VLAN 100: Assign the virtual IP address using ipv6 autoconfig . Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 116 for VLAN 101: Assign the virtual IP address using ipv6 autoconfig . Set the group priority to 150. Enable preemption. Track object 6 and decrement by 60. Configure IPv6 HSRP group 126 for VLAN 102: Assign the virtual IP address using ipv6 autoconfig . Enable preemption. Track object 6 and decrement by 60. |  |  |

Instructor Verification: Issue the show run | section ip sla command on D1; output should appear as below. Verify task 4.1 and bullet 3 of task 4.3 for Switch D1.

```ios
D1# show run | section ip sla
track 4 ip sla 4
 delay down 10 up 15
track 6 ip sla 6
 delay down 10 up 15
ip sla 4
 icmp-echo 10.0.10.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1010::1
 frequency 5
ip sla schedule 6 life forever start-time now
```

Issue the show standby brief command on D1; output should appear as below. Verify task 4.3.

```ios
D1# show standby brief
                     P indicates configured to preempt.
                     |
Interface   Grp  Pri P State   Active          Standby         Virtual IP
Vl100       104  150 P Active  local           10.0.100.2      10.0.100.254
Vl100       106  150 P Active  local           FE80::D2:2      FE80::5:73FF:FEA0:6A
Vl101       114  100 P Standby 10.0.101.2      local           10.0.101.254
Vl101       116  100 P Standby FE80::D2:3      local           FE80::5:73FF:FEA0:74
Vl102       124  150 P Active  local           10.0.102.2      10.0.102.254
Vl102       126  150 P Active  local           FE80::D2:4      FE80::5:73FF:FEA0:7E
```

Issue the show run | section ip sla command on D2; output should appear as below. Verify task 4.2 and bullet 3 of task 4.3 for Switch D2.

```ios
D2# show run | section ip sla
track 4 ip sla 4
 delay down 10 up 15
track 6 ip sla 6
 delay down 10 up 15
ip sla 4
 icmp-echo 10.0.11.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1011::1
 frequency 5
ip sla schedule 6 life forever start-time now
```

#### Part 5: Security

In this part you will configure various security mechanisms on the devices in the topology.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 5.1 | On all devices, secure privileged EXEC using the SCRYPTencryption algorithm. | Password: cisco12345cisco | 3 |
| 5.2 | On all devices, create a localuser and secure it using the SCRYPT encryption algorithm. | SCRYPT encrypted account specifics: Local user name: sadmin Privilege level 15 Password: cisco12345cisco | 3 |
| 5.3 | On all devices (except R2), enableAAA. | Enable AAA. | 2 |
| 5.4 | On all devices (except R2),configure the RADIUS server specifics. | RADIUS server specifics: RADIUS server IP address is 10.0.100.6. RADIUS server UDP ports 1812 and 1813. Password: $trongPass | 2 |
| 5.5 | On all devices (except R2),configure the AAA authenticationmethod list. | AAA authentication specifics: Use the default method list Validate against the RADIUS server group Otherwise, use the local database. | 2 |
| 5.6 | Verify the AAA service on alldevices (except R2). | Log out and log in to all devices (except R2) using the username raduser and the password upass123 . You should be successful. | 2 |

Instructor Verification: Issue show run | include secret on each device; output should appear as below. Verify task 5.1 and 5.2.

```ios
R1# show run | include secret
enable secret 9 $9$0C3pnVdgrnhnY9$uzGA.WZfcLg5IhuyJu22mIf.YyZ/83VgqbO3rXBDuwo
username sadmin privilege 15 secret 9 $9$XCO4pzqbRT.3EP$ymouLOQI5/o0FOkYDtA1ztejFra67MnkJJ5Y3bhyQe6
```

Issue show run aaa | exclude ! on all devices except R2; output should appear as below. Verify tasks 5.3, 5.4 and 5.5.

```ios
R1# show run aaa | exclude !
aaa authentication login default group radius local
username sadmin privilege 15 secret 9 $9$XCO4pzqbRT.3EP$ymouLOQI5/o0FOkYDtA1ztejFra67MnkJJ5Y3bhyQe6
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
aaa new-model
aaa session-id common
```

Telnet from PC3 in the topology to any device other than R2. Log in using the username raduser and password upass123 . Successful login verify that AAA is working and task 5.6.

#### Part 6: Configure Network Management Features

In this part, you will configure various network management features.

Your configuration tasks are as follows:

| Task# | Task | Specification | Points |
| --- | --- | --- | --- |
| 6.1 | On all devices, set the local clock to the current UTC time. | Setthe local clock to the current UTC time. | 3 |
| 6.2 | Configure R2 as an NTP master. | Configure R2 as an NTP master at stratum level 3. | 1 |
| 6.3 | Configure NTP on R1, R3, D1, D2,and A1. | Configure NTP as follows: R1 must synchronize with R2. R3, D1, and A1 to synchronize time with R1. D2 to synchronize time with R3. | 5 |
| 6.4 | Configure Syslog on all devicesexcept R2. | Syslogs should be sent to PC1 at 10.0.100.5 at the WARNING level. | 5 |
| 6.5 | Configure SNMPv2c on all devicesexcept R2. | SNMPv2 specifics: Only Read-Only SNMP will be used. Limit SNMP access to PC1’s IP address. Configure the SNMP contact value to your name. Set the community string to ENCORSA . On R3, D1, and D2, enable traps config and ospf to be sent. On R1, enable traps bgp, config, and ospf to be sent. On A1, enable traps config to be sent. | 10 |

Instructor Verification: Verify the current UTC time. Issue the show clock command on R2; output should indicate the correct current UTC time. This verifies task 6.1 on R2. Issue the show run | include ntp command on R2; output should appear as below. This verifies task 6.2.

```ios
R2#
show run | include ntp

ntp master 3
```

Issue the show ntp status | include stratum command on R1; output should appear as below. This verifies task 6.3 on router R1.

```ios
R1#
show ntp status | include stratum

Clock is synchronized, stratum 4, reference is 2.2.2.2
```

Issue the show ntp status | include stratum command on R3, D1, D2, and A1. Output should appear as below. This verifies task 6.3 on these devices.

```ios
A1#
show ntp status | include stratum

Clock is synchronized, stratum 5, reference is 10.0.10.1
```

Issue the show run | include logging command on all devices except R2; output should appear as below. This verifies task 6.4 on these devices.

```ios
R1#
show run | include logging

logging trap warnings
logging host 10.0.100.5
 logging synchronous
```

Issue the show ip access-list SNMP-NMS command on all devices except R2; output should appear as below. This confirms task 6.5.

```ios
D1#
show ip access-list SNMP-NMS

Standard IP access list SNMP-NMS
    10 permit 10.0.100.5
```

Issue the show run | include snmp command on all devices except R2; output should appear as below. This verifies bullet 2 of task 6.5.

```ios
R1#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server enable traps bgp
snmp-server host 10.0.100.5 version 2c ENCORSA

R3#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA

D1#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA

D2#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA

A1#
show run | include snmp

snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
```

#### Part 7: Cleanup

NOTE: DO NOT PROCEED WITH CLEANUP UNTIL YOUR INSTRUCTOR HAS GRADED YOUR SKILLS ASSESSMENT AND HAS INFORMED YOU THAT YOU MAY BEGIN CLEANUP.

Unless directed otherwise by the instructor, restore host computer network connectivity, and then turn off power to the host computers.

Remove NVRAM configuration files (if saved) and vlan databases from all devices before turning them off or reloading them.

#### Device Configurations (Answers)

Listed below are the configuration commands used to create the skills assessment

#### Part 2 Commands

```ios
interface range g1/0/1-4
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 12 mode active
 no shutdown
 exit
interface range g1/0/5-6
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 1 mode active
 no shutdown
 exit
spanning-tree mode rapid-pvst
spanning-tree vlan 100,102 root primary
spanning-tree vlan 101 root secondary
interface g1/0/23
 switchport mode access
 switchport access vlan 100
 spanning-tree portfast
 no shutdown
 exit
end
```

```ios
interface range g1/0/1-4
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 12 mode active
 no shutdown
 exit
interface range g1/0/5-6
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 2 mode active
 no shutdown
 exit
!
spanning-tree mode rapid-pvst
spanning-tree vlan 101 root primary
spanning-tree vlan 100,102 root secondary
!
interface g1/0/23
 switchport mode access
 switchport access vlan 102
 spanning-tree portfast
 no shutdown
 exit
end
```

```ios
spanning-tree mode rapid-pvst
interface range f0/1-2
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 1 mode active
 no shutdown
 exit
interface range f0/3-4
 switchport mode trunk
 switchport trunk native vlan 999
 channel-group 2 mode active
 no shutdown
 exit
interface f0/23
 switchport mode access
 switchport access vlan 101
 spanning-tree portfast
 no shutdown
 exit
interface f0/24
 switchport mode access
 switchport access vlan 100
 spanning-tree portfast
 no shutdown
 exit
end
```

#### Part 3 Commands (Routing Protocols)

```ios
router ospf 4
 router-id 0.0.4.1
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 default-information originate
 exit
ipv6 router ospf 6
 router-id 0.0.6.1
 default-information originate
 exit
interface g0/0/1
 ipv6 ospf 6 area 0
 exit
interface s0/1/0
 ipv6 ospf 6 area 0
 exit
!
ip route 10.0.0.0 255.0.0.0 null0
ipv6 route 2001:db8:100::/48 null0
!
router bgp 300
 bgp router-id 1.1.1.1
 neighbor 209.165.200.226 remote-as 500
 neighbor 2001:db8:200::2 remote-as 500
 address-family ipv4 unicast
  neighbor 209.165.200.226 activate
  no neighbor 2001:db8:200::2 activate
  network 10.0.0.0 mask 255.0.0.0
  exit-address-family
 address-family ipv6 unicast
  no neighbor 209.165.200.226 activate
  neighbor 2001:db8:200::2 activate
  network 2001:db8:100::/48
  exit-address-family
```

```ios
ip route 0.0.0.0 0.0.0.0 loopback 0
ipv6 route ::/0 loopback 0
router bgp 500
 bgp router-id 2.2.2.2
 neighbor 209.165.200.225 remote-as 300
 neighbor 2001:db8:200::1 remote-as 300
 address-family ipv4
  neighbor 209.165.200.225 activate
  no neighbor 2001:db8:200::1 activate
  network 2.2.2.2 mask 255.255.255.255
  network 0.0.0.0
  exit-address-family
 address-family ipv6
  no neighbor 209.165.200.225 activate
  neighbor 2001:db8:200::1 activate
  network 2001:db8:2222::/128
  network ::/0
  exit-address-family
```

```ios
router ospf 4
 router-id 0.0.4.3
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 exit
ipv6 router ospf 6
 router-id 0.0.6.3
 exit
interface g0/0/1
 ipv6 ospf 6 area 0
 exit
interface s0/1/0
 ipv6 ospf 6 area 0
 exit
end
```

```ios
router ospf 4
 router-id 0.0.4.131
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
 network 10.0.10.0 0.0.0.255 area 0
 passive-interface default
 no passive-interface g1/0/11
 exit
ipv6 router ospf 6
 router-id 0.0.6.131
 passive-interface default
 no passive-interface g1/0/11
 exit
interface g1/0/11
 ipv6 ospf 6 area 0
 exit
interface vlan 100
 ipv6 ospf 6 area 0
 exit
interface vlan 101
 ipv6 ospf 6 area 0
 exit
interface vlan 102
 ipv6 ospf 6 area 0
 exit
end
```

```ios
router ospf 4
 router-id 0.0.4.132
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
 network 10.0.11.0 0.0.0.255 area 0
 passive-interface default
 no passive-interface g1/0/11
 exit
ipv6 router ospf 6
 router-id 0.0.6.132
 passive-interface default
 no passive-interface g1/0/11
 exit
interface g1/0/11
 ipv6 ospf 6 area 0
 exit
interface vlan 100
 ipv6 ospf 6 area 0
 exit
interface vlan 101
 ipv6 ospf 6 area 0
 exit
interface vlan 102
 ipv6 ospf 6 area 0
 exit
end
```

#### Part 4 Commands (FHRP/SLA)

```ios
ip sla 4
 icmp-echo 10.0.10.1
 frequency 5
 exit
ip sla 6
 icmp-echo 2001:db8:100:1010::1
 frequency 5
 exit
ip sla schedule 4 life forever start-time now
ip sla schedule 6 life-forever start-time now
track 4 ip sla 4
 delay down 10 up 15
 exit
track 6 ip sla 6
 delay down 10 up 15
 exit
interface vlan 100
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 priority 150
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 priority 150
 standby 106 preempt
 standby 106 track 6 decrement 60
 exit
interface vlan 101
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 preempt
 standby 116 track 6 decrement 60
 exit
interface vlan 102
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 priority 150
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 priority 150
 standby 126 preempt
 standby 126 track 6 decrement 60
 exit
end
```

```ios
ip sla 4
 icmp-echo 10.0.11.1
 frequency
exit
ip sla 6
 icmp-echo 2001:db8:100:1011::1
 frequency
exit
ip sla schedule 4 life forever start-time now
ip sla schedule 6 life forever start-time now
track 4 ip sla 4
 delay down 10 up 15
 exit
track 6 ip sla 6
 delay down 10 up 15
 exit
interface vlan 100
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 preempt
 standby 106 track 6 decrement 60
 exit
interface vlan 101
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 priority 150
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 priority 150
 standby 116 preempt
 standby 116 track 6 decrement 60
 exit
interface vlan 102
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 preempt
 standby 126 track 6 decrement 60
 exit
end
```

#### Part 5 Commands (Security)

```ios
enable algorithm-type SCRYPT secret cisco12345cisco
username sadmin privilege 15 algorithm-type SCRYPT secret cisco12345cisco

! All devices except R2:
aaa new-model
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
 exit
aaa authentication login default group radius local
end
```

#### Part 6 Commands (Net Management)

Set local clock to UTC on all devices.

```ios
ntp master 3
end
```

```ios
! enable and enter password

 ntp server 2.2.2.2
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps bgp
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

```ios
 ntp server 10.0.10.1
 logging trap warning
 logging host 10.0.100.5
 logging on
ip access-list standard SNMP-NMS
  permit host 10.0.100.5
  exit
 snmp-server contact Cisco Student
 snmp-server community ENCORSA ro SNMP-NMS
 snmp-server host 10.0.100.5 version 2c ENCORSA
 snmp-server ifindex persist
 snmp-server enable traps config
 snmp-server enable traps ospf
end
```

#### Device Configurations (Final)

```ios
R1# show run
Building configuration...


Current configuration : 3406 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R1
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$0C3pnVdgrnhnY9$uzGA.WZfcLg5IhuyJu22mIf.YyZ/83VgqbO3rXBDuwo
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username sadmin privilege 15 secret 9 $9$XCO4pzqbRT.3EP$ymouLOQI5/o0FOkYDtA1ztejFra67MnkJJ5Y3bhyQe6
!
redundancy
 mode none
!
interface GigabitEthernet0/0/0
 ip address 209.165.200.225 255.255.255.224
 negotiation auto
 ipv6 address FE80::1:1 link-local
 ipv6 address 2001:DB8:200::1/64
!
interface GigabitEthernet0/0/1
 ip address 10.0.10.1 255.255.255.0
 negotiation auto
 ipv6 address FE80::1:2 link-local
 ipv6 address 2001:DB8:100:1010::1/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/0
 ip address 10.0.13.1 255.255.255.0
 ipv6 address FE80::1:3 link-local
 ipv6 address 2001:DB8:100:1013::1/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/1
 no ip address
!
router ospf 4
 router-id 0.0.4.1
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
 default-information originate
!
router bgp 300
 bgp router-id 1.1.1.1
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::2 remote-as 500
 neighbor 209.165.200.226 remote-as 500
 !
 address-family ipv4
  network 10.0.0.0
  no neighbor 2001:DB8:200::2 activate
  neighbor 209.165.200.226 activate
 exit-address-family
 !
 address-family ipv6
  network 2001:DB8:100::/48
  neighbor 2001:DB8:200::2 activate
 exit-address-family
!
ip forward-protocol nd
no ip http server
ip http secure-server
ip route 10.0.0.0 255.0.0.0 Null0
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
logging trap warnings
logging host 10.0.100.5
ipv6 route 2001:DB8:100::/48 Null0
ipv6 router ospf 6
 router-id 0.0.6.1
 default-information originate
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server enable traps bgp
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
!
banner motd ^C R1, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
!
ntp server 2.2.2.2
!
end
```

```ios
R2# show run
Building configuration...


Current configuration : 2029 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R2
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$kWM5eeaWgcjgDk$klw0rmhA2j9zzPN13oTIYc/.yk9aczrrDxNq4rUNf5c
!
no aaa new-model
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username sadmin privilege 15 secret 9 $9$xfCWZaD1xuZ5Q.$rje2SE7dafmrTg87ls/vn.PNtMXbaL3kfmN3Jr08yNU
!
redundancy
 mode none
!
interface Loopback0
 ip address 2.2.2.2 255.255.255.255
 ipv6 address FE80::2:3 link-local
 ipv6 address 2001:DB8:2222::1/128
!
interface GigabitEthernet0/0/0
 ip address 209.165.200.226 255.255.255.224
 negotiation auto
 ipv6 address FE80::2:1 link-local
 ipv6 address 2001:DB8:200::2/64
!
interface GigabitEthernet0/0/1
 no ip address
 negotiation auto
!
router bgp 500
 bgp router-id 2.2.2.2
 bgp log-neighbor-changes
 neighbor 2001:DB8:200::1 remote-as 300
 neighbor 209.165.200.225 remote-as 300
 !
 address-family ipv4
  network 0.0.0.0
  network 2.2.2.2 mask 255.255.255.255
  no neighbor 2001:DB8:200::1 activate
  neighbor 209.165.200.225 activate
 exit-address-family
 !
 address-family ipv6
  network ::/0
  network 2001:DB8:2222::/128
  neighbor 2001:DB8:200::1 activate
 exit-address-family
!
ip forward-protocol nd
no ip http server
ip http secure-server
ip route 0.0.0.0 0.0.0.0 Loopback0
!
ipv6 route ::/0 Loopback0
!
control-plane
!
banner motd ^C R2, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
 login
!
ntp master 3
!
end
```

```ios
R3# show run
Building configuration...


Current configuration : 2765 bytes
!
version 16.9
service timestamps debug datetime msec
service timestamps log datetime msec
platform qfp utilization monitor load 80
no platform punt-keepalive disable-kernel-core
!
hostname R3
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$X1WR7NQHvbYXHY$HevkjyeTexlsUxwhnwaZWeh/VEB3CIoGxlPSJ9O.F6o
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
!
no ip domain lookup
!
login on-success log
!
subscriber templating
!
ipv6 unicast-routing
multilink bundle-name authenticated
!
spanning-tree extend system-id
!
username sadmin privilege 15 secret 9 $9$y02cJ/kvRKO7DI$eYITN996n5QFlG2zu7OoHu2RLPwbw/8v8lO4nv/n8Aw
!
redundancy
 mode none
!
interface GigabitEthernet0/0/0
 no ip address
 negotiation auto
!
interface GigabitEthernet0/0/1
 ip address 10.0.11.1 255.255.255.0
 negotiation auto
 ipv6 address FE80::3:2 link-local
 ipv6 address 2001:DB8:100:1011::1/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/0
 ip address 10.0.13.3 255.255.255.0
 ipv6 address FE80::3:3 link-local
 ipv6 address 2001:DB8:100:1010::2/64
 ipv6 ospf 6 area 0
!
interface Serial0/1/1
 no ip address
!
router ospf 4
 router-id 0.0.4.3
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.13.0 0.0.0.255 area 0
!
ip forward-protocol nd
no ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
logging trap warnings
logging host 10.0.100.5
ipv6 router ospf 6
 router-id 0.0.6.3
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
!
banner motd ^C R3, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 transport input none
 stopbits 1
line aux 0
 stopbits 1
line vty 0 4
!
ntp server 10.0.10.1
!
end
```

```ios
D1# show run
Building configuration...

Current configuration : 8260 bytes
!
version 16.9
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
no platform punt-keepalive disable-kernel-core
!
hostname D1
!
vrf definition Mgmt-vrf
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
enable secret 9 $9$RWOFeoZQQ/zqJk$rEnKpZ9Dx6asfA/16o3cPHR3hYQvn2gFiZuybdaFo82
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
switch 1 provision ws-c3650-24ps
!
ip routing
!
no ip domain lookup
ip dhcp excluded-address 10.0.101.1 10.0.101.109
ip dhcp excluded-address 10.0.101.141 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.109
ip dhcp excluded-address 10.0.102.141 10.0.102.254
!
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
!
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
!
login on-success log
ipv6 unicast-routing
!
license boot level ipservicesk9
!
diagnostic bootup level minimal
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 24576
spanning-tree vlan 101 priority 28672
!
username sadmin privilege 15 secret 9 $9$yBNV4PYk3Zdpak$N2uvIju4cfG5jQsynRkIv0EHas6ivCZRAtkztAnLiVo
!
redundancy
 mode sso
!
transceiver type all
 monitoring
!
track 4 ip sla 4
 delay down 10 up 15
!
track 6 ip sla 6
 delay down 10 up 15
!
class-map match-any system-cpp-police-topology-control
  description Topology control
class-map match-any system-cpp-police-sw-forward
  description Sw forwarding, L2 LVX data, LOGGING
class-map match-any system-cpp-default
  description Inter FED, EWLC control, EWLC data
class-map match-any system-cpp-police-sys-data
  description Learning cache ovfl, High Rate App, Exception, EGR Exception, NFLSAMPLED DATA, RPF Failed
class-map match-any system-cpp-police-punt-webauth
  description Punt Webauth
class-map match-any system-cpp-police-l2lvx-control
  description L2 LVX control packets
class-map match-any system-cpp-police-forus
  description Forus Address resolution and Forus traffic
class-map match-any system-cpp-police-multicast-end-station
  description MCAST END STATION
class-map match-any system-cpp-police-multicast
  description Transit Traffic and MCAST Data
class-map match-any system-cpp-police-l2-control
  description L2 control
class-map match-any system-cpp-police-dot1x-auth
  description DOT1X Auth
class-map match-any system-cpp-police-data
  description ICMP redirect, ICMP_GEN and BROADCAST
class-map match-any system-cpp-police-stackwise-virt-control
  description Stackwise Virtual
class-map match-any non-client-nrt-class
class-map match-any system-cpp-police-routing-control
  description Routing control and Low Latency
class-map match-any system-cpp-police-protocol-snooping
  description Protocol snooping
class-map match-any system-cpp-police-dhcp-snooping
  description DHCP snooping
class-map match-any system-cpp-police-system-critical
  description System Critical and Gold Pkt
!
policy-map system-cpp-policy
!
!
interface Port-channel1
 switchport trunk native vlan 999
 switchport mode trunk
!
interface Port-channel12
 switchport trunk native vlan 999
 switchport mode trunk
!
interface GigabitEthernet0/0
 vrf forwarding Mgmt-vrf
 no ip address
 negotiation auto
!
interface GigabitEthernet1/0/1
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/2
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/3
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/4
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/5
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface GigabitEthernet1/0/6
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface GigabitEthernet1/0/7
 shutdown
!
interface GigabitEthernet1/0/8
 shutdown
!
interface GigabitEthernet1/0/9
 shutdown
!
interface GigabitEthernet1/0/10
 shutdown
!
interface GigabitEthernet1/0/11
 no switchport
 ip address 10.0.10.2 255.255.255.0
 ipv6 address FE80::D1:1 link-local
 ipv6 address 2001:DB8:100:1010::2/64
 ipv6 ospf 6 area 0
!
interface GigabitEthernet1/0/12
 shutdown
!
interface GigabitEthernet1/0/13
 shutdown
!
interface GigabitEthernet1/0/14
 shutdown
!
interface GigabitEthernet1/0/15
 shutdown
!
interface GigabitEthernet1/0/16
 shutdown
!
interface GigabitEthernet1/0/17
 shutdown
!
interface GigabitEthernet1/0/18
 shutdown
!
interface GigabitEthernet1/0/19
 shutdown
!
interface GigabitEthernet1/0/20
 shutdown
!
interface GigabitEthernet1/0/21
 shutdown
!
interface GigabitEthernet1/0/22
 shutdown
!
interface GigabitEthernet1/0/23
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast
!
interface GigabitEthernet1/0/24
 shutdown
!
interface GigabitEthernet1/1/1
 shutdown
!
interface GigabitEthernet1/1/2
 shutdown
!
interface GigabitEthernet1/1/3
 shutdown
!
interface GigabitEthernet1/1/4
 shutdown
!
interface Vlan1
 no ip address
!
interface Vlan100
 ip address 10.0.100.1 255.255.255.0
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 priority 150
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 priority 150
 standby 106 preempt
 standby 106 track 6 decrement 60
 ipv6 address FE80::D1:2 link-local
 ipv6 address 2001:DB8:100:100::1/64
 ipv6 ospf 6 area 0
!
interface Vlan101
 ip address 10.0.101.1 255.255.255.0
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 preempt
 standby 116 track 6 decrement 60
 ipv6 address FE80::D1:3 link-local
 ipv6 address 2001:DB8:100:101::1/64
 ipv6 ospf 6 area 0
!
interface Vlan102
 ip address 10.0.102.1 255.255.255.0
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 priority 150
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 priority 150
 standby 126 preempt
 standby 126 track 6 decrement 60
 ipv6 address FE80::D1:4 link-local
 ipv6 address 2001:DB8:100:102::1/64
 ipv6 ospf 6 area 0
!
router ospf 4
 router-id 0.0.4.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.10.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
!
ip forward-protocol nd
ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
!
ip sla 4
 icmp-echo 10.0.10.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1010::1
 frequency 5
ip sla schedule 6 life forever start-time now
logging trap warnings
logging host 10.0.100.5
ipv6 router ospf 6
 router-id 0.0.6.131
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
snmp ifmib ifindex persist
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
 service-policy input system-cpp-policy
!
banner motd ^C D1, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 stopbits 1
line aux 0
 stopbits 1
line vty 5 15
!
ntp server 10.0.10.1
!
end
```

```ios
D2# show run
Building configuration...

Current configuration : 8208 bytes
!
version 16.9
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
no platform punt-keepalive disable-kernel-core
!
hostname D2
!
vrf definition Mgmt-vrf
 !
 address-family ipv4
 exit-address-family
 !
 address-family ipv6
 exit-address-family
!
enable secret 9 $9$CQubYNwHPhsPpE$QWfTfAlfzmWD3ELHkcFNzlDlp24FkpjLnGBRMPbUNow
!
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
switch 1 provision ws-c3650-24ps
!
ip routing
!
no ip domain lookup
ip dhcp excluded-address 10.0.101.1 10.0.101.209
ip dhcp excluded-address 10.0.101.241 10.0.101.254
ip dhcp excluded-address 10.0.102.1 10.0.102.209
ip dhcp excluded-address 10.0.102.241 10.0.102.254
!
ip dhcp pool VLAN-101
 network 10.0.101.0 255.255.255.0
 default-router 10.0.101.254
!
ip dhcp pool VLAN-102
 network 10.0.102.0 255.255.255.0
 default-router 10.0.102.254
!
login on-success log
ipv6 unicast-routing
!
license boot level ipservicesk9
!
diagnostic bootup level minimal
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
spanning-tree vlan 100,102 priority 28672
spanning-tree vlan 101 priority 24576
!
username sadmin privilege 15 secret 9 $9$0bnG9yhbASQv9k$geQoMT2qxu1ItBXC5pl/SOR2YeWhqDOW0lsMIsicQDw
!
redundancy
 mode sso
!
transceiver type all
 monitoring
!
track 4 ip sla 4
 delay down 10 up 15
!
track 6 ip sla 6
 delay down 10 up 15
!
class-map match-any system-cpp-police-topology-control
  description Topology control
class-map match-any system-cpp-police-sw-forward
  description Sw forwarding, L2 LVX data, LOGGING
class-map match-any system-cpp-default
  description Inter FED, EWLC control, EWLC data
class-map match-any system-cpp-police-sys-data
  description Learning cache ovfl, High Rate App, Exception, EGR Exception, NFLSAMPLED DATA, RPF Failed
class-map match-any system-cpp-police-punt-webauth
  description Punt Webauth
class-map match-any system-cpp-police-l2lvx-control
  description L2 LVX control packets
class-map match-any system-cpp-police-forus
  description Forus Address resolution and Forus traffic
class-map match-any system-cpp-police-multicast-end-station
  description MCAST END STATION
class-map match-any system-cpp-police-multicast
  description Transit Traffic and MCAST Data
class-map match-any system-cpp-police-l2-control
  description L2 control
class-map match-any system-cpp-police-dot1x-auth
  description DOT1X Auth
class-map match-any system-cpp-police-data
  description ICMP redirect, ICMP_GEN and BROADCAST
class-map match-any system-cpp-police-stackwise-virt-control
  description Stackwise Virtual
class-map match-any non-client-nrt-class
class-map match-any system-cpp-police-routing-control
  description Routing control and Low Latency
class-map match-any system-cpp-police-protocol-snooping
  description Protocol snooping
class-map match-any system-cpp-police-dhcp-snooping
  description DHCP snooping
class-map match-any system-cpp-police-system-critical
  description System Critical and Gold Pkt
!
policy-map system-cpp-policy
!
interface Port-channel2
 switchport trunk native vlan 999
 switchport mode trunk
!
interface Port-channel12
 switchport trunk native vlan 999
 switchport mode trunk
!
interface GigabitEthernet0/0
 vrf forwarding Mgmt-vrf
 no ip address
 negotiation auto
!
interface GigabitEthernet1/0/1
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/2
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/3
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/4
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 12 mode active
!
interface GigabitEthernet1/0/5
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface GigabitEthernet1/0/6
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface GigabitEthernet1/0/7
 shutdown
!
interface GigabitEthernet1/0/8
 shutdown
!
interface GigabitEthernet1/0/9
 shutdown
!
interface GigabitEthernet1/0/10
 shutdown
!
interface GigabitEthernet1/0/11
 no switchport
 ip address 10.0.11.2 255.255.255.0
 ipv6 address FE80::D1:1 link-local
 ipv6 address 2001:DB8:100:1011::2/64
 ipv6 ospf 6 area 0
!
interface GigabitEthernet1/0/12
 shutdown
!
interface GigabitEthernet1/0/13
 shutdown
!
interface GigabitEthernet1/0/14
 shutdown
!
interface GigabitEthernet1/0/15
 shutdown
!
interface GigabitEthernet1/0/16
 shutdown
!
interface GigabitEthernet1/0/17
 shutdown
!
interface GigabitEthernet1/0/18
 shutdown
!
interface GigabitEthernet1/0/19
 shutdown
!
interface GigabitEthernet1/0/20
 shutdown
!
interface GigabitEthernet1/0/21
 shutdown
!
interface GigabitEthernet1/0/22
 shutdown
!
interface GigabitEthernet1/0/23
 switchport access vlan 102
 switchport mode access
 spanning-tree portfast
!
interface GigabitEthernet1/0/24
 shutdown
!
interface GigabitEthernet1/1/1
 shutdown
!
interface GigabitEthernet1/1/2
 shutdown
!
interface GigabitEthernet1/1/3
 shutdown
!
interface GigabitEthernet1/1/4
 shutdown
!
interface Vlan1
 no ip address
!
interface Vlan100
 ip address 10.0.100.2 255.255.255.0
 standby version 2
 standby 104 ip 10.0.100.254
 standby 104 preempt
 standby 104 track 4 decrement 60
 standby 106 ipv6 autoconfig
 standby 106 preempt
 standby 106 track 6 decrement 60
 ipv6 address FE80::D2:2 link-local
 ipv6 address 2001:DB8:100:100::2/64
 ipv6 ospf 6 area 0
!
interface Vlan101
 ip address 10.0.101.2 255.255.255.0
 standby version 2
 standby 114 ip 10.0.101.254
 standby 114 priority 150
 standby 114 preempt
 standby 114 track 4 decrement 60
 standby 116 ipv6 autoconfig
 standby 116 priority 150
 standby 116 preempt
 standby 116 track 6 decrement 60
 ipv6 address FE80::D2:3 link-local
 ipv6 address 2001:DB8:100:101::2/64
 ipv6 ospf 6 area 0
!
interface Vlan102
 ip address 10.0.102.2 255.255.255.0
 standby version 2
 standby 124 ip 10.0.102.254
 standby 124 preempt
 standby 124 track 4 decrement 60
 standby 126 ipv6 autoconfig
 standby 126 preempt
 standby 126 track 6 decrement 60
 ipv6 address FE80::D2:4 link-local
 ipv6 address 2001:DB8:100:102::2/64
 ipv6 ospf 6 area 0
!
router ospf 4
 router-id 0.0.4.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
 network 10.0.11.0 0.0.0.255 area 0
 network 10.0.100.0 0.0.0.255 area 0
 network 10.0.101.0 0.0.0.255 area 0
 network 10.0.102.0 0.0.0.255 area 0
!
ip forward-protocol nd
ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
!
ip sla 4
 icmp-echo 10.0.11.1
 frequency 5
ip sla schedule 4 life forever start-time now
ip sla 6
 icmp-echo 2001:DB8:100:1011::1
 frequency 5
ip sla schedule 6 life forever start-time now
logging trap warnings
logging host 10.0.100.5
ipv6 router ospf 6
 router-id 0.0.6.132
 passive-interface default
 no passive-interface GigabitEthernet1/0/11
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps ospf state-change
snmp-server enable traps ospf errors
snmp-server enable traps ospf retransmit
snmp-server enable traps ospf lsa
snmp-server enable traps ospf cisco-specific state-change nssa-trans-change
snmp-server enable traps ospf cisco-specific state-change shamlink interface
snmp-server enable traps ospf cisco-specific state-change shamlink neighbor
snmp-server enable traps ospf cisco-specific errors
snmp-server enable traps ospf cisco-specific retransmit
snmp-server enable traps ospf cisco-specific lsa
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
control-plane
 service-policy input system-cpp-policy
!
banner motd ^C D2, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
 stopbits 1
line aux 0
 stopbits 1
line vty 5 15
!
ntp server 10.0.10.1
!
end
```

```ios
A1# show run
Building configuration...

Current configuration : 3102 bytes
!
version 15.2
no service pad
service timestamps debug datetime msec
service timestamps log datetime msec
no service password-encryption
!
hostname A1
!
boot-start-marker
boot-end-marker
!
enable secret 9 $9$W4yJyY0jfUFGt3$hgWzRhouqq81DGKiSw3oN3ICGIRFKI1TF9C4Qo2BoGk
!
username sadmin privilege 15 secret 9 $9$rlz/oiC6xETwLL$4MFl7ezehKgosutkpnwabhdf83xQOcDXYyW.dvyoneY
aaa new-model
!
aaa authentication login default group radius local
!
aaa session-id common
system mtu routing 1500
!
no ip domain-lookup
!
spanning-tree mode rapid-pvst
spanning-tree extend system-id
!
vlan internal allocation policy ascending
!
interface Port-channel1
 switchport trunk native vlan 999
 switchport mode trunk
!
interface Port-channel2
 switchport trunk native vlan 999
 switchport mode trunk
!
interface FastEthernet0/1
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface FastEthernet0/2
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 1 mode active
!
interface FastEthernet0/3
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface FastEthernet0/4
 switchport trunk native vlan 999
 switchport mode trunk
 channel-group 2 mode active
!
interface FastEthernet0/5
 shutdown
!
interface FastEthernet0/6
 shutdown
!
interface FastEthernet0/7
 shutdown
!
interface FastEthernet0/8
 shutdown
!
interface FastEthernet0/9
 shutdown
!
interface FastEthernet0/10
 shutdown
!
interface FastEthernet0/11
 shutdown
!
interface FastEthernet0/12
 shutdown
!
interface FastEthernet0/13
 shutdown
!
interface FastEthernet0/14
 shutdown
!
interface FastEthernet0/15
 shutdown
!
interface FastEthernet0/16
 shutdown
!
interface FastEthernet0/17
 shutdown
!
interface FastEthernet0/18
 shutdown
!
interface FastEthernet0/19
 shutdown
!
interface FastEthernet0/20
 shutdown
!
interface FastEthernet0/21
 shutdown
!
interface FastEthernet0/22
 shutdown
!
interface FastEthernet0/23
 switchport access vlan 101
 switchport mode access
 spanning-tree portfast edge
!
interface FastEthernet0/24
 switchport access vlan 100
 switchport mode access
 spanning-tree portfast edge
!
interface GigabitEthernet0/1
!
interface GigabitEthernet0/2
!
interface Vlan1
 no ip address
 shutdown
!
interface Vlan100
 ip address 10.0.100.3 255.255.255.0
 ipv6 address FE80::A1:1 link-local
 ipv6 address 2001:DB8:100:100::3/64
!
ip default-gateway 10.0.100.254
ip http server
ip http secure-server
!
ip access-list standard SNMP-NMS
 permit 10.0.100.5
!
logging trap warnings
logging host 10.0.100.5
!
snmp-server community ENCORSA RO SNMP-NMS
snmp-server contact Cisco Student
snmp-server enable traps config
snmp-server host 10.0.100.5 version 2c ENCORSA
!
radius server RADIUS
 address ipv4 10.0.100.6 auth-port 1812 acct-port 1813
 key $trongPass
!
banner motd ^C A1, ENCOR Skills Assessment, Scenario 1 ^C
!
line con 0
 exec-timeout 0 0
 logging synchronous
line vty 5 15
!
ntp server 10.0.10.1
end
```

---

## Exam 14: CCNP ENCOR 8 Course Final Exam

*Source: [https://itexamanswers.net/ccnpv8-encor-version-8-0-final-exam-answers.html](https://itexamanswers.net/ccnpv8-encor-version-8-0-final-exam-answers.html)*

### CCNPv8 ENCOR (Version 8.0) - CCNP ENCOR 8 Course Final Exam

- FF02::2
- FF02::5
- FF02::6
- FF02::9

> **Explanation:** Non-DR/BDR routers send an update or link-state acknowledgment message to the DR and BDR by using the AllDRouters address FF02::6.

#### Q2. Refer to the exhibit. Both routers R1 and R2 are configured for OSPFv3 and are routing for both IPv4 and IPv6 address families. Which two destination addresses will R1 use to establish a full adjacency with R2? (Choose two.)

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_01_2021-01-15_215516.jpg)

- [x] **ff02::5** *(Correct)*
- [x] **fe80::2** *(Correct)*
- [ ] 2001:db8:22::100
- [ ] 172.17.66.1
- [ ] 2001:db8:21:20::2


#### Q3. On an OSPF multiaccess network, which multicast address must a non-DR router use to send an LSU packet that contains new link-state information?

- [ ] 224.0.0.5
- [ ] 224.0.0.1
- [x] **224.0.0.6** *(Correct)*
- [ ] 224.0.0.9
- [ ] 224.0.0.2


#### Q4. Which configuration will prevent two directly connected Cisco routers from forming an OSPFv2 neighbor adjacency?

- [ ] configuring mismatched OSPF process IDs on two adjacent routers
- [x] **configuring mismatched MTU values on two adjacent routers** *(Correct)*
- [ ] configuring a router ID on two adjacent routers
- [ ] configuring a LAN interface connected to a switch as a passive interface


#### Q5. Which type of OSPF link-state advertisement is a network LSA?

- [ ] type 4
- [ ] type 1
- [ ] type 3
- [x] **type 2** *(Correct)*


#### Q6. What advantage does WPA2 have over WPA?

- [x] **WPA2 uses AES instead of TKIP.** *(Correct)*
- [ ] WPA2 uses static key management.
- [ ] WPA2 uses a 32-bit WEP key for encryption.
- [ ] WPA2 allows the caching of key information.

> **Explanation:** WPA2 uses the encryption algorithm AES (Advanced Encryption Standard) which is a stronger algorithm than WPA is, which uses TKIP (Temporal Key Integrity Protocol.) WPA was created to replace WEP (Wired Equivalent Privacy) which was easily compromised. However, the WPA TKIP had to take into account the older devices still using WEP on the network and as a result still had some of the WEP vulnerabilities. This was overcome with the creation of WPA2.


#### Q7. Which situation is an example of EAP deployment?

- [ ] when a wireless client sends its MAC address to the AP for authentication after being validated by the internal database of the AP
- [x] **when a client communicates with a RADIUS server for authenticated access to the network through the AP** *(Correct)*
- [ ] when unauthenticated clients associate with the AP
- [ ] when both the AP and client are configured with the same key or secret word for authentication by the AP

> **Explanation:** In a 802.1x WLAN environment, WPA2 with EAP (Extensible Authentication Protocol) allows for a back-end authentication server like Radius. In this environment, even though the supplicant is authenticated by the AP, the actual authentication process is carried out by the back-end Radius server through the WLAN controller.


#### Q8. Which function is provided by the Cisco SD-Access Architecture controller layer?

- [ ] It presents all information to the user via a centralized management dashboard.
- [ ] It interconnects all of the network devices, thus forming a fabric of interconnected nodes.
- [x] **It provides network automation and operational status information to the management layer.** *(Correct)*
- [ ] It delivers data packets to and from the network devices participating in SD-Access.


#### Q9. Match the Cisco SD-WAN solution component with the description. (Not all options are used.)

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_02_2021-01-15_220408d-768x662-1.jpg)

- [ ] vManage Network Management System - enables centralized provisioning and simplifies network changes
- [ ] vSmart controller - authenticates each SD-WAN router that comes online
- [ ] vBond orchestrator - configured with a public IP address so that all SD-WAN devices in the network can connect to it
- [ ] non - supports standard router features, such as OSPF, BGP, ACLS, QoS, and routing policies


#### Q10. Refer to the exhibit. A company adopts the hierarchical network model in the corporate LAN design. Layer 3 switches are deployed in the core and distribution layers. On which of the devices in this network should routing between workstation VLANs take place?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_03_2021-01-15_220910.jpg)

- [x] **the distribution layer devices** *(Correct)*
- [ ] the core and distribution layer devices
- [ ] the access layer devices
- [ ] the core layer devices


#### Q11. Refer to the exhibit. A network administrator needs to implement inter-VLAN routing on a hierarchical network. On which devices should the inter-VLAN routing be configured?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_04_2021-01-15_221157.jpg)

- [ ] Gateway and CS1
- [ ] Gateway, CS1, DS1, and DS2
- [ ] AS1 and AS2
- [x] **DS1 and DS2** *(Correct)*


#### Q12. Which QoS model uses the DSCP bits to mark packets and provides 64 possible classes of service?

- [x] **DiffServ** *(Correct)*
- [ ] FIFO
- [ ] best-effort
- [ ] IntServ

> **Explanation:** The DiffServ model uses 6-bits known as the DiffServ Code Point (DSCP) bits to mark traffic and offers a maximum of 64 possible classes of service. Diffserv-aware routers can then implement per-hop behaviors (PHBs) that can control packet forwarding based on the specified class of service.


#### Q13. Which type of QoS marking is applied to Ethernet frames?

- [ ] IP precedence
- [x] **Cos** *(Correct)*
- [ ] DSCP
- [ ] Tos

> **Explanation:** The class of service (CoS) marking allows a Layer 2 Ethernet frame to be marked with eight levels of priority (values 0–7). This marking can be used by QoS-enabled network devices to provide preferential traffic treatment.


#### Q14. Which feature is used by an MST region to send VLAN information to a switch that runs PVST+?

- [ ] PVST translation mechanism
- [x] **PVST simulation mechanism** *(Correct)*
- [ ] PVST transition mechanism
- [ ] PVST conversion mechanism


#### Q15. What is a solution to mitigate the MST misconfiguration with improper VLAN assignment to the IST?

- [ ] Ensure that only VLANs in the same MSTI for a trunk link are pruned.
- [ ] Ensure that the MST region name is consistent across MST regions.
- [x] **Move the affected VLAN to an MSTI other than the IST.** *(Correct)*
- [ ] Move all active VLANs to the IST.


#### Q16. Which three statements describe the building blocks that make up the IPsec protocol framework? (Choose three.)

- [x] **IPsec uses encryption algorithms and keys to provide secure transfer of data.** *(Correct)*
- [ ] IPsec uses Diffie-Hellman as a hash algorithm to ensure integrity of data that is transmitted through a VPN.
- [x] **IPsec uses secret key cryptography to encrypt messages that are sent through a VPN.** *(Correct)*
- [ ] IPsec uses Diffie-Hellman algorithms to encrypt data that is transferred through the VPN.
- [ ] IPsec uses 3DES algorithms to provide the highest level of security for data that is transferred through a VPN.
- [x] **IPsec uses ESP to provide confidential transfer of data by encrypting IP packets.** *(Correct)*


#### Q17. Refer to the exhibit. What two commands are needed to complete the GRE tunnel configuration on router R1? (Choose two.)

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_05_2021-01-15_221702.jpg)

- [ ] R1(config-if)# tunnel source 172.16.2.1
- [ ] R1(config-if #tunnel destination 172.16.2.2
- [ ] R1(config-ifj#tunnel destination 209.165.202.129
- [x] **R1(config-if)# tunnel destination 209.165.202.130** *(Correct)*
- [ ] R1(config-if)# tunnel source 209.165.202.130
- [x] **R1(config-if)# tunnel source 209.165.202.129** *(Correct)*


#### Q18. What are two reasons for creating an OSPE network with multiple areas? (Choose two.)

- [ ] to ensure that an area is used to connect the network to the Internet
- [ ] to provide areas in the network for routers that are not running OSPF
- [x] **to reduce use of memory and processor resources** *(Correct)*
- [ ] to simplify configuration
- [x] **to reduce SPF calculations** *(Correct)*


#### Q19. On what type of OSPF router is interarea route summarization configured?

- [ ] intra-area routers
- [x] **ABRs** *(Correct)*
- [ ] backbone routers
- [ ] ASBRs

> **Explanation:** Interarea summarization is manually configured on Area Border Routers (ABRs). Because ABRs connect multiple areas, it is these routers that would summarize routes before injecting them into another area. ASBRs are configured with external route summarization. Backbone and intra-area routers have all interfaces in a single area and are not able to summarize routes into other areas.


#### Q20. Cisco has created a security framework to help protect networks from ever-evolving cybersecurity threats. What is the term given to a system that provides tools, such as breach detection, tracking, analysis, and surgical remediation, that organizations can use when advanced malware has slipped past other defenses?

- [ ] AnyConnect
- [ ] Talos
- [ ] Threat Grid
- [x] **Advanced Malware Protection (AMP)** *(Correct)*


#### Q21. Refer to the exhibit. What are the possible port roles for ports A, B, C, and D in this RSTP-enabled network?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_06_2021-01-15_222118.jpg)

- [ ] altemate, root, designated, root
- [x] **alternate, designated, root, root** *(Correct)*
- [ ] designated, root, alternate, root
- [ ] designated, alternate, root, root

> **Explanation:** Because S1 is the root bridge, B is a designated port, and C and D root ports. RSTP supports a new port type, alternate port in discarding state, that can be port A in this scenario.


#### Q22. Refer to the exhibit. All the displayed switches are Cisco 2960 switches with the same default priority and operating at the same bandwidth. Which three ports will be STP designated ports? (Choose three.)

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_07_2021-01-15_222337.jpg)

- [x] **fa0/10** *(Correct)*
- [x] **fa0/21** *(Correct)*
- [x] **fa0/13** *(Correct)*
- [ ] fa0/20
- [ ] fa0/9
- [ ] fa0/11

> **Explanation:** Given that all the switches have the same default priority and are operating at the same bandwidth, the switch with the lowest MAC address will become the root bridge. This would be SW3 and all its ports would be designated ports. SW1 has a lower MAC address than SW2 has and therefore port fa0/10 will become the designated port on that link.


#### Q23. Which two statements describe characteristics of load balancing? (Choose two.)

- [ ] Load balancing occurs when a router sends the same packet to different destination networks.
- [x] **Unequal cost load balancing is supported by EIGRP.** *(Correct)*
- [ ] Load balancing occurs when the same number of packets are sent over static and dynamic routes.
- [x] **Load balancing allows a router to forward packets over multiple paths to the same destination network.** *(Correct)*
- [ ] If multiple paths with different metrics to a destinations exist, the router cannot support load balancing.

> **Explanation:** When a router has two or more paths to a destination with equal cost metrics, then the router forwards the packets using both paths equally. Only EIGRP supports unequal cost load balancing.


#### Q24. Refer to the exhibit. Which type of IPv6 static route is configured in the exhibit?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_08_2021-01-15_222642.jpg)

- [ ] fully specified static route
- [ ] directly attached static route
- [x] **recursive static route** *(Correct)*
- [ ] floating static route

> **Explanation:** The route provided points to another address that must be looked up in the routing table. This makes the route a recursive static route.


#### Q25. A network administrator has noticed an unusual amount of traffic being received on a switch port that is connected to a college classroom computer. Which tool would the administrator use to make the suspicious traffic available for analysis at the college data center?

- [ ] SNMP
- [ ] DHCP snooping
- [x] **RSPAN** *(Correct)*
- [ ] TACACS+
- [ ] 802.1X


#### Q26. What are two benefits of using SNMP traps? (Choose two.)

- [ ] They limit access for management systems only.
- [x] **They reduce the load on network and agent resources.** *(Correct)*
- [x] **They eliminate the need for some periodic polling requests.** *(Correct)*
- [ ] They can passively listen for exported NetFlow datagrams.
- [ ] They can provide statistics on TCP/IP packets that flow through Cisco devices.

> **Explanation:** SNMP traps are unsolicited messages sent by an agent to the SNMP manager to report an event immediately as it occurs. By notifying the manager only when significant events happen, traps eliminate the need for continuous, periodic polling , which in turn reduces the consumption of network bandwidth and processing resources on both the network and the managed devices (agents).


#### Q27. How will user traffic be forwarded between two laptops that are both connected to the same lightweight access point in a large enterprise topology?

- [x] **The lightweight access point will forward the traffic through a CAPWAP tunnel to a WLC and receive the return traffic from the WLC to forward to the other laptop.** *(Correct)*
- [ ] The lightweight access point will forward the traffic through an upstream router and receive the return traffic from the router to forward to the other laptop.
- [ ] The lightweight access point will forward the traffic on a trunk link to a distribution layer switch for routing and receive the return traffic to forward to the other laptop
- [ ] The lightweight access point will switch the traffic between both laptops immediately.


#### Q28. A wireless engineer is deploying an autonomous Cisco access point. What must be configured on the access point to enable remote management?

- [x] **management IP address** *(Correct)*
- [ ] CISCO-CAPWAP-CONTROLLER.target
- [ ] TFTP server IP address target
- [ ] DHCP option 43


#### Q29. Which three protocols are components in the operation of 802.1x? (Choose three.)

- [ ] TACACS+
- [x] **EAPoL** *(Correct)*
- [ ] SSH
- [x] **EAP** *(Correct)*
- [x] **RADIUS** *(Correct)*
- [ ] IPsec


#### Q30. Match the security platform to the description. (Not all options are used.) Place the options in the following order:

![Exam 14 Q30 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_09_2025-05-17_095156.jpg)

| Categories: | Options: |
| --- | --- |
| a centralized management platform that aggregates and correlates threat events | Cisco Firepower Management Center |
| a malware analysis and protection solution that goes beyond point-in-time detection | Cisco Stealthwatch |
| a security policy management platform that provides highly secure network access control | Cisco Identity Services Engine |


#### Q31. Refer to the exhibit. Which two conclusions can be derived from the output? (Choose two.)

![Exam 14 Q31 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_10_i212336v1n1_212336.jpg)

- [ ] Router R1 has two successors to the 172.16.3.0/24 network
- [x] **There is one feasible successor to network 192.168.1.8/30.** *(Correct)*
- [ ] The reported distance to network 192.168.1.0/24 is 41024256
- [x] **The neighbor 172.16.6.1 meets the feasibility condition to reach the 192.168.1.0/24 network.** *(Correct)*
- [ ] The network 192.168.10.8/30 can be reached through 192.168.11.1.

> **Explanation:** The second entry in the table indicates that there is one feasible successor ("1 successors") for network 192.168.1.8/30. The last entry in the table shows that network 192.168.10.8/30 is directly connected, so it is not reachable through network 192.168.11.1. The third entry indicates that the reported distances for network 192.168.1.0 are 28116 and 2170112, not 41024256. This same entry shows that neighbor 172.16.6.1 is a feasible successor for network 192.168.1.0. The first entry indicates that R1 has only one successor, not two to network 172.16.3.0/24.


#### Q32. A new network administrator has been asked to verify the metrics that are used by EIGRP on a Cisco device. Which two EIGRP metrics are measured by using static values on a Cisco device? (Choose two.)

- [ ] reliability
- [ ] ΜTU
- [ ] load
- [x] **delay** *(Correct)*
- [x] **bandwidth** *(Correct)*

> **Explanation:** Bandwidth and delay are static values that are not actually tracked by a device. Load and reliability are tracked dynamically by a device over a default period of time. MTU is not used for EIGRP metrics.


#### Q33. Which factor can be used by an AP to improve the accuracy of locating a wireless client?

- [x] **RSS** *(Correct)*
- [ ] BSS
- [ ] 802.11r
- [ ] DHCP

> **Explanation:** To locate a device more accurately, an AP can use the received signal strength (RSS) of a client device as a measure of the distance between the two.


#### Q34. What is required by wireless clients that participate in Cisco centralized key management for intracontroller roaming?

- [ ] IEEE 802.11r support
- [ ] maintaining a list of keys used with prior AP associations
- [x] **Cisco Compatible Extensions (CCX) support** *(Correct)*
- [ ] caching a portion of the key of the authentication server

> **Explanation:** Cisco Centralized Key Management (CCKM): One controller maintains a database of clients and keys on behalf of its APs and provides them to other controllers and their APs as needed during client roams. CCKM requires Cisco Compatible Extensions (CCX) support from clients.


#### Q35. A wireless network engineer who is new to the Cisco lightweight architecture is becoming familiar with common baselines for the APs in the company. One particular AP shows no clients attached, but shows 30% channel utilization on the 2.4 GHz channel and 0% channel utilization on the 5 GHz channel. What is the issue, if any?

- [ ] There is an issue with the 5 GHz settings or the antenna.
- [x] **The channel is significantly utilized by other nearby APs and clients using the 2.4 GHz frequency range.** *(Correct)*
- [ ] Because no clients are attached to the AP and at least one of the frequency channels is showing utilization, authentication issues between the clients and the authentication server exist.
- [ ] Because no clients are attached to the AP, the AP itself is suspect.


#### Q36. A network engineer that works for a company that uses lightweight APs is examining various performance factors for the wireless network in a particular area of the company. The engineer notices that one AP has an index value of 40 for air quality. What significance, if any, does this value provide?

- [ ] The engineer should physically examine the surrounding area of the AP for potential RF obstructions.
- [ ] The engineer might evaluate this index value over a period of 30 days to see if the air conditioning or heat is affecting the RF range of the AP.
- [ ] An air quality value of 40 is within acceptable performance range for a lightweight AP, so no action is required by the network engineer.
- [x] **Because of poor air quality, the engineer should be concerned and evaluate other wireless channels for possible use.** *(Correct)*


#### Q37. In which type of deployment is the Chef server hosted in the cloud?

- [ ] private Chef
- [ ] Chef Solo
- [x] **hosted Chef** *(Correct)*
- [ ] Chef Client and Server

> **Explanation:** There are several types of deployment models for the Chef server. Chef Solo: The Chef server is hosted locally on the workstation. Chef Client and Server: This is a typical Chef deployment with distributed components. Hosted Chef: The Chef server is hosted in the cloud. Private Chef: All Chef components are within the same enterprise network.


#### Q38. What protocol is used by puppet masters to push configuration code to puppet agents?

- [ ] SSH
- [ ] IPsec
- [ ] HTTPS
- [x] **SSL** *(Correct)*


#### Q39. What does BGP use to exchange routing updates with neighbors?

- [ ] group identification numbers
- [x] **TCP connections** *(Correct)*
- [ ] hellos
- [ ] area numbers

> **Explanation:** BGP uses TCP port 179 to communicate with other routers. TCP allows for handling of fragmentation, sequencing, and reliability (acknowledgment and retransmission) of communication packets.


#### Q40. Refer to the exhibit. A network administrator issues the show bgp ipv4 unicast 172.16.0.0 command to check the route information in the BGP table. Which statement describes the characteristic of the advertisement of this route?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_11_2021-01-15_224626.jpg)

- [x] **The route is advertised with the aggregate-address 172.16.0.0 255.255.240.0 summary-only command.** *(Correct)*
- [ ] The route is advertised through an IGP
- [ ] The route is advertised for networks directly connected to the BGP router 192.168.2.2.
- [ ] The route is advertised through a static route

> **Explanation:** As indicated in the BGP table, the route is an aggregate route 172.16.0.0/20 learned from the neighbor 192.168.2.2. The atomic-aggregate attribute indicates loss of path attributes, such as AS_Path in this scenario.


#### Q41. What are three examples of hypervisors? (Choose three.)

- [x] **vSphere** *(Correct)*
- [ ] rkt
- [x] **Hyper-V** *(Correct)*
- [ ] VServer
- [ ] Docker
- [x] **XenServer** *(Correct)*

> **Explanation:** VMware vSphere, Microsoft HyperV, Citrix XenServer, and Red Hat Kernel-based Virtual Machine (KVM) are the most popular hypervisors in the server virtualization market


#### Q42. Which two methods are used by a single-root I/O virtualization (SR-IOV) enabled switch to switch traffic between VNFs? (Choose two.)

- [ ] through a DMVPN
- [ ] through a VXLAN
- [x] **through an external switch** *(Correct)*
- [x] **through the pNIC** *(Correct)*
- [ ] through a vSwitch

> **Explanation:** An SR-IOV-enabled pNIC supports two different modes for switching traffic between VNFs:

- [ ] Virtual Ethernet Bridge (VEB): Traffic between VNFs attached to the same pNIC is hardware switched directly by the pNIC.
- [ ] Virtual Ethernet Port Aggregator (VEPA): Traffic between VNFs attached to the same pNIC is switched by an external switch.


#### Q43. Refer to the exhibit. Spanning-tree port priorities are listed beneath each interface. The network administrator enters the spanning-tree vlan 1 root primary command on S4. What is the effect of the command?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_12_2021-01-15_224931.jpg)

- [x] **S3 Gi0/2 transitions from designated port to root port because of path cost changes caused by the root change.** *(Correct)*
- [ ] Spanning tree blocks Gi0/1 on S3 to prevent a redundant path from S1.
- [ ] S2 Gi0/1 becomes a nondesignated port because Gi0/2 has a lower path cost to S4.
- [ ] Port priority makes Gi0/2 on S1 a root port.
- [ ] S4 is already the root bridge, so there are no port changes.

> **Explanation:** According to the exhibit, S1 is the root bridge. After the spanning-tree vlan 1 root primary command on S4 is issued, S4 becomes the root bridge, because S4 priority is modified to 24576 and the MAC address is lower than the MAC address of S1. This causes S3 Gi0/2 port to transition from designated port to root port because of path cost changes caused by this root change.


#### Q44. Network users complain that the network is running very slowly. Upon investigation, a network technician discovers CPU spikes and exhausted memory resources on all the network devices. Also, numerous syslog messages are being generated that note continuous MAC address relearning. What is the most likely cause of the problem?

- [ ] The routing protocol has been misconfigured and a routing loop is evident.
- [ ] Keepalives are expected but do not arrive.
- [ ] The dynamic routing protocol has not yet converged the network.
- [ ] An incorrect encapsulation has been configured on one of the trunks that connect a Layer 2 device to a Layer 3 device within the affected segment.
- [x] **A Layer 2 forwarding loop condition is present.** *(Correct)*


#### Q45. What type of signal requires little extra bandwidth because data is being sent at a relatively low bit rate?

- [ ] orthogonal frequency division multiplexing
- [ ] direct sequence spread spectrum
- [x] **narrowband** *(Correct)*
- [ ] parallel


#### Q46. Which wireless technology can combine the use of multiple antennas and radio chains to receive multiple copies of degraded wireless signals and convert them into one usable reconstructed wireless signal?

- [ ] spatial multiplexing
- [ ] spatial streams
- [x] **maximal-ratio combining** *(Correct)*
- [ ] transmit beamforming


#### Q47. An administrator has configured an access list on R1 to allow SSH administrative access from host 172.16.1.100. Which command correctly applies the ACL?

- [ ] R1(config-if)# ip access-group 1 in
- [ ] R1(config-if)# ip access-group 1 out
- [x] **R1(config-line)# access-class 1 in** *(Correct)*
- [ ] R1(config-line)# access-class 1 out

> **Explanation:** Administrative access over SSH to the router is through the vty lines. Therefore, the ACL must be applied to those lines in the inbound direction. This is accomplished by entering line configuration mode and issuing the access-class command.


#### Q48. What two additional features does a Layer 3 switch offer compared with a Layer 2 switch? (Choose two.)

- [ ] traffic that is forwarded at wire speeds
- [x] **routing that is based upon IP addresses** *(Correct)*
- [ ] forwarding that is based upon MAC addresses
- [ ] hardware-based switching
- [x] **forwarding between different networks** *(Correct)*


#### Q49. What is true about TCAM lookups that are associated with CEF switching?

- [x] **A single TCAM lookup provides Layer 2, Layer 3, and ACL information** *(Correct)*
- [ ] TCAM includes only Layer 3 lookup information.
- [ ] TCAM lookup tables are used only for the rapid processing of ACLs within CEF.
- [ ] TCAM lookup tables are used only for the Layer 3 forwarding operation.


#### Q50. A network operator is testing a network management application that uses REST API to communicate with network devices. The operator received an HTTP response code 403 in a test step. What does this response code indicate?

- [x] **Access is not granted based on supplied credentials.** *(Correct)*
- [ ] The page at HTTP URL location does not exist or is hidden.
- [ ] Client has not authenticated to access the site or API call.
- [ ] Request failed due to a client-side issue.

> **Explanation:** Most common HTTP status codes include:

200 – OK (using GET or POST to exchange data with an API successfully) 201 – Created (creating resources by using a REST API call successfully) 400 – Bad Request (The request from the client is failed due to client-side issue.) 401 – Unauthorized (The client is not authenticated to access site or API call.) 403 – Forbidden (The access request is not granted based on the supplied credentials.) 404 – Not Found (The page requested at HTTP URL location does not exist or is hidden.)


#### Q51. Refer to the exhibit. Which data format is used to describe the list of interfaces?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_13_2021-01-15_225628.jpg)

- [ ] XML
- [ ] YAML
- [ ] JSON
- [x] **YANG** *(Correct)*


#### Q52. Refer to the exhibit. Switch SW-A is to be used as a temporary replacement for another switch in the VTP Student domain. What two pieces of information are indicated from the exhibited output? (Choose two.)

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_14_2021-01-15_225757.jpg)

- [x] **There is a risk that the switch may cause incorrect VLAN information to be sent through the domain.** *(Correct)*
- [x] **This switch will update its VLAN configuration when VLAN changes are made on a VTP server in the same domain.** *(Correct)*
- [ ] VTP will block frame forwarding on at least one redundant trunk port that is configured on this switch.
- [ ] The other switches in the domain can be running either VTP version 1 or 2.
- [ ] VLAN configuration changes made on this switch will be sent to other devices in the VTP domain.

> **Explanation:** If a switch on the same VTP domain is added to the network and the switch has a higher configuration revision number, valid VLANs can be deleted and VLANs from the new switch can be sent to other switches in the VTP domain. This can result in loss of connectivity for some network devices. Always put a false domain name on a new switch and then change the VTP domain name to the correct one so the configuration revision number will be at 0 on the switch to be added.


#### Q53. Which two mode combinations would result in the successful negotiation of an EtherChannel? (Choose two.)

- [ ] auto; auto
- [x] **active; passive** *(Correct)*
- [ ] active; on
- [ ] passive; auto
- [ ] desirable; active
- [x] **desirable; desirable** *(Correct)*

> **Explanation:** The combinations of modes that will form an EtherChannel are as follows: on/on, active/passive, active/active, desirable/auto, and desirable/desirable.


#### Q54. Refer to the exhibit. A network administrator configured routers R1 and R2 as part of HSRP group 1. After the routers have been reloaded, a user on Host1 complained of lack of connectivity to the Internet The network administrator issued the show standby brief command on both routers to verify the HSRP operations. In addition, the administrator observed the ARP table on Host1. Which entry should be seen in the ARP table on Host1 in order to gain connectivity to the Internet?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_15_2021-01-15_230114.jpg)

- [ ] the IP address and the MAC address of R1
- [ ] the virtual IP address of the HSRP group 1 and the MAC address of R1
- [x] **the virtual IP address and the virtual MAC address for the HSRP group 1** *(Correct)*
- [ ] the virtual IP address of the HSRP group 1 and the MAC address of R2

> **Explanation:** Hosts will send an ARP request to the default gateway which is the virtual IP address. ARP replies from the HSRP routers contain the virtual MAC address. The host ARP tables will contain a mapping of the virtual IP to the virtual MAC. – the IP address and the MAC address of R1


#### Q55. A network engineer has issued the command standby 10 track 1 decrement 20 on an SVI of a multilayer switch. What is the purpose of this command?

- [ ] HSRP tracks 10 objects on that interface and decrements the priority of each object by 20 if the interface fails once.
- [ ] HSRP tracks that interface and dynamically decrements its priority by 20 every time it fails, up to a maximum of 10 failures.
- [x] **It creates a tracked object against the interface line protocol and links the HSRP instance to the tracked object so that the priority decrements by 20 if that interface goes down.** *(Correct)*
- [ ] It decrements the priority of the interface by 20 so that objects tracked by the HSRP instance do not use that interface unless the active interface goes down.


#### Q56. Refer to the exhibit. For which autonomous system would running BGP not be appropriate?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_16_2021-01-15_230439.jpg)

- [ ] 65004
- [ ] 65005
- [ ] 65002
- [x] **65003** *(Correct)*

> **Explanation:** It is appropriate to use BGP when an autonomous system is multihomed, or has more than one connection to another autonomous system or to the Internet. BGP is not appropriate for single-homed autonomous systems. Autonomous system 65003 is a single-homed AS because it is only connected to one other autonomous system, 65002.


#### Q57. A network administrator is configuring an ACL to match networks for BGP route filtering. The administrator creates an ACE permit ip 10.0.32.0 0.0.31.0 255.255.255.0 0.0.0.192. Which network matches the ACE?

- [ ] 10.0.31.0/26
- [x] **10.0.62.0/25** *(Correct)*
- [ ] 10.0.66.0/24
- [ ] 10.0.32.0/27

> **Explanation:** One method for conditional matching of routes in BGP is through extended ACLs. When extended ACLs are used for this purpose, the source fields match against the network portion of the route, and the destination fields match against the network mask. The network portion of the matching networks is 10.0.32.0 through 10.0.63.0. The network mask portion is /24 through /26.


#### Q58. How does an RP MA announcement provide redundancy in a PIM domain configured with the auto-RP mechanism?

- [ ] RP MA announcements contain prune times to ensure a fast election if a change is detected.
- [ ] RP MA announcements are sent out every 60 seconds only to ensure an election every 60 seconds in the event an RP goes down.
- [x] **RP MA announcements contain elected RPs and group to RP mappings to ensure changes are detected and an election held if necessary.** *(Correct)*
- [ ] RP MA announcements contain the unicast address to ensure the election with the highest unicast address succeeds as the new RP.


#### Q59. Which two statements describe characteristics of shared trees for PIM distribution? (Choose two.)

- [x] **A shared tree has a mandatory rendezvous point.** *(Correct)*
- [x] **A shared tree places an (*,G) entry in the multicast routing table of each router.** *(Correct)*
- [ ] A shared tree places an (S,G) entry in the multicast routing table of each router.
- [ ] A shared distribution tree requires higher memory resources than the source distribution tree does.
- [ ] A shared tree creates an optimal path between each source router and each last hop router.


#### Q60. A network administrator uses the spanning-tree portfast bpduguard default global configuration command to enable BPDU guard on a switch. However, BPDU guard is not activated on all access ports. What is the cause of the issue?

- [ ] BPDU guard needs to be activated in the interface configuration command mode.
- [ ] Access ports configured with root guard cannot be configured with BPDU guard.
- [ ] Access ports belong to different VLANs.
- [x] **PortFast is not configured on all access ports.** *(Correct)*


#### Q61. Refer to the exhibit. Router R1 has an OSPF neighbor relationship with the ISP router over the 192.168.0.32 network. The 192.168.0.36 network link should serve as a backup when the OSPF link goes down. The floating static route command ip route 0.0.0.0 0.0.0.0 S0/0/1 100 was issued on R1 and now traffic is using the backup link even when the OSPF link is up and functioning. Which change should be made to the static route command so that traffic will only use the OSPF link when it is up?​

![Exam 14 Q61 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_17_i210868v1n2_210868.jpg)

- [ ] Change the destination network to 192.168.0.34.
- [ ] Add the next hop neighbor address of 192.168.0.36.
- [ ] Change the administrative distance to 1.
- [x] **Change the administrative distance to 120.** *(Correct)*

> **Explanation:** The problem with the current floating static route is that the administrative distance is set too low. The administrative distance will need to be higher than that of OSPF, which is 110, so that the router will only use the OSPF link when it is up.


#### Q62. Which three functions are performed at the distribution layer of the hierarchical network model? (Choose three.)

- [ ] transports large amounts of data between different geographic sites
- [ ] forwards traffic to other hosts on the same logical network
- [x] **forwards traffic that is destined for other networks** *(Correct)*
- [x] **isolates network problems to prevent them from affecting the core layer** *(Correct)*
- [ ] allows end users to access the local network
- [x] **provides a connection point for separate local networks** *(Correct)*

> **Explanation:** The primary function of the distribution layer is to aggregate access layer switches in a given building or campus. The distribution layer provides a boundary between the Layer 2 domain of the access layer and the Layer 3 domain of the core. On the Layer 2 side, it creates a boundary for Spanning Tree Protocol (STP), limiting propagation of Layer 2 faults. On the Layer 3 side, it provides a logical point to summarize IP routing information when it enters the core Layer. The summarization reduces IP route tables for easier troubleshooting and reduces protocol overhead for faster recovery from failures.


#### Q63. Refer to the exhibit. Which trunk link will not forward any traffic after the root bridge election process is complete?

![Exam 14 Q63 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_18_i223534v1n1_223534.jpg)

- [ ] Trunk1
- [x] **Trunk2** *(Correct)*
- [ ] Trunk3
- [ ] Trunk4

> **Explanation:** S4 has the lowest bridge ID, thus S4 is the root bridge. Because the path cost S1-S2-S4 is lower than the path cost S1-S3-S4, path S1-S2-S4 is the preferred path for S1 to reach S4. Thus, STP will set the S1 port Fa0/1 to a blocking state, and the trunk link Trunk2 will not forward any traffic.


#### Q64. Which WLAN security protocol avoids attacks by strengthening the key exchange between clients and APs using a method known as Simultaneous Authentication of Equals?

- [x] **WPA3-Personal** *(Correct)*
- [ ] WEP
- [ ] WPA2-Personal
- [ ] WPA-Personal

> **Explanation:** With WPA-Personal and WPA2-Personal modes, a malicious user can eavesdrop and capture the four-way handshake between a client and an AP. WPA3-Personal avoids such attacks by strengthening the key exchange between clients and APs through a method knows as SAE (Simultaneous Authentication of Equals).


#### Q65. What is the reason for a network engineer to alter the default reference bandwidth parameter when configuring OSPF?

- [x] **to more accurately reflect the cost of links greater than 100 Mb/s** *(Correct)*
- [ ] to increase the speed of the link
- [ ] to enable the link for OSPF routing
- [ ] to force that specific link to be used in the destination route

> **Explanation:** By default, Fast Ethernet, Gigabit, and 10 Gigabit Ethernet interfaces all have a cost of 1. Altering the default reference bandwidth alters the cost calculation, allowing each speed to be more accurately reflected in the cost.


#### Q66. Which statement describes the Cisco Embedded Event Manager?

- [ ] It is a collector and aggregator of network telemetry data that performs network security analysis and monitoring.
- [x] **It is a Cisco IOS tool that allows engineers to build task automation software applets.** *(Correct)*
- [ ] It is a centralized management platform that aggregates and correlates threat events.
- [ ] It is a security policy management platform that provides highly secure network access control (NAC) to users and devices.

> **Explanation:** The Cisco Embedded Event Manager (EEM) is a Cisco IOS tool that uses software applets to automate tasks on a Cisco device. EEM is completely contained within the local device and needs no external scripting or monitoring device.


#### Q67. What is JSON?

- [x] **It is a data format for storing and transporting data.** *(Correct)*
- [ ] It is a compiled programming language.
- [ ] It is a database.
- [ ] It is a scripting language.

> **Explanation:** JavaScript Object Notation (JSON) is a data format used by applications to store and transport data.


#### Q68. Refer to the exhibit. What can be concluded about network 192.168.4.0 in the R2 routing table?

![Exam 14 Q68 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_19_i214329v1n1_214329.png)

- [ ] The network can be reached through the GigabitEthernet0/0 interface.
- [x] **The network was learned from a router within the same area as R2.** *(Correct)*
- [ ] This network should be used to forward traffic toward external networks.
- [ ] The network was learned through summary LSAs from an ABR.

> **Explanation:** In a routing table, a route with the label O indicates a network that is advertised by another router in the same area. In this case, the exit interface is GigabitEthernet0/1. The designation O IA means the entry was learned from an interarea LSA that was generated from an ABR. Label O*E2 indicates an external network. In this case, the network designation of 0.0.0.0/0 indicates that this external network is the default route for all traffic that goes to external networks.


#### Q69. Refer to the exhibit. A network administrator is verifying the bridge ID and the status of this switch in the STP election. Which statement is correct based on the command output?

![Exam 14 Q69 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_20_i216403v1n1_216403-2.jpg)

- [ ] The STP instance on Switch_2 is using the default STP priority and the election is based on Switch_2 MAC address.
- [x] **The bridge priority of Switch_2 has been lowered to a predefined value to become the root bridge.** *(Correct)*
- [ ] The bridge priority of Switch_2 has been lowered to a predefined value to become the backup root bridge.
- [ ] The STP instance on Switch_2 is failing due to no ports being blocked and all switches believing they are the root.

> **Explanation:** The priority value 24576 is a predefined value that is implemented by the command spanning-tree vlan 10 root primary . This command configures Switch_2 to become the root switch. A root switch will have all forwarding interfaces and no root ports.


#### Q70. What is the function of a QoS trust boundary?

- [ ] A trust boundary identifies the location where traffic cannot be remarked.
- [ ] A trust boundary only allows traffic to enter if it has previously been marked.
- [x] **A trust boundary identifies which devices trust the marking on packets that enter a network.** *(Correct)*
- [ ] A trust boundary only allows traffic from trusted endpoints to enter the network.

> **Explanation:** Network traffic is classified and marked as close to the source device as possible. The trust boundary is the location where the QoS markings on a packet are trusted as they enter an enterprise network.


#### Q71. What is a purpose of the OSPFv3 type 8 and type 9 LSAs?

- [ ] advertise default and external routes learned from other protocols
- [x] **eliminate the need for SPF calculations when interface addresses are added or changed** *(Correct)*
- [ ] allow area routers to locate ASBRs in other areas
- [ ] advertise NSSA LSAs for redistributed routes in an area

> **Explanation:** Two new LSA types are added to OSPFv3, type 8, link-local LSA, and type 9, interarea prefix LSA. These two LSAs advertise unicast prefixes and prevent the need for OSPF calculations when interface addresses are added or changed.


#### Q72. Which authentication protocol is server-based and preferred for device access control?

- [ ] 802.1x
- [ ] RADIUS
- [x] **TACACS+** *(Correct)*
- [ ] SSHv2


#### Q73. What is a characteristic of TACACS+?

- [ ] TACACS+ uses UDP port 1645 or 1812 for authentication, and UDP port 1646 or 1813 for accounting.
- [ ] TACACS+ is backward compatible with TACACS and RADIUS.
- [ ] TACACS+ is an open IETF standard.
- [x] **TACACS+ provides authorization of router commands on a per-user or per-group basis.** *(Correct)*

> **Explanation:** The TACACS+ protocol provides flexibility in AAA services. For example, using TACACS+, administrators can select authorization policies to be applied on a per-user or per-group basis.


#### Q74. Which two options best describe an exterior routing protocol (EGP)? (Choose two.)

- [x] **a routing protocol that exchanges routing information between different autonomous systems** *(Correct)*
- [ ] a routing protocol that exchanges routing information within an autonomous system
- [ ] a routing protocol that is used for intradomain routing such as IS-IS and OSPFv3
- [ ] an intradomain routing protocol
- [x] **an interdomain routing protocol** *(Correct)*


#### Q75. A company deploys a Cisco wireless network over a large campus. A network administrator is configuring the Layer 3 roaming capability on WLCs. What is the purpose of using Layer 3 roaming?

- [x] **to provide clients with the same IP address while they roam around campus** *(Correct)*
- [ ] to enable internet access for clients on the wireless network
- [ ] to provide intracontroller roaming for clients
- [ ] to ensure that APs belonging to different mobility groups can communicate

> **Explanation:** If the two VLAN IDs differ, the controllers arrange a Layer 3 roam (also known as a local-to-foreign roam) that will allow the client to keep using its IP address.


#### Q76. A high school is deploying a wireless network for the campus. The wireless network consists of 100 lightweight APs and 3 WLCs. These 3 WLCs manage APs in 3 areas: classroom buildings, the library, the dining hall, and an indoor gymnasium, and administration buildings. Which term is used to describe the type of roaming that occurs when a student using a smartphone roams from a classroom to the library?

- [ ] intracontroller roaming
- [ ] end user roaming
- [ ] autonomous roaming
- [x] **intercontroller roaming** *(Correct)*


#### Q77. A network administrator is configuring a prefix list with the ip prefix-list command. Which entry is valid?

- [ ] ip prefix-list LIST1 seq 10 permit 192.168.10.0/15 le 23 ge 27
- [ ] ip prefix-list LIST1 seq 1 permit 10.18.0.0/16 ge 12
- [ ] ip prefix-list LIST1 seq 10 permit 12.16.10.0/12 le 22 ge 24
- [x] **ip prefix-list LIST1 seq 5 permit 192.168.0.0/14 ge 24 le 28** *(Correct)*


#### Q78. Cisco has created a security framework to help protect networks from ever-evolving cybersecurity threats. What is the term given to a VPN client that provides VPN access and enhanced security to assess the compliance of an endpoint for things like antivirus, antispyware, and firewall software installed on the host?

- [ ] Advanced Malware Protection (AMP)
- [ ] Web Security Appliance (WSA)
- [ ] Umbrella
- [x] **AnyConnect** *(Correct)*


#### Q79. What happens to the signal strength of an RF signal due to wave spreading?

- [x] **The signal strength of the RF signal will fall off quickly near the transmitter but more slowly farther away.** *(Correct)*
- [ ] The signal strength of the RF signal will fall off equally near the transmitter and also farther away.
- [ ] The signal strength of the RF signal will fall off slowly near the receiver and more quickly farther away.
- [ ] The signal strength of the RF signal will fall off slowly near the transmitter but more quickly farther away.


#### Q80. Which Cisco security solution uses dynamic content analysis to identify inappropriate content in real time for unknown websites?

- [ ] Cisco AMP
- [ ] Cisco Umbrella
- [ ] Cisco Threat Grid
- [x] **Cisco WSA** *(Correct)*

> **Explanation:** Reference: Here (from cisco)


#### Q81. Which Cisco technology is based on the ETSI NFV architectural framework for reducing operational complexity of enterprise branch environments?

- [ ] Cisco UCS
- [ ] Cisco ISE
- [ ] Cisco DNA
- [x] **Cisco ENFV** *(Correct)*

> **Explanation:** Enterprise NFV reduces operational complexity of branch environments by hosting networking functions as software on standard x86-based platforms. Enterprise Network Functions Virtualization (NFV) – Cisco


#### Q82. A network administrator is configuring IPv6 route summarization on a BGP router with the command aggregate-address 2001:db8::/60 summary-only. Which two component networks match the aggregated route? (Choose two.)

- [ ] 2001:db8:0:24::/64
- [ ] 2001:db8:0:12::/64
- [ ] 2001:db8:0:15::/64
- [x] **2001:db8:0:0::/64** *(Correct)*
- [x] **2001:db8:0:e::/64** *(Correct)*


#### Q83. Which special-purpose mode is configured on a lightweight AP that is acting as a dedicated sensor while determining the position of stations using location-based services?

- [ ] sniffer
- [ ] local
- [ ] rogue detector
- [x] **monitor** *(Correct)*


#### Q84. What determines the software image release that a lightweight access point will be running?

- [ ] the wireless NIC driver version of the mobile device that connects to the AP
- [x] **the WLC software release version on the WLC to which the AP joins** *(Correct)*
- [ ] the version information provided by the DHCP server as part of the AP boot process
- [ ] the IOS version of the access switch connected to the AP

> **Explanation:** Be aware that you cannot control which software image release a lightweight AP runs. Rather, the WLC that the AP joins determines the release, based on its own software version.


#### Q85. What are three benefits of a hierarchical network model? (Choose three.)

- [ ] reduced size of the physical layout
- [ ] elimination of the need for wiring closets
- [x] **simplification of management and troubleshooting** *(Correct)*
- [x] **increased fault tolerance of the network** *(Correct)*
- [ ] elimination of the need for Layer 3 functionality
- [x] **reduced contention for bandwidth** *(Correct)*


#### Q86. A company has an extensive wireless network of multiple APs and a WLC. Users in one particular area complain of the lack of wireless connectivity. The network engineer verifies that the two APs in that area are communicating with the WLC. The network engineer checks the status of one particular client and the WLC interface shows a black client status dot for DHCP. The network engineer checks the status of another client and it too shows a black status dot of DHCP. What is the most likely problem?

- [x] **The wireless devices do not have IP addressing information to participate on the wireless network.** *(Correct)*
- [ ] The WLC has not been configured for DHCP.
- [ ] The AP in the area has not received the proper IP addressing information.
- [ ] The AP in the area has received an IP address, mask, and default gateway, but has not received the IP address of one or more WLCs with which to register.

> **Explanation:** The black status dot for DHCP on the WLC interface for multiple clients strongly suggests the wireless devices themselves are not acquiring IP addresses through DHCP, which is essential for them to participate on the network.


#### Q87. How do Layer 3 switches differ from traditional routers?

- [ ] Layer 3 switches never perform routing lookups. Routers must always perform routing lookups.
- [x] **Layer 3 switches use ASICs for routing. Routers are software based.** *(Correct)*
- [ ] Layer 3 switches are used in LANs. Routers are used in WANs.
- [ ] Layer 3 switches forward packets based on MAC addresses only. Routers use IP addresses for forwarding.


#### Q88. Refer to the exhibit. The network has EIGRP configured on all routers and has converged on the routes advertised. PIM sparse mode has been also configured on all routers. The routers between the source and the rendezvous point (RP) have (S,G) state in the multicast routing table and the routers between the RP and the receivers have (*,G) state in their multicast routing tables. After the first multicast packet is received by the Receivers and the switchover takes place, how will the multicast traffic continue to flow from the source to the receivers?

![Exam 14 Q88 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_21_i351148v4n1_351148.png)

- [ ] The traffic will flow via source tree from the source to the RP and via shared tree from the RP to the receivers.
- [x] **The traffic will flow via source tree from the source to the receivers.** *(Correct)*
- [ ] The traffic will flow via shared tree from the source to the RP and via shared tree from the RP to the receivers.
- [ ] The traffic will flow via shared tree from the source to the RP and via source tree from the RP to the receivers.


#### Q89. Which situation is a good case for a network technician to troubleshoot a problem using the ERSPAN tool?

- [ ] a problem in the purchasing department and accessing the switch that connects to all the purchasing network devices
- [ ] a problem appeared on one switch, but the technician wants to have the mirrored traffic captured on another switch in the same building that is close to the workstation used by the technician
- [ ] a problem where the technician suspects that traffic from one VLAN is affecting another VLAN
- [x] **a problem that is at a different location, but within the same company** *(Correct)*

> **Explanation:** Encapsulated Remote Switched Port Analyzer (ERSPAN): You can capture network traffic on a remote device and send the traffic to the local system through Layer 3 (routing) toward a local port attached to some sort of traffic analyzer.


#### Q90. Which parameter must match for all switches in the same MST region?

- [ ] IOS version
- [ ] trunk link encapsulation method
- [x] **version number** *(Correct)*
- [ ] bridge priority

> **Explanation:** The MST version number must match for all switches in the same MST region.


#### Q91. Which overlay tunnel technology is established by fabric APs to transport wireless client data in an SD-Access wireless deployment?

- [ ] GRE
- [ ] MPLS
- [ ] IPsec
- [x] **VXLAN** *(Correct)*


#### Q92. What are two main components of SD-Access? (Choose two.)

- [x] **Cisco Campus Fabric solution** *(Correct)*
- [ ] Cisco Identity Services Engine
- [x] **Cisco DNA Center** *(Correct)*
- [ ] Cisco Network Control Platform
- [ ] Cisco Network Data Platform


#### Q93. What are two purposes of LISP? (Choose two.)

- [x] **It is an overlay tunneling technology.** *(Correct)*
- [ ] It provides a permanent control plane connection over a DTLS tunnel.
- [ ] It authenticates vSmart controllers and SD-WAN routers.
- [ ] It performs load balancing of SD-WAN routers across vSmart controllers.
- [x] **It is an architecture created to address routing scalability problems.** *(Correct)*


#### Q94. What are two differences between SNMP and NETCONF? (Choose two.)

- [ ] SNMP runs over TCP, whereas NETCONF runs over UDP.
- [x] **SNMP uses object identifiers (OIDs) to describe resources, whereas NETCONF uses paths.** *(Correct)*
- [x] **SNMP cannot distinguish between configuration data and operational data, whereas NETCONF can.** *(Correct)*
- [ ] SNMP can collect device status but cannot make configuration changes, whereas NETCONF can make configuration changes.
- [ ] SNMP uses JSON to encode data, whereas NETCONF uses XML.


#### Q95. Refer to the exhibit. An ACL was configured on R1 with the intention of denying traffic from subnet 172.16.4.0/24 into subnet 172.16.3.0/24. All other traffic into subnet 172.16.3.0/24 should be permitted. This standard ACL was then applied outbound on interface G0/0/0. Which conclusion can be drawn from this configuration?​

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_22_1.jpg)

- [ ] Only traffic from the 172.16.4.0/24 subnet is blocked, and all other traffic is allowed.​
- [ ] The ACL should be applied to the GigabitEthernet 0/0/0 interface of R1 inbound to accomplish the requirements.
- [x] **All traffic will be blocked, not just traffic from the 172.16.4.0/24 subnet.** *(Correct)*
- [ ] The ACL should be applied outbound on all interfaces of R1.
- [ ] An extended ACL must be used in this situation.

> **Explanation:** Because of the implicit deny at the end of all ACLs, the access-list 1 permit any command must be included to ensure that only traffic from the 172.16.4.0/24 subnet is blocked and that all other traffic is allowed.​


#### Q96. What is the correct method to configure route summarization on an OSPF router?

- [ ] Configure the ABR and ASBR to summarize routes on an interface basis.
- [ ] Do nothing because summarization is on by default.
- [ ] Configure OSPF and instruct the ASBR to summarize internal area routes.
- [x] **Configure OSPF and instruct the ABR to summarize specific area routes.** *(Correct)*


#### Q97. The network administrator configures the router with the ip route 172.16.1.0 255.255.255.0 172.16.2.2 command. How will this route appear in the routing table?

- [ ] C 172.16.1.0 [1/0] via 172.16.2.2
- [x] **S 172.16.1.0 [1/0] via 172.16.2.2** *(Correct)*
- [ ] S 172.16.1.0 is directly connected, Serial0/0
- [ ] C 172.16.1.0 is directly connected, Serial0/0

> **Explanation:** The route will appear in the routing with a code of S (Static).


#### Q98. A company has decided to implement VXLANs. What are two types of VTEP interfaces that will be deployed? (Choose two.)

- [x] **local LAN interface** *(Correct)*
- [ ] VNI
- [x] **IP interface** *(Correct)*
- [ ] tunnel interface
- [ ] PETR

> **Explanation:** Each VTEP has two interfaces:

- [ ] Local LAN interfaces: These interfaces on the local LAN segment provide bridging between local hosts.
- [ ] IP interface: This is a core-facing network interface for VXLAN. The IP interface’s IP address helps identify the VTEP in the network. It is also used for VXLAN traffic encapsulation and de-encapsulation.


#### Q99. How does an antenna add gain to a wireless signal?

- [ ] An antenna is designed to function as if it were isotropic and provides varying levels of gain across 360 degrees of coverage.
- [ ] An antenna uses specific circuitry to increase the gain of a wireless signal before transmission.
- [ ] An antenna uses external power to increase the gain of a wireless signal during transmission.
- [x] **An antenna shapes the RF energy as it is propagated into free space.** *(Correct)*

> **Explanation:** Antennas are passive devices; they do not amplify a transmitter’s signal with any circuitry or external power. Instead, they amplify or add gain to the signal by shaping the RF energy as it is propagated into free space.


#### Q100. Refer to the exhibit. A corporate network is using NTP to synchronize the time across devices. What can be determined from the displayed output?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_23_6.2021-03-04_084002.jpg)

- [ ] The time on Router03 may not be reliable because it is offset by more than 7 seconds to the time server.
- [ ] The interface on Router03 that connects to the time sever has the IPv4 address 209.165.200.225.
- [ ] Router03 time is synchronized to a stratum 2 time server.
- [x] **Router03 is a stratum 2 device that can provide NTP service to other devices in the network.** *(Correct)*

> **Explanation:** The show ntp status command displays that Router03 is now a stratum 2 device synchronized with the NTP server at 209.165.220.225 and can provide NTP service to other devices in the network. The clock offset is only 7.0883 milliseconds, not 7.0883 seconds.


#### Q101. Refer to the exhibit. R1 is configured for NAT as displayed. What is wrong with the configuration?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_24_7.2021-03-04_084054.jpg)

- [x] **NAT-POOL2 is not bound to ACL 1.** *(Correct)*
- [ ] Interface Fa0/0 should be identified as an outside NAT interface.
- [ ] The NAT pool is incorrect.
- [ ] Access-list 1 is misconfigured.

> **Explanation:** R1 has to have NAT-POOL2 bound to ACL 1. This is accomplished with the command R1(config)#ip nat inside source list 1 pool NAT-POOL2. This would enable the router to check for all interesting traffic and if it matches ACL 1 it would be translated by use of the addresses in NAT-POOL2.


#### Q102. Which type of OSPF link-state advertisement advertises redistributed routes in NSSAs?

- [x] **type 7** *(Correct)*
- [ ] type 5
- [ ] type 4
- [ ] type 6

> **Explanation:** OSPF uses six LSA types for IPv4 routing:

- [ ] Type 1, router LSA: Advertises the LSAs that originate within an area
- [ ] Type 2, network LSA: Advertises a multi-access network segment attached to a DR
- [ ] Type 3, summary LSA: Advertises network prefixes that originated from a different area
- [ ] Type 4, ASBR summary LSA: Advertises a summary LSA for a specific ASBR
- [ ] Type 5, AS external LSA: Advertises LSAs for routes that have been redistributed
- [ ] Type 7, NSSA external LSA: Advertises redistributed routes in NSSAs.


#### Q103. What command specifies a BGP neighbor that has an IP address of 5.5.5.5/24 and that is in AS 500?

- [x] **(config-router)# neighbor 5.5.5.5 remote-as 500** *(Correct)*
- [ ] (config-router)# network 5.0.0.0 0.0.0.255
- [ ] (config-router)# router bgp 500
- [ ] (config-router)# neighbor 500 remote-as 5.5.5.5


#### Q104. Which two statements are true about WRED? (Choose two.)

- [x] **WRED will use the average queue depth of an interface when determining if a packet should be dropped.** *(Correct)*
- [ ] WRED does not support ECN.
- [ ] WRED uses a tail drop system for its queue buffers.
- [x] **WRED uses the IP precedence or DSCP marking of a packet when determining if a packet should be dropped.** *(Correct)*
- [ ] WRED will drop packets marked AFx1 more aggressively than it will drop packets marked AFx3 from the queue.

> **Explanation:** Weighted random early detection (WRED) is a congestion avoidance mechanism. Different IP precedence and DSCP values each have RED profiles, which determine the probability of packet discard based on the average queue depth of an interface.


#### Q105. Refer to the exhibit. Which two networks contain feasible successors? (Choose two.)

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_25_11.2021-03-04_084446.jpg)

- [x] **192.168.71.0** *(Correct)*
- [ ] 192.168.51.0
- [x] **10.44.100.252** *(Correct)*
- [ ] 10.44.104.253
- [ ] 10.44.101.252

> **Explanation:** Feasible successors are installed in the EIGRP routing table when the successor becomes unavailable. Feasible successors are backup routes that are have a metric higher than that of successors.


#### Q106. Refer to the exhibit. A network administrator issues the show ip protocols command. Based on the exhibited output, what can be concluded?

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_26_12.2021-03-04_084712.jpg)

- [x] **The EIGRP K values are default values.** *(Correct)*
- [ ] R1 receives routes to the network 192.168.1.0/24 and 10.0.0.0/24.
- [ ] Up to 4 routes of different metric values to the same destination network will be included in the routing table.
- [ ] The no auto-summary command is not applied for the EIGRP operation.

> **Explanation:** The output indicates that the K values are in default (K1=1, K2=0, K3=1, K4=0, K5=0). The no auto-summary command is used since automatic summarization is not in effect. R1 is advertising the 192.168.1.0 and 10.0.0.0 networks, not receiving advertisements about them. Up to 4 equal metric paths to the same destination network will be included in the routing table since the metric variance parameter is set to 1.


#### Q107. Which three addresses could be used as the destination address for OSPFv3 messages? (Choose three.)

- [ ] 2001:db8:cafe::1
- [x] **FE80::1** *(Correct)*
- [x] **FF02::5** *(Correct)*
- [ ] FF02::1:2
- [ ] FF02::A
- [x] **FF02::6** *(Correct)*

> **Explanation:** OSPFv6 messages can be sent to either the OSPF router multicast FF02::5, the OSPF DR/BDR multicast FF02::6, or the link-local address.


#### Q108. What function is performed by the OSPF designated router?

- [ ] summarizing routes between areas
- [x] **dissemination of LSAs** *(Correct)*
- [ ] redistribution of external routes into OSPF
- [ ] maintaining the link-state database

> **Explanation:** OSPF designated routers are elected on multiaccess networks to disseminate LSAs to other OSPF routers. By having a single router disseminate LSAs, the exchanging of LSAs is more efficient.


#### Q109. What technology will allow containers in different physical servers to communicate?

- [ ] an underlay network
- [x] **an overlay network** *(Correct)*
- [ ] a vSwitch
- [ ] container bridging


#### Q110. Cisco has created a security framework to help protect networks from ever-evolving cybersecurity threats. What is the term given to a collector and aggregator of network telemetry data that uses advanced security analytics to automatically detect threats that infiltrate a network by both inside and outside intruders?

- [ ] Next-Generation Intrusion Prevention System (NGIPS)
- [ ] Firepower Management Center (FMC)
- [ ] Next-Generation Firewall (NGFW)
- [x] **Stealthwatch** *(Correct)*


#### Q111. Which Cisco security architectural framework helps design secure solutions for the various places in the network (PINs)?

- [ ] Cisco ENFV
- [ ] Cisco NGFW
- [x] **Cisco SAFE** *(Correct)*
- [ ] Cisco DNA

> **Explanation:** Cisco developed the Cisco SAFE security architecture to help design secure solutions for various places in the network (PINs) such as: the branch, campus, data center, edge, cloud, and WAN.


#### Q112. Which term is used to describe a mapping of one or more VLANs into a single STP tree using MST technology?

- [ ] domain
- [x] **instance** *(Correct)*
- [ ] container
- [ ] region


#### Q113. How do WLCs in a mobility group identify each other?

- [ ] by exchanging hello messages
- [x] **by maintaining a list of MAC addresses and the mobility group name** *(Correct)*
- [ ] by querying the group root WLC
- [ ] by sharing a database among WLCs


#### Q114. Refer to the exhibit. Considering the route map configuration for BGP, which statement describes the condition for a network prefix to match the route map TEST ?

![Exam 14 Q114 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_27_i351499v2n1_351499.jpg)

- [x] **The network prefix needs to match both ACL1 and ACL2 independently of the processing action.** *(Correct)*
- [ ] If the processing action is permit, the network prefix needs to match either ACL1 or ACL2.
- [ ] The network prefix needs to match either ACL1 or ACL2 independently of the processing action.
- [ ] If the processing action is deny, the network prefix needs to match both ACL1 and ACL2.


#### Q115. Multiple paths exist in the BGP table. Assuming the weights are the same, what will the next determining factor be?

- [ ] lowest origin type
- [x] **highest local preference** *(Correct)*
- [ ] locally originated
- [ ] lowest MED
- [ ] shortest AS_Path


#### Q116. What are three features of a GRE tunnel? (Choose three.)

- [ ] uses RSA signatures to authenticate peers
- [x] **creates nonsecure tunnels between remote sites** *(Correct)*
- [ ] supports hosts as GRE tunnel endpoints by installing Cisco VPN client software
- [x] **transports multiple Layer 3 protocols** *(Correct)*
- [x] **creates additional packet overhead** *(Correct)*
- [ ] provides encryption to keep VPN traffic confidential


#### Q117. Refer to the exhibit. Based on the command output shown, what is the status of the EtherChannel?

![Exam 14 Q117 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_28_2021-03-15_094939.jpg)

- [ ] The EtherChannel is dynamic and is using ports Fa0/10 and Fa0/11 as passive ports.
- [ ] The EtherChannel is partially functional as indicated by the P flags for the FastEthernet ports.
- [x] **The EtherChannel is in use and functional as indicated by the SU and P flags in the command output.** *(Correct)*
- [ ] The EtherChannel is down as evidenced by the protocol field being empty.

> **Explanation:** The command output shows the port channel as SU, which means Layer 2 and in use; and the FastEthernet 0/10 and 0/11 interfaces are bundled in port-channel as indicated by the P flag. Configuring the EtherChannel using the channel-group 1 mode on command will cause the Protocol field in the command output to be empty.


#### Q118. Which three options must match in order to establish an EtherChannel between two directly connected switches? (Choose three.)

- [ ] port numbers that are used for the EtherChannel
- [x] **VLAN memberships of the interfaces that are used for EtherChannel** *(Correct)*
- [ ] domain names on the switches
- [x] **speed of the interfaces that are used for EtherChannel** *(Correct)*
- [x] **duplex settings of the interfaces that are used for EtherChannel** *(Correct)*
- [ ] port security settings on the interfaces that used for EtherChannel

> **Explanation:** Speed and duplex settings must match for all interfaces in an EtherChannel. All interfaces in the EtherChannel must be in the same VLAN if the ports are not configured as trunks. Any ports may be used to establish an EtherChannel. Domain names and port security settings are not relevant to EtherChannel.


#### Q119. Refer to the exhibit. On the basis of the information presented, which two IP SLA related statements are true? (Choose two.)

![Exam 14 Q119 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_29_i289695v1n1_289695-2.png)

- [x] **IP SLA 99 will run forever unless explicitly disabled.** *(Correct)*
- [ ] IP SLA 99 is measuring jitter.
- [ ] IP SLA 99 is configured with the type dns target-addr 192.168.2.1 command.
- [ ] IP SLA 99 is sending echo requests from IP address 192.168.2.1.
- [ ] IP SLA 99 is scheduled to begin in 2 hours.
- [x] **IP SLA 99 is sending echo requests every 10 seconds.** *(Correct)*

> **Explanation:** From the output, the IP SLA is configured to perform icmp-echo, the target device is 192.168.2.1, and the icmp-echo requests are sent every 10 seconds. "Start Time already passed" indicates that the operation has started. The "Life" parameter indicates that the setting is "Forever".


#### Q120. Match the configuration management tool with the component terminology.

![Exam 14 Q120 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_30_answer-5-1618225870.2189-1.jpg)

- [ ] pillars and grains : SaltStack
- [ ] playbooks and plays : Ansible
- [ ] modules and manifests : Puppet
- [ ] cookbooks and recipes : Chef


#### Q121. Which three statements describe the characteristics of the Cisco hierarchical network design model? (Choose three.)

- [ ] The core layer is commonly implemented as a star topology.
- [x] **The distribution layer is responsible for route summarization and isolating failures from the core.** *(Correct)*
- [x] **The access layer provides a means of connecting end devices to the network** *(Correct)*
- [x] **Two goals of the core layer are high availability and maximizing throughput.** *(Correct)*
- [ ] Route summarization is not necessary at the core and distribution layers.
- [ ] The distribution layer distributes network traffic directly to end users.


#### Q122. A network administrator has configured a Cisco router with the ip flow-export destination 205.168.1.3 2055 command. What are two results of the issued command? (Choose two.)

- [ ] It sets the NetFlow cache for device 205.168.1.3 to 2055 megabytes.
- [x] **It sends the NetFlow data to the host 205.168.1.3.** *(Correct)*
- [x] **It uses UDP port 2055 to capture the traffic** *(Correct)*
- [ ] It uses TCP port 2055 to capture the traffic.
- [ ] It captures the traffic exiting towards the device 205.168.1.3.


#### Q123. An administrator is troubleshooting an 802.11i WLAN which consists of 5 APs and one WLC. The administrator is using a WCS to manage the APs and WLC. The administrator finds that though the WLC has been configured correctly, the Clean Air Zone of impact is not visible for the WLC. Which issue could be causing the problem?

- [x] **Some channels used by APs are heavily saturated.** *(Correct)*
- [ ] Firmware on the WLC is likely the cause.
- [ ] The wrong software version is on the WLC.
- [ ] The channel has an air quality value of 100.


#### Q124. A network administrator is designing the wireless network for a law office. The security policy requires that access to the wireless network must be authenticated with the credentials of employees. The administrator decides to use the WPA2 Enterprise authentication method. Which server is a requirement to deploy WPA2 Enterprise?

- [x] **RADIUS** *(Correct)*
- [ ] HTTPS
- [ ] TFTP
- [ ] IEEE 802.1x


#### Q125. Refer to the exhibit. A network administrator is configuring an EtherChannel link between two switches, SW1 and SW2. Which statement describes the effect after the commands are issued on SW1 and SW2?

![Exam 14 Q125 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_31_answer-2-1618225987.8678.jpg)

- [ ] The EtherChannel is established without negotiation
- [x] **The EtherChannel fails to establish.** *(Correct)*
- [ ] The EtherChannel is established after SW2 initiates the link request.
- [ ] The EtherChannel is established after SW1 initiates the link request.

> **Explanation:** The interfaces GigabitEthernet 0/1 and GigabitEthernet 0/2 are configured “on” for the EtherChannel link. This mode forces the interface to channel without PAgP or LACP. The EtherChannel will be established only if the other side is also set to “on”. However, the mode on SW2 side is set to PAgP desirable. Thus the EtherChannel link will not be established.


#### Q126. Refer to the exhibit. A network administrator issues the show bgp ipv4 unicast begin Network command to check the routes in the BGP table. What does the symbol ? at the end of a route indicate?

![Exam 14 Q126 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_32_answer-1-1618225941.2698.jpg)

- [ ] The route is learned through a static route.
- [ ] The route is originated from a connected network to the router.
- [x] **The route is redistributed into BGP.** *(Correct)*
- [ ] The route is the best route for the network prefix

> **Explanation:** The origin is a well-known mandatory BGP path attribute used in the BGP best-path algorithm. A value of i represents an IGP, e indicates EGP, and ? indicates a route that was redistributed into BGP.


#### Q127. Which component of the Cisco SD-Access Architecture provides policy-based network segmentation and mobility for wired and wireless hosts?

- [ ] network control platform
- [x] **overlay network** *(Correct)*
- [ ] underlay network
- [ ] DNA Center

> **Explanation:** The SD-Access fabric is the overlay network, and it provides policy-based network segmentation, host mobility for wired and wireless hosts, and enhanced security beyond the normal switching and routing capabilities of a traditional network.


#### Q128. Refer to the exhibit. Router R6 has sent a join message to router R4 requesting multicast traffic for users in the multicast group 224.1.1.1. How will the multicast traffic that is sent from the multicast server SRC through the R1-R3-R5 path be handled at router R6?

![Exam 14 Q128 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_33_i351147v6n1_351147-1618091234.0927.jpg)

- [ ] The multicast traffic will be forwarded to all users in the multicast group 224.1.1.1.
- [ ] The multicast traffic will be sent to switch SW1, which will drop the traffic.
- [x] **The multicast traffic will be dropped.** *(Correct)*
- [ ] The multicast traffic will be sent back to the rendezvous point (RP) through the R4-R2-R1 path.


#### Q129. An ABR in a multiarea OSPF network receives LSAs from its neighbor that identify the neighbor as an ASBR with learned external networks from the Internet. Which LSA type would the ABR send to other areas to identify the ASBR, so that internal traffic that is destined for the Internet will be sent through the ASBR?

- [ ] LSA type 1
- [ ] LSA type 2
- [ ] LSA type 3
- [x] **LSA type 4** *(Correct)*
- [ ] LSA type 5


#### Q130. A network engineer examining the operation of EIGRP on a router notices that one particular route is in an active state. What can the engineer determine about this route?

- [ ] Data packets to be sent to the specified network will be forwarded on this route.
- [ ] The Diffusing Update Algorithm has determined a successor and a feasible successor for this route.
- [ ] The EIGRP processes are still calculating the administrative distance for this route.
- [x] **EIGRP query messages are being sent to other routers requesting paths to this network.** *(Correct)*


#### Q131. Cisco has created a security framework to help protect networks from ever-evolving cybersecurity threats. What is the term given to a cloud delivered DNS service, constantly updated with threat information, that provides the first line of defense before an IP connection is established or a file is downloaded by blocking requests to malicious internet destinations?

- [ ] AnyConnect
- [ ] Email Security Appliance (ESA)
- [ ] Web Security Appliance (WSA)
- [x] **Umbrella** *(Correct)*


#### Q132. A network administrator is setting up the wireless network in a small office. The administrator wants to choose a wireless protocol standard that takes advantage of 5 GHz throughput but is also compatible with a few existing devices that operate at 2.4 GHz. Which wireless standard should the administrator deploy?

- [ ] 802.11ac
- [x] **802.11n** *(Correct)*
- [ ] 802.11a
- [ ] 802.11b
- [ ] 802.11g

> **Explanation:** 802.11n operates at both 2.4 GHz and 5 GHz and is backward compatible with 802.11b and 802.11g. 802.11b and 802.11g operate at 2.4 GHz only. 802.11a and 802.11ac operate at 5 GHz only.


#### Q133. Refer to the exhibit. Which routing protocol would likely be used to distribute routes between these routers?

![Exam 14 Q133 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_34_i278743v1n1_BGP3-1618088964.0818.jpg)

- [ ] RIP
- [ ] EIGRP
- [x] **BGP** *(Correct)*
- [ ] OSPF


#### Q134. Match the IGMP message type with its value field and description. (Not all options will apply).

![Exam 14 Q134 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_35_match-full-1618377337.6793-1.jpg)

- [ ] Type value 0x12 is used by receivers for backwards compatability with IGMPv1. – Version 1 membership report
- [ ] Type value 0x16 is used by receivers to join a multicast group. – Version 2 membership report (0x16)
- [ ] Type value 0x11 is used to leave a group message to the group of addresses the receiver requested to leave. – General membership query (0x11)
- [ ] Type value 0x17 is used by receivers to indicate they want to stop receiving any multicast traffic for the group joined. – Version 2 leave group (0x17)


#### Q135. What are three characteristics of a VLAN access port? (Choose three.)

- [x] **A switch port can become an access port through static or dynamic configuration.** *(Correct)*
- [ ] The VLAN that the access port is assigned to will be automatically deleted if it does not exist in the VLAN database of the switch.
- [ ] An access port should have the 802.1Q encapsulation associated with it.
- [x] **An access port is created with the switchport mode access command and then associated with a VLAN with the switchport access vlan command.** *(Correct)*
- [x] **An access port is associated with a single VLAN.** *(Correct)*
- [ ] An access port created with the switchport mode access command will send DTP frames by default.


#### Q136. Which function is the responsibility of the NFV element manager in the ETSI NFV architectural framework?

- [ ] collecting performance measurements and fault information
- [ ] providing life cycle management of all NFVI resources
- [x] **performing all FCAPS functions for VNFs** *(Correct)*
- [ ] creating end-to-end network services over multiple VNFs

> **Explanation:** Element managers (EMs), also known as element management systems (EMSs), are responsible for the functional management of VNFs; in other words, they perform fault, configuration, accounting, performance, and security (FCAPS) functions for VNFs. A single EM can manage one or multiple VNFs, and an EM can also be a VNF.


#### Q137. Refer to the exhibit. A network administrator is viewing the output from the command show ip nat translations. Which statement correctly describes the NAT translation that is occurring on router RT2?​

![Exam 14 Q137 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_36_show-ip-nat-translations-1618374959.0557-1.png)

- [ ] The traffic from a source IPv4 address of 192.0.2.88 is being translated by router RT2 to reach a destination IPv4 address of 192.168.254.253.
- [ ] The traffic from a source IPv4 public address that originates traffic on the internet would be able to reach private internal IPv4 addresses​.
- [ ] The traffic from a source IPv4 address of 192.168.2.20 is being translated by router RT2 to reach a destination IPv4 address of 192.0.2.254.
- [x] **The traffic from a source IPv4 address of 192.168.254.253 is being translated to 192.0.2.88 by means of static NAT.** *(Correct)*

> **Explanation:** Because no outside local or outside global address is referenced, the traffic from a source IPv4 address of 192.168.254.253 is being translated to 192.0.2.88 by using static NAT. In the output from the command show ip nat translations , the inside local IP address of 192.168.2.20 is being translated into an outside IP address of 192.0.2.254 so that the traffic can cross the public network. A public IPv4 device can connect to the private IPv4 device 192.168.254.253 by targeting the destination IPv4 address of 192.0.2.88.


#### Q138. Which QoS technology provides congestion avoidance by allowing TCP traffic to be throttled before buffers become full and tail drops occur?

- [ ] traffic policing
- [ ] best-effort
- [ ] first-in, first-out
- [x] **weighted random early detection** *(Correct)*

> **Explanation:** The weighted random early detection (WRED) algorithm provides congestion avoidance on network interfaces by allowing TCP traffic to be throttled before buffers are exhausted. This maximizes network use and TCP-based application performance while minimizing tail drop.


#### Q139. Which type of OSPF link-state advertisement advertises LSAs for routes that have been redistributed?

- [ ] type 3
- [ ] type 2
- [x] **type 5** *(Correct)*
- [ ] type 1

> **Explanation:** Type 5 LSA is External LSA which is generated by Autonomous System Boundary Router ( ASBR ). This LSA contains external route information which is redistributed in OSPF domain. Type 5 LSAs aren’t allowed in stub areas.


#### Q140. What role does Cisco Umbrella play in the Cisco SAFE framework?

- [ ] It provides malware analysis and protection for organizations across the full attack continuum.
- [ ] It detects, analyzes, and protects against both known and emerging threats for Cisco products.
- [ ] It performs file analysis to determine whether a file is malware or not.
- [x] **It provides the first line of defense against threats on the internet by blocking requests to malicious internet destinations.** *(Correct)*


#### Q141. When comparing two absolute power values, what can a wireless engineer conclude after calculating a result of 10 dB?

- [ ] The value of the two power levels is the same.
- [x] **The power level of interest is ten times the reference value.** *(Correct)*
- [ ] The power level of interest is half the reference value.
- [ ] The power level of interest is double the reference value.
- [ ] The power level of interest is one tenth of the reference value.


#### Q142. Cisco has created a security framework to help protect networks from ever-evolving cybersecurity threats. What is the term given to an elite team of security experts who track evolving threats across all parts of networks, cloud environments, and the web to provide a comprehensive understanding and solution for protection against these cyber threats?

- [ ] AnyConnect
- [x] **Talos** *(Correct)*
- [ ] Threat Grid
- [ ] Advanced Malware Protection (AMP)


#### Q143. A company uses APs to create multiple wireless networks. In one particular area users complain that there is no wireless connectivity. When the network engineer uses the WLC GUI to verify connectivity to the APs, one of the APs does not appear in the list. What should the engineer check first?

- [ ] RF conditions in the surrounding area
- [x] **AP connectivity to an access layer switch** *(Correct)*
- [ ] operation of client radios
- [ ] interference in the surrounding area


#### Q144. Cisco has created a security framework to help protect networks from ever-evolving cybersecurity threats. What is the term given to a tool that searches for potential network intrusion attacks by monitoring, analysis, and logging of network traffic and also provides advanced threat protection and remediation?

- [ ] Web Security Appliance (WSA)
- [ ] Next-Generation Firewall (NGFW)
- [ ] Email Security Appliance (ESA)
- [x] **Next-Generation Intrusion Prevention System (NGIPS)** *(Correct)*

> **Explanation:** Next-Generation Intrusion Prevention System (NGIPS): A system that passively monitors and analyzes network traffic for potential network intrusion attacks and logs the intrusion attack data for security analysis is known as an intrusion detection system (IDS). A system that provides IDSfunctions and also automatically blocks intrusion attacks is known as an intrusion prevention system (IPS).


#### Q145. Refer to the exhibit. A network administrator is configuring MST tuning on SW1. The objective is to change the priority value of the interface Gi1/0/5 so that the interface is preferred when determining the root ports. Which value could be used in the spanning-tree mst 0 port-priority command to achieve this objective?

![Exam 14 Q145 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_37_2021-07-01-21_34_54-Window-1625168110.9225.png)

- [x] **64** *(Correct)*
- [ ] 160
- [ ] 192
- [ ] 224


#### Q146. Which type of OSPF link-state advertisement is an AS external LSA?

- [x] **Type 5** *(Correct)*
- [ ] Type 6
- [ ] Type 4
- [ ] Type 3


#### Q147. A medium-sized company uses APs, WLCs, and laptops for employee workstations. An employee reports the inability to connect to the Internet. A technician verifies that other workstations can successfully connect to the Internet. What are two possible reasons for the problem? (Choose two.)

- [ ] A bad cable exists between the client and the WLC.
- [ ] The AP does not have power.
- [x] **The workstation is out of range.** *(Correct)*
- [x] **The wireless client is not configured for DHCP.** *(Correct)*
- [ ] A default gateway is improperly configured on the AP.

> **Explanation:** When troubleshooting a single wireless client, take into consideration all the things a client needs to join and use the network including the following: - The client must be within RF range of an AP and requests to authenticate. - The client authenticates. - The client requests and receives an IP address.


#### Q148. Refer to the exhibit. Spanning-tree port priorities are 128 for all interfaces. The network administrator enters the spanning-tree vlan 1 root primary command on S4. Which two port results are correct? (Choose two.)

![Exam 14 Q148 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_38_2022-03-30_162402.jpg)

- [ ] S4 Gi0/1 becomes a root port.
- [x] **S1 Gi0/1 becomes a root port.** *(Correct)*
- [ ] S2 Gi0/1 becomes a nondesignated port.
- [x] **S4 Gi0/2 becomes a designated port.** *(Correct)*
- [ ] S3 Gi0/1 becomes a nondesignated port.


#### Q149. Which service should be disabled on a router to prevent a malicious host from falsely responding to ARP requests with the intent to redirect the Ethernet frames?

- [ ] LLDP
- [ ] CDP
- [x] **proxy ARP** *(Correct)*
- [ ] reverse ARP

> **Explanation:** Proxy ARP is a technique used on a device on a network to answer ARP queries for a device on another network. This service should be disabled on a router and the correct default gateway address should be configured (manually or by DHCP) for the normal process of remote network access. CDP and LLDP are device discovery protocols. Reverse ARP is used to resolve IP addresses.


#### Q150. Match the DTP mode with its function. (Not all options are used.)

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_39_2024-10-08_141221.jpg)

| nonegotiate | requires manual configuration of trunking or nontrunking |
| --- | --- |
| dynamic desirable | actively attempts to convert the link to a trunk |
| trunk | permanent trunking mode |
| dynamic auto | passively waits for the neighbor to initiate trunking |

> **Explanation:** The dynamic auto mode makes the interface become a trunk interface if the neighboring interface is set to trunk or desirable mode. The dynamic desirable mode makes the interface actively attempt to convert the link to a trunk link. The trunk mode puts the interface into permanent trunking mode and negotiates to convert the neighboring link into a trunk link. The nonegotiate mode prevents the interface from generating DTP frames.


#### Q151. Which type of OSPF link-state advertisement is an ASBR summary LSA?

- [ ] type 6
- [ ] type 3
- [x] **type 4** *(Correct)*
- [ ] type 5


#### Q152. What are two reasons for creating an OSPF network with multiple areas? (Choose two.)

- [ ] to simplify configuration
- [ ] to ensure that an area is used to connect the network to the Internet
- [x] **to reduce SPF calculations** *(Correct)*
- [ ] to provide areas in the network for routers that are not running OSPF
- [x] **to reduce use of memory and processor resources** *(Correct)*

> **Explanation:** If a router is not running OSPF, it is not configurable with an OSPF area. OSPF areas have no direct relationship with the Internet. Routers that run OSPF can connect to the Internet, but multiple OSPF areas are not required for this purpose. OSPF areas help to decrease the demand for router memory and processing power by limiting OSPF protocol traffic, keeping link-state databases small, and requiring fewer SPF recalculations. Multiarea OSPF requires additional steps to configure and therefore does not simplify the configuration process.


#### Q153. What are three types of IP packets that require process switching and cannot be forwarded by CEF in a Cisco router? (Choose three.)

- [ ] packets that are marked as low priority for QoS purposes
- [x] **packets that require extra information that is not currently known** *(Correct)*
- [x] **packets that are too complex for the hardware to handle** *(Correct)*
- [ ] packets that are received on a routed port of a multilayer switch
- [ ] packets that are to be sent over a VLAN 802.10 trunk link
- [x] **packets that are sourced or destined to the router** *(Correct)*


#### Q154. Match the RESTful API method to CRUD function.

![Exam 14 Q154 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_40_2020-10-25_185415.jpg)


#### Q155. Which type of OSPF link-state advertisement advertises a summary LSA for a specific ASBR?

- [x] **type 4** *(Correct)*
- [ ] type 6
- [ ] type 3
- [ ] type 5


#### Q156. A student is studying in preparation for an interview for a job in programming and network automation. What is a characteristic of Puppet ?

- [ ] It is a free online tool that can check the format of programmed files to verify that they have valid syntax.
- [x] **It is a configuration management and automation tool with a downloadable Cisco module to support Cisco devices.** *(Correct)*
- [ ] It is a hosted web-based repository that uses version control for storing and sharing code.
- [ ] It is a markup programming language.


#### Q157. Cisco has created a security framework to help protect networks from ever-evolving cybersecurity threats. What is the term given to an all-in-one web gateway that uses real-time intelligence to prevent the latest malware websites from infiltrating the network?

- [x] **Web Security Appliance (WSA)** *(Correct)*
- [ ] Umbrella
- [ ] Next-Generation Intrusion Prevention System (NGIPS)
- [ ] Email Security Appliance (ESA)

> **Explanation:** The Cisco Web Security Appliance (WSA) is an all-in-one web gateway that includes a wide variety of protections that can block hidden malware from both suspicious and legitimate websites. It leverages real-time threat intelligence from Cisco Talos and Cisco AMP Threat Grid that allows it to stay one step ahead of the evolving threat landscape to prevent the latest exploits from infiltrating the network.


#### Q158. Match the Chef component to the description.

![Exam 14 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_41_2025-05-17_092924.jpg)


#### Q159. Refer to the exhibit. Assuming both routers have IPv6 routing enabled and router R1 is configured for OSPFv3 as shown, which set of configuration commands on R2 is required to allow an OSPFv3 adjacency to form between the two routers?

![Exam 14 Q159 Exhibit](ccnp_encor_v8_checkpoint_images/exam14_42_2022-03-30_213928.jpg)

R2(config)# router ospfv3 1 R2(config)# router-id 2.2.2.2 R2(config)# interface s0/0/0 R2(config-if)# ipv6 address fe80::2 link-local R2(config-if)# ipv6 address 2001:db8:0:cafe::2/64

R2(config)# router ospfv3 1 R2(config)# router-id 2.2.2.2 R2(config)# interface s0/0/0 R2(config-if)# ipv6 address fe80::1 link-local R2(config-if)# ipv6 address 2001:db8:0:cafe::2/64 R2(config-if)# ospfv3 1 ipv6 area 0

R2(config)# router ospfv3 1 R2(config)# router-id 2.2.2.2 R2(config)# interface s0/0/0 R2(config-if)# ipv6 address fe80::2 link-local R2(config-if)# ipv6 address 2001:db8:0:cafe::2/64 R2(config-if)# ospfv3 1 ipv6 area 20

R2(config)# router ospfv3 99 R2(config)# router-id 2.2.2.2 R2(config)# interface s0/0/0 R2(config-if)# ipv6 address fe80::2 link-local R2(config-if)# ospfv3 1 ipv6 area 0


#### Q160. Cisco has created a security framework to help protect networks from ever-evolving cybersecurity threats. What is the term given to a centralized management platform that aggregates and correlates threat events, contextual information, and network device performance data?

- [x] **Firepower Management Center (FMC)** *(Correct)*
- [ ] Next-Generation Firewall (NGFW)
- [ ] Next-Generation Intrusion Prevention System (NGIPS)
- [ ] Email Security Appliance (ESA)

> **Explanation:** The Cisco FMC is a centralized management platform that aggregates and correlates threat events, contextual information, and network device performance data. It can be used to monitor information that Firepower security devices are reporting to each other and examine the overall activity occurring in the network.


#### Q161. Which type of OSPF link-state advertisement is a summary LSA?

- [x] **type 3** *(Correct)*
- [ ] type 4
- [ ] type 2
- [ ] type 5

---

## Exam 15: CCNP ENCOR (350-401) Certification Practice Exam

*Source: [https://itexamanswers.net/ccnp-encor-v8-certification-practice-exam-answers.html](https://itexamanswers.net/ccnp-encor-v8-certification-practice-exam-answers.html)*

### CCNP ENCOR (350-401) Certification Practice Exam

- NTP servers at stratum 1 are directly connected to an authoritative time source.
- All NTP servers synchronize directly to a stratum 1 time source.
- NTP servers control the mean time between failures (MTBF) for key network devices.
- There can only be one NTP server on an enterprise network.
- NTP servers ensure an accurate time stamp on logging and debugging information.

> **Explanation:** Network Time Protocol (NTP) is used to synchronize the time across all devices on the network to make sure accurate timestamping on devices for managing, securing and troubleshooting. NTP networks use a hierarchical system of time sources. Each level in this hierarchical system is called a stratum. The stratum 1 devices are directly connected to the authoritative time sources.

#### Q2. The command ntp server 10.1.1.1 is issued on a router. What impact does this command have?

- [ ] identifies the server on which to store backup configurations
- [ ] determines which server to send system log files to
- [ ] ensures that all logging will have a time stamp associated with it
- [x] **synchronizes the system clock with the time source with IP address 10.1.1.1** *(Correct)*

> **Explanation:** The ntp server ip-address global configuration command configures the NTP server for IOS devices.


#### Q3. A network engineer has to decide between a Layer 2 Access Layer (STP-based) and a Layer 3 Access Layer (Routed access) campus design option. Which statement must be considered for a decision to be made?

- [ ] The STP based option does not require FHRP, whereas the Routed access option does.
- [x] **The Routed access option offers easier troubleshooting than the STP-based option.** *(Correct)*
- [ ] The STP based access option supports spanning VLANs across multiple access switches, whereas the Routed access option does not.
- [ ] The Routed access option is the best cost-effective solution.

> **Explanation:** The Routed access design has a number of advantages over the STP-based design:

No FHRP required – no need for FHRP protocols such as HSRP and VRRP. No STP required - since there are no L2 links to block, this design removes the need for STP. Easier troubleshooting - It offers common end-to-end troubleshooting tools (such as ping and traceroute). The Routed access is an excellent design for many environments, but it has the same limitation as the STP-based design, in which it does not support spanning VLANs across multiple access switches. Additionally, it might not be the most cost-effective solution because access layer switches with Layer 3 routing capability might cost more than Layer 2 switches do.


#### Q4. Which three functions are performed at the distribution layer of the hierarchical network model? (Choose three.)

- [x] **isolates network problems to prevent them from affecting the core layer** *(Correct)*
- [x] **provides a connection point for separate local networks** *(Correct)*
- [x] **forwards traffic that is destined for other networks** *(Correct)*
- [ ] allows end users to access the local network
- [ ] transports large amounts of data between different geographic sites
- [ ] forwards traffic to other hosts on the same logical network

> **Explanation:** The primary function of the distribution layer is to aggregate access layer switches in a given building or campus. The distribution layer provides a boundary between the Layer 2 domain of the access layer and the Layer 3 domain of the core. On the Layer 2 side, it creates a boundary for Spanning Tree Protocol (STP), limiting propagation of Layer 2 faults. On the Layer 3 side, it provides a logical point to summarize IP routing information when it enters the core Layer. The summarization reduces IP route tables for easier troubleshooting and reduces protocol overhead for faster recovery from failures.


#### Q5. Which SD-Access feature uses telemetry to enable proactive prediction of network-related and security-related risks.

- [ ] policy enforcement
- [x] **network assurance and analytics** *(Correct)*
- [ ] network virtualization
- [ ] network automation

> **Explanation:** Through the use of telemetry, the network assurance and analytics feature of SD-Access improves the performance of the network through proactive prediction of network-related and security-related risks.


#### Q6. Which function is provided by the Cisco SD-Access Architecture management layer?

- [ ] It delivers data packets to and from the network devices participating in SD-Access.
- [ ] It interconnects all of the network devices, forming a fabric of interconnected nodes.
- [x] **It presents all information to the user on a centralized dashboard.** *(Correct)*
- [ ] It provides all of the management subsystems for the management layer.

> **Explanation:** The management layer of the Cisco SD-Access Architecture abstracts all the complexities and dependencies of the other layers and provides the user with GUI tools and workflows to manage and operate the Cisco DNA network.


#### Q7. Which SD-WAN solution architecture component authenticates the vSmart controllers and SD-WAN routers and facilitates their ability to join the network?

- [ ] vManage Network Management System
- [ ] vAnalytics
- [x] **vBond orchestrator** *(Correct)*
- [ ] vSmart controller

> **Explanation:** The Cisco SD-WAN solution has four main components: The vManage Network Management System (NMS) is the single pane of glass for managing the SD-WAN solution. The vSmart controller acts as the brains of the solution. The SD-WAN routers serve vEdge and cEdge routers. The vBond orchestrator authenticates and orchestrates connectivity between SD-WAN routers and vSmart controllers.


#### Q8. What two factors are used to achieve end-to-end QoS in the DiffServ model? (Choose two.)

- [x] **DSCP** *(Correct)*
- [x] **PHB** *(Correct)*
- [ ] PCP
- [ ] DEI
- [ ] VLAN ID

> **Explanation:** IIn order to deliver end-to-end QoS, DiffServ architecture has two major components, packet marking using the IPv4 ToS byte and PHBs. The Differentiated Services (DS) field uses 6 bits to classify packets. DSCP uses the leftmost six bits from the ToS byte in the IPv4 header to specify class of service for each IP packet to form the DiffServ (DS) field. With 6 bits, DSCP has up to 64 DSCP values (0 to 63) that are assigned to various classes of traffic. These selective values are called per-hop behaviors (PHB) and determine how packets are treated at each hop along the path from the source to the destination.


#### Q9. What QoS category level is recommended as the best to be configured on a Cisco WLC for VoIP traffic?

- [ ] gold
- [ ] bronze
- [ ] silver
- [x] **platinum** *(Correct)*

> **Explanation:** VoIP traffic is extremely sensitive to delay, and the QoS category to be set for this type of traffic on a Cisco WLC is platinum.


#### Q10. What are the two main components of Cisco Express Forwarding (CEF)? (Choose two.)

- [x] **adjacency tables** *(Correct)*
- [ ] routing tables
- [ ] MAC-address tables
- [x] **forwarding information base (FIB)** *(Correct)*
- [ ] ARP tables

> **Explanation:** The forwarding information base (FIB) and adjacency tables are the main components of CEF. The FIB is similar to a routing table, but neither the routing table, nor the ARP table, nor the MAC-address table is part of CEF.


#### Q11. What is used to pre-populate the adjacency table on Cisco devices that use CEF to process packets? ​

- [x] **the ARP table** *(Correct)*
- [ ] the routing table
- [ ] the FIB
- [ ] the DSP

> **Explanation:** CEF uses the FIB and adjacency table to make fast forwarding decisions without control plane processing. The adjacency table is pre-populated by the ARP table and the FIB is pre-populated by the routing table.​


#### Q12. Which technology is part of the Cisco ENFV and provides centralized and consistent network policies across enterprise branch offices?

- [ ] Cisco ENCS
- [ ] Cisco UCS
- [x] **Cisco DNA center** *(Correct)*
- [ ] Cisco ISE

> **Explanation:** Cisco DNA Center is a main component of the Cisco NFV solution that provides centralized consistent policies across enterprise branch offices.


#### Q13. What is an I/O technology that allows multiple VNFs to share the same pNIC?

- [ ] PCI Passthrough
- [ ] Open vSwitch
- [x] **SR-IOV** *(Correct)*
- [ ] OVS-DPDK

> **Explanation:** SR-IOV is an enhancement to PCI passthrough that allows multiple VNFs to share the same pNIC.


#### Q14. Which two are functions of LISP? (Choose two.)

- [x] **It is an overlay tunneling technology.** *(Correct)*
- [ ] It performs load balancing of SD-WAN routers across vSmart controllers.
- [x] **It is an architecture created to address routing scalability problems.** *(Correct)*
- [ ] It provides a permanent control plane connection over a DTLS tunnel.
- [ ] It authenticates vSmart controllers and SD-WAN routers.

> **Explanation:** Locator/Identifier Separation Protocol (LISP) is used by Internet providers, data centers, branch networks, and campus networks to address routing scalability problems and provide an overlay tunneling technology. LIST separates IP addresses into endpoint identifiers (EID) and routing locators (RLOCs) so endpoints can roam from site to site with only the RLOC changing. An egress tunnel router (ETR), ingress tunnel router (ITR), proxy ETR, proxy ITR, or xTR, a device that is both an ETR and an ITR, are used to connect LISP and non-LISP sites in a variety of ways.


#### Q15. Match the VNF role with its description. (Not all options are used.)

![Exam 15 Q15 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_01_2021-02-20_005703.jpg)

- [ ] EMS : responsible for the functional management of the VNFs
- [ ] VIM : responsible for hardware resources and virtualized resources
- [ ] BSS : operates in tandem with OSS to improve overall customer experiance

> **Explanation:** Virtual Network Function (VNF) is a software version of a network function that runs on the hypervisor as a VM. Virtualized Infrastructure Manager (VIM) is responsible for controlling NFVI hardware resources and virtualized resources. Element Managers (EMs) are responsible for the functional management of the VMs. NFV orchestrator is responsible for creating, maintaining and tearing down VNF services. Business Support System (BSS) works in tandem with OSS (platform typically operated by service providers) to improve overall customer experience.


#### Q16. Which vitualization component allows communication between VMs within a virtual server?

- [ ] container engine
- [x] **vSwitch** *(Correct)*
- [ ] pNIC
- [ ] hypervisor

> **Explanation:** In a virtualized server the vSwitch is connected to external networks through physical NICs (pNICs) and to VMs through virtual NICs (vNICs).


#### Q17. A teacher is explaining the concept of virtual switch (vSwitch) to students in a classroom. What explanation accurately describe a vSwitch?

- [ ] A vSwitch is a software-based Layer 3 switch that operates like a physical switch.
- [ ] Multiple vSwitches can be created under a virtualized server, allowing network traffic to flow directly from one vSwitch to another within the same host.
- [ ] A vSwitch is a cluster of switches forming a virtual switching system (VSS).
- [x] **A vSwitch enables VMs to communicate with external physical networks through physical nework interface cards.** *(Correct)*

> **Explanation:** A virtual switch (vSwitch) is a software-based Layer 2 switch that operates like a physical Ethernet switch. A vSwitch enables VMs to communicate with each other within a virtualized server and with external physical networks through the physical network interface cards (pNICs.) Multiple vSwitches can be created under a virtualized server, but network traffic cannot flow directly from one vSwitch to another vSwitch within the same host, and the vSwitches cannot share the same pNIC.


#### Q18. What are two characteristics of virtual routing that are different from traditional routing? (Choose two.)

- [x] **VRF allows for overlapping IP address ranges.** *(Correct)*
- [ ] VRF requires the use of the BGP routing protocol.
- [ ] VRF requires creating subinterfaces if VRF is to be enabled.
- [x] **Each VRF instance has its own routing table.** *(Correct)*
- [ ] VRF takes advantages of Layer 2 technologies such as spanning tree.

> **Explanation:** Virtual routing and forwarding (VRF) is a Layer 3 technology used to create separate virtual routers on a physical router. Each VRF instance has associated router interface(s) or subinterface(s), routing table, and forwarding table. Overlapping and even duplicate IP addresses can be used when using VRF because VRF creates segmentation between the interfaces, IP addresses, and routing tables.


#### Q19. What is a key difference between a virtual machine and a virtualized container?

- [ ] A virtual machine starts much faster than a virtualized container does.
- [ ] A virtual machine uses physical memory to run and a virtualized container uses virtualized memory.
- [ ] A virtual machine requires a type 1 hypervisor and a virtualized container requires a type 2 hypervisor.
- [x] **A virtual machine contains its own OS and a virtualized container does not.** *(Correct)*

> **Explanation:** A virtual machine (VM) is a software emulation of a physical server with an operating system. A container is an isolated environment where containerized applications run. Containers all share the same OS while remaining isolated from each other. They all use virtualized memory managed by the hypervisor. Because a container does not have a guest OS, it relies on the host operating system to provide underlying services. It typically takes a few seconds to start.


#### Q20. A network engineer wants to increase the overall efficiency and cost-effectiveness of a server by maximizing the use of available resources through virtualization. The engineer is considering VMs or containers. What is the difference between these two types of virtualization?

- [x] **VMs take minutes to start, whereas containers take seconds to start.** *(Correct)*
- [ ] VMs do not include a guest OS, whereas containers do.
- [ ] VMs require a type 1 hypervisor directly on the system hardware, whereas containers require a type 2 hypervisor.
- [ ] VMs share the same operating system, whereas each container requires a dedicated operating system.

> **Explanation:** Each VM on a server has an dedicated OS and all containers on a server share the host OS while remaining isolated from each other. A VM contains a guest OS. Containers do not contain one, so they are lightweight (small in size). When a VM starts, the guest OS needs to load first, and once it is operational, the application in the VM can then start and run. This whole process may take minutes. When a container starts, it leverages the kernel of the host OS, which is already running, and it typically takes a few seconds to start.


#### Q21. Refer to the exhibit. A network administrator is verifying the bridge ID and the status of this switch in the STP election. Which statement is correct based on the command output?

![Exam 15 Q21 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_02_i216403v1n1_216403-1.jpg)

- [ ] The bridge priority of Switch_2 has been lowered to a predefined value to become the backup root bridge.
- [x] **The bridge priority of Switch_2 has been lowered to a predefined value to become the root bridge.** *(Correct)*
- [ ] The STP instance on Switch_2 is using the default STP priority and the election is based on Switch_2 MAC address.
- [ ] The STP instance on Switch_2 is failing due to no ports being blocked and all switches believing they are the root.

> **Explanation:** The priority value 24576 is a predefined value that is implemented by the command spanning-tree vlan 10 root primary . This command configures Switch_2 to become the root switch. A root switch will have all forwarding interfaces and no root ports.


#### Q22. Which three describe characteristics of a virtual machine? (Choose three.)

- [ ] it is an isolated environment for applications
- [x] **it includes a guest OS** *(Correct)*
- [ ] it shares the underlying resources of the host OS
- [ ] it leverages the kernel of the host OS for quick starts
- [x] **it is a virtualized physical server** *(Correct)*
- [x] **it requires a hypervisor** *(Correct)*

> **Explanation:** A virtual machine is a software emulation of a physical server including a CPU, memory, network interface, and operating system. The hypervisor is virtualization software that performs hardware abstraction. It allows multiple VMs to run concurrently in the virtual environment.


#### Q23. What is a characteristic of the PortFast feature?

- [ ] PortFast enables a Cisco Catalyst switch to move a port into blocking state when an attached workstation link comes up.
- [x] **A trunk port can be configured with PortFast if it connects to a hypervisor host.** *(Correct)*
- [ ] PortFast can only be used for STP host ports.
- [ ] PortFast prevents alternative ports from becoming designated ports.

> **Explanation:** One of the major benefits of the STP PortFast feature is that the access ports bypass the earlier 802.1D STP states (learning and listening) and forward traffic immediately. PortFast can be enabled on trunk links, but only with ports that are connecting to a single host, such as a server with only one NIC that is running a hypervisor with VMs on different VLANs.


#### Q24. Which three spanning tree protocols are industry standards? (Choose three.)

- [ ] PVST+
- [x] **MSTP** *(Correct)*
- [ ] Rapid PVST+
- [x] **STP** *(Correct)*
- [ ] MST
- [x] **RSTP** *(Correct)*

> **Explanation:** STP is the 802.1D standard. RSTP is the 802.1W standard. MSTP is the 802.1S standard. MST, PVST+, and Rapid PVST+ are Cisco proprietary.


#### Q25. Refer to the exhibit. A network administrator issues the show spanning-tree mst configuration command to verify the MST configuration. How many VLANs are assigned to IST?

![Exam 15 Q25 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_03_2021-01-06_213518.jpg)

- [ ] 4060
- [x] **4062** *(Correct)*
- [ ] 4064
- [ ] 4094

> **Explanation:** By default, all VLANs are assigned to IST before VLANs are assigned to other instances. In the configuration shown, IST contains all VLANs except for the 32 VLANs assigned to instances 1 and 2, which is 4062 VLANs.


#### Q26. Refer to the exhibit. A network administrator is verifying the MST configuration on the switch SW2 with the command:

![Exam 15 Q26 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_04_2021-01-06_212337.jpg)

```ios
SW2# show spanning-tree mst interface gigabitEthernet 1/0/1
```

Which three conclusions can be drawn based on the output? (Choose three.)

- [x] **The priority value of the gigbitEthernet 1/0/1 port is adjusted for the instance 2.** *(Correct)*
- [x] **The gigbitEthernet 1/0/1 port does not connect to another switch that is out of the region.** *(Correct)*
- [ ] The gigbitEthernet 1/0/1 port connects to the internet through a WAN connection.
- [x] **The cost value of the gigbitEthernet 1/0/1 port is adjusted for IST.** *(Correct)*
- [ ] SW2 does not support the BPDU guard feature.
- [ ] SW2 does not support the BPDU filter feature.

> **Explanation:** Based on the output, three conclusions can be drawn: The interface gigbitEthernet 1/0/1 port is not an Edge port. It is inside the region. The cost value on the interface gigbitEthernet 1/0/1 port is adjusted to 20 from 20000 for instance 0. The priority value on the interface gigbitEthernet 1/0/1 port is adjusted to 64 from 128 for instance 2.


#### Q27. What are two drawbacks to turning spanning tree off and having multiple paths through the Layer 2 switch network? (Choose two.)

- [ ] Port security shuts down all of the ports that have attached devices.
- [x] **Broadcast frames are transmitted indefinitely.** *(Correct)*
- [x] **The MAC address table becomes unstable.** *(Correct)*
- [ ] Port security becomes unstable.
- [ ] The switch acts like a hub.

> **Explanation:** Spanning tree should never be disabled. Without it, the MAC address table becomes unstable, broadcast storms can render network clients and the switches unusable, and multiple copies of unicast frames can be delivered to the end devices.


#### Q28. Network users complain that the network is running very slowly. Upon investigation, a network technician discovers 100% link utilization on all the network devices. Also, numerous syslog messages are being generated that note continuous MAC address relearning. What is the most likely cause of the problem?

- [ ] The routing protocol has been misconfigured and a routing loop is evident.
- [x] **A Layer 2 STP looping condition is present.** *(Correct)*
- [ ] The dynamic routing protocol has not yet converged the network.
- [ ] An incorrect encapsulation has been configured on one of the trunks that connect a Layer 2 device to a Layer 3 device within the affected segment.
- [ ] Keepalives are expected but do not arrive.

> **Explanation:** High CPU consumption and low free memory space are common symptoms of a Layer 2 forwarding loop. In Layer 2 forwarding loops, besides constantly consuming switch bandwidth, the CPU spikes as well. As the packet is received on a different interface, the switch must move the MAC address from one interface to the next. The network throughput is impacted drastically, users will probably notice a slow-down on their network applications, and the switches might crash because of an exhausted CPU and low memory resources.


#### Q29. Refer to the exhibit. SW1 is the root bridge and SW2 is the backup root bridge. An administrator wants to prevent SW4 and SW5 from ever becoming root bridges, but still allow SW2 to maintain connectivity to SW1 via SW3 if the link connecting SW1 to SW2 fails. On which two ports in this topology should the administrator configure root guard to accomplish this? (Choose two.)

![Exam 15 Q29 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_05_2021-01-06_212551.jpg)

- [ ] SW5 Gi0/3 port toward SW3
- [x] **SW2 Gi0/4 port toward SW4** *(Correct)*
- [x] **SW3 Gi0/5 port toward SW5** *(Correct)*
- [ ] SW4 Gi0/6 port toward SW5
- [ ] SW4 Gi0/2 port toward SW2

> **Explanation:** Root guard is an STP feature that is enabled on a port-by-port basis. It prevents a configured port from becoming a root port. Root guard prevents a downstream switch from becoming a root bridge in a topology. Root guard is placed on designated ports toward other switches that should never become root bridges. In order to prevent SW4 and SW5 from becoming root bridges, root guard has to be placed on SW2 Gi0/4 port toward SW4 and on SW3 Gi0/5 port toward SW5.


#### Q30. Refer to the exhibit. A network administrator has connected two switches together using EtherChannel technology. If STP is running, what will be the end result?

![Exam 15 Q30 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_06_i284069v1n1_284069-1.jpg)

- [ ] The resulting loop will create a broadcast storm.
- [ ] The switches will load balance and utilize both EtherChannels to forward packets.
- [ ] Both port channels will shutdown.
- [x] **STP will block one of the redundant links.** *(Correct)*

> **Explanation:** Cisco switches support two protocols for negotiating a channel between two switches: LACP and PAgP. PAgP is Cisco-proprietary. In the topology shown, the switches are connected to each other using redundant links. By default, STP is enabled on switch devices. STP will block redundant links to prevent loops.


#### Q31. A new switch is to be added to an existing network in a remote office. The network administrator does not want the technicians in the remote office to be able to add new VLANs to the switch, but the switch should receive VLAN updates from the VTP domain. Which two steps must be performed to configure VTP on the new switch to meet these conditions? (Choose two.)

- [ ] Enable VTP pruning.
- [ ] Configure all ports of both switches to access mode.
- [x] **Configure the existing VTP domain name on the new switch.** *(Correct)*
- [x] **Configure the new switch as a VTP client.** *(Correct)*
- [ ] Configure an IP address on the new switch.

> **Explanation:** Before the switch is put in the correct VTP domain and in client mode, the switch must be connected to any other switch in the VTP domain through a trunk in order to receive/transmit VTP information.


#### Q32. An OSPF router is forming an adjacency with a neighbor and sends the neighbor an OSPF DBD packet describing the contents of its link-state database. During which OSPF neighbor state does the router send the packet?

- [x] **exchange** *(Correct)*
- [ ] 2-Way
- [ ] attempt
- [ ] loading

> **Explanation:** In the exchange OSPF neighbor state, two routers exchange link states using DBD packets that summarize their link-state databases.


#### Q33. Which IPv6 address is used by OSPFv3 DR and BDR routers for sending link-state updates?

- [ ] FF02::2
- [x] **FF02::5** *(Correct)*
- [ ] FF02::6
- [ ] FF02::9

> **Explanation:** OSPFv3 DR/BDR routers send link-state updates and link acknowledgments to the AllSPFRouter IPv6 multicast address of FF02::5.


#### Q34. A network administrator is configuring the MST instance priority with the command spanning-tree mst 0 prioritypriority. Which two numbers can be used for the priority argument? (Choose two.)

- [ ] 2048
- [x] **4096** *(Correct)*
- [ ] 6144
- [x] **12288** *(Correct)*
- [ ] 18432

> **Explanation:** In MST operation, the instance priority is a value between 0 and 61,440, in increments of 4096.


#### Q35. A network administrator is configuring MST on switch SW1 with the commands:

```ios
SW1(config)# spanning-tree mode mst
SW1(config)# spanning-tree mst 12 root primary
```

What is the effect after the command is entered?

- [ ] The bridge priority on switch SW1 is set to 32768 for MST instance 12.
- [ ] The bridge priority on switch SW1 is set to 28672 for MST instance 12.
- [ ] The bridge priority on switch SW1 is set to 20480 for MST instance 12.
- [x] **The bridge priority on switch SW1 is set to 24576 for MST instance 12.** *(Correct)*

> **Explanation:** In MST configuration, an MST instance priority can be defined in one of two methods: spanning-tree mst instance-number priority priority , where the priority is a value between 0 and 61,440, in increments of 4096 spanning-tree mst instance-number root { primary | secondary }[ diameter diameter ], where the primary keyword sets the priority to 24,576, and the secondary keyword sets the priority to 28,672


#### Q36. Refer to the exhibit. A network administrator in autonomous system 65100 has set up a dual-homed BGP connection with an ISP. The administrator would like to ensure that all traffic from the ISP enters the autonomous system through the router R1. Which BGP attribute can the administrator configure on routers R1 and R2 to accomplish this?

![Exam 15 Q36 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_07_i351756v2n1_351756-1.jpg)

- [ ] next-hop
- [ ] weight
- [ ] aggregate
- [x] **multiple-exit discriminator** *(Correct)*
- [ ] local preference

> **Explanation:** The multiple-exit discriminator (MED) is a nontransitive BGP attribute for best-path determination. MED uses a 32-bit value (0 to 4,294,967,295) called a metric. The purpose of MED is to influence traffic flows inbound from a different AS. A lower MED is preferred over a higher MED.


#### Q37. A technician is configuring the channel on a wireless router to either 1, 6, or 11. What is the purpose of adjusting the channel?

- [x] **to avoid interference from nearby wireless devices** *(Correct)*
- [ ] to disable broadcasting of the SSID
- [ ] to enable different 802.11 standards
- [ ] to provide stronger security modes

> **Explanation:** Channels 1, 6, and 11 are selected because they are 5 channels apart. thus minimizing the interference with adjacent channels. A channel frequency can interfere with channels on either side of the main frequency. All wireless devices need to be used on nonadjacent channels.


#### Q38. Refer to the exhibit. The network administrator configures both switches as displayed. However, host C is unable to ping host D and host E is unable to ping host F. What action should the administrator take to enable this communication?

![Exam 15 Q38 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_08_2021-01-06_213649.jpg)

- [x] **Configure either trunk port in the dynamic desirable mode.** *(Correct)*
- [ ] Add the switchport nonegotiate command to the configuration of SW2.
- [ ] Remove the native VLAN from the trunk.
- [ ] Associate hosts A and B with VLAN 10 instead of VLAN 1.
- [ ] Include a router in the topology.

> **Explanation:** If one trunk port is in auto DTP negotiation mode, a trunk will be formed if the adjacent switch port is placed in trunk or dynamic desirable mode.


#### Q39. What is a function of IGMP snooping?

- [ ] updating static MAC entries on ports that should receive multicast traffic from certain sources or groups
- [x] **learning and maintaining multicast group memberships** *(Correct)*
- [ ] restricting multicast packets for IP multicast groups that have downstream receivers
- [ ] updating receiver applications to filter out unwanted traffic

> **Explanation:** IGMP snooping reduces multicast flooding on a LAN segment by learning and maintaining multicast group memberships at the Layer 2 level.


#### Q40. Which OSPF packet type contains a summary of the link state database and is sent by an OSPF router as it forms an adjacency with a neighboring OSPF router?

- [ ] hello
- [ ] link-state ack
- [ ] link-state update
- [x] **database description** *(Correct)*

> **Explanation:** After hello packets are exchanged, an OSPF router sends a database description packet summarizing its link-state database to its neighbors.


#### Q41. An administrator is configuring a pre-shared key for a WLAN environment. The administrator wants to protect the WLAN against any man-in-the-middle attacks occurring during the four-way handshake between the client and the AP. Which WPA3-Personal method will provide the best security?

- [ ] Diffie-Hellman method
- [ ] not authenticating against a server
- [ ] RSA key
- [x] **SAE method** *(Correct)*

> **Explanation:** WPA3-Personal uses the Simultaneous Authentication of Equals (SAE) method to strengthen the key exchange between the clients and AP.


#### Q42. Which OSPF network type includes the DR/BDR field in OSPF Hello packets and uses a 10 seconds hello and 40 seconds dead interval timer?

- [ ] point-to-point
- [ ] point-to-multipoint
- [x] **broadcast** *(Correct)*
- [ ] nonbroadcast

> **Explanation:** The broadcast network type is the default for OSPF Ethernet links and includes the DR/BDR field in hellp packets and uses a 10 seconds hello and 40 seconds dead interval.


#### Q43. What are two advantages of using multiple OSPF areas? (Choose two.)

- [ ] They allow for unequal cost load balancing.
- [x] **The link-state database is a more manageable size.** *(Correct)*
- [x] **They permit configuration of route summarization.** *(Correct)*
- [ ] DR/BDR elections are not required.
- [ ] All areas share an identical link-state database.

> **Explanation:** There are several key advantages to using multiarea vs single area OSPF: Shortest path first (SPF) tree calculations are contained within an area when a link flaps. The LSDB is more manageable. Summarization of route information can occur.


#### Q44. Which LSA type is sent by an OSPF DR to advertise attached multiaccess network segments?

- [x] **type 2** *(Correct)*
- [ ] type 3
- [ ] type 4
- [ ] type 5

> **Explanation:** An OSPF DR advertises attached multiaccess network segments with the type 2 network LSA.


#### Q45. What are two characteristics of OSPF type 3 LSAs? (Choose two.)

- [ ] They are originated by DRs and BDRs.
- [x] **They are originated by ABRs.** *(Correct)*
- [ ] They advertise specific networks that are external to the OSPF process
- [x] **They advertise network prefixes from other areas.** *(Correct)*
- [ ] They are contained within the originating area.

> **Explanation:** Type 3 LSAs are originated by ABRs to advertise networks learned from other areas.


#### Q46. A company is deploying a wireless network using lightweight APs. What is an advantage of Layer 2 roaming compared with Layer 3 roaming when wireless clients roam around the campus?

- [x] **The process of Layer 2 roaming is faster.** *(Correct)*
- [ ] A wireless client can keep the same IP address.
- [ ] The roaming does not involve a WLC.
- [ ] DHCP service is not required.

> **Explanation:** Both Layer 2 and Layer 3 roams are intercontroller roaming. In intercontroller roaming, a client roams from one AP to another AP that is bound to a different WLC. If both APs are configured with the same VLAN and IP address subnet, the client has made a Layer 2 intercontroller roam and it stays on the same VLAN and subnet. The process of Layer 2 roaming is faster than Layer 3 roaming (usually less than 20 ms). Both Layer 2 roaming and Layer 3 roaming allow the client to keep the same IP address.


#### Q47. How is ERSPAN used for troubleshooting?

- [ ] to capture network traffic on a remote switch and send a copy of it to the local switch through Layer 2 toward a local port attached to a traffic analyzer
- [ ] to capture network traffic on a switch port and send it to a VLAN
- [x] **to capture network traffic on a remote device and send it to the local system through Layer 3 toward a local port attached to a traffic analyzer** *(Correct)*
- [ ] to capture local network traffic on a switch and send a copy of it to a local port attached to a traffic analyzer

> **Explanation:** Catalyst switches provide the Switched Port Analyzer (SPAN), which makes it possible to capture packets by using the following techniques:

- [ ] Local Switched Port Analyzer. Local network traffic is captured on a switch and a copy of it is sent to a local port attached to a traffic analyzer.
- [ ] Remote Switched Port Analyzer (RSPAN). Network traffic is captured on a remote switch and a copy of it is sent to the local switch through Layer 2 (switching) toward a local port attached to a traffic analyzer.
- [ ] Encapsulated Remote Switched Port Analyzer (ERSPAN). Network traffic is captured on a remote device and it is sent to the local system through Layer 3 (routing) toward a local port attached to a traffic analyzer.


#### Q48. Refer to the exhibit. Which zone-member security command keyword will complete the ZBFW configuration when applied to the GigabitEthernet 0/2 interface?

![Exam 15 Q48 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_09_i351398v2n1_351398.jpg)

- [ ] POLICY-SELF-TO-OUTSIDE
- [ ] CLASS-SELF-TO-OUTSIDE-INSPECT
- [ ] ACL-ICMP
- [x] **OUTSIDE** *(Correct)*

> **Explanation:** To complete the ZBFW configuration the zone-member security OUTSIDE command must be issued to GigabitEthernet 0/2.


#### Q49. What is a limitation of PACLs?

- [x] **They do not support outbound filtering.** *(Correct)*
- [ ] They support only extended ACLs.
- [ ] They can filter only Layer 2 traffic.
- [ ] They support only numbered ACLs.

> **Explanation:** PACLs have some limitations and restrictions. PACLs do not support filtering of outbound traffic on an interface, and they do not support ACLs to filter IPv6 traffic.


#### Q50. Match the Cisco SAFE security concepts with the description. (Not all options are used.)

![Exam 15 Q50 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_10_2021-02-20_010742.jpg)

| threat defense | enables assessment of the nature and the potential risk of suspicious activity |
| --- | --- |
| secure services | includes technologies such as access control, VPNs, and encryption |
| segmentation | establishes boundaries for both data and user |


#### Q51. An organization is deploying a network access security policy for end point devices to access the campus network. The IT department has configured multiple network access control mechanisms, such as 802.1x, WebAuth, and MAB. WebAuth and MAB are configured as fallbacks to 802.1x. What is the authentication process when an employee brings a laptop and connects to a switch on the network?

- [ ] The switch will initiate authentication by WebAuth protocol. If it fails, the switch will try 802.1x next, then MAB.
- [ ] The switch will initiate authentication by 802.1x protocol. If it fails, the switch will try WebAuth next, then MAB.
- [x] **The switch will initiate authentication by 802.1x protocol. If it fails, the switch will try MAB next, then WebAuth.** *(Correct)*
- [ ] The switch will initiate authentication by MAB protocol. If it fails, the switch will try 802.1x next, then WebAuth.

> **Explanation:** When an organization deploys network access control, MAB and WebAuth can be used as a fallback authentication mechanism for 802.1x. If both MAB and WebAuth are configured as fallbacks for 802.1x, when 802.1x times out, a switch first attempts to authenticate through MAB, and if it fails, the switch attempts to authenticate with WebAuth.


#### Q52. Refer to the exhibit. BGP sessions are established between all routers. RTC receives route updates for network 209.165.200.224/27 from autonomous system 300 with the weight attribute set to 3000. RTB also learns about network 209.165.200.224/27 from autonomous system 200 with a weight of 2000. Which router will be used by RTA as a next hop to reach this network?

![Exam 15 Q52 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_11_2021-01-06_213747.jpg)

- [ ] RTC because of the T1 link
- [ ] RTB because of the slow 64 kbps link
- [x] **RTB because of the shortest AS_Path** *(Correct)*
- [ ] RTC because of the highest weight
- [ ] RTC because of the longest AS_Path
- [ ] RTB because of the lowest weight

> **Explanation:** The BGP best-path algorithm uses attributes for the best-path selection. The top 5 attributes, ranked in order of consideration, are the following: 1. Weight. 2. Local preference. 3. Local originated (network statement, redistribution, or aggregation). 4. AIGP. 5. Shortest AS_Path.

BGP weight is a Cisco-defined attribute and is a 16-bit value assigned locally on the router; it is not advertised to other routers. Thus, the weight attributes as specified in RTD and RTE have no effect in RTA for determining the best outbound path. Assuming that the attributes in ranks 2 to 4 are not specified, the shortest AS_Path attribute is used to choose the outbound path when two paths are available.


#### Q53. A company plans to deploy the Postman application as a tool to manage network devices. Which two security related best practices should be considered? (Choose two.)

- [ ] An SSH connection should be used to connect to the Postman application.
- [x] **User accesses must be authenticated to make API calls.** *(Correct)*
- [x] **A dedicated instance for development should be used to ensure that device configurations are valid.** *(Correct)*
- [ ] AAA service should be deployed for user authorization.
- [ ] ACLs should be used to verify and filter different types of RUSTFul API calls.

> **Explanation:** RESTful APIs are software interfaces into an application or a controller. For security considerations, access to APIs should require authentication such that an API is considered just like any other device to which a user needs to authenticate to gain access to utilize the APIs. A developer who is authenticated has access to making changes using the API, changes that can affect that application. It is best practice to use a dedicated development instance of the application to test change codes to avoid accidental impact to a production environment.


#### Q54. Which tool can be used to identify wireless RF signal strength and interference?

- [ ] WLAN controller
- [ ] packet analyzer
- [ ] packet sniffer
- [x] **spectrum analyzer** *(Correct)*

> **Explanation:** Spectrum analyzers are designed to detect and measure RF energy that is present in those frequency ranges at 2.4 GHz and 5 GHz. A spectrum analyzer takes RF radio information, whether it is from wireless access points or other equipment using the free ISM band, and puts it into a visible display format.


#### Q55. When JSON data format is being used, what characters are used to hold objects?

- [x] **double braces { }** *(Correct)*
- [ ] double brackets [ ]
- [ ] double quotations " "
- [ ] double colons : :

> **Explanation:** A JavaScript Object Notation (JSON) object is a key-value data format that is typically rendered in curly braces { }.


#### Q56. What is a characteristic of PIM dense mode?

- [ ] It relies on a unicast routing protocol to perform Reverse Path Check.
- [x] **It is not recommended for production environments.** *(Correct)*
- [ ] Prunes are sent out on all RPF interfaces.
- [ ] Prunes are not sent out of non-RPF interfaces.

> **Explanation:** Because Pim dense mode uses more bandwidth during its periodic flood and prune behavior, it is not recommended for production environments.


#### Q57. Which automation tool is agentless and uses playbooks to deploy configuration changes or retrieve information from hosts within a network?

- [x] **Ansible** *(Correct)*
- [ ] Puppet
- [ ] SaltStack
- [ ] Chef

> **Explanation:** Ansible is an agentless automation tool that uses playbooks to deploy configuration changes or retrieve information from hosts. The Ansible playbook is a structured set of instructions used to enforce configuration and deployment steps or to retrieve information from hosts.


#### Q58. A network administrator is configuring the MST instance priority with the command spanning-tree mst 0 priority priority . Which two numbers can be used for the priority argument? (Choose two.)

- [ ] 2048
- [x] **4096** *(Correct)*
- [ ] 6144
- [x] **12288** *(Correct)*
- [ ] 18432

> **Explanation:** In MST operation, the instance priority is a value between 0 and 61,440, in increments of 4096.


#### Q59. What is a requirement to configure a trunking EtherChannel between two switches?

- [ ] The participating interfaces must be on the same module on a switch.
- [x] **The allowed range of VLANs must be the same on both switches.** *(Correct)*
- [ ] The participating interfaces must be assigned the same VLAN number on both switches.
- [ ] The participating interfaces must be physically contiguous on a switch.

> **Explanation:** To enable a trunking EtherChannel successfully, the range of VLANs allowed on all the interfaces must match; otherwise, the EtherChannel cannot be formed. The interfaces involved in an EtherChannel do not have to be physically contiguous, or on the same module. Because the EtherChannel is a trunking one, participating interfaces are configured as trunk mode, not access mode.


#### Q60. Which three packet types are exchanged between EIGRP neighbors? (Choose three.)

- [ ] LSU
- [ ] database descriptor
- [ ] link-state ACK
- [x] **hello** *(Correct)*
- [x] **query** *(Correct)*
- [x] **request** *(Correct)*

> **Explanation:** There are five EIGRP packet types exchanged between EIGRP routers: Hello Request Update Query Reply


#### Q61. Refer to the exhibit. Which two statements describe the results of entering these commands? (Choose two.)

![Exam 15 Q61 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_12_2021-01-06_213847.jpg)

- [x] **R1 will send system messages of levels 0 (emergencies) to level 4 (warnings) to a server.** *(Correct)*
- [x] **The syslog server has the IPv4 address 192.168.10.10.** *(Correct)*
- [ ] R1 will not send critical system messages to the server until the command debug all is entered.
- [ ] R1 will reset all the warnings to clear the log.
- [ ] R1 will output the system messages to the local RAM.

> **Explanation:** System messages of levels 0 (emergencies) through 4 (warnings) are sent to the syslog server at 192.168.10.10.


#### Q62. Refer to the exhibit. The total number of packet flows is not consistent with what is expected by the network administrator. The results show only half of the flows that are typically captured for the interface. Pings between the router and the collector are successful. What is the reason for the unexpected results?

![Exam 15 Q62 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_13_2021-01-06_213937.jpg)

- [ ] Interface Fa0/0 is not configured as the source of the packets sent to the collector.
- [ ] The interface is shutdown.
- [ ] The Netflow collector IP address and UDP port number are not configured on the router.
- [x] **The router is not configured to monitor outgoing packets on the interface.** *(Correct)*

> **Explanation:** NetFlow flows are unidirectional. One user connection exists as two flows. The flow in each direction must be captured. This is done by using both the ip flow ingress and ip flow egress command on the interface.


#### Q63. Refer to the exhibit. Based on the output generated by the show monitor session 1 command, how will SPAN operate on the switch?

![Exam 15 Q63 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_14_2021-01-06_214010.jpg)

- [ ] All traffic transmitted from VLAN 10 or received on VLAN 20 is forwarded to FastEthernet 0/1.
- [ ] Native VLAN traffic received on VLAN 10 or transmitted from VLAN 20 is forwarded to FastEthernet 0/1.
- [ ] Native VLAN traffic transmitted from VLAN 10 or received on VLAN 20 is forwarded to FastEthernet 0/1.
- [x] **All traffic received on VLAN 10 or transmitted from VLAN 20 is forwarded to FastEthernet 0/1.** *(Correct)*

> **Explanation:** The show monitor session command is used to verify how SPAN is configured (what ports are involved in the traffic mirroring).


#### Q64. Which two statements describe items to be considered in configuring NetFlow? (Choose two.)

- [x] **NetFlow consumes additional memory.** *(Correct)*
- [ ] Netflow requires UDP port 514 for notification messages.
- [ ] NetFlow can only be used if all devices on the network support it.
- [ ] Netflow requires both management and agent software.
- [x] **Netflow can only be used in a unidirectional flow.** *(Correct)*

> **Explanation:** NetFlow consumes additional memory to accommodate the data stored in cache. The collector must have adequate RAM and hard disk space to support NetFlow. Two individual flows exist for each user connection. All devices are not required to support NetFlow. Data can be collected from devices that do support it.


#### Q65. Which three statements describe SPAN and RSPAN? (Choose three.)

- [ ] SPAN can send a copy of traffic to a port on another switch.
- [x] **SPAN can be configured to send a copy of traffic to a destination port on the same switch.** *(Correct)*
- [ ] RSPAN is required to copy traffic on a source VLAN to a destination port on the same switch.
- [x] **RSPAN can be used to forward traffic to reach an IPS that is analyzing traffic for malicious behavior.** *(Correct)*
- [ ] RSPAN is required for syslog and SNMP implementation.
- [x] **SPAN can copy traffic on a source port or source VLAN to a destination port on the same switch.** *(Correct)*

> **Explanation:** The Switched Port Analyzer (SPAN) feature on Cisco switches is a type of port mirroring that sends copies of the frame entering a source port (or VLAN), out another port on the same switch. Typically the destination port is attached with a packet sniffer or IPS device. Remote SPAN (RSPAN) allows source and destination ports to be in different switches.


#### Q66. Refer to the exhibit. A network administrator is configuring BGP on the router RT1. Which command set will allow RT1 to establish a neighbor relationship with RT2?

![Exam 15 Q66 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_15_i351683v2n1_351683.jpg)

RT1(config)# router bgp 65100 RT1(config-router)# network 128.107.0.0 mask 255.255.0.0 RT1(config-router)# neighbor 10.1.1.1 remote-as 65200

RT1(config)# router bgp 65100 RT1(config-router)# network 128.107.0.0 mask 255.255.0.0 RT1(config-router)# neighbor 192.168.2.2 remote-as 65200

RT1(config)# router bgp 65100 RT1(config-router)# network 128.107.0.0 mask 255.255.0.0 RT1(config-router)# neighbor 10.1.1.2 remote-as 65200

RT1(config)# router bgp 65200 RT1(config-router)# network 64.104.0.0 mask 255.255.0.0 RT1(config-router)# neighbor 10.1.1.2 remote-as 65100

> **Explanation:** The basic BGP configuration steps include the following: Initialize the BGP routing process with the global command router bgp as-number . Identify the IP address and autonomous system number associated with a BGP neighbor by the BGP router configuration command neighbor ip-address remote-as as-number . Identify the specific network prefixes to be installed into the BGP table with the network statements.


#### Q67. A large shopping mall is planning to deploy a wireless network for customers. The network will use a lightweight AP topology. The network designers are considering the roaming by wireless clients. Which statement describes a difference between Layer 2 roaming and Layer 3 roaming?

- [x] **Layer 2 roaming occurs between two APs configured with the same VLAN and IP subnet, whereas Layer 3 roaming occurs between two APs configured with different VLANs and IP subnets.** *(Correct)*
- [ ] Layer 2 roaming does not require the client to contact a DHCP server, whereas Layer 3 roaming requires the client to contact a DHCP server.
- [ ] Layer 2 roaming does not require communicating to a WLC through CAPWAP, whereas Layer 3 roaming does.
- [ ] Layer 2 roaming occurs between two APs that are bound to the same WLC, whereas Layer 3 roaming occurs between two APs that are bound to different WLCs.

> **Explanation:** Both Layer 2 and Layer 3 roams are intercontroller roaming. In intercontroller roaming, a client roams from one AP to another AP that is bound to a different WLC. An AP communicates to the bounding WLC through a CAPWAP tunnel. If the two APs involved in an intercontroller roaming are configured with the same VLAN and IP subnet, Layer 2 roaming occurs. If they are configured with different VLANs and IP subnets, a Layer 3 roaming occurs.


#### Q68. Which two types of probes can be configured to monitor traffic by IP SLA within a network environment? (Choose two.)

- [x] **voice quality scores** *(Correct)*
- [ ] website upload time
- [ ] SNMP traps
- [x] **packet loss** *(Correct)*
- [ ] syslog messages

> **Explanation:** IP SLA is a tool that allows for the continuous monitoring of various aspects of the network. Different types of probes can be configured to monitor traffic within a network environment:

Delay Jitter (directional) Packet loss (directional) Packet sequencing (packet ordering) Path (per hop) Connectivity (directional) Server or website download time Voice quality scores


#### Q69. What is the function of the Diffie-Hellman algorithm within the IPsec framework?

- [ ] provides strong data encryption
- [ ] guarantees message integrity
- [x] **allows peers to exchange shared keys** *(Correct)*
- [ ] provides authentication

> **Explanation:** The IPsec framework uses various protocols and algorithms to provide data confidentiality, data integrity, authentication, and secure key exchange. DH (Diffie-Hellman) is an algorithm used for key exchange. DH is a public key exchange method that allows two IPsec peers to establish a shared secret key over an insecure channel.


#### Q70. Refer to the exhibit. Which IP address would be configured on the tunnel interface of the destination router?

![Exam 15 Q70 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_16_2021-01-06_214116.jpg)

- [ ] 209.165.200.226
- [ ] 172.16.1.1
- [x] **172.16.1.2** *(Correct)*
- [ ] 209.165.200.225

> **Explanation:** The IP address that is assigned to the tunnel interface on the local router is 172.16.1.1 with a prefix mask of /30. The only other address, 172.16.1.2, would be the destination tunnel interface IP address. Although 209.165.200.226 is listed as a destination address in the output, this is the address of the physical interface at the destination, not the tunnel interface.


#### Q71. What is the purpose of the generic routing encapsulation tunneling protocol?

- [ ] to provide fixed flow-control mechanisms with IP tunneling between remote sites
- [ ] to support basic unencrypted IP tunneling using multivendor routers between remote sites
- [x] **to manage the transportation of IP multicast and multiprotocol traffic between remote sites** *(Correct)*
- [ ] to provide packet level encryption of IP traffic between remote sites

> **Explanation:** The GRE tunneling protocol is Cisco proprietary and does not include any flow-control mechanisms by default. GRE does not support encryption and is used to manage the transportation of IP multicast and multiprotocol traffic.


#### Q72. Which three services are critical functions of the IPsec service? (Choose three.)

- [ ] accounting
- [x] **data integrity** *(Correct)*
- [ ] speed
- [x] **authentication** *(Correct)*
- [ ] authorization
- [x] **confidentiality** *(Correct)*

> **Explanation:** The acronym CIA provides three critical functions of the IPsec service: confidentiality, integrity, and authentication. Speed, accounting, and authorization are possible factors within the IPsec service but are not critical.


#### Q73. Which three functions are provided by the syslog logging service? (Choose three.)

- [x] **gathering logging information** *(Correct)*
- [ ] authenticating and encrypting data sent over the network
- [ ] retaining captured messages on the router when a router is rebooted
- [x] **specifying where captured information is stored** *(Correct)*
- [x] **distinguishing between information to be captured and information to be ignored** *(Correct)*
- [ ] setting the size of the logging buffer

> **Explanation:** Syslog operations include gathering information, selecting which type of information to capture, and directing the captured information to a storage location. The logging service stores messages in a logging buffer that is time-limited, and cannot retain the information when a router is rebooted. Syslog does not authenticate or encrypt messages.


#### Q74. What are two operational characteristics of the ZBFW default zone? (Choose two.)

- [ ] By default, interfaces in this zone are permitted to communicate with interfaces of other security zones.
- [x] **It includes interfaces that are not members of other security zones.** *(Correct)*
- [x] **It is a system-built zone.** *(Correct)*
- [ ] It includes all IP addresses on a router.
- [ ] All traffic to and from this zone is permitted by default.

> **Explanation:** The default zone is a system-level zone. If an interface is not configured as part of another security zone, it is placed in the default zone automatically.


#### Q75. Which password type uses a Cisco proprietary Vigenere cypher encryption algorithm and is considered easy to crack?

- [ ] type 5
- [x] **type 7** *(Correct)*
- [ ] type 8
- [ ] type 9

> **Explanation:** Type 7 passwords are considered insecure. They are encrypted with a weak Vigenere cypher that is easily deciphered in seconds.


#### Q76. Which threat protection capability is provided by Cisco ESA?

- [ ] web filtering
- [ ] cloud access security
- [x] **spam protection** *(Correct)*
- [ ] Layer 4 traffic monitoring

> **Explanation:** Email is a top attack vector for security breaches. Cisco ESA includes many threat protection capabilities for email such as spam protection, forged email detection, and Cisco advanced phishing protection.


#### Q77. Which industry standard provides for port-based network access control?

- [ ] 802.1Q
- [ ] RADIUS
- [ ] LISP
- [x] **802.1x** *(Correct)*

> **Explanation:** 802.1x is an industry standard for providing port-based network access control. It provides a mechanism to authenticate devices onto local-area networks and WLANs.


#### Q78. Refer to the exhibit. A network administrator configures AAA authentication on R1. When the administrator tests the configuration by telneting to R1 and no ACS servers can be contacted, which password should the administrator use in order to login successfully?

![Exam 15 Q78 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_17_2021-01-06_214209.jpg)

- [ ] authen-radius
- [ ] LetMe1n2
- [x] **Pa$$w0rD** *(Correct)*
- [ ] authen-tacacs

> **Explanation:** The authentication for Telnet connections is defined by AAA method list AUTHEN. The AUTHEN list defines that the first authentication method is through an ACS server using the RADIUS protocol (or RADIUS server). If the RADIUS server cannot be contacted, the second authentication method is to use the local user database. In this scenario, the local user database is used with a username of ADMIN and a password of Pa$$w0rD.


#### Q79. What is the one major difference between local AAA authentication and using the login local command when configuring device access authentication?

- [ ] The login local command requires the administrator to manually configure the usernames and passwords, but local AAA authentication does not.
- [ ] Local AAA authentication allows more than one user account to be configured, but login local does not.
- [x] **Local AAA authentication provides a way to configure backup methods of authentication, but login local does not.** *(Correct)*
- [ ] The login local command uses local usernames and passwords stored on the router, but local AAA authentication does not.

> **Explanation:** Local AAA authentication works very similar to the login local command, except that it allows you to specify backup authentication methods as well. Both methods require that local usernames and passwords be manually configured on the router.


#### Q80. Refer to the exhibit. The ACL statement is the only one explicitly configured on the router. Based on this information, which two conclusions can be drawn regarding remote access network connections? (Choose two.)

![Exam 15 Q80 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_18_2021-01-06_214307.jpg)

- [ ] SSH connections from the 192.168.2.0/24 network to the 192.168.1.0/24 network are allowed.
- [x] **SSH connections from the 192.168.1.0/24 network to the 192.168.2.0/24 network are allowed.** *(Correct)*
- [ ] Telnet connections from the 192.168.2.0/24 network to the 192.168.1.0/24 network are allowed.
- [ ] SSH connections from the 192.168.1.0/24 network to the 192.168.2.0/24 network are blocked.
- [x] **Telnet connections from the 192.168.1.0/24 network to the 192.168.2.0/24 network are blocked.** *(Correct)*
- [ ] Telnet connections from the 192.168.1.0/24 network to the 192.168.2.0/24 network are allowed.

> **Explanation:** The extended access list in the exhibit is permitting SSH (TCP port 22) traffic that is sourced from the 192.168.1.0/24 network and traveling to the 192.168.2.0/24 network. The packets meeting this criteria are logged to the local logging buffer (the default), a syslog server, or both depending on how the router is configured for syslog settings. All other traffic is denied because of the implicit deny at the end of every ACL.


#### Q81. Consider the configured access list.

```ios
R1# show access-lists
extended IP access list 100
deny tcp host 10.1.1.2 host 10.1.1.1 eq telnet
deny tcp host 10.1.2.2 host 10.1.2.1 eq telnet
permit ip any any (15 matches)
```

What are two characteristics of this access list? (Choose two.)

- [ ] The 10.1.2.1 device is not allowed to telnet to the 10.1.2.2 device.
- [x] **The access list has been applied to an interface.** *(Correct)*
- [ ] Any device can telnet to the 10.1.2.1 device.
- [ ] A network administrator would not be able to tell if the access list has been applied to an interface or not.
- [ ] Only the 10.1.1.2 device can telnet to the router that has the 10.1.1.1 IP address assigned.
- [x] **Any device on the 10.1.1.0/24 network (except the 10.1.1.2 device) can telnet to the router that has the IP address 10.1.1.1 assigned.** *(Correct)*

> **Explanation:** The access list stops Telnet traffic from the 10.1.1.2 device to the 10.1.1.1 device. It also stops Telnet traffic from 10.1.2.2 device to 10.1.2.1. All other TCP/IP-based transmissions are allowed. The access list is working because there have been 15 matches on the last ACE.


#### Q82. Refer to the exhibit. An extended access list has been created to prevent human resource users from gaining access to the accounting server. All other network traffic is to be permitted. When following the ACL configuration guidelines, on which router, interface, and direction should the access list be applied?

![Exam 15 Q82 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_19_2021-01-06_214355.jpg)

- [ ] router R1, interface S0/1/0, outbound
- [ ] router R2, interface Gi0/0/1, outbound
- [ ] router R2, interface Gi0/0/1, inbound
- [x] **router R1, interface Gi0/0/0, inbound** *(Correct)*
- [ ] router R2, interface S0/1/1, inbound
- [ ] router R1, interface Gi0/0/0, outbound

> **Explanation:** The ACL configuration guidelines recommend placing extended access control lists as close to the source of network traffic as possible and placing standard access control lists as close to the destination of network traffic as possible.


#### Q83. Refer to the exhibit. Which data format is used to represent the data for network automation applications?

![Exam 15 Q83 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_20_2021-01-06_214458.jpg)

- [ ] XML
- [ ] YAML
- [ ] HTML
- [x] **JSON** *(Correct)*

> **Explanation:** The common data formats that are used in many applications including network automation and programmability are as follows: JavaScript Object Notation (JSON) - In JSON, the data known as an object is one or more key/value pairs enclosed in braces { }. Keys must be strings within double quotation marks " ". Keys and values are separated by a colon. eXtensible Markup Language (XML) - In XML, the data is enclosed within a related set of tags data. YAML Ain’t Markup Language (YAML) - In YAML, the data known as an object is one or more key value pairs. Key value pairs are separated by a colon without the use of quotation marks. YAML uses indentation to define its structure, without the use of brackets or commas.


#### Q84. Which Python function is used for console output?

- [ ] for
- [ ] from
- [x] **print** *(Correct)*
- [ ] return

> **Explanation:** The print command is used for console output. The command for is used for repetition logic , from is used for module importing, and return is a function definition.


#### Q85. What are two characteristics of the Python programming language? (Choose two.)

- [ ] It only runs in the interactive mode.
- [ ] It requires a compiler to be installed.
- [x] **The code is easy to read.** *(Correct)*
- [x] **It runs without conversion to machine-language.** *(Correct)*
- [ ] It uses the & symbol to indicate that the interactive mode is ready to accept commands.

> **Explanation:** A compiled computer language is a computer language that compiles its programs into a set of machine-language instructions, whereas an interpreted programming language allows for an interpretation of the instructions directly without first compiling them into machine language.


#### Q86. What term is used to describe the files that contain Python definitions and statements?

- [ ] function
- [ ] file
- [x] **module** *(Correct)*
- [ ] script

> **Explanation:** A module is a file containing Python definitions and statements.


#### Q87. Which characteristic is common to both Chef and Puppet?

- [ ] Both function in a peer-to-peer model.
- [ ] Both use the push model for configuration management.
- [x] **Both have free open source versions.** *(Correct)*
- [ ] Both are Cisco proprietary.

> **Explanation:** Chef and Puppet have several similarities, to include:

Both have free open source versions available. Both have paid enterprise versions available. Both manage code that needs to be updated and stored. Both manage devices or nodes to be configured. Both leverage a pull model. Both function as a client/server model.


#### Q88. Question as presented: Match the automation tool to the architecture components.

![Exam 15 Q88 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_21_2021-01-06_210423.jpg)

- [ ] server and clients
- [ ] masters and agents
- [ ] control station and remote hosts
- [ ] salt master and minions


#### Q89. Which data format is expected by Cisco DNA Center for all incoming data from the REST API?

- [ ] YAML
- [ ] HTTP
- [x] **JSON** *(Correct)*
- [ ] XML

> **Explanation:** The Cisco DNA Center controller expects all incoming data from the REST API to be in JSON format.


#### Q90. Which three orchestration tools require agent software on client machines to be managed? (Choose three.)

- [x] **Chef** *(Correct)*
- [ ] Ansible
- [ ] EEM
- [ ] Puppet Bolt
- [x] **SaltStack** *(Correct)*
- [x] **Puppet** *(Correct)*

> **Explanation:** There are several available agent based configuration and automation tools, including Puppet, Chef, and SaltStack. Ansible, Puppet Bolt, and EEM are agentless tools.


#### Q91. Which three are components of puppet modules? (Choose three.)

- [x] **files** *(Correct)*
- [ ] recipes
- [x] **manifests** *(Correct)*
- [ ] pillars
- [ ] playbooks
- [x] **templates** *(Correct)*

> **Explanation:** Puppet is a configuration management and automation tool that uses modules to support the configuration of most devices that can be configured manually. Puppet modules contain three components: Manifests, templates, and files.


#### Q92. What are the key difference between a type 1 hypervisor and a type 2 hypervisor?

- [ ] A type 1 hypervisor runs on specialized systems and a type 2 hypervisor runs on desktop computers.
- [x] **A type 1 hypervisor runs directly on the system hardware and a type 2 hypervisor requieres a host OS to run.** *(Correct)*
- [ ] A type 1 hypervisor supports all server OS virtualization and a type 2 hypervisor supports Linux and Mac virtualization.
- [ ] A type 1 hypervisor supports server virtualization and a type 2 hypervisor supports workstation virtualization.


#### Q93. A network administrator issues the show bgp ipv4 unicast summary command to verify BGP session after basic BGP configuration is completed. Which three pieces of information are found in the BGP session summary? (Chose three.)

- [x] **the number of exchanged prefixes with a neighbor** *(Correct)*
- [x] **the BGP router ID of peers** *(Correct)*
- [ ] the routes that are redistributed into BGP
- [ ] the peer synchronization configuration
- [x] **the AS number of the peer** *(Correct)*
- [ ] the IGP that is configured on the BGP peer


#### Q94. A network administrator uses the spanning-tree portfast bpduguard default global configuration command to enable BPDU guard on switch. However, BPDU guard is not activated on all access ports. What is the couse of the issue?

- [ ] BPDU guard needs to be activated on the interface configuration command mode.
- [x] **PortFast is not configured on all access ports.** *(Correct)*
- [ ] Access ports configured with root guard cannot be configured with BPDU GURAD.
- [ ] Access ports belong to different VLANs.

> **Explanation:** BPDU guard can be enabled globally on all PortFast-enabled ports by using the spanning-tree portfast bpduguard default global configuration command. If PortFast is not configured, then BPDU guard is not activated.


#### Q95. What is the key difference between a type 1 hypervisor and a type 2 hypervisor?

- [ ] A type 1 hypervisor supports all server OS virtualization and a type 2 hypervisor supports Linux and Mac virtualization.
- [x] **A type 1 hypervisor runs directly on the system hardware and a type 2 hypervisor requires a host OS to run.** *(Correct)*
- [ ] A type 1 hypervisor runs on specialized systems and a type 2 hypervisor runs on desktop computers.
- [ ] A type 1 hypervisor supports server virtualizations and a type 2 hypervisor only supports workstation virtualization.

> **Explanation:** There are two types of hypervisors:

- [ ] Type 1 - This type of hypervisor runs directly on the system hardware.
- [ ] Type 2 - This type of hypervisor requires a host OS to run.

Both types of hypervisors can run on regular computer systems and support multiple OS virtualizations.


#### Q96. A network administrator issues the show bgp ipv4 unicast summary command to verify the BGP session after basic BGP configuration is completed. Which three pieces of information are found in the BGP session summary? (Choose three.)

- [ ] the routes that are redistributed into BGP
- [ ] the IGP that is configured on the BGP peer
- [x] **the number of exchanged prefixes with a neighbor** *(Correct)*
- [x] **the AS number of the peer** *(Correct)*
- [ ] the peer synchronization configuration
- [x] **the BGP router ID of the peers** *(Correct)*

> **Explanation:** The BGP session summary report includes information as follows:

- [ ] Neighbor - the IP address of the BGP peer
- [ ] V - the BGP version spoken by the BGP peer
- [ ] AS - the autonomous system number of the BGP peer
- [ ] MsgRcvd - the count of messages received from the BGP peer
- [ ] MsgSent - the count of messages sent to the BGP peer
- [ ] TblVer - the last version of the BGP database sent to the peer
- [ ] InQ - the number of messages queued to be processed by the peer
- [ ] OutQ - the number of messages queued to be sent to the peer
- [ ] Up/Down - the length of time the BGP session is established or the current status if the session is not in an established state
- [ ] State/PfxRcd - the current state of the BGP peer or the number of prefixes received from the peer


#### Q97. Refer to the exhibit. A network administrator issues the show bgp ipv4 unicast | begin Network command to check the routes in the BGP table. What does the symbol ? at the end of a route indicate?

![Exam 15 Q97 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_22_i351685v3n1_351685-1.jpg)

- [ ] The route is learned through a static route.
- [ ] The route is originated from a connected network to the router.
- [x] **The route is redistributed into BGP.** *(Correct)*
- [ ] The route is the best route for the network prefix

> **Explanation:** The origin is a well-known mandatory BGP path attribute used in the BGP best-path algorithm. A value of i represents an IGP, e indicates EGP, and ? indicates a route that was redistributed into BGP.


#### Q98. Which two OSPFv3 LSA types are used to advertise IPv6 prefixes to neighbors? (Choose two.)

- [ ] LSA type 4 - interarea router
- [ ] LSA type 5 - AS-external
- [ ] LSA type 7 - NSSA
- [x] **LSA type 8 - link-local LSA** *(Correct)*
- [x] **LSA type 9 - intra-area prefix LSA** *(Correct)*

> **Explanation:** Two new LSA types are added to OSPFv3, type 8, link-local LSA, and type 9, intra-area prefix LSA. These two LSAs advertise unicast prefixes and prevent the need for OSPF calculations when interface addresses are added or changed.


#### Q99. Refer to the exhibit. Spanning-tree port priorities are listed beneath each interface. The network administrator enters the spanning-tree vlan 1 root primary command on S4. What is the effect of the command?

![Exam 15 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_23_2021-01-15_224931.jpg)

- [ ] Port priority makes Gi0/2 on S1 a root port.
- [x] **S3 Gi0/2 transitions from designated port to root port because of path cost changes caused by the root change.** *(Correct)*
- [ ] Spanning tree blocks Gi0/1 on S3 to prevent a redundant path from S1.
- [ ] S4 is already the root bridge, so there are no port changes.
- [ ] S2 Gi0/1 becomes a nondesignated port because Gi0/2 has a lower path cost to S4.

> **Explanation:** According to the exhibit, S1 is the root bridge. After the spanning-tree vlan 1 root primary command on S4 is issued, S4 becomes the root bridge, because S4 priority is modified to 24576 and the MAC address is lower than the MAC address of S1. This causes S3 Gi0/2 port to transition from designated port to root port because of path cost changes caused by this root change.


#### Q100. Refer to the exhibit. A network administrator is configuring an EtherChannel link between two switches, SW1 and SW2. Which statement describes the effect after the commands are issued on SW1 and SW2?

![Exam 15 Exhibit](ccnp_encor_v8_checkpoint_images/exam15_24_CCNA-2-v7-Modules-5-6-Redundant-Networks-Exam-21.png)

- [ ] The EtherChannel is established after SW2 initiates the link request.
- [ ] The EtherChannel is established after SW1 initiates the link request.
- [ ] The EtherChannel is established without negotiation.
- [x] **The EtherChannel fails to establish.** *(Correct)*

> **Explanation:** The interfaces GigabitEthernet 0/1 and GigabitEthernet 0/2 are configured “on” for the EtherChannel link. This mode forces the interface to channel without PAgP or LACP. The EtherChannel will be established only if the other side is also set to “on”. However, the mode on SW2 side is set to PAgP desirable. Thus the EtherChannel link will not be established.
