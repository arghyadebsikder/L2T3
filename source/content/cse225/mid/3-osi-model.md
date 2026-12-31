---
title: The OSI model
short: OSI model
desc: Seven layers, what each one does, encapsulation, and the three kinds of delivery
lead: Sending data is too big a job to do in one piece. The OSI model splits it into seven smaller jobs.
keys: physical data link network transport session presentation application encapsulation framing peer to peer
---
## Why layers {#why} | 2–3
Think of posting a letter. You write it, put it in an envelope with an address, and drop it in a mailbox. The post office carries it. At the other end the steps happen in reverse. You never think about trucks, and the driver never reads your letter.

Each layer does **one job**, uses the service of the layer **below** it, and serves the layer **above** it. If one layer changes, the others do not have to.

## The seven layers {#layers} | 4–6, 24
The **OSI model** (Open Systems Interconnection) comes from ISO, the International Standards Organization, founded in 1947. It appeared in the late 1970s and covers every part of network communication.

```fig osi
```

- A layer on one device talks to the **same layer** on the other device. This is called **peer-to-peer** communication.
- Inside one device, neighbouring layers talk through an **interface**.
- Routers in the middle use only the lowest **three** layers.

| Layer | Main job | Unit |
|---|---|---|
| 7 Application | Lets the user reach network resources | data |
| 6 Presentation | Translates, encrypts and compresses | data |
| 5 Session | Opens, manages and closes a dialog | data |
| 4 Transport | Process-to-process delivery and error recovery | segment |
| 3 Network | Moves packets from source to destination | packet |
| 2 Data link | Makes frames, hop-to-hop delivery | frame |
| 1 Physical | Sends bits over the medium | bit |

:::tip Remember the order
From 1 to 7: **P**lease **D**o **N**ot **T**hrow **S**ausage **P**izza **A**way.
Layers 1–3 support the network, 5–7 support the user, and 4 joins the two groups.
:::

## Encapsulation {#encapsulation} | 6
On the way down each layer wraps the data in its own **header**. The data link layer also adds a **trailer**. This is **encapsulation**. On the way up each layer removes what its peer added. That is **decapsulation**.

```sim encap
```

## Layer 1: Physical {#physical} | 7–8
Moves individual **bits** from one node to the next.

- **Representation of bits:** how 0 and 1 become signals (encoding)
- **Data rate:** how many bits per second
- **Synchronization:** sender and receiver clocks match at bit level
- **Interface** between the device and the medium
- **Line configuration:** point-to-point or multipoint
- **Topology:** mesh, star, ring or bus
- **Transmission mode:** simplex, half-duplex or full-duplex
- Baseband and broadband transmission

## Layer 2: Data link {#data-link} | 9–11
Turns raw bits into reliable **hop-to-hop** delivery.

- **Framing:** divides the bits into frames
- **Physical addressing:** adds a header with the sender’s and receiver’s physical address
- **Flow control:** stops a fast sender from drowning a slow receiver
- **Error control:** a trailer helps find damaged or lost frames and avoids duplicates
- **Access control:** decides which device may use a shared link now

## Layer 3: Network {#network} | 12–14
Carries **packets** from the original source to the final destination, across several networks.

- **Logical addressing:** adds the sender’s and receiver’s logical (IP) addresses and maps them to physical addresses
- **Routing:** routers choose the path
- Breaks large packets into smaller ones

## Layer 4: Transport {#transport} | 15–17
Delivers the **whole message** from one **process** (running program) to another.

- **Service-point (port) addressing:** gets the message to the right program, not only the right computer
- **Segmentation and reassembly:** each segment has a **sequence number**, so the message can be rebuilt in order and lost parts noticed
- **Connection control:** *connectionless* (each segment is independent) or *connection-oriented* (a connection is made first)
- **Flow control** and **error control**, end to end. Errors are corrected by sending again.

```fig delivery
```

:::note Network layer or transport layer?
The network layer brings the packet to the correct **computer**. The transport layer brings the message to the correct **process** on that computer.
:::

## Layer 5: Session {#session} | 18–19
Manages the conversation between two systems.

- **Dialog control:** half-duplex or full-duplex
- **Token management:** stops both sides from doing the same critical operation at once
- **Synchronization:** adds **checkpoints** to a long transfer

:::ex Checkpoints
An 800-page file is sent with a checkpoint after every 50 pages. The transfer crashes at page 110. Pages 1 to 100 are already confirmed, so only page 101 onwards is sent again.
:::

## Layer 6: Presentation {#presentation} | 20–21
Cares about the **syntax and meaning** of the data.

- **Translation:** changes the sender’s format into a common one, then into the receiver’s format
- **Encryption** and decryption for privacy
- **Compression:** fewer bits to send, important for audio and video

## Layer 7: Application {#application} | 22–23
Where people and programs use the network.

- **Mail services**
- **Network virtual terminal:** log on to a remote host
- **Directory services:** global information about objects and services
- **File transfer, access and management (FTAM)**

## Which layer is it? {#which} | 24
A quick table for matching questions.

| Clue in the question | Layer |
|---|---|
| Voltages, cables, bit rate, topology | Physical |
| Frames, physical (MAC) address, access to a shared link | Data link |
| Routing, logical (IP) address, source to destination | Network |
| Port number, segments, process to process, retransmission | Transport |
| Checkpoints, dialog, token | Session |
| Encryption, compression, translation | Presentation |
| E-mail, file transfer, remote login | Application |

Matching questions: [[solved-fall-26#2a|Fall 26 Q2(a)]] and [[solved-fall-25#2a|Fall 25 Q2(a)]].
