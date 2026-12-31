---
title: Solved Final: Fall 26
short: Fall 26
key: F26
meta: Batch 68 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/2330
desc: QAM constellations, BPSK, FDM planning, multilevel TDM, CRC, checksum, 2-D parity, CSMA and ALOHA
---
## 1(a) | 4 marks · CO3 | digital-to-analog#qam QAM, digital-to-analog#constellation Constellation diagram
:::ask
Draw and illustrate the constellation diagram for the following cases.
**A.** 3 amplitude levels and 12 phase angles for 16-QAM.
**B.** 2 amplitude levels and 4 phase angles for 8-QAM.
**C.** 4 amplitude levels and 8 phase angles for 16-QAM.
**D.** 4 amplitude levels and 8 phase angles for 32-QAM.
:::

**Plan:** the number in front of QAM is the number of **dots**. An amplitude level is a **circle**, a phase angle is a **direction** from the centre.

**Step 1. Compare dots with combinations.**

| Case | Amplitudes × phases | Dots needed | So |
|---|---|---|---|
| A | 3 × 12 = 36 | 16 | only 16 of the 36 places are used: the 4 × 4 square |
| B | 2 × 4 = 8 | 8 | every place is used |
| C | 4 × 8 = 32 | 16 | half of the places are used |
| D | 4 × 8 = 32 | 32 | every place is used |

**Step 2. Draw.** Dashed circles are the amplitude levels.

```fig con set=q16s,q8,q16v,q32 z=270
```

**Step 3. Explain case A,** because it is the least obvious. Put I and Q at −3, −1, +1, +3.

| Dots | How many | Amplitude $\sqrt{I^2+Q^2}$ | Phases |
|---|---|---|---|
| (±1, ±1) | 4 | $\sqrt2=1.41$ | 45°, 135°, 225°, 315° |
| (±1, ±3) and (±3, ±1) | 8 | $\sqrt{10}=3.16$ | 18.4°, 71.6°, 108.4°, 161.6°, 198.4°, 251.6°, 288.4°, 341.6° |
| (±3, ±3) | 4 | $\sqrt{18}=4.24$ | 45°, 135°, 225°, 315° (the same as the first row) |

That is 3 amplitudes and $4+8=12$ different phases ✓

:::ans Answer
**A** is the 4 × 4 square. **B** has 2 circles with 4 dots each. **C** has 2 circles on the axes and 2 circles on the diagonals, 4 dots each. **D** has 4 circles with 8 dots each.
Each dot carries $\log_2L$ bits: 4 bits for 16-QAM, 3 bits for 8-QAM, 5 bits for 32-QAM.
:::

:::bn
সবচেয়ে বড় ভুল হয় A আর C-তে: অনেকে 36 বা 32টা dot এঁকে ফেলে। QAM-এর আগের সংখ্যাটাই dot-এর সংখ্যা, এর বেশি আঁকা যাবে না।

আঁকার পরে মিলিয়ে নাও: (১) মোট dot কয়টা, (২) কয়টা আলাদা বৃত্ত, (৩) কয়টা আলাদা কোণ।
:::

## 1(b) | 4 marks · CO3 | digital-to-analog#psk PSK, digital-to-analog#compare Which one is best
:::ask
A Wi-Fi communication company is developing a digital communication system to transmit critical information between a base station and mobile devices over a long-distance channel. During transmission the signal experiences attenuation and fluctuations due to atmospheric disturbances. To minimize the impact, the transmitter maintains a constant carrier frequency and amplitude but reverses the carrier waveform by 180° depending on the incoming binary data.
Analyze the transmission technique with figures and discuss its advantages, disadvantages and typical applications to support your justification.
:::

**Step 1. Name the technique.** Amplitude constant, frequency constant, only the **phase** changes, and it has two values 180° apart. So it is **BPSK (binary phase shift keying, 2-PSK)**.

**Step 2. Figures.**

```fig key ty=psk bits=10110 rows=data,car,mod cap="Bit 1 = phase 0°, bit 0 = phase 180°. At every change of bit the wave flips."
```

```fig con set=bpsk z=220
```

$$ s(t)=\begin{cases}+A\cos(2\pi f_ct) & \text{bit 1}\\-A\cos(2\pi f_ct) & \text{bit 0}\end{cases} \qquad B=(1+d)\,S,\quad r=1 $$

**Step 3. Why it fits this company.** Attenuation and atmospheric fluctuation change the **height** of the wave. In ASK the height is the data, so the bits would be lost. In BPSK the height carries nothing. The receiver only asks “is the wave upright or upside down?”, and the two answers are as far apart as possible.

**Step 4. Advantages, disadvantages, applications.**

| Advantages | Disadvantages | Applications |
|---|---|---|
| Very strong against noise, fading and attenuation | Only 1 bit in each signal element, so the data rate is low | Satellite and deep-space links |
| Same bandwidth as ASK, less than FSK | The receiver needs an exact copy of the carrier (coherent detection), so it is more complex | Wi-Fi at its lowest, most reliable rates |
| Constant amplitude, so power amplifiers work well | If the receiver’s reference is off by 180°, all bits are inverted | GPS, RFID and contactless cards |

:::ans Answer
The technique is **BPSK**. It is the right choice, because the disturbance changes the amplitude, while the information is kept in the phase. The price is a lower data rate and a more complex receiver.
:::

:::bn
প্রশ্নে technique-এর নাম দেওয়া থাকে না, গল্প থেকে বের করতে হয়। “Amplitude and frequency constant, 180° reverse” = **BPSK**। “High amplitude for 1, zero for 0” = **ASK/OOK**। “Two different frequencies” = **FSK**।
:::

## 1(c) | 2 marks · CO3 | digital-to-analog#ask ASK
:::ask
We have an available bandwidth of 100 kHz which spans from 200 to 300 kHz. What are the carrier frequency and the bit rate if we modulated our data by using ASK with $d=1$?
:::

**Step 1.** The carrier sits in the middle of the band.

$$ f_c=\frac{200+300}{2}=250\text{ kHz} $$

**Step 2.** Binary ASK carries $r=1$ bit in each element, so $S=N$.

$$ B=(1+d)\times N\times\frac1r \Rightarrow 100=(1+1)\times N\times1 \Rightarrow N=50\text{ kbps} $$

:::ans Answer
Carrier frequency **250 kHz**, bit rate **50 kbps**.
:::

## 2(a) | 4 marks · CO3 | fdm-wdm#examples Calculating the bandwidth
:::ask
Assume that a voice channel occupies a bandwidth of 3 kHz. We need to combine four voice channels into a link with a bandwidth of 12 kHz starting from 42 kHz. Assume guard bands of 1 kHz are used. Determine whether all four voice channels can be accommodated within the given link bandwidth. Analyze your answer. Draw and illustrate the final configuration.
:::

**Step 1. How much is needed?** Four channels have $4-1=3$ guard bands between them.

$$ B=4\times3+3\times1=12+3=15\text{ kHz} $$

**Step 2. How much is there?** The link has 12 kHz, from 42 to 54 kHz.

$$ 15\text{ kHz}>12\text{ kHz} \Rightarrow \text{all four do \textbf{not} fit} $$

The four channels alone would fill the 12 kHz exactly. There is no space left for the guard bands.

**Step 3. How many fit?** For three channels: $3\times3+2\times1=11$ kHz ≤ 12 kHz ✓. One kHz (53 to 54) stays unused.

**Step 4. Final configuration.**

| Channel | Shifted to | Then |
|---|---|---|
| 1 | 42–45 kHz | guard 45–46 |
| 2 | 46–49 kHz | guard 49–50 |
| 3 | 50–53 kHz | 1 kHz left |
| 4 | would need 54–57 kHz | outside the link |

```fig bands
ch "Ch 1" 42 45
gap 45 46
ch "Ch 2" 46 49
gap 49 50
ch "Ch 3" 50 53
out "Ch 4" 54 57
link "link: 12 kHz" 42 54
```

The sender’s MUX shifts each voice to its own carrier and adds them. The receiver’s DEMUX separates them with filters:

```fig fdmx
```

:::ans Answer
**No.** Four channels need 15 kHz, the link has only 12 kHz. Only **three** channels fit. To carry all four, the link must be at least 15 kHz wide (42 to 57 kHz).
:::

:::bn
Guard band-এর সংখ্যা channel-এর চেয়ে সবসময় **একটা কম**। 4টা channel-এর জন্য 3টা।

শুধু “না, ধরবে না” লিখলে পুরো নম্বর পাবে না। কত লাগবে, কত আছে, কয়টা ধরবে, আর ছবি, চারটাই দাও।
:::

## 2(b) | 4 marks · CO3 | tdm#synchronous The four questions, tdm#rates Multilevel multiplexing
:::ask
Ten sources, six with a bit rate of 400 kbps and four with a bit rate of 200 kbps, are to be combined using multilevel TDM with a time slot of 2 bits and 1 synchronizing bit. Solve the following questions:
**A.** What is the size of an output frame in bits?
**B.** What is the output frame rate?
**C.** What is the duration of an output frame?
**D.** What is the output data rate?
:::

**Step 1. Make all rates equal.** Multilevel means the slow lines are combined first. Two 200 kbps lines give one 400 kbps line, so four slow lines become **two** fast ones.

$$ \text{lines into the last MUX}=6+2=8 \text{, each of 400 kbps} $$

```fig boxes
size 600 236
a "6 × 400 kbps" 0 18 110 34 none
b "200 kbps" 14 92 90 28 none
c "200 kbps" 14 128 90 28 none
d "200 kbps" 14 172 90 28 none
e "200 kbps" 14 208 90 28 none
m "MUX" 150 92 70 64 soft
n "MUX" 150 172 70 64 soft
f "MUX|8 lines of 400 kbps|+ 1 sync bit" 330 8 130 228 acc
o "3.4 Mbps" 510 106 90 32 none
a -> f : 6 lines
b -> m
c -> m
d -> n
e -> n
m -> f : 400 kbps
n -> f : 400 kbps
f -> o
```

**Step 2. The four answers.**

| Question | Calculation | Answer |
|---|---|---|
| A. Frame size | $8\times2+1$ | **17 bits** |
| B. Frame rate | $400\,000\div2$ (each frame takes 2 bits from each line) | **200,000 frames/s** |
| C. Frame duration | $1\div200\,000$ | **5 µs** |
| D. Output data rate | $200\,000\times17$ | **3.4 Mbps** |

:::ans Answer
A. 17 bits. B. 200,000 frames per second. C. 5 µs. D. 3.4 Mbps.
:::

**Check:** data $=6\times400+4\times200=3200$ kbps. Synchronizing bits $=200$ kbps. Total 3400 kbps ✓

:::bn
এখানে ফাঁদ হলো $n=10$ ধরা। Source 10টা ঠিকই, কিন্তু multilevel করার পর শেষ MUX-এ ঢোকে **8টা** line। আর frame rate বের করবে নতুন rate **400 kbps** দিয়ে, 200 দিয়ে না।
:::

## 2(c) | 2 marks · CO3 | tdm#rates Unequal data rates
:::ask
Uneven input data rates are one of the issues that TDM has to deal with. Both multilevel and multiple-slot multiplexing can even out the data rates, but in different ways. Differentiate between multilevel and multiple-slot TDM with appropriate figures.
:::

**Multilevel:** join the slow lines until they are as fast as the others.

```fig boxes
size 560 120
a "20 kbps" 0 0 80 28 none
b "20 kbps" 0 38 80 28 none
c "40 kbps" 0 88 80 28 none
m "MUX" 120 4 64 58 soft
f "MUX" 320 4 80 112 acc
o "80 kbps" 460 44 90 30 none
a -> m
b -> m
m -> f : 40 kbps
c -> f
f -> o
```

**Multiple-slot:** split the fast line, so it gets two or more slots in every frame.

```fig boxes
size 560 120
a "50 kbps" 0 18 80 30 none
s "DEMUX" 116 4 74 58 soft
c "25 kbps" 0 88 80 28 none
f "MUX" 320 4 80 112 acc
o "75 kbps" 460 44 90 30 none
a -> s
s -> f : 25 kbps | off=-14
s -> f : 25 kbps | off=14
c -> f
f -> o
```

:::ans Answer
| | Multilevel | Multiple-slot |
|---|---|---|
| Works on | the **slow** lines | the **fast** line |
| Extra part | a small **MUX** before the main MUX | a small **DEMUX** (serial to parallel) before the main MUX |
| Slots in a frame | one for each combined line | more than one for the fast line |
| Common rate | the fast rate | the slow rate |
| Same condition | one rate is a multiple of the other, and no dummy bits are needed | the same |
:::

## 3(a) | 4 marks · CO4 | crc-checksum#division Modulo-2 division
:::ask
Suppose a sender wanted to send the bits **101000111** to the receiver. Inspect the CRC with the divisor **1101**. On the other hand, the receiver received **101011111011**. Examine the new CRC at the receiver end. Based on this final (destination-end) CRC, will the receiver accept the data as valid? Justify your answer.
:::

**Step 1. Sender.** The divisor has 4 bits, so append $4-1=3$ zeros and divide with XOR.

```fig crc n=101000111 g=1101 zeros=3 cap="CRC = 010. The codeword sent is 101000111 010."
```

**Step 2. Receiver.** Divide the **whole** received word by the same divisor. Do not add zeros now.

```fig crc n=101011111011 g=1101 cap="Remainder (syndrome) = 110"
```

**Step 3. Decide.** The remainder is 110, not 000. So the word was damaged on the way.

:::ans Answer
Sender’s CRC = **010**, codeword = **101000111010**.
Receiver’s remainder = **110** ≠ 000, so the receiver **rejects** the data.
:::

**Check:** compare the two words. Sent 101000111010, received 101011111011. They differ in 3 bits (the 5th, 6th and 12th), so rejecting is correct ✓

:::bn
Sender-এ শূন্য যোগ করতে হয়, receiver-এ **করতে হয় না**, কারণ CRC আগে থেকেই পেছনে লাগানো আছে।

Remainder সব 0 হলে accept, একটা 1 থাকলেও reject। CRC কোন bit-টা ভুল সেটা বলে না, শুধু বলে “ভুল আছে”।
:::

## 3(b) | 4 marks · CO4 | crc-checksum#checksum Checksum
:::ask
Suppose a banking system plans to communicate between two branches over a secured communication channel. One branch wanted to send the following bits in binary **01, 11010, 10, 10101, 110** to the other branch. Calculate the checksum and prove that there is no error at the receiver end.
:::

**Plan:** the longest word has 5 bits, so write every word with $m=5$ bits (add zeros on the left).

:::cols 2
:::div
**Sender**

| Word | 5 bits | Decimal |
|---|---|---|
| 01 | 00001 | 1 |
| 11010 | 11010 | 26 |
| 10 | 00010 | 2 |
| 10101 | 10101 | 21 |
| 110 | 00110 | 6 |
| Checksum | 00000 | 0 |
| **Sum** | **111000** | **56** |
| Wrap | 11000 + 1 = **11001** | 25 |
| **Complement** | **00110** | **6** |
:::
:::div
**Receiver**

| Word | 5 bits | Decimal |
|---|---|---|
| 01 | 00001 | 1 |
| 11010 | 11010 | 26 |
| 10 | 00010 | 2 |
| 10101 | 10101 | 21 |
| 110 | 00110 | 6 |
| Checksum | 00110 | 6 |
| **Sum** | **111110** | **62** |
| Wrap | 11110 + 1 = **11111** | 31 |
| **Complement** | **00000** | **0** |
:::
:::

:::ans Answer
Checksum = **00110**. The receiver’s result is **00000**, so there is **no error** and the data is accepted.
:::

**Check in decimal:** $56-31=25$, and $31-25=6$. At the receiver $62-31=31$, and $31-31=0$ ✓

:::bn
5 bit-এ সবচেয়ে বড় সংখ্যা 31। যোগফল 31-এর বেশি হলে 6 নম্বর bit-টা কেটে আবার যোগ করো (wrap)। Decimal-এ এটা মানে যোগফল থেকে **31 বাদ দেওয়া**, এভাবে তাড়াতাড়ি মিলিয়ে নিতে পারো।
:::

## 3(c) | 2 marks · CO4 | error-detection#parity2 Two-dimensional parity
:::ask
Apply the concept of even parity to the following message bits: 1001010, 0100111, 1101101. Determine your transmitted bits if you use 2-D (even) parity.
:::

Count the 1s in each row, then in each column. Add a 1 only where the count is odd.

| Data | Number of 1s | Row parity |
|---|---|---|
| 1 0 0 1 0 1 0 | 3 (odd) | **1** |
| 0 1 0 0 1 1 1 | 4 (even) | **0** |
| 1 1 0 1 1 0 1 | 5 (odd) | **1** |
| **0 0 0 0 0 0 0** | column parity | **0** |

Every column has two 1s or none, so all column parity bits are 0.

:::ans Answer
Transmitted: **10010101 01001110 11011011 00000000**
:::

## 4(a) | 4 marks · CO4 | random-access#persistence Persistence methods
:::ask
Persistent, non-persistent and p-persistent: which of these CSMA strategies would you choose to reduce collision, and why? Justify your logic with proper diagrams.
:::

**Step 1. Where do collisions come from?** While one station is sending, others become ready and wait. The danger is the moment the channel becomes **idle**. If all waiting stations start then, they collide.

**Step 2. What does each method do at that moment?**

```fig persist
```

| Method | Behaviour | Collision | Idle time |
|---|---|---|---|
| **1-persistent** | Listens all the time and sends at once when idle | **Highest.** Two waiting stations always send together | almost none |
| **Non-persistent** | If busy, waits a random time, then senses again | **Low.** Two stations rarely choose the same random time | **high.** The channel may stay empty although somebody has data |
| **p-persistent** | Listens all the time. When idle, sends with probability $p$, or waits one slot with probability $1-p$ | **Low.** Two waiting stations send together only with probability $p^2$ | small |

**Step 3. A small number to compare.** Two stations are waiting and $p=0.3$. When the channel becomes idle, the chance that both send at once is

- 1-persistent: $1\times1=100\%$
- p-persistent: $0.3\times0.3=9\%$

:::ans Answer
I would choose **p-persistent**. It reduces collisions, because waiting stations do not all start together, and it does not waste the channel like non-persistent does. So it combines the advantages of the other two.
:::

:::note If only collisions mattered
Non-persistent also has very few collisions. If you choose it, say honestly that it pays with wasted idle time, so its efficiency is lower.
:::

:::bn
ভাবো ক্লাস শেষে একটাই দরজা। **1-persistent**: দরজা খুলতেই সবাই একসাথে দৌড় দেয়, ধাক্কা লাগবেই। **Non-persistent**: ভিড় দেখলে চলে যাও, একটু পরে এসে দেখো, দরজা হয়তো অনেকক্ষণ খালিই পড়ে ছিল। **p-persistent**: দরজার সামনে দাঁড়িয়ে থাকো, খুললে লটারি করো, নাম উঠলে যাও।
:::

## 4(b) | 4 marks · CO4 | random-access#cd CSMA/CD
:::ask
Which of the CSMA (CSMA/CD or CSMA/CA) is used in traditional Ethernet? Explain that with a proper figure.
:::

**CSMA/CD** (carrier sense multiple access with **collision detection**).

**Step 1. Why CD and not CA?** Ethernet is a **wired** network. On a cable the signal keeps its strength, so a station can listen while it sends. If what it hears is different from what it sends, there is a collision. In wireless this comparison is not possible, so Wi-Fi uses CSMA/CA.

**Step 2. How a collision happens.** C listens before the signal of B has reached it, hears silence, and also starts to send.

```fig spacetime
```

**Step 3. The procedure.**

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

1. **Sense** the channel with a persistence method (Ethernet uses 1-persistent).
2. **Send and listen** at the same time.
3. No collision until the end of the frame: success.
4. Collision: **stop at once** and send a short **jamming signal**, so every station notices.
5. $K=K+1$. If $K$ is still below 15, choose a random $R$ from 0 to $2^K-1$, wait $T_B=R\times T_{fr}$, and start again. Otherwise give up.

:::ans Answer
**CSMA/CD.** It listens before sending, keeps listening while sending, stops when it detects a collision, sends a jamming signal, and tries again after a random backoff time.
:::

:::note One condition
The frame must be long enough that the station is still sending when the news of a collision returns: $T_{fr}\ge2T_p$. That is why Ethernet has a minimum frame size of 64 bytes.
:::

## 4(c) | 2 marks · CO4 | random-access#pure Pure ALOHA, random-access#slotted Slotted ALOHA
:::ask
Compare and contrast the slotted ALOHA and the pure ALOHA protocol with necessary diagrams.
:::

**Pure ALOHA:** a frame can start at any moment, so frames can overlap partly.

```fig chan
0-1 1.1, 2.1-3.1 1.2
1.4-2.4 2.1, 3.8-4.8 2.2
1.1-2.1 3.1, 5.6-6.6 3.2
```

**Slotted ALOHA:** a frame can start only at the beginning of a slot.

```fig chan slots=1
0-1 1.1, 2-3 1.2
1-2 2.1, 3-4 2.2
1-2 3.1, 5-6 3.2
```

:::ans Answer
| | Pure ALOHA | Slotted ALOHA |
|---|---|---|
| When may a station send? | any time | only at the start of a slot |
| Synchronization | not needed | all stations need the same clock |
| Vulnerable time | $2\times T_{fr}$ | $T_{fr}$ |
| Throughput | $S=G\,e^{-2G}$ | $S=G\,e^{-G}$ |
| Maximum | **18.4%** at $G=\frac12$ | **36.8%** at $G=1$ |
| **Same in both** | no carrier sensing, ACK, random backoff after a collision | the same |
:::
