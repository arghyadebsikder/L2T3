---
title: TCP/IP and addressing
short: TCP/IP
desc: The TCP/IP suite, how it differs from OSI, and the four kinds of address
lead: The model the Internet really uses, and the four addresses that get a message to the right program.
keys: physical logical port specific address mac ip url smtp ftp http dns tcp udp sctp arp rarp icmp igmp
---
## The TCP/IP suite {#suite} | 3–4
TCP/IP was first defined with **four** layers: host-to-network, internet, transport and application. Compared with OSI we usually say it has **five**: physical, data link, network, transport and application.

```html
<div class="map"><div class="h">OSI layers</div><div class="h">TCP/IP protocols</div>
<div><b>Application<br>Presentation<br>Session</b></div><div style="background:var(--warm)"><b>Application</b><small>SMTP, FTP, HTTP, DNS, SNMP, TELNET</small></div>
<div><b>Transport</b></div><div style="background:var(--ok-s)"><b>Transport</b><small>SCTP, TCP, UDP</small></div>
<div><b>Network</b></div><div style="background:var(--acc-s)"><b>Network (internet)</b><small>IP, with ICMP, IGMP, ARP and RARP</small></div>
<div><b>Data link<br>Physical</b></div><div style="background:var(--soft)"><b>Host-to-network</b><small>Whatever the underlying network uses</small></div></div>
```

## OSI and TCP/IP compared {#compare} | 5
| OSI | TCP/IP |
|---|---|
| Seven layers | Four layers (five when compared with OSI) |
| A general reference model that does not depend on any protocol | Built around the standard protocols of the Internet |
| Used mainly as a guide | A working implementation |
| Separate presentation and session layers | No separate presentation or session layer |
| Follows a vertical approach | Follows a horizontal approach |
| The transport layer guarantees delivery of packets | The transport layer does not always guarantee delivery |
| The transport layer is connection-oriented | The transport layer is both connection-oriented and connectionless |
| The network layer is both connection-oriented and connectionless | The network layer is connectionless |
| Services, interfaces and protocols are clearly separated | They are not clearly separated |
| Protocols are hidden and easy to replace | Replacing a protocol is not easy |
| Has a problem fitting protocols into the model | Does not fit any other set of protocols |

## Four kinds of address {#addresses} | 6–7
| Address | Layer | Size | Example |
|---|---|---|---|
| **Physical** (link) | Data link | 48 bits for Ethernet | 07:01:02:01:2C:4B |
| **Logical** (IP) | Network | 32 bits (IPv4) or 128 bits (IPv6) | 132.24.75.9 |
| **Port** | Transport | 16 bits | 753 |
| **Specific** | Application | – | `www.daffodilvarsity.edu.bd` or an e-mail address |

### Physical address {#physical}
- The address of a node inside its own LAN or WAN. Also called the link address.
- Ethernet uses 6 bytes, written as 12 hexadecimal digits with a colon after every two.
- It can be **unicast** (one receiver), **multicast** (a group) or **broadcast** (everyone).

### Logical address {#logical}
- Works across networks of any kind, so it can identify a host anywhere on the Internet.
- No two public hosts on the Internet can have the same IP address.
- It can also be unicast, multicast or broadcast, with limits on broadcasting.

### Port address {#port}
- Many programs run on one computer at the same time. The port number says which **program** a message is for.
- That is how different applications share one network connection.
- A port address is 16 bits and is written as one decimal number.

### Specific address {#specific}
- A user-friendly address made for one application. An e-mail address names the receiver of a mail. A URL finds a page on the web.
- It is changed into port and logical addresses before the data is sent.

## Which address changes on the way? {#hop} | 9–10
**Physical addresses change at every hop. Logical and port addresses stay the same** from the source to the destination.

```sim hops
```

:::ex Port addresses in one picture
Computer A runs three programs with ports a, b and c. Computer P runs two programs with ports j and k. Program **a** on A sends to program **j** on P. Both have the same logical addresses A and P for all programs, so only the **port** tells P’s transport layer to give the message to j and not to k.
:::

This picture was asked in [[solved-fall-26#2b|Fall 26 Q2(b)]].
