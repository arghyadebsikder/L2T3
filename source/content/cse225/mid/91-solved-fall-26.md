---
title: Solved Mid: Fall 26
short: Fall 26
key: F26
meta: Batch 68 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/1836
desc: Star topology, transmission modes, OSI matching, port addressing, spectrum, dB, NRZ-I, MLT-3 and PCM
---
## 1(a) | 3 marks · CO1 | overview#star Star topology
:::ask
A university is establishing a network for a newly built computer laboratory with 40 computers. The network administrator wants the network to be easy to manage and troubleshoot. If one student’s computer or its connection fails only that connection will be disrupted, the remaining computers should continue communicating. The administrator also expects that computers may be added or removed from the laboratory in the future. However, the university wants to avoid installing multiple connections between every pair of computers because of cost and maintenance complexity.
From the above scenario, analyze and explain the network topology. And what could be the possible advantages, disadvantages and applications of using this topology?
:::

**The topology is a star.** Every computer has its own point-to-point link to one central device (hub or switch). To reach another computer, data goes to the hub and the hub passes it on.

```fig topo t=star n=8
```

**Matching the story to the topology**

| Need in the scenario | Why star fits |
|---|---|
| Easy to manage and troubleshoot | All cables meet at one place |
| One failure must not disturb the others | Each computer has its own cable |
| Computers will be added or removed | Plug or unplug one cable at the hub |
| No links between every pair | Rules out mesh. Star needs only **40** cables; a mesh needs $\frac{40\times39}2=780$ |

**Advantages**
- Easy to install, manage and extend
- A broken cable affects only one computer
- Faults are easy to find and isolate
- Fast data transfer

**Disadvantages**
- If the hub or switch fails, the whole network is down
- Needs more cable than a bus or ring
- The hub or switch is an extra cost

**Applications:** computer labs, offices, schools, home networks and most Ethernet LANs.

:::bn
গল্পের প্রশ্নে আগে **clue** গুলো দাগ দাও। এখানে তিনটা clue: “একটা নষ্ট হলে বাকিরা চলবে”, “পরে computer যোগ বা বাদ দেওয়া যাবে”, আর “সবার সাথে সবার তার লাগানো যাবে না”।

প্রথম দুইটা দেখে mesh আর star দুটোই মাথায় আসে। তৃতীয়টা mesh বাদ দিয়ে দেয়। তাই উত্তর **star**। 40 বনাম 780 তারের হিসাবটা লিখলে উত্তর অনেক শক্ত হয়।
:::

## 1(b) | 2 marks · CO1 | overview#data-flow Data flow
:::ask
A manufacturing plant uses two different communication arrangements. In System A, a sensor sends production measurements to a control computer, while the computer never transmits information to that sensor. In System B, two industrial controllers exchange commands and responses, and both can send and receive information simultaneously.
Analyze the appropriate transmission mode (simplex, half-duplex, or full-duplex) for this scenario and justify your selection.
:::

| System | Mode | Reason |
|---|---|---|
| **A:** sensor → computer | **Simplex** | Data moves in one direction only. The computer never sends anything back. The whole channel capacity is used for that direction. |
| **B:** controller ⇄ controller | **Full-duplex** | Both send and receive **at the same time**. The capacity is divided between the two directions, like a telephone call. |

**Why not half-duplex?** In half-duplex both sides can send, but only one at a time, like a walkie-talkie. System A never needs the second direction, and System B needs both directions together.

:::bn
দুইটা শব্দই উত্তর বলে দেয়। “never transmits” মানে একমুখী, অর্থাৎ **simplex**। “simultaneously” মানে একই সময়ে দুই দিকে, অর্থাৎ **full-duplex**। যদি “একজন শেষ করলে আরেকজন” বলত, তাহলে half-duplex হতো।
:::

## 2(a) | 3 marks · CO2 | osi-model#which Which layer is it?
:::ask
Identify the following functions to the appropriate OSI model
A. It uses a mechanism to recognize duplicate frames.
B. A web application requests information from the remote server.
C. The communication interaction between two applications is unexpectedly terminated.
D. Data translation, encode and conversion.
E. Determining the best route to forward packets across the internet.
F. Breaks the data into manageable segments and provides mechanisms for reliable delivery.
:::

| | Layer | Reason |
|---|---|---|
| **A** | Data link (2) | The word **frame**. Error control here also removes duplicates. |
| **B** | Application (7) | It is the user’s program that asks for a network service. |
| **C** | Session (5) | This layer opens, manages and ends the dialog between two applications. |
| **D** | Presentation (6) | Translation, encoding and conversion of formats. |
| **E** | Network (3) | **Routing** of **packets** from source to destination. |
| **F** | Transport (4) | **Segmentation** and reliable end-to-end delivery. |

:::bn
প্রতিটা layer-এর একটা করে **চাবি শব্দ** মনে রাখো: frame = Data link, packet/route = Network, segment/port = Transport, dialog/checkpoint = Session, translation/encryption = Presentation, user program = Application, bit/signal = Physical।
:::

## 2(b) | 2 marks · CO2 | tcp-ip-addressing#hop Which address changes on the way?
:::ask
Assume that the communication is between a process running at computer A with port address i and a process running at computer D with port address j. Illustrate the contents of segments, packets and frames at the network, data link, and transport layer for each hop. Explain with appropriate figure.
:::

Take a simple path: A → LAN 1 → router R1 → LAN 2 → D. The question gives no physical addresses, so assume A = 40, R1 = 42 on LAN 1 and 82 on LAN 2, and D = 80.

```fig boxes cap="One router, so there are two hops"
alt Computer A connected through LAN 1 to router R1 and through LAN 2 to computer D
a "A|port i" 0 10 84 48
l1 "LAN 1" 140 16 84 36 soft
r "R1" 284 10 70 48 round
l2 "LAN 2" 410 16 84 36 soft
d "D|port j" 550 10 84 48
a -- l1
l1 -- r
r -- l2
l2 -- d
text 100 28 "40" s
text 258 28 "42" s
text 366 28 "82" s
text 524 28 "80" s
```

| Unit | Layer | Hop 1: A → R1 | Hop 2: R1 → D |
|---|---|---|---|
| **Segment** | Transport | dest j · source i · data | the same |
| **Packet** | Network | dest D · source A · segment | the same |
| **Frame** | Data link | dest **42** · source **40** · packet · trailer | dest **80** · source **82** · packet · trailer |

```html
<p style="margin-bottom:4px"><b>Hop 1</b></p><div style="overflow-x:auto"><div class="pdu"><i class="new">42 | 40</i><i>D | A</i><i>j | i</i><i class="msg">Data</i><i class="new">T2</i></div></div>
<p style="margin-bottom:4px"><b>Hop 2</b></p><div style="overflow-x:auto"><div class="pdu"><i class="new">80 | 82</i><i>D | A</i><i>j | i</i><i class="msg">Data</i><i class="new">T2</i></div></div>
```

- The router removes the old frame, reads the logical address D, and makes a **new frame** for the next link. So **physical addresses change at every hop**.
- **Logical addresses (A, D) and port addresses (i, j) do not change.** The router never opens the segment.
- At D, port **j** tells the transport layer which process gets the data.

:::bn
একটা চিঠির কথা ভাবো। ভেতরের খামে লেখা আছে শেষ ঠিকানা (logical address) আর কার হাতে যাবে (port)। বাইরের খামে লেখা থাকে শুধু পরের post office-এর ঠিকানা (physical address)।

প্রতিটা router বাইরের খামটা ফেলে নতুন খাম লাগায়। তাই **physical বদলায়, logical আর port বদলায় না**। প্রশ্নে physical address দেয়নি, তাই নিজে ধরে নিয়ে “assume” লিখে দাও।
:::

## 3(a) | 3 marks · CO3 | data-and-signals#bandwidth Bandwidth
:::ask
A non-periodic composite signal contains frequencies ranging from 10 kHz to 50 kHz. The peak amplitude is 25V at 10 kHz and 50 kHz, while it reaches 40V at 30 kHz. Assuming a gradual change in amplitude from the minimum to maximum, illustrate the frequency spectrum for this signal and discuss the range of amplitudes.
:::

The signal is **nonperiodic**, so it has *every* frequency between 10 and 50 kHz. The spectrum is a continuous **curve**, not separate spikes.

```spectrum
{x0:0,x1:60,ymax:46,xl:'frequency (kHz)',yl:'amplitude',xt:[10,30,50],yt:[25,40],yu:' V',area:[[10,25],[30,40],[50,25]],band:[10,50,'bandwidth 40 kHz'],w:500,h:240}
```

$$ B=f_h-f_l=50-10=40\text{ kHz} $$

**Range of amplitudes**
- Smallest: **25 V** at the two ends, 10 kHz and 50 kHz
- Largest: **40 V** in the middle, at 30 kHz
- The amplitude rises by 15 V over 20 kHz and then falls by 15 V, so the curve is symmetric around 30 kHz
- Below 10 kHz and above 50 kHz the amplitude is 0, because the signal has no such frequencies

:::ans Answer
Amplitudes lie between 25 V and 40 V, and the bandwidth is 40 kHz.
:::

:::bn
**Periodic হলে spike, nonperiodic হলে curve।** এটাই মূল কথা। দুই মাথায় 25 V, মাঝখানে 40 V। এই তিনটা বিন্দু বসিয়ে সোজা দাগ দিয়ে জুড়ে দাও।

খেয়াল করো, দুই মাথায় amplitude শূন্য না, 25 V। তাই আকৃতিটা ত্রিভুজ না, একটা বাড়ির মতো।
:::

## 3(b) | 2 marks · CO3 | impairment-and-data-rate#latency Latency
:::ask
If the bandwidth of the channel is 16 Kbps, how long does it take to send a frame of 500,000 bits out of this device?
:::

“Send out of this device” means **transmission time**.

$$ \text{Transmission time}=\frac{\text{message size}}{\text{bandwidth}}=\frac{500{,}000\text{ bits}}{16{,}000\text{ bps}}=31.25\text{ s} $$

:::ans Answer
31.25 seconds
:::

:::bn
“out of this device” মানে device থেকে সব bit বের করে দিতে কত সময় লাগে, অর্থাৎ **transmission time**। দূরত্ব দেওয়া নেই, তাই propagation time লাগবে না। Size আগে থেকেই bit-এ আছে, তাই 8 দিয়ে গুণ করতে হবে না।
:::

## 4(a) | 3 marks · CO3 | impairment-and-data-rate#decibel Decibel tricks
:::ask
A signal has passed through three cascaded amplifiers, each with a 4 dB gain. What is the total gain? How much is the signal amplified? If the original signal power is 200 mW, what is the power of the amplified signal?
:::

**1. Total gain.** Decibels add up.

$$ 4+4+4=12\text{ dB} $$

**2. How many times is it amplified?**

$$ 12=10\log_{10}\frac{P_2}{P_1}\;\Rightarrow\;\frac{P_2}{P_1}=10^{1.2}=15.85 $$

**3. Output power.**

$$ P_2=15.85\times200\text{ mW}\approx3170\text{ mW}=3.17\text{ W} $$

```sim db p=200 s=4,4,4
```

:::ans Answer
Total gain 12 dB. The power becomes about 15.85 times larger. Output ≈ 3.17 W.
:::

:::bn
dB-এর সুবিধা হলো **গুণের বদলে যোগ** করলেই হয়। তিনটা 4 dB মানে 12 dB, এখানে $4^3$ বা $4\times4\times4$ করা ভুল।

তারপর dB থেকে আসল অনুপাত বের করতে 10 দিয়ে ভাগ করে $10^x$ নাও: $10^{12/10}=15.85$। শেষে original power দিয়ে গুণ।
:::

## 4(b) | 2 marks · CO3 | impairment-and-data-rate#nyquist Nyquist, impairment-and-data-rate#shannon Shannon
:::ask
Analyze the capacity for the noise less communication channel.
:::

For a **noiseless** channel use the **Nyquist** formula:

$$ C=2\times B\times\log_2L $$

- $B$ is the bandwidth in Hz and $L$ is the number of signal levels.
- Capacity grows in direct proportion to the **bandwidth**.
- Capacity also grows with the **levels**, but slowly: doubling L adds only 1 more bit per level.

**Example:** B = 3000 Hz. With 2 levels $C=6000$ bps. With 4 levels $C=12{,}000$ bps.

**What does “no noise” mean for the limit?** With no noise, SNR = ∞. Shannon gives $C=B\log_2(1+\infty)=\infty$. So in theory there is no upper limit: you could keep adding levels. In real life every channel has noise, and the receiver cannot tell apart too many levels.

:::ans Answer
$C=2B\log_2L$. The capacity is limited only by the bandwidth and the number of levels, not by noise.
:::

:::bn
Noiseless = **Nyquist**, noisy = **Shannon**। এই জোড়াটা মুখস্থ রাখো।

Noise না থাকলে level যত খুশি বাড়ানো যায়, তাই তাত্ত্বিকভাবে capacity অসীম। কিন্তু বাস্তবে noise থাকেই। তাই Nyquist দিয়ে level ঠিক করি, আর Shannon দিয়ে সর্বোচ্চ সীমা দেখি।
:::

## 5(a) | 3 marks · CO3 | line-coding#nrz NRZ-I, line-coding#manchester Differential Manchester, line-coding#mlt3 MLT-3
:::ask
Analyze and Draw the Line Coding of the bits $(BD)_{16}$
I. NRZ-I
II. Differential Manchester
III. MLT-3
:::

**Step 1. Hex to binary.** B = 1011 and D = 1101, so $(BD)_{16}=10111101$.

**Step 2. The rules**

| Scheme | Bit 0 | Bit 1 |
|---|---|---|
| NRZ-I | No change | Change at the start of the bit |
| Differential Manchester | Change at the start of the bit | No change at the start |
| MLT-3 | No change | Move to the next level in the loop 0, +V, 0, −V |

Differential Manchester also *always* changes in the **middle** of every bit.

**Step 3. Draw.** Assume the level before the first bit is +V for NRZ-I and differential Manchester. MLT-3 starts at 0, and its last non-zero level was −V.

```wave
10111101 nrzi,dman,mlt3
```

:::more Bit by bit
```wsteps
10111101 nrzi,dman,mlt3
```
:::

:::note Different start, same rule
If you start from −V the whole picture turns upside down. That is also correct. Write down the level you assumed.
:::

:::bn
আগে hex-কে binary করো (প্রতি digit ৪ bit), তারপর bit গুলোর মাঝে dotted line টেনে নাও।

**NRZ-I:** 1 এলে উল্টাও, 0 এলে থাকো।
**Differential Manchester:** মাঝখানে সবসময় উল্টাবে। শুরুতে উল্টাবে শুধু 0 হলে। (NRZ-I এর ঠিক উল্টো)
**MLT-3:** 1 এলে পরের ধাপে যাও: 0 → +V → 0 → −V → 0। 0 এলে যেখানে আছো সেখানেই থাকো।
:::

## 5(b) | 2 marks · CO3 | pcm-and-transmission#pcm Pulse code modulation
:::ask
A telecommunications engineer is designing a digital communication system to transmit voice signals over a digital network. The engineer converts the continuous voice signal into digital form before transmission.
Examine the steps of the PCM modulation technique used in this process.
:::

**PCM (pulse code modulation)** turns an analog signal into bits in three steps.

```fig boxes
alt PCM encoder: analog voice, sampling, quantizing, encoding, bits
a "Analog|voice" 0 6 82 46
b "Sampling" 116 6 92 46 soft
c "Quantizing" 250 6 100 46 soft
d "Encoding" 392 6 92 46 soft
e "11…1100|bits" 518 6 90 46
a -> b
b -> c : PAM
c -> d
d -> e
```

1. **Sampling.** Measure the signal at equal intervals. The rate must be at least **twice the highest frequency**. Voice goes up to 4 kHz, so 8000 samples per second. The result is a PAM signal, which is still analog.
2. **Quantizing.** Divide the voltage range into $L$ zones of height $\Delta=\frac{V_{max}-V_{min}}L$ and move each sample to the middle of its zone. The small difference is the *quantization error*.
3. **Encoding.** Write the zone number of each sample in $n_b=\log_2L$ bits.

**For voice:** $8000\text{ samples/s}\times8\text{ bits}=64$ kbps.

:::ans Answer
Sampling → quantizing → encoding. The receiver does the reverse and uses a low-pass filter to smooth the result.
:::

:::bn
সহজ করে: **মাপো → কাছের দাগে বসাও → নম্বরটা binary-তে লেখো**।

Sampling মানে নির্দিষ্ট সময় পর পর মাপা (কমপক্ষে $2f_{max}$ হারে)। Quantizing মানে যে মান পেলে সেটাকে সবচেয়ে কাছের level-এ বসানো। Encoding মানে সেই level-এর নম্বর bit দিয়ে লেখা। ক্রমটা ভুল কোরো না: quantizing আগে, encoding পরে।
:::
