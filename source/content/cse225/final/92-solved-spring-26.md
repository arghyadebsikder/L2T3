---
title: Solved Final: Spring 26
short: Spring 26
key: S26
meta: Batch 67 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/1453
desc: Reading constellations, ASK, AM and PM bandwidth, digital hierarchy, TDM, WDM, CRC, Hamming code, CSMA/CA, CDMA
---
## 1(a) | 4 marks · CO3 | digital-to-analog#constellation Constellation diagram
:::ask
Illustrate the constellation diagram for the following cases. Find the peak amplitude value for each case and define the type of modulation technique. The numbers in parentheses define the values of I and Q, respectively.
**A.** Two points at (2, 0) and (3, 0)
**B.** Two points at (3, 0) and (−3, 0)
**C.** Four points at (2, 2), (−2, 2), (−2, −2) and (2, −2)
**D.** Two points at (0, 5) and (0, −5)
:::

**Plan:** for each point find its distance (amplitude) and its direction (phase). Then ask: which of the two changes?

$$ \text{amplitude}=\sqrt{I^2+Q^2} $$

```fig con z=230
A | 2,0,(2, 0); 3,0,(3, 0)
B | 3,0,(3, 0); -3,0,(−3, 0)
C | 2,2,(2, 2); -2,2,(−2, 2); -2,-2,(−2, −2); 2,-2,(2, −2)
D | 0,5,(0, 5); 0,-5,(0, −5)
```

| | Amplitudes | Phases | What changes | Type | Peak amplitude |
|---|---|---|---|---|---|
| A | 2 and 3 | 0° and 0° | only the amplitude | **ASK** | **3** |
| B | 3 and 3 | 0° and 180° | only the phase | **BPSK** | **3** |
| C | all $\sqrt{4+4}=2.83$ | 45°, 135°, 225°, 315° | only the phase | **QPSK** (= 4-QAM) | **2.83** |
| D | 5 and 5 | 90° and 270° | only the phase | **BPSK** | **5** |

:::ans Answer
A: ASK, peak 3. B: BPSK, peak 3. C: QPSK (also called 4-QAM), peak $2\sqrt2\approx2.83$. D: BPSK on the quadrature carrier, peak 5.
:::

:::note A small detail
A is ASK but not OOK, because the smaller amplitude is 2 and not 0. D uses the vertical axis, so its carrier is a cosine instead of a sine. The two phases are still 180° apart.
:::

:::bn
দুইটা প্রশ্ন করলেই technique পেয়ে যাবে: দূরত্ব কি আলাদা? তাহলে **ASK**। কোণ কি আলাদা? তাহলে **PSK**। দুইটাই আলাদা? তাহলে **QAM**।

Peak amplitude মানে সবচেয়ে দূরের dot-এর দূরত্ব। C-তে উত্তর 2 না, $\sqrt{2^2+2^2}=2.83$।
:::

## 1(b) | 4 marks · CO3 | digital-to-analog#ask ASK, digital-to-analog#compare Which one is best
:::ask
Suppose that a digital communication system is used to transmit binary data over a communication channel. The system sends a high-amplitude carrier signal when the bit is 1, and a low (or zero) amplitude signal when the bit is 0. The frequency and phase of the carrier signal remain constant throughout the transmission.
Analyze the transmission technique with figures and discuss its advantages, disadvantages and typical applications to support your justification.
:::

**Step 1. Name it.** Only the **amplitude** changes, so it is **ASK (amplitude shift keying)**. With two levels it is binary ASK. When bit 0 has zero amplitude, it is also called **OOK (on-off keying)**.

**Step 2. Figures.**

```fig key ty=ask bits=10110 rows=data,car,mod cap="Modulated signal = data × carrier"
```

```fig boxes
size 520 116
d "Unipolar NRZ data" 0 14 140 42 soft
x "Multiplier" 200 14 120 42 acc
o "Oscillator|carrier fc" 200 78 120 38 warm
m "ASK signal" 390 14 120 42 none
d -> x
o -> x
x -> m
```

```fig con set=ook z=210
```

$$ B=(1+d)\,S \qquad 0\le d\le1, \quad r=1 $$

**Step 3. Advantages, disadvantages, applications.**

| Advantages | Disadvantages | Applications |
|---|---|---|
| The simplest and cheapest sender and receiver | Highly affected by **noise**, because noise changes the amplitude | Optical fibre: light on, light off |
| Small bandwidth: at $d=0$ it equals the baud rate | Fading and attenuation can turn a 1 into a 0 | RFID tags, car keys, garage doors |
| OOK saves power: nothing is sent for 0 | Only 1 bit for each element, so a low data rate | TV remote controls, simple low-cost radio links |

:::ans Answer
The technique is **ASK (OOK)**. It is good where the channel is clean (optical fibre) or the device must be very cheap. For a noisy radio channel PSK is a better choice.
:::

## 1(c) | 2 marks · CO3 | analog-to-analog#compare AM vs FM vs PM
:::ask
Calculate the bandwidth for the following situations if we need to modulate a 10-kHz voice.
**a.** AM   **b.** PM (set $\beta=5$)
:::

$$ \text{a. } B_{AM}=2B=2\times10=20\text{ kHz} $$
$$ \text{b. } B_{PM}=2(1+\beta)B=2(1+5)\times10=120\text{ kHz} $$

:::ans Answer
AM: **20 kHz**. PM: **120 kHz**.
:::

PM needs 6 times more bandwidth here, but it is much less disturbed by noise.

## 2(a) | 4 marks · CO3 | tdm#hierarchy Digital hierarchy
:::ask
A data communication system uses hierarchical multiplexing techniques to combine multiple low data rate signals into high data rate signals. Analyze the digital hierarchy of telephone companies with a proper flow diagram. Besides, discuss how to find out the bandwidth and overhead for each level.
:::

**Step 1. The flow.** Telephone companies use **TDM** level by level. This is called **digital signal (DS) service**.

```fig hier t=TDM
24 × 64 kbps (DS-0) | DS-1 | 1.544 Mbps | 24 voice channels
4 DS-1 | DS-2 | 6.312 Mbps | 96 voice channels
7 DS-2 | DS-3 | 44.376 Mbps | 672 voice channels
6 DS-3 | DS-4 | 274.176 Mbps | 4032 voice channels
```

**Step 2. The first level.** One voice channel is **DS-0**: 8000 samples per second × 8 bits = 64 kbps.

**Step 3. The rule.** Each level carries its inputs plus some extra bits for synchronization and control.

$$ \text{overhead}=\text{output rate}-(\text{number of inputs}\times\text{input rate}) $$

| Level | Inputs × rate | Data | Actual rate | Overhead of this level |
|---|---|---|---|---|
| DS-1 | 24 × 64 kbps | 1.536 Mbps | 1.544 Mbps | **8 kbps** |
| DS-2 | 4 × 1.544 Mbps | 6.176 Mbps | 6.312 Mbps | **136 kbps** |
| DS-3 | 7 × 6.312 Mbps | 44.184 Mbps | 44.376 Mbps | **192 kbps** |
| DS-4 | 6 × 44.376 Mbps | 266.256 Mbps | 274.176 Mbps | **7.92 Mbps** |

**Step 4. Total overhead,** counted from the voice channels:

| Level | Voice channels × 64 kbps | Total overhead |
|---|---|---|
| DS-1 | 24 → 1.536 Mbps | **8 kbps** |
| DS-2 | 96 → 6.144 Mbps | **168 kbps** |
| DS-3 | 672 → 43.008 Mbps | **1.368 Mbps** |
| DS-4 | 4032 → 258.048 Mbps | **16.128 Mbps** |

:::ans Answer
Multiply the number of voice channels by 64 kbps to get the useful data. Subtract it from the actual rate of the level to get the total overhead: 8 kbps, 168 kbps, 1.368 Mbps and 16.128 Mbps (the numbers of the slide).
:::

**Check for DS-2:** total 168 = 4 × 8 (already inside the four DS-1) + 136 (added now) ✓

## 2(b) | 4 marks · CO3 | tdm#synchronous The four questions
:::ask
We need to use synchronous TDM and combine 10 digital sources, each of 200 kbps. Each output slot carries 2 bits from each digital source, but one extra bit is added to each frame for synchronization. Solve the following questions:
**A.** What is the size of an output frame in bits?
**B.** What is the output frame rate?
**C.** What is the duration of an output frame?
**D.** What is the output data rate?
:::

**Given:** $n=10$ sources, $R=200$ kbps, $k=2$ bits, $s=1$ bit.

| Question | Calculation | Answer |
|---|---|---|
| A. Frame size | $n\times k+s=10\times2+1$ | **21 bits** |
| B. Frame rate | $R\div k=200\,000\div2$ | **100,000 frames/s** |
| C. Frame duration | $1\div100\,000$ s | **10 µs** |
| D. Output data rate | $100\,000\times21$ | **2.1 Mbps** |

```fig boxes
size 560 128
a "Source 1: 200 kbps" 0 0 150 28 none
b "Source 2: 200 kbps" 0 34 150 28 none
c "…" 0 66 150 24 none
d "Source 10: 200 kbps" 0 100 150 28 none
m "Synchronous|TDM MUX" 220 0 110 128 acc
o "2.1 Mbps" 430 48 100 32 none
a -> m
b -> m
d -> m
m -> o
```

:::ans Answer
A. 21 bits. B. 100,000 frames per second. C. 10 µs. D. 2.1 Mbps.
:::

**Check:** data 10 × 200 kbps = 2 Mbps, plus one bit in each of 100,000 frames = 0.1 Mbps. Total 2.1 Mbps ✓

:::bn
Frame rate কেন $R/k$? প্রতিটা source সেকেন্ডে 200,000 bit বানায়, আর এক frame-এ যায় মাত্র 2 bit। তাহলে সব পাঠাতে 100,000টা frame লাগবে। Source কয়টা, সেটা এখানে লাগে না।
:::

## 2(c) | 2 marks · CO3 | fdm-wdm#wdm Wavelength division multiplexing
:::ask
Which modulation technique is used in optical fiber communication? Justify your opinion with proper figures and equations.
:::

**WDM (wavelength division multiplexing).** Each light beam carries one signal, and beams of different colours share one fibre. Every beam is itself switched on and off by its bits (**ASK / OOK**).

```fig wdm
```

$$ \lambda=\frac{c}{f} \qquad\text{for example } f=193.5\text{ THz}:\ \lambda=\frac{3\times10^8}{193.5\times10^{12}}\approx1.55\ \mu\text{m} $$

**Why**

- A fibre has a huge bandwidth. One signal would waste most of it.
- Different frequency means different wavelength, and a **prism** bends each wavelength by a different angle. So light can be combined and separated without electronics.
- More data on the same fibre: 40 beams of 10 Gbps give 400 Gbps.

:::ans Answer
**WDM**, which is FDM for light. The data itself switches each beam on and off (ASK/OOK).
:::

## 3(a) | 4 marks · CO4 | crc-checksum#division Modulo-2 division
:::ask
Suppose the dividend = **111010111** and the divisor = **1101**. Inspect the CRC. Also inspect that the CRC has no error.
:::

**Step 1. Sender.** The divisor has 4 bits, so append 3 zeros and divide with XOR.

```fig crc n=111010111 g=1101 zeros=3 cap="CRC = 110. The codeword is 111010111 110."
```

**Step 2. Receiver.** Divide the codeword 111010111110 by the same divisor.

```fig crc n=111010111110 g=1101 cap="Syndrome = 000"
```

:::ans Answer
CRC = **110**, transmitted codeword = **111010111110**. The receiver’s remainder is **000**, so there is no error and the data 111010111 is accepted.
:::

:::bn
ভাগফল (quotient) কোথাও পাঠানো হয় না, শুধু remainder লাগে। Remainder-এ divisor-এর চেয়ে একটা কম bit থাকবে: এখানে 3টা।
:::

## 3(b) | 4 marks · CO4 | error-detection#hamming Hamming code
:::ask
Given the 11-bit Hamming message bits: **10011100101**
**A.** Determine the transmitted message (with redundant/extra/parity bits).
**B.** If the 6th bit of the transmitted message becomes corrupted during transmission, use the Hamming error-detection process to determine the error position detected by the code.
:::

**Step 1. How many parity bits?** $m=11$. Try $r=4$: $2^4=16\ge11+4+1=16$ ✓. Total $11+4=15$ bits.

**Step 2. Places.** Number the positions from the **right**. Positions 1, 2, 4, 8 are for parity. Fill the data into the others.

| Position | 15 | 14 | 13 | 12 | 11 | 10 | 9 | 8 | 7 | 6 | 5 | 4 | 3 | 2 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bit | 1 | 0 | 0 | 1 | 1 | 1 | 0 | **P8** | 0 | 1 | 0 | **P4** | 1 | **P2** | **P1** |

**Step 3. Parity bits (even).**

| Parity | Positions it checks | Data bits there | 1s | Value |
|---|---|---|---|---|
| P1 | 3, 5, 7, 9, 11, 13, 15 | 1, 0, 0, 0, 1, 0, 1 | 3 | **1** |
| P2 | 3, 6, 7, 10, 11, 14, 15 | 1, 1, 0, 1, 1, 0, 1 | 5 | **1** |
| P4 | 5, 6, 7, 12, 13, 14, 15 | 0, 1, 0, 1, 0, 0, 1 | 3 | **1** |
| P8 | 9, 10, 11, 12, 13, 14, 15 | 0, 1, 1, 1, 0, 0, 1 | 4 | **0** |

```fig ham w=100111000101111 cap="Transmitted message"
```

**Step 4. The 6th bit is damaged:** 1 becomes 0.

```fig ham w=100111000001111 bad=6 cap="Received message"
```

The receiver counts again, now with the parity bits included.

| Check | Bits | 1s | Result |
|---|---|---|---|
| P1: 1, 3, 5, 7, 9, 11, 13, 15 | 1, 1, 0, 0, 0, 1, 0, 1 | 4 | even → **0** |
| P2: 2, 3, 6, 7, 10, 11, 14, 15 | 1, 1, 0, 0, 1, 1, 0, 1 | 5 | odd → **1** |
| P4: 4, 5, 6, 7, 12, 13, 14, 15 | 1, 0, 0, 0, 1, 0, 0, 1 | 3 | odd → **1** |
| P8: 8–15 | 0, 0, 1, 1, 1, 0, 0, 1 | 4 | even → **0** |

$$ (\text{P8 P4 P2 P1})=0110_2=6 $$

:::ans Answer
**A.** Transmitted: **100111000101111** (P8 = 0, P4 = 1, P2 = 1, P1 = 1).
**B.** The failing checks are P2 and P4: $2+4=\mathbf6$. The 6th bit is wrong. Flip it back to 1.
:::

:::more If your teacher numbers the positions from the left
Then the first data bit goes to position 3, the next to 5, and so on.

```fig ham w=101100101100101 dir=l cap="Transmitted: 101100101100101"
```

The 6th bit from the left is 0. When it becomes 1, checks P2 and P4 fail again, and $2+4=6$. The position found is the same.
:::

:::bn
তিনটা ধাপ মনে রাখো: (১) 1, 2, 4, 8 নম্বর ঘর **খালি রাখো**, (২) বাকি ঘরে data বসাও, (৩) প্রতিটা P নিজের দলের 1-এর সংখ্যা জোড় করে।

ভুল ধরার সময় যেসব P মেলে না শুধু তাদের নম্বর যোগ করো। খাতায় position নম্বরগুলো অবশ্যই bit-এর উপরে লিখবে।
:::

## 3(c) | 2 marks · CO4 | error-detection#distance Hamming distance
:::ask
Calculate the Hamming and error distance for each of the following code words:
**a.** d(111111, 001001) **b.** d(000000, 111110) **c.** d(010101, 101010) **d.** d(110011, 000011)
:::

XOR the two words and count the 1s. If the first word was sent and the second received, the distance is also the number of damaged bits.

| | XOR | 1s = distance |
|---|---|---|
| a | 111111 ⊕ 001001 = 110110 | **4** |
| b | 000000 ⊕ 111110 = 111110 | **5** |
| c | 010101 ⊕ 101010 = 111111 | **6** |
| d | 110011 ⊕ 000011 = 110000 | **2** |

:::ans Answer
a. 4   b. 5   c. 6   d. 2
:::

## 4(a) | 4 marks · CO4 | random-access#ca CSMA/CA
:::ask
Which of the CSMA (CSMA/CD or CSMA/CA) is used in wireless networks? Explain that with proper figures.
:::

**CSMA/CA** (carrier sense multiple access with **collision avoidance**), for example in Wi-Fi (IEEE 802.11).

**Step 1. Why not CD?** A wireless station cannot detect a collision while it is sending.

- Its own signal is much stronger than the signal coming from outside, so it hears only itself.
- Two stations may be **hidden** from each other. Both reach the access point, but they cannot hear one another.

So collisions must be **avoided** before they happen.

**Step 2. Three strategies.**

1. **Interframe space (IFS):** after the channel becomes idle, wait a little more.
2. **Contention window:** wait a random number of slots.
3. **Acknowledgment:** the receiver confirms with an ACK. No ACK means try again.

**Step 3. The exchange of frames.**

```fig msgs g=130
actors A B C D
wait A "DIFS"
A -> B : RTS
wait B "SIFS"
B -> * : CTS
wait A "SIFS"
A -> B : Data h=44
wait B "SIFS"
B -> * : ACK
span C D "NAV" 1 3
```

- **A** waits DIFS and sends **RTS** (request to send) with the time it needs.
- **B** waits SIFS and answers **CTS** (clear to send). Everybody near B hears it, also stations hidden from A.
- **C and D** start their **NAV** timer and stay silent.
- **A** sends the data and **B** confirms with **ACK**.

If two RTS frames collide, no CTS comes back. The stations back off and try again. Only a short RTS is lost, not a long data frame.

:::ans Answer
**CSMA/CA.** In wireless a station cannot hear a collision while sending, so it avoids collisions with interframe space, a random contention window, RTS/CTS with NAV, and an acknowledgment.
:::

## 4(b) | 4 marks · CO4 | channelization#encode Encoding and decoding, channelization#walsh Walsh table
:::ask
Suppose you have 4 stations (A, B, C and D). B and C are sending 0, D is silent, and A is sending 1. Demonstrate your calculation and discover the CDMA multiplexing values using the Walsh table.
:::

**Step 1. Make the codes** from $W_1=[+1]$ with $W_{2N}=\begin{bmatrix}W_N&W_N\\W_N&\overline{W_N}\end{bmatrix}$.

$$ W_2=\begin{bmatrix}+1&+1\\+1&-1\end{bmatrix}\qquad W_4=\begin{bmatrix}+1&+1&+1&+1\\+1&-1&+1&-1\\+1&+1&-1&-1\\+1&-1&-1&+1\end{bmatrix} $$

**Step 2. Turn the bits into numbers:** 1 → +1, 0 → −1, silent → 0.

**Step 3. Multiply and add each column.**

| Station | Sends | $d$ | Code $c$ | $d\times c$ |
|---|---|---|---|---|
| A | 1 | +1 | +1 +1 +1 +1 | +1 +1 +1 +1 |
| B | 0 | −1 | +1 −1 +1 −1 | −1 +1 −1 +1 |
| C | 0 | −1 | +1 +1 −1 −1 | −1 −1 +1 +1 |
| D | silent | 0 | +1 −1 −1 +1 | 0 0 0 0 |
| **Sum** | | | | **−1 +1 +1 +3** |

```fig cdma d=1,-1,-1,0 n=A,B,C,D
```

:::ans Answer
The multiplexed values on the channel are **[−1, +1, +1, +3]**.
:::

**Check by decoding:** multiply the sum by each code, add, and divide by 4.

| Receiver wants | Sum × code | ÷ 4 | Meaning |
|---|---|---|---|
| A | −1 + 1 + 1 + 3 = 4 | +1 | bit 1 ✓ |
| B | −1 − 1 + 1 − 3 = −4 | −1 | bit 0 ✓ |
| C | −1 + 1 − 1 − 3 = −4 | −1 | bit 0 ✓ |
| D | −1 − 1 − 1 + 3 = 0 | 0 | silent ✓ |

:::bn
0 পাঠানো আর চুপ থাকা **এক জিনিস না**। Bit 0 মানে −1, চুপ মানে 0। এই জায়গায় সবচেয়ে বেশি ভুল হয়।

শেষে decode করে দেখালে examiner নিশ্চিত হয় যে তুমি পুরোটা বুঝেছ, আর নিজের ভুলও ধরা পড়ে।
:::

## 4(c) | 2 marks · CO4 | controlled-access#polling Polling
:::ask
Compare and contrast ‘Polling’ and ‘Select’ with necessary diagrams.
:::

:::cols 2
:::div
**Select:** the primary has data to **send**.

```fig msgs g=120
actors Primary A B
Primary -> B : SEL
B -> Primary : ACK
Primary -> B : Data
B -> Primary : ACK
```
:::
:::div
**Poll:** the primary wants to **receive**.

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

:::ans Answer
| | Select | Poll |
|---|---|---|
| Purpose | the primary sends to a secondary | the primary asks for data |
| Direction of data | primary → secondary | secondary → primary |
| First frame | SEL, to warn the receiver | Poll, to each secondary in turn |
| Nothing to do? | the secondary is not ready: no transfer | NAK, then the next secondary is polled |
| **Same in both** | the primary controls everything, no collisions, ends with an ACK | the same |
:::
