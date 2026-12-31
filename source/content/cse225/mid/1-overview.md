---
title: Overview of data communication
short: Overview
desc: Characteristics, five components, data flow, topologies, the Internet, protocols and standards
lead: What it takes to move data from one device to another, and the ways a network can be laid out.
keys: simplex duplex mesh star bus ring hybrid jitter syntax semantics timing de facto de jure
---
## What data communication is {#what} | 2–4
**Data** is information in a form that both sides have agreed on. **Data communication** is the exchange of data between two devices through a transmission medium such as a cable or radio. It needs both hardware (physical equipment) and software (programs). *Telecommunication* simply means communication at a distance.

A good system is judged on four things.

| Characteristic | Meaning |
|---|---|
| **Delivery** | Data reaches the right device or user, and only that one. |
| **Accuracy** | Data arrives unchanged. Data altered on the way and not corrected is useless. |
| **Timeliness** | Data arrives in time. Audio and video must arrive in order and without a noticeable delay (*real-time* transmission). |
| **Jitter** | The *variation* in packet arrival time. It should be low. |

:::ex Jitter example
Video packets are sent every 30 ms. Some arrive after 30 ms and others after 40 ms. The delay is uneven, so the video looks jerky. That unevenness is jitter.
:::

## Five components {#components} | 5–6
```fig boxes cap="Both sides follow the same protocol"
alt Sender sends a message through a medium to the receiver, both following a protocol
snd "Sender" 0 40 110 50 soft
msg "Message" 210 44 110 42 acc
rcv "Receiver" 420 40 110 50 soft
p1 "Protocol|rules" 0 118 110 44
p2 "Protocol|rules" 420 118 110 44
snd -> msg
msg -> rcv
p1 <-> p2 : same set of rules | dash
snd -- p1
rcv -- p2
text 265 28 "transmission medium"
```

1. **Message:** the data itself. Text, numbers, pictures, audio or video.
2. **Sender:** the device that sends it. A computer, phone or camera.
3. **Receiver:** the device that gets it.
4. **Transmission medium:** the physical path. Twisted-pair wire, coaxial cable, fibre-optic cable or radio waves.
5. **Protocol:** the set of rules both sides follow. Without it two devices can be connected and still not communicate, like a French speaker and a Japanese speaker.

## Data flow {#data-flow} | 8–10
```sim duplex
```

| Mode | Direction | Channel capacity | Example |
|---|---|---|---|
| **Simplex** | One way only | All of it for that direction | Keyboard, traditional monitor |
| **Half-duplex** | Both ways, one at a time | All of it for whoever is sending | Walkie-talkie, CB radio |
| **Full-duplex** | Both ways at the same time | Divided between the two directions | Telephone network |

## Networks and network criteria {#network} | 11–12
A **network** is a set of connected devices that can communicate. A device can be a **host** (computer, phone, security system) or a **connecting device**: a *router* joins networks, a *switch* joins devices, and a *modem* changes the form of the data.

| Criterion | What it covers |
|---|---|
| **Performance** | *Transit time*: how long a message takes to travel between devices. *Response time*: the time between a question and its answer. It depends on the number of users, the medium, the hardware and the software. |
| **Reliability** | How often it fails, how long it takes to recover, and how robust it is. |
| **Security** | Protecting data from people who should not see or change it. |

## Connections and topologies {#topology} | 13–28
A connection is **point-to-point** (a dedicated link between two devices) or **multipoint** (several devices share one link).

A **physical topology** is the way a network is laid out: the geometric picture of its links and nodes. There are four basic ones.

```fig topo t=mesh,star,bus,ring n=5
```

```sim topo
```

### Mesh {#mesh}
Every device has its own link to every other device. With $n$ devices:

$$ \text{links}=\frac{n(n-1)}2 \qquad \text{ports per device}=n-1 $$

- **Good:** no traffic problem because links are not shared; one broken link does not stop the network; private; faults are easy to find.
- **Bad:** a lot of cable and many I/O ports, so it is hard to install and expensive.
- **Used for:** a backbone that joins the main computers of a hybrid network.

### Star {#star}
Every device connects to a central **hub** (or switch). Devices never talk directly; the hub passes the data on.

- **Good:** easy to manage, extend and repair; a broken cable affects only one device; fast transfer.
- **Bad:** if the hub fails, the whole network is dead; more cable than bus or ring; the hub costs extra.

### Bus {#bus}
A **multipoint** layout. One long cable, the **backbone**, joins all devices. A *drop line* runs from a device to the cable and a *tap* connects it. The signal gets weaker as it travels, so the number of taps and the distance between them are limited.

- **Good:** least cable, simple, cheap, no hub, and a failed device does not disturb others.
- **Bad:** if the backbone breaks, everything stops; faults are hard to find; slows down with more traffic because only one device sends at a time; needs terminators at both ends; low security because everyone receives the signal.

### Ring {#ring}
Each device connects only to the two devices beside it. The signal goes around in **one direction**. Every device has a **repeater** that regenerates the bits and passes them on.

- **Good:** one direction means fewer collisions; no central server is needed; new devices can be added without hurting performance.
- **Bad:** data passes through every device, so it can be slower than a star; one failed device affects the whole ring; the connecting hardware is more expensive.

### Hybrid {#hybrid}
A mix of topologies. For example, a star whose branches are buses:

```fig boxes
alt Hybrid topology: a hub connected to three bus segments
hub "Hub" 0 84 60 60 acc
b1 "Station" 130 0 80 34
b2 "Station" 250 0 80 34
b3 "Station" 370 0 80 34
l1 "bus 1" 130 48 320 20 soft
c1 "Station" 130 176 80 34
c2 "Station" 250 176 80 34
c3 "Station" 370 176 80 34
l2 "bus 2" 130 142 320 20 soft
b1 -- l1
b2 -- l1
b3 -- l1
l2 -- c1
l2 -- c2
l2 -- c3
hub -- l1 : | elbow
hub -- l2 : | elbow
```

| | Mesh | Star | Bus | Ring |
|---|---|---|---|---|
| Cables for n devices | n(n−1)/2 | n | 1 backbone + n drop lines | n |
| Type | point-to-point | point-to-point | multipoint | point-to-point |
| One device fails | others fine | others fine | others fine | whole ring stops |
| Weak spot | cost | the hub | the backbone | any device or link |

## The Internet {#internet} | 29–31
The Internet joins many networks. **Customer networks** connect to **provider networks**, and providers connect to **backbones**. Large backbones exchange traffic at **peering points**.

```fig boxes
alt Customer networks connect to provider networks which connect to backbones
bb "Backbones" 150 0 220 40 acc
p1 "Provider network" 30 90 160 38 soft
p2 "Provider network" 330 90 160 38 soft
c1 "Customer|network" 0 176 96 44
c2 "Customer|network" 124 176 96 44
c3 "Customer|network" 300 176 96 44
c4 "Customer|network" 424 176 96 44
bb -- p1
bb -- p2
p1 -- c1
p1 -- c2
p2 -- c3
p2 -- c4
```

The same picture as Internet service providers: local ISPs connect to **regional ISPs**, regional ISPs connect to a **national ISP**, and national ISPs meet at a network access point (**NAP**).

## Protocols and standards {#protocol} | 32–35
A **protocol** decides *what* is communicated, *how*, and *when*. It has three key elements.

| Element | Question it answers | Example |
|---|---|---|
| **Syntax** | What is the format and order of the data? | First 8 bits: sender’s address, next 8 bits: receiver’s address, then the message |
| **Semantics** | What does each part mean, and what should be done? | Does this address mean the next stop or the final destination? |
| **Timing** | When to send, and how fast? | A 100 Mbps sender would overload a 1 Mbps receiver |

**Standards** are agreed rules. They keep the market open and let equipment from different makers work together.

- **De facto** (“by fact”): never approved by an official body, but widely used. Example: **TCP/IP**.
- **De jure** (“by law”): approved by an official body. Example: the **OSI model**.

**Who runs the Internet:** ISOC (the society) → IAB (the technical board) → two groups. **IETF** handles near-term standards through areas and working groups. **IRTF** handles long-term research through research groups.

:::tip In the exam
Topologies come every time, usually as a story about an office or a lab: [[solved-fall-26#1a|Fall 26 Q1(a)]], [[solved-spring-26#1a|Spring 26 Q1(a)]], [[solved-fall-25#1a|Fall 25 Q1(a)]]. Find the need in the story (cheap, easy to repair, must never fail) and match it with the lists above.
:::
