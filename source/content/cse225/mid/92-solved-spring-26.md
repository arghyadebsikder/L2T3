---
title: Solved Mid: Spring 26
short: Spring 26
key: S26
meta: Batch 67 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/1237
desc: Mesh between offices, protocol elements, transport layer, peer-to-peer, latency, SNR, noise, waveforms
---
## 1(a) | 3 marks · CO1 | overview#mesh Mesh topology, overview#network Network criteria
:::ask
A large organization operates multiple branch offices connected through a shared network. During busy hours, users report that accessing centralized databases and sending large files takes noticeably longer, and responses to online requests are sometimes delayed when network traffic is high. On several occasions, a connection between two offices fails unexpectedly, but alternative paths allow communication to remain active almost 99%. At the same time, the organization enforces restricted access to confidential records, monitors unusual activities on the network, and maintains backup systems to restore data if information is lost or altered.
From the above scenario, analyze and explain the network topology. And what could be the possible advantages, disadvantages and applications of using this topology?
:::

**The topology between the offices is a mesh.** The key sentence is: a connection between two offices fails, but *alternative paths* keep communication active. Only a mesh has several paths between the same two points. In star, bus and ring a broken link cuts someone off.

```fig topo t=mesh n=5
```

In a mesh, every node has a dedicated link to every other node: $\frac{n(n-1)}2$ links and $n-1$ ports per node. A large organization usually builds a **partial mesh** between its offices (only some pairs are linked) and a star inside each office. Together that is a **hybrid** network with a mesh backbone.

**The story also shows the three network criteria**

| In the story | Criterion |
|---|---|
| Slow file transfer and late responses in busy hours | **Performance** (transit time and response time) |
| Active almost 99 % although links fail, backup systems | **Reliability** |
| Restricted access and monitoring | **Security** |

**Advantages**
- Robust: one failed link does not stop the network
- Dedicated links, so no traffic problem from sharing
- Private, because only the intended receiver sees the message
- Faults are easy to find, and traffic can be sent another way

**Disadvantages**
- A lot of cable and many ports, so it is expensive
- Hard to install and reconnect
- Cost grows very fast when offices are added

**Applications:** backbones between branch offices, telephone exchanges, banking, military and Internet service provider networks.

:::bn
এই প্রশ্নের আসল clue একটাই: “**alternative paths** allow communication to remain active”। একটা রাস্তা বন্ধ হলে আরেকটা দিয়ে যাওয়া যায় শুধু **mesh**-এ।

বাকি গল্পটা network-এর তিনটা মাপকাঠি বোঝায়: ধীর হওয়া = performance, 99% চালু থাকা = reliability, restricted access = security। এগুলো আলাদা করে লিখলে analysis অংশে ভালো নম্বর আসে।
:::

## 1(b) | 2 marks · CO1 | overview#protocol Protocols and standards
:::ask
“In data communication, there are certain rules and regulations that govern how devices exchange information.”
Analyze different types of the key elements of these rules and regulations.
:::

These rules are called a **protocol**. It says *what* is communicated, *how*, and *when*. It has three key elements.

| Element | Meaning | Example |
|---|---|---|
| **Syntax** | The structure or format of the data, and the order of its parts | First 8 bits are the sender’s address, next 8 bits the receiver’s address, the rest is the message |
| **Semantics** | The meaning of each group of bits, and what action to take | Is this address the next stop on the route or the final destination? |
| **Timing** | When to send, and how fast | If the sender works at 100 Mbps and the receiver at 1 Mbps, the receiver will be overloaded and lose data |

:::ans Answer
Syntax = format, semantics = meaning, timing = when and how fast. If the two devices disagree on any one of them, they are connected but cannot communicate.
:::

:::bn
দুইজন মানুষের কথা বলার সাথে মিলাও। **Syntax** হলো ব্যাকরণ (কোন শব্দের পর কোনটা), **semantics** হলো অর্থ, আর **timing** হলো কখন আর কত তাড়াতাড়ি বলবে। একটাও না মিললে কথা বোঝা যাবে না।
:::

## 2(a) | 3 marks · CO2 | osi-model#transport Transport layer
:::ask
A user sends a long document from one computer to another over a network. Before transmission, the document is broken into several smaller segments, and each part is given an identification number. At the receiving end, these parts may arrive out of order or with some missing, but the system is able to arrange them in the correct order and request any missing parts again to reconstruct the original document.
Identify the OSI layer involved and briefly explain the characteristics of this layer based on the scenario.
:::

**The transport layer (layer 4).** It delivers the whole message from one process to another process.

| In the scenario | Function of the transport layer |
|---|---|
| Broken into smaller segments | **Segmentation** |
| Each part has an identification number | **Sequence numbers** |
| Arranged in the correct order | **Reassembly** |
| Missing parts are requested again | **Error control** by retransmission, end to end |

**Other characteristics**
- **Service-point (port) addressing:** gives the message to the right program, not only the right computer
- **Connection control:** connection-oriented (a connection is made first, as here, because lost parts are tracked) or connectionless
- **Flow control:** end to end, so the sender does not flood the receiver

:::bn
“segment”, “sequence number” আর “missing part আবার চাওয়া”, এই তিনটা শব্দ একসাথে এলেই উত্তর **Transport layer**।

মনে রাখো: Data link-ও error control করে, কিন্তু সেটা শুধু এক link-এর মধ্যে (hop to hop)। Transport করে শুরু থেকে শেষ পর্যন্ত (end to end)।
:::

## 2(b) | 2 marks · CO2 | osi-model#encapsulation Encapsulation
:::ask
Two computers are exchanging data over a network. Each layer on the sending computer communicates with the corresponding layer on the receiving computer to ensure the information is correctly formatted, transmitted, and understood.
Analyze (with figure) the process by which corresponding layers on two computers communicate in the OSI model.
:::

This is **peer-to-peer communication**. Layer 7 on A talks to layer 7 on B, layer 4 to layer 4, and so on. Each pair uses its own protocol.

```fig osi
```

**But the data does not jump across directly.** Only the physical layers are really connected.

1. **Going down on the sender (encapsulation).** Each layer takes the data from the layer above, adds its own **header**, and passes it down. The data link layer also adds a **trailer**.
2. **Across the medium.** The physical layer sends the bits as a signal. Routers in between use only layers 1 to 3.
3. **Going up on the receiver (decapsulation).** Each layer reads and removes the header written by its **peer**, does what it says, and passes the rest up.

So the header written by layer 4 on A is read only by layer 4 on B. That is how the two peers “talk”. Inside one computer, neighbouring layers meet at an **interface**, which defines what service one layer gives to the next.

:::bn
একই নম্বরের layer দুইটাকে বলে **peer**। তারা মনে মনে সরাসরি কথা বলে (dotted line), কিন্তু আসলে data নিচে নামে, তার দিয়ে যায়, আবার উপরে ওঠে।

Header হলো একটা চিরকুট: A-এর layer 4 যা লেখে, শুধু B-এর layer 4-ই সেটা পড়ে। ছবিতে দুই পাশে সাতটা layer আর মাঝখানে dotted তীর আঁকলেই হবে।
:::

## 3(a) | 3 marks · CO3 | impairment-and-data-rate#latency Latency
:::ask
What is the total delay (latency) for a frame of size 10 million bits that is being sent on a link with 20 routers each having a queuing time of 4 µs and a processing time of 2 µs? The length of the link is 4000 Km. The speed of light inside the link is $4\times10^8$ m/s. The link has a bandwidth of 10 Mbps.
:::

$$ \text{Latency}=\text{processing}+\text{queuing}+\text{transmission}+\text{propagation} $$

| Part | Calculation | Result |
|---|---|---|
| Processing | $20\times2\;\mu\text{s}$ | 40 µs = 0.00004 s |
| Queuing | $20\times4\;\mu\text{s}$ | 80 µs = 0.00008 s |
| Transmission | $\dfrac{10{,}000{,}000}{10\times10^6}$ | 1 s |
| Propagation | $\dfrac{4000\times10^3}{4\times10^8}$ | 0.01 s |

$$ 0.00004+0.00008+1+0.01=1.01012\text{ s} $$

:::ans Answer
Latency ≈ **1.01012 s**. Transmission time dominates, because the frame is big for a 10 Mbps link.
:::

:::note About the given speed
$4\times10^8$ m/s is faster than light in a vacuum ($3\times10^8$ m/s), so a real cable cannot do it. Use the number in the question. With $2\times10^8$ m/s the propagation time would be 0.02 s.
:::

:::bn
চারটা অংশ আলাদা বের করে শেষে যোগ করো। **Router 20টা**, তাই queuing আর processing দুটোই 20 দিয়ে গুণ হবে। Transmission আর propagation একবারই।

Unit ঠিক রাখো: km → m (×1000), µs → s ($\times10^{-6}$)। সব second-এ এনে তারপর যোগ।
:::

## 3(b) | 2 marks · CO3 | impairment-and-data-rate#snr Signal-to-noise ratio
:::ask
The power of a signal is 10 mW and the power of the noise is 1 µW; What are the values of SNR and $\text{SNR}_{dB}$?
:::

Put both in the same unit: 10 mW = 10,000 µW.

$$ \text{SNR}=\frac{10{,}000\;\mu\text{W}}{1\;\mu\text{W}}=10{,}000 $$
$$ \text{SNR}_{\text{dB}}=10\log_{10}10{,}000=10\times4=40\text{ dB} $$

:::ans Answer
SNR = 10,000 and SNR in decibels = 40 dB. SNR itself has no unit.
:::

:::bn
সবচেয়ে বেশি ভুল হয় unit-এ। mW আর µW সরাসরি ভাগ করলে 10 আসে, যেটা ভুল। আগে দুটোকেই µW করো: 10 mW = 10,000 µW। তারপর ভাগ, তারপর $10\log_{10}$।
:::

## 4(a) | 3 marks · CO3 | impairment-and-data-rate#shannon Shannon capacity
:::ask
Analyze the capacity for the communication channel in which the signal-to-noise ratio is infinite? (Hint: Use Shannon’s theorem.)
:::

SNR = signal power ÷ noise power. It becomes infinite when the noise power is **0**, that is, a **noiseless** channel.

$$ C=B\log_2(1+\text{SNR}) $$
$$ \text{SNR}\to\infty\;\Rightarrow\;C=B\log_2(1+\infty)=B\times\infty=\infty $$

**What it means**
- In theory a noiseless channel has **no upper limit** on its data rate, whatever its bandwidth is.
- With no noise the receiver can tell apart any number of signal levels, so each signal element can carry as many bits as we like.
- For such a channel the rate is set by the number of levels we choose (Nyquist): $C=2B\log_2L$. As $L$ grows, $C$ grows without limit.
- In reality noise is never zero, so the capacity is always finite.

**The opposite case:** if SNR ≈ 0, then $C=B\log_2(1)=0$. No data can be sent.

:::ans Answer
The capacity is infinite. It is an ideal that cannot be reached in real life.
:::

:::bn
SNR অসীম মানে noise শূন্য। $\log_2(\infty)=\infty$, তাই capacity-ও অসীম।

শুধু এটুকু লিখে থামবে না। “Analyze” বলেছে, তাই লিখো কেন এটা বাস্তবে সম্ভব না: সব channel-এই কিছু না কিছু noise থাকে (অন্তত thermal noise)।
:::

## 4(b) | 2 marks · CO3 | impairment-and-data-rate#noise Noise
:::ask
Analyze different types of noises that might cause transmission impairment.
:::

**Noise** is an unwanted signal added to the original one on the way.

| Type | Source | Effect |
|---|---|---|
| **Thermal** | Random motion of electrons in the wire | A small extra signal that is always present |
| **Induced** | Motors and appliances. They act as a sending antenna and the wire as a receiving antenna. | Disturbance near machines |
| **Crosstalk** | One wire affects the wire beside it | You may hear another conversation on a phone line |
| **Impulse** | Power lines, lightning | A short spike of high energy that destroys several bits at once |

A strong noise lowers the **SNR**, and by Shannon’s formula a lower SNR means a lower capacity.

:::bn
চারটা নাম মনে রাখার উপায়: **T-I-C-I** = Thermal, Induced, Crosstalk, Impulse। Thermal আসে তারের ভেতর থেকে, বাকি তিনটা বাইরে থেকে।
:::

## 5(a) | 3 marks · CO3 | line-coding#bipolar Pseudoternary, line-coding#mlt3 MLT-3, line-coding#manchester Differential Manchester
:::ask
Analyze and Draw the Line Coding of the bits 110101010111:
I. Pseudoternary
II. MLT-3
III. Differential Manchester
:::

| Scheme | Bit 0 | Bit 1 |
|---|---|---|
| Pseudoternary | +V and −V in turn | Zero voltage |
| MLT-3 | No change | Next level in the loop 0, +V, 0, −V |
| Differential Manchester | Change at the start of the bit | No change at the start |

Differential Manchester also always changes in the middle of the bit.

**Assume:** the first 0 in pseudoternary is +V, MLT-3 starts at 0 and goes to +V first, and differential Manchester starts after a +V level.

```wave
110101010111 pseudo,mlt3,dman
```

:::more Bit by bit
```wsteps
110101010111 pseudo,mlt3,dman
```
:::

:::bn
**Pseudoternary** হলো AMI-এর উল্টো: 1 এলে শূন্য, 0 এলে একবার +V একবার −V।

এই প্রশ্নে 0 আছে চারটা। তাই pulse চারটা: +, −, +, −। আঁকার পর pulse গুনে মিলিয়ে নাও, তাহলে ভুল ধরা পড়বে।
:::

## 5(b) | 2 marks · CO3 | pcm-and-transmission#serial Serial transmission
:::ask
Compare & Contrast Synchronous and Asynchronous data transmission.
:::

**Same:** both are *serial*. Bits go one after another on a single channel.

| Point | Asynchronous | Synchronous |
|---|---|---|
| Unit | One byte at a time | A long stream of bits (a frame) |
| Start and stop bits | Yes: start bit 0, stop bit 1 | No |
| Gaps between bytes | Allowed | Not allowed |
| Who groups the bits? | The start and stop bits mark each byte | The receiver counts the bits |
| Speed | Slower because of the extra bits and gaps | Faster |
| Cost | Simple and cheap | Needs accurate timing, more expensive |
| Used for | Keyboard, low-speed links | High-speed links between computers |

```sim serial
```

:::bn
**Asynchronous** = প্রতিটা byte আলাদা প্যাকেট: সামনে start bit (0), পেছনে stop bit (1), মাঝে ফাঁক থাকতে পারে। 8 bit পাঠাতে 10 bit লাগে।

**Synchronous** = একটানা bit-এর স্রোত, কোনো ফাঁক বা বাড়তি bit নেই। দ্রুত, কিন্তু receiver-কে নিজে গুনে গুনে byte আলাদা করতে হয়।
:::
