---
title: Solved Mid: Fall 25
short: Fall 25
key: F25
meta: Batch 66 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/664
desc: Star lab, mesh of ten, OSI matching, encapsulation, attenuation, transmission time, Shannon and Nyquist, waveforms
---
## 1(a) | 3 marks · CO1 | overview#star Star topology
:::ask
Daffodil International University is a technologically advanced institution with several well-equipped laboratories. In one such modern lab, named the Robotics Lab, multiple high-configuration computers are set up. Each computer is connected to a central networking device that manages the data flow between them. However, these computers are not allowed to communicate within themselves. Through this setup, every computer can share files with others and also access a common printer connected to the network.
Analyze the scenario and justify your answers
1. What type of network topology is being used in the Robotics Lab?
2. Why do you think this topology was chosen for this setup?
3. What could be the possible disadvantages of using this topology in such a lab environment?
:::

```fig topo t=star n=6
```

**1. Star topology.** Every computer is connected to a *central device* (hub or switch), and the computers are not connected to each other directly. All data passes through the centre.

**2. Why it was chosen**
- **Easy to manage:** the central device controls all traffic
- **One failure stays local:** if one computer or cable fails, the others keep working
- **Easy to extend:** a new robot station or computer needs one more cable only
- **Easy to find faults:** check the port of the computer that is offline
- **Easy to share:** a printer on the central device can be used by everyone
- **Less cable than mesh:** $n$ links instead of $\frac{n(n-1)}2$

**3. Disadvantages**
- **Single point of failure:** if the hub or switch fails, the whole lab stops, including the printer
- **Performance depends on the hub:** many computers sending large files can overload it
- **Extra cost:** the central device, and more cable than bus or ring

:::bn
“central networking device” আর “নিজেদের মধ্যে সরাসরি যোগাযোগ নেই”, এই দুইটা কথা মানেই **star**।

প্রশ্নে তিনটা আলাদা অংশ আছে, তাই উত্তরও 1, 2, 3 নম্বর দিয়ে আলাদা করে লেখো। Disadvantage-এ সবার আগে লিখবে: মাঝের device নষ্ট হলে সব শেষ।
:::

## 1(b) | 2 marks · CO1 | overview#mesh Mesh topology
:::ask
Assume ten devices are arranged in a mesh topology. How many cables are needed in total? How many ports are needed for each device? Analyze the impact if one connection gets disconnected.
:::

$$ \text{Cables}=\frac{n(n-1)}2=\frac{10\times9}2=45 $$
$$ \text{Ports per device}=n-1=10-1=9 $$

**If one connection fails:** only the direct link between those two devices is lost. The other 44 links keep working. The two devices can still reach each other **through any other device**. So the network stays up. This is why mesh is called *robust*.

:::ans Answer
45 cables, 9 ports on each device. One broken link does not stop the network.
:::

:::bn
প্রতিটা device বাকি 9 জনের সাথে যুক্ত, তাই port 9টা। মোট মাথা $10\times9=90$, কিন্তু একটা তারের দুইটা মাথা, তাই 2 দিয়ে ভাগ করে 45।
:::

## 2(a) | 3 marks · CO2 | osi-model#which Which layer is it?
:::ask
Identify the following functions to the appropriate OSI model
A. It uses a mechanism to recognize duplicate frames.
B. Ensures reliable transmission of data
C. Flow control at this layer is performed end to end rather than across a single link.
D. Data translation, encode and conversion.
E. It allows a user to log on to a remote host.
F. It allows a process to add a checkpoint.
:::

| | Layer | Reason |
|---|---|---|
| **A** | Data link (2) | Duplicate **frames** are found by its error control |
| **B** | Transport (4) | Reliable delivery of the whole message, end to end |
| **C** | Transport (4) | “End to end” flow control. The data link layer does it only on one link. |
| **D** | Presentation (6) | Translation and conversion |
| **E** | Application (7) | Network virtual terminal |
| **F** | Session (5) | Synchronization with checkpoints |

:::note About B
The data link layer also gives reliable transmission, but only from one hop to the next. If you write “data link (hop to hop) and transport (end to end)”, that is a complete answer.
:::

:::bn
Flow control আর error control দুই জায়গায় আছে: **Data link** (এক link-এ) আর **Transport** (শুরু থেকে শেষ)। প্রশ্নে “end to end” দেখলেই Transport। “remote host-এ log on” = Application, “checkpoint” = Session।
:::

## 2(b) | 2 marks · CO2 | osi-model#encapsulation Encapsulation
:::ask
Compare and contrast Encapsulation and Decapsulation in terms of peer to peer model. Draw figure if appropriate.
:::

| Point | Encapsulation | Decapsulation |
|---|---|---|
| Where | Sender | Receiver |
| Direction | Down, layer 7 to layer 1 | Up, layer 1 to layer 7 |
| What happens | Each layer **adds** its header (layer 2 also a trailer) | Each layer **removes** the header of its peer |
| Size of the unit | Grows | Shrinks |
| Name changes | data → segment → packet → frame → bits | bits → frame → packet → segment → data |

**Peer to peer:** the header added by layer *n* at the sender is read and removed only by layer *n* at the receiver. So the two processes are mirror images.

```fig boxes cap="Left: headers are added. Right: the same headers are removed in reverse order."
alt Encapsulation on the sender and decapsulation on the receiver
a7 "Data" 150 0 70 28
a4 "H4 · Data" 130 42 110 28 soft
a3 "H3 · H4 · Data" 100 84 140 28 acc
a2 "H2 · H3 · H4 · Data · T2" 40 126 200 28 warm
a1 "010110100…" 40 168 200 28
b7 "Data" 330 0 70 28
b4 "H4 · Data" 330 42 110 28 soft
b3 "H3 · H4 · Data" 330 84 140 28 acc
b2 "H2 · H3 · H4 · Data · T2" 330 126 200 28 warm
b1 "010110100…" 330 168 200 28
a7 -> a4
a4 -> a3
a3 -> a2
a2 -> a1
b1 -> b2
b2 -> b3
b3 -> b4
b4 -> b7
a1 -> b1 : medium
text 140 218 "Sender: encapsulation"
text 430 218 "Receiver: decapsulation"
```

:::bn
উপহার প্যাক করার মতো। Sender একটার পর একটা মোড়ক লাগায় (**encapsulation**), receiver উল্টো ক্রমে একটা একটা করে খোলে (**decapsulation**)। যে layer মোড়ক লাগিয়েছে, ওপাশের একই নম্বরের layer-ই সেটা খোলে। এটাই peer to peer।
:::

## 3(a) | 2 marks · CO3 | impairment-and-data-rate#attenuation Attenuation and the decibel
:::ask
What will be the attenuation if a signal travels through a transmission medium and its power is reduced to one-half.
:::

Power falls to half: $P_2=\frac12P_1$.

$$ \text{dB}=10\log_{10}\frac{P_2}{P_1}=10\log_{10}\frac{0.5P_1}{P_1}=10\log_{10}0.5 $$
$$ =10\times(-0.3)=-3\text{ dB} $$

:::ans Answer
−3 dB. The minus sign means a loss. Losing 3 dB is the same as losing half the power.
:::

:::bn
$P_1$ কাটাকাটি হয়ে যায়, তাই আসল power না জানলেও চলে। $\log_{10}0.5\approx-0.3$। মনে রাখো: **−3 dB = অর্ধেক, +3 dB = দ্বিগুণ, +10 dB = দশ গুণ**।
:::

## 3(b) | 3 marks · CO3 | impairment-and-data-rate#latency Latency
:::ask
What is the transmission time of a packet sent by a station if the length of the packet is 1 million bytes and the bandwidth of the channel is 200 Kbps?
:::

**Bytes to bits:** $1{,}000{,}000\times8=8{,}000{,}000$ bits

**Bandwidth:** 200 kbps = 200,000 bps

$$ \text{Transmission time}=\frac{8{,}000{,}000}{200{,}000}=40\text{ s} $$

:::ans Answer
40 seconds
:::

:::bn
ফাঁদ একটাই: packet **byte**-এ দেওয়া, bandwidth **bit**-এ। আগে 8 দিয়ে গুণ করো। না করলে উত্তর 5 s আসবে, যেটা ভুল।
:::

## 4(a) | 3 marks · CO3 | impairment-and-data-rate#shannon Shannon, impairment-and-data-rate#nyquist Nyquist
:::ask
Implement the necessary calculations to find the capacity and signal level for a signal operating between 2 MHz and 4 MHz, given that SNR (in dB) is 50.
:::

**Step 1. Bandwidth.** $B=4-2=2$ MHz

**Step 2. dB to ratio.**

$$ 50=10\log_{10}\text{SNR}\;\Rightarrow\;\text{SNR}=10^5=100{,}000 $$

**Step 3. Capacity from Shannon.**

$$ C=B\log_2(1+\text{SNR})=2\times10^6\times\log_2(100{,}001) $$
$$ =2\times10^6\times16.61\approx33.2\text{ Mbps} $$

**Step 4. Signal levels from Nyquist.** Shannon gives the upper limit, so choose a rate just below it: **32 Mbps**.

$$ 32\times10^6=2\times2\times10^6\times\log_2L $$
$$ \log_2L=8\;\Rightarrow\;L=2^8=256 $$

:::ans Answer
Capacity ≈ 33.2 Mbps. Use about 32 Mbps with **256 signal levels**.
:::

:::note If you put 33.2 Mbps into Nyquist
Then $\log_2L=8.3$ and $L\approx316$. The number of levels must be a power of 2, and 512 would go over the Shannon limit, so take 256.
:::

:::bn
এই ধরনের প্রশ্নে সবসময় দুই ধাপ: **Shannon দিয়ে সীমা**, তারপর **Nyquist দিয়ে level**।

দুইটা ভুল এড়াও: (১) bandwidth 4 MHz না, $4-2=2$ MHz। (২) Shannon-এ 50 বসাবে না, আগে dB থেকে ratio করো: $10^{50/10}=10^5$।
:::

## 4(b) | 2 marks · CO3 | impairment-and-data-rate#noise Noise
:::ask
Explain different types of noises that might cause transmission impairment.
:::

**Noise** is any unwanted signal that mixes with the original signal during transmission.

- **Thermal noise:** electrons move randomly in the wire and create an extra signal. It is always present.
- **Induced noise:** comes from motors and electrical appliances. The device acts like a sending antenna and the cable like a receiving antenna.
- **Crosstalk:** the signal in one wire affects the wire next to it.
- **Impulse noise:** a sudden spike with high energy and a very short time, from power lines or lightning.

```fig plot
title Thermal: small, always there
x 0 1
y -1.6 1.6
f sin(2*PI*2*x) | d
f sin(2*PI*2*x)+0.2*n(floor(x*80))
---
title Impulse: one strong spike
x 0 1
y -1.6 3.7
f sin(2*PI*2*x) | d
f sin(2*PI*2*x)+2.4*exp(-1800*(x-0.62)*(x-0.62))
```

:::bn
প্রতিটা noise-এর জন্য দুইটা কথা লেখো: **কোথা থেকে আসে** আর **কী করে**। Thermal আসে তারের ভেতরের electron থেকে, induced আসে motor থেকে, crosstalk আসে পাশের তার থেকে, impulse আসে বজ্রপাত বা power line থেকে।
:::

## 5(a) | 3 marks · CO3 | line-coding#manchester Differential Manchester, line-coding#nrz NRZ-I, line-coding#mlt3 MLT-3
:::ask
Analyze and Draw the Line Coding of the bits 100101010110:
I. Differential Manchester
II. NRZ (I)
III. MLT-3
:::

| Scheme | Bit 0 | Bit 1 |
|---|---|---|
| Differential Manchester | Change at the start (and in the middle) | Change only in the middle |
| NRZ-I | No change | Change at the start |
| MLT-3 | No change | Next level in the loop 0, +V, 0, −V |

**Assume** the level before the first bit is +V for differential Manchester and NRZ-I. MLT-3 starts at 0 and goes to +V first.

```wave
100101010110 dman,nrzi,mlt3
```

:::more Bit by bit
```wsteps
100101010110 dman,nrzi,mlt3
```
:::

:::bn
NRZ-I আর MLT-3 দুটোতেই **0 মানে চুপ, 1 মানে নড়ো**। পার্থক্য হলো NRZ-I দুইটা level-এ লাফায় (+V, −V), আর MLT-3 তিনটা level-এ ঘোরে (0, +V, 0, −V)।

তাই এক সাথে আঁকলে দুটোর পরিবর্তনের জায়গা একদম এক লাইনে থাকবে। না থাকলে কোথাও ভুল আছে।
:::

## 5(b) | 2 marks · CO3 | impairment-and-data-rate#nyquist Nyquist
:::ask
What is the maximum data rate of a channel with a bandwidth of 200 KHz if we use four levels of digital signaling?
:::

No noise is mentioned, so use **Nyquist**.

$$ C=2\times B\times\log_2L=2\times200{,}000\times\log_24 $$
$$ =2\times200{,}000\times2=800{,}000\text{ bps} $$

:::ans Answer
800 kbps
:::

:::bn
Noise বা SNR দেওয়া নেই, level দেওয়া আছে। তাই **Nyquist**। $\log_24=2$, অর্থাৎ প্রতি level-এ 2 bit।
:::
