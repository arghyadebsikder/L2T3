---
title: Solved Final: Fall 25
short: Fall 25
key: F25
meta: Batch 66 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/1073
desc: Constellations, best keying method, 16-QAM, FDM, TDM, WDM, Hamming codeword, checksum, poll and select, CSMA/CD
---
## 1(a) | 4 marks · CO3 | digital-to-analog#constellation Constellation diagram
:::ask
Illustrate the constellation diagram for the following cases. Find the peak amplitude value for each case and define the type of modulation technique. The numbers in parentheses define the values of I and Q respectively.
**A.** Two points at (3, 0) and (2, 0)
**B.** Two points at (2, 0) and (−2, 0)
**C.** Four points at (4, 4), (−4, 4), (−4, −4) and (4, −4)
**D.** Two points at (0, 4) and (0, −4)
:::

**Plan:** find the distance $\sqrt{I^2+Q^2}$ and the angle of every point. Then see which one changes.

```fig con z=230
A | 3,0,(3, 0); 2,0,(2, 0)
B | 2,0,(2, 0); -2,0,(−2, 0)
C | 4,4,(4, 4); -4,4,(−4, 4); -4,-4,(−4, −4); 4,-4,(4, −4)
D | 0,4,(0, 4); 0,-4,(0, −4)
```

| | Amplitudes | Phases | What changes | Type | Peak amplitude |
|---|---|---|---|---|---|
| A | 3 and 2 | both 0° | amplitude | **ASK** | **3** |
| B | 2 and 2 | 0° and 180° | phase | **BPSK** | **2** |
| C | all $\sqrt{16+16}=5.66$ | 45°, 135°, 225°, 315° | phase | **QPSK** (= 4-QAM) | **5.66** |
| D | 4 and 4 | 90° and 270° | phase | **BPSK** | **4** |

:::ans Answer
A: ASK, peak 3. B: BPSK, peak 2. C: QPSK (4-QAM), peak $4\sqrt2\approx5.66$. D: BPSK on the quadrature axis, peak 4.
:::

:::bn
এই প্রশ্নটা প্রায় হুবহু প্রতি semester-এ আসে, শুধু সংখ্যা বদলায়। C-এর peak amplitude 4 না, $\sqrt{4^2+4^2}=5.66$।
:::

## 1(b) | 4 marks · CO3 | digital-to-analog#compare Which one is best
:::ask
Among ASK, FSK and PSK modulation techniques, which one provides the best overall performance? Analyze each technique with figures and discuss their advantages, disadvantages and typical applications to support your justification.
:::

**Step 1. The same bits, three ways.**

```fig key ty=ask bits=10110 rows=data,mod
```

```fig key ty=fsk bits=10110 rows=mod
```

```fig key ty=psk bits=10110 rows=mod
```

**Step 2. Compare.**

| | ASK | FSK | PSK |
|---|---|---|---|
| Changes | amplitude | frequency | phase |
| Bandwidth | $(1+d)S$ | $(1+d)S+2\Delta f$ | $(1+d)S$ |
| Advantages | simplest, cheapest, saves power when sending 0 | not disturbed by amplitude noise | not disturbed by amplitude noise **and** no extra bandwidth. Easily extended to QPSK for 2 bits in each element |
| Disadvantages | noise and fading change the amplitude directly | needs the most bandwidth | complex receiver that must know the exact phase |
| Applications | optical fibre, RFID, remote controls | caller ID, old modems, pagers, Bluetooth (GFSK) | Wi-Fi, satellite, GPS, contactless cards |

**Step 3. Judge.** Two things matter most: errors and bandwidth.

- ASK saves bandwidth but fails against noise.
- FSK survives noise but wastes bandwidth.
- **PSK is good at both.** For the same peak amplitude $A$ its two points are $2A$ apart, while the two points of on-off ASK are only $A$ apart. The farther the points, the harder it is for noise to mix them up.

```fig con set=ook,bpsk z=210
```

:::ans Answer
**PSK** gives the best overall performance: low error rate like FSK, small bandwidth like ASK, and it can carry more bits in each element. Its only real price is a more complex receiver.
:::

## 1(c) | 2 marks · CO3 | digital-to-analog#qam QAM
:::ask
Illustrate the constellation diagram for 16-QAM for the following cases:
**A.** 2 amplitude levels and 8 phase angles, and
**B.** 4 amplitude levels and 4 phase angles.
:::

In both cases amplitudes × phases = 16, so **every** combination has a dot.

```fig con set=q16b,q16r z=270
```

:::ans Answer
**A:** 2 circles × 8 directions (every 45°) = 16 dots. **B:** 4 circles × 4 directions (every 90°) = 16 dots. Each dot carries $\log_216=4$ bits.
:::

## 2(a) | 4 marks · CO3 | fdm-wdm#fdm FDM, fdm-wdm#examples Calculating the bandwidth
:::ask
Analyze FDM (MUX and DEMUX) with a diagram, considering a system with three voice channels, each occupying 4 kHz of bandwidth and including a 1 kHz guard band.
:::

**Step 1. The idea.** In FDM all channels are sent at the same time, each in its own part of the frequency range. Guard bands keep them apart.

**Step 2. Bandwidth.** Three channels have two guard bands between them.

$$ B=3\times4+2\times1=14\text{ kHz} $$

If the link starts at 20 kHz (any free place will do):

```fig bands
ch "Voice 1" 20 24
gap 24 25
ch "Voice 2" 25 29
gap 29 30
ch "Voice 3" 30 34
link "14 kHz" 20 34
```

**Step 3. MUX and DEMUX.**

```fig fdmx
```

| MUX (sender) | DEMUX (receiver) |
|---|---|
| Each 0–4 kHz voice modulates its own carrier, so voice 1 moves to 20–24, voice 2 to 25–29, voice 3 to 30–34 kHz | Three bandpass filters separate the bands 20–24, 25–29 and 30–34 kHz |
| The three modulated signals are added to one composite signal | Demodulators remove the carriers and give back the 0–4 kHz voices |

:::ans Answer
The link needs **14 kHz**. The MUX modulates the three voices onto different carriers and adds them. The DEMUX uses filters to separate them and demodulators to recover the voices.
:::

## 2(b) | 4 marks · CO3 | tdm#synchronous The four questions
:::ask
We need to use synchronous TDM and combine 20 digital sources, each of 100 kbps. Each output slot carries 2 bits from each digital source, but one extra bit is added to each frame for synchronization. Solve the following questions:
**A.** What is the size of an output frame in bits?
**B.** What is the output frame rate?
**C.** What is the duration of an output frame?
**D.** What is the output data rate?
:::

**Given:** $n=20$, $R=100$ kbps, $k=2$ bits, $s=1$ bit.

| Question | Calculation | Answer |
|---|---|---|
| A. Frame size | $20\times2+1$ | **41 bits** |
| B. Frame rate | $100\,000\div2$ | **50,000 frames/s** |
| C. Frame duration | $1\div50\,000$ s | **20 µs** |
| D. Output data rate | $50\,000\times41$ | **2.05 Mbps** |

:::ans Answer
A. 41 bits. B. 50,000 frames per second. C. 20 µs. D. 2.05 Mbps.
:::

**Check:** data 20 × 100 kbps = 2 Mbps, plus 50,000 sync bits per second = 0.05 Mbps. Total 2.05 Mbps ✓

## 2(c) | 2 marks · CO3 | fdm-wdm#wdm Wavelength division multiplexing
:::ask
Which modulation technique is used in optical fiber communication, and what is the reason for using it?
:::

**WDM (wavelength division multiplexing).** Several beams of light with different wavelengths travel in one fibre. Each beam is switched on and off by its own data (ASK/OOK).

```fig wdm
```

**Reason:** a fibre can carry far more data than one signal needs. A separate fibre for each signal would be expensive. Beams of different wavelengths do not mix, so many of them can share one fibre, and a simple prism can combine and separate them ($\lambda=c/f$).

:::ans Answer
**WDM**, because it uses the very high bandwidth of the fibre fully and avoids laying more cable.
:::

## 3(a) | 4 marks · CO4 | error-detection#hamming Hamming code
:::ask
Given an 8-bit Hamming codeword: **10101011**
**A.** Determine the original transmitted message (i.e. extract the data bits after identifying the parity bits).
**B.** If the 5th bit of the transmitted message becomes corrupted during transmission, use the Hamming error-detection process to determine the error position detected by the code.
:::

**Step 1. Find the parity bits.** Number the bits from the **left**. Positions 1, 2, 4 and 8 (powers of 2) are parity. The others are data.

| Position | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Bit | 1 | 0 | **1** | 0 | **1** | **0** | **1** | 1 |
| Role | P1 | P2 | data | P4 | data | data | data | P8 |

**A.** Data = positions 3, 5, 6, 7 = **1101**.

**Step 2. Is the codeword correct?**

| Check | Bits | 1s | |
|---|---|---|---|
| P1: 1, 3, 5, 7 | 1, 1, 1, 1 | 4 | even ✓ |
| P2: 2, 3, 6, 7 | 0, 1, 0, 1 | 2 | even ✓ |
| P4: 4, 5, 6, 7 | 0, 1, 0, 1 | 2 | even ✓ |

**Step 3. Damage the 5th bit:** 1010**1**011 becomes 1010**0**011.

| Check | Bits | 1s | Result |
|---|---|---|---|
| P1: 1, 3, 5, 7 | 1, 1, **0**, 1 | 3 | odd → **1** |
| P2: 2, 3, 6, 7 | 0, 1, 0, 1 | 2 | even → **0** |
| P4: 4, 5, 6, 7 | 0, **0**, 0, 1 | 1 | odd → **1** |

$$ (\text{P4 P2 P1})=101_2=5 $$

:::ans Answer
**A.** The data bits are **1101**.
**B.** P1 and P4 fail, so the error is at position $1+4=\mathbf5$. Flip that bit back.
:::

:::note About the 8th bit
Four data bits need only three parity bits (P1, P2, P4), a 7-bit code. P8 would check positions 8 and above, which is only itself, so it cannot help to find an error in positions 1 to 7. With even parity it should even be 0. The answer comes from P1, P2 and P4.
:::

:::more What if I number from the right?
Then the given word fails checks P1 and P8 before anything is damaged, so it would not be a valid codeword. That is why this answer numbers from the left. If your class always numbers from the right, the bits at positions 7, 6, 5, 3 are 0, 1, 0, 0.
:::

:::bn
যে bit নষ্ট হয়েছে সেটা যেসব দলে আছে শুধু সেই দলগুলোই অভিযোগ করবে। 5 = 4 + 1, তাই 5 নম্বর bit নষ্ট হলে P4 আর P1 মেলে না। উল্টো দিকে, P4 আর P1 না মিললে ভুল হলো 4 + 1 = 5 নম্বরে।
:::

## 3(b) | 4 marks · CO4 | crc-checksum#checksum Checksum
:::ask
Suppose a sender transmits the following data words (in decimal): 5, 2, 8, 11 and 7. Apply the checksum at the sender side and verify it at the receiver side.
:::

The largest number is 11, so 4-bit words are enough ($m=4$).

:::cols 2
:::div
**Sender**

| Step | Binary | Decimal |
|---|---|---|
| 5 + 2 + 8 + 11 + 7 | 100001 | 33 |
| Wrap | 0001 + 10 = **0011** | 3 |
| Complement | **1100** | **12** |
:::
:::div
**Receiver**

| Step | Binary | Decimal |
|---|---|---|
| 33 + 12 | 101101 | 45 |
| Wrap | 1101 + 10 = **1111** | 15 |
| Complement | **0000** | **0** |
:::
:::

:::ans Answer
Checksum = **12** (1100). The sender transmits 5, 2, 8, 11, 7, **12**. The receiver gets **0**, so the data is accepted.
:::

**Quick check:** the wrapped sum 3 plus the checksum 12 is 15 = 1111 ✓

:::bn
4 bit-এর বেশি হলে বাম দিকের বাড়তি bit-গুলো কেটে নিচে এনে যোগ করতে হয়: 10 0001 → 0001 + 10 = 0011। তারপর সব bit উল্টে দিলেই checksum।
:::

## 3(c) | 2 marks · CO4 | error-detection#parity2 Two-dimensional parity
:::ask
Apply the concept of even parity to the following message bits: 1110010, 1010101, 1010001. Determine your transmitted bits if you use 2-D (even) parity.
:::

| Data | Number of 1s | Row parity |
|---|---|---|
| 1 1 1 0 0 1 0 | 4 (even) | **0** |
| 1 0 1 0 1 0 1 | 4 (even) | **0** |
| 1 0 1 0 0 0 1 | 3 (odd) | **1** |
| **1 1 1 0 1 1 0** | column parity | **1** |

For example, the first column is 1, 1, 1: three 1s, odd, so its parity is 1.

:::ans Answer
Transmitted: **11100100 10101010 10100011 11101101**
:::

## 4(a) | 4 marks · CO4 | controlled-access#polling Polling
:::ask
Compare Poll and Select with appropriate figures.
:::

In **polling** one device is the **primary** and the others are **secondary**. All data passes through the primary, and it decides who may use the link. It has two functions.

:::cols 2
:::div
**Select:** “I have something for you. Are you ready?”

```fig msgs g=120
actors Primary A B
Primary -> B : SEL
B -> Primary : ACK
Primary -> B : Data
B -> Primary : ACK
```
:::
:::div
**Poll:** “Do you have anything to send?”

```fig msgs g=120
actors Primary A B
Primary -> A : Poll
A -> Primary : NAK
Primary -> B : Poll
B -> Primary : Data
Primary -> B : ACK
```
:::
:::

**In the figures:** in *Select* the primary first sends SEL to B, so that B can prepare. B answers ACK, then the data goes. In *Poll* the primary asks A first. A has nothing and answers NAK. Then the primary asks B, and B answers with its data.

:::ans Answer
| | Select | Poll |
|---|---|---|
| Used when | the primary has data to send | the primary wants to receive data |
| Direction of data | primary → secondary | secondary → primary |
| First frame | SEL, with the address of the secondary | Poll, to each secondary in turn |
| Positive answer | ACK (ready to receive) | the data frame itself |
| Negative answer | not ready, no data is sent | NAK (nothing to send), then the next one is polled |
| Final ACK from | the secondary | the primary |
| Both | controlled by the primary, no collisions. If the primary fails, the system goes down | the same |
:::

## 4(b) | 4 marks · CO4 | random-access#cd CSMA/CD
:::ask
Which of the CSMA (CSMA/CD or CSMA/CA) is used in traditional Ethernet? Analyze that with proper figures.
:::

**CSMA/CD.** The same question came again in [[solved-fall-26#4b|Fall 26 Q4(b)]].

**Why:** Ethernet uses a cable. A station can hear the line while it sends. If the energy on the line is higher than its own signal, there is a collision. It does not need to wait for an ACK to know.

```fig spacetime cap="C started because the signal of B had not arrived yet. Both stations will soon notice the collision."
```

```fig boxes
size 590 396
a "Frame ready, K = 0" 370 0 200 36 round
b "Use a persistence method" 370 66 200 40
c "Send and listen|at the same time" 370 142 200 50 acc
d "Collision?" 370 240 200 66 dia
e "Success" 370 352 200 38 round
j "Send a jamming signal" 130 252 180 42 warm
k "K = K + 1" 130 200 180 32
q "K < 15?" 130 130 180 52 dia
w "Choose R, wait TB = R × Tfr" 110 66 210 40
x "Abort" 0 352 90 38 round
a -> b
b -> c
c -> d
d -> e : no
d -> j : yes
j -> k
k -> q
q -> w : yes
w -> b
q -> x : no | side m=0.5
```

| Step | What the station does |
|---|---|
| Carrier sense | listens first and starts only when the line is idle |
| Collision detection | keeps listening while sending |
| Jamming signal | after a collision it stops and warns everybody |
| Backoff | waits $T_B=R\times T_{fr}$ with a random $R$ from 0 to $2^K-1$, then tries again |

:::ans Answer
**CSMA/CD** is used in traditional Ethernet, because on a wire a station can detect a collision while it sends, stop early, and save time.
:::

## 4(c) | 2 marks · CO4 | random-access#persistence Persistence methods
:::ask
Compare persistent and non-persistent CSMA. Which technique is better, and what is the reason for its improved performance?
:::

```fig persist
```

| | (1-)persistent | Non-persistent |
|---|---|---|
| Channel busy | keeps listening | goes away and senses again after a random time |
| Channel idle | sends at once | sends at once |
| Collisions | high: all waiting stations start together | low: stations come back at different times |
| Idle channel | almost no wasted time | time is wasted |

:::ans Answer
**Non-persistent is better when there is much traffic,** because the random waiting time spreads the stations, so two of them rarely start together. With little traffic, persistent is quicker. **p-persistent** joins the advantages of both.
:::

:::bn
“কোনটা ভালো” প্রশ্নে শুধু নাম লিখলে হবে না, **কেন** সেটা লেখো: random সময় অপেক্ষা করার কারণে দুই station একসাথে শুরু করার সম্ভাবনা কমে যায়, তাই collision কমে।
:::
