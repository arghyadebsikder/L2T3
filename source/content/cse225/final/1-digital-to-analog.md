---
title: Digital to analog: ASK, FSK, PSK, QAM
short: ASK FSK PSK
desc: Bit rate and baud rate, the three keying methods with waveforms, bandwidth, constellation diagrams and QAM
lead: Bits cannot travel over the air by themselves. A carrier wave carries them, and we change one thing about the wave for every bit: its height, its speed, or its starting point.
keys: modulation keying amplitude frequency phase shift bandwidth baud carrier constellation bpsk qpsk ook quadrature 16-qam 8-qam noise
---
## What it is {#what} | Week 5.1 · 2–3
**Digital-to-analog conversion** changes one characteristic of an analog signal (the **carrier**) according to digital data. The sender uses a **modulator**, the receiver a **demodulator**.

```fig boxes
size 600 212
d "Digital-to-analog" 200 4 200 36 soft
a "ASK|amplitude changes" 0 78 170 48
f "FSK|frequency changes" 215 78 170 48
p "PSK|phase changes" 430 78 170 48
q "QAM|amplitude and phase" 200 160 200 48 acc
d -> a | elbow
d -> f
d -> p | elbow
a -> q | elbow dash
p -> q | elbow dash
```

A sine wave has only three things you can change: **amplitude, frequency and phase**. That is why there are three basic methods. QAM is a mix of two of them.

## Bit rate and baud rate {#rates} | Week 5.1 · 4–6
- **Bit rate N:** bits per second (bps).
- **Baud rate S:** signal elements per second (baud).
- **r:** number of bits carried by one signal element.
- **L:** number of different signal elements.

$$ S=N\times\frac{1}{r} \qquad r=\log_2 L $$

:::cols 2
:::ex Example 1
4 bits per signal element, 1000 elements per second.
$N=S\times r=1000\times4=\mathbf{4000}$ bps
:::
:::ex Example 2
8000 bps at 1000 baud.
$r=8000/1000=\mathbf{8}$ bits per baud
$L=2^8=\mathbf{256}$ different elements
:::
:::

Think of a bus: S is buses per second, r is passengers in one bus, N is passengers per second. In analog transmission the baud rate is less than or equal to the bit rate.

## ASK: change the amplitude {#ask} | Week 5.1 · 7–9
Bit 1 = carrier on. Bit 0 = low or zero amplitude. Frequency and phase stay the same. The two-level version with zero is called **OOK (on-off keying)** or BASK.

```fig key ty=ask bits=10110 rows=data,car,mod cap="The data is multiplied by the carrier. Where the data is 0, nothing is sent."
```

$$ B=(1+d)\,S \qquad 0\le d\le1 $$

$d$ is the modulation factor. The minimum bandwidth ($d=0$) equals the baud rate.

**Weak point:** noise changes the amplitude, so ASK is highly affected by noise.

:::ex Example: band from 200 to 300 kHz, d = 1
Carrier in the middle: $f_c=\frac{200+300}{2}=\mathbf{250}$ kHz
$B=(1+1)\times N\times\frac11=2N=100$ kHz, so $N=\mathbf{50}$ kbps
:::

This example came unchanged in [[solved-fall-26#1c|Fall 26 Q1(c)]]. Try other numbers:

```sim mcalc
```

## FSK: change the frequency {#fsk} | Week 5.1 · 10–12
Each bit value has its own frequency. The amplitude and phase stay constant.

```fig key ty=fsk bits=10110 rows=data,mod cap="Fast waves mean 1, slow waves mean 0. A voltage-controlled oscillator (VCO) makes them."
```

The two frequencies are $2\Delta f$ apart, so FSK needs more bandwidth:

$$ B_{BFSK}=(1+d)S+2\Delta f $$

With $L$ frequencies placed $S$ apart (and $d=0$), the total is simply $B=L\times S$.

:::ex Example: 3 bits at a time, 3 Mbps, carrier 10 MHz
$L=2^3=8$ frequencies
$S=N/r=3\text{ Mbps}/3=\mathbf{1}$ Mbaud
The carriers are 1 MHz apart: 6.5, 7.5, … 13.5 MHz
$B=8\times1=\mathbf{8}$ MHz
:::

:::fix
Slide 12 writes “1000 Mbaud” and “B = 8 × 1000 = 8000”. $3\text{ MHz}/3$ is **1 Mbaud**, so the bandwidth is **8 MHz**. The figure on the same slide shows 8 MHz correctly. Also, the title of slide 10 says “(ASK)” but the slide is about **FSK**.
:::

## PSK: change the phase {#psk} | Week 5.1 · 13–14
Amplitude and frequency stay constant. **BPSK** (2-PSK) uses two phases: 0° and 180°. When the bit changes, the wave flips upside down.

```fig key ty=psk bits=10110 rows=data,mod
```

$$ B=(1+d)\,S \quad\text{(same as ASK)} $$

Noise changes the height of a wave easily, but not its phase. So PSK is safer than ASK, and it needs no extra bandwidth like FSK.

**QPSK** uses four phases, so each element carries two bits:

```fig key ty=qpsk bits=11010010 rows=data,mod cap="11 = 45°, 01 = 135°, 00 = 225°, 10 = 315°"
```

```sim keying
```

## Constellation diagram {#constellation} | Week 5.1 · 15–16
One dot for each signal element. The horizontal axis is the **in-phase (I)** carrier, the vertical axis is the **quadrature (Q)** carrier.

```fig polar cap="Distance from the centre = peak amplitude. Angle from the I axis = phase."
```

$$ \text{amplitude}=\sqrt{I^2+Q^2} \qquad \text{phase}=\tan^{-1}\frac{Q}{I} $$

```fig con set=ook,bpsk,qpsk z=200
```

**How to name a constellation**

| What you see | Name |
|---|---|
| Dots on one line, same side, different distances | ASK |
| Two dots opposite each other, same distance | BPSK |
| All dots on one circle | PSK |
| Different distances **and** different angles | QAM |

:::note Four corners: QPSK or 4-QAM?
Four points at $(\pm2,\pm2)$ all have the same distance from the centre and four different phases. So it is QPSK, and the same picture is also called 4-QAM. Write both names.
:::

## QAM: amplitude and phase together {#qam} | Week 5.1 · 17
**Quadrature amplitude modulation** = ASK + PSK. More dots mean more bits in each element: 16-QAM carries $\log_2 16=4$ bits.

```fig con set=q4a,q4c,q8,q16s z=210
```

**Counting levels.** 16-QAM only says there are 16 dots. The dots can be placed in several ways:

```fig con set=q16b,q16r,q16s,q16v z=230
```

- **2 amplitudes, 8 phases:** 2 × 8 = 16. Every combination is used.
- **4 amplitudes, 4 phases:** 4 × 4 = 16. Every combination is used.
- **3 amplitudes, 12 phases:** 3 × 12 = 36 combinations, but only 16 are used. This is the normal **4 × 4 square**.
- **4 amplitudes, 8 phases:** 4 × 8 = 32 combinations, only 16 are used. Two amplitudes on the axes, two others on the diagonals.

:::tip Exam trap
Do not draw 36 dots for “16-QAM with 3 amplitudes and 12 phases”. The number in front of QAM is the number of dots. See [[solved-fall-26#1a|Fall 26 Q1(a)]].
:::

```sim constel
```

## Which one is best? {#compare} | Asked in the exam
| | ASK | FSK | PSK |
|---|---|---|---|
| What changes | amplitude | frequency | phase |
| Bandwidth | $(1+d)S$ | $(1+d)S+2\Delta f$ (largest) | $(1+d)S$ |
| Noise | worst | good | best for the same power |
| Circuit | simplest, cheapest | medium | most complex, the receiver must know the exact phase |
| Advantages | simple, cheap, low power when sending 0 | not disturbed by amplitude noise | strong against noise, saves bandwidth, can carry more bits (QPSK, 8-PSK) |
| Disadvantages | noise and fading destroy it | wastes bandwidth | complex receiver, small phase errors matter when there are many phases |
| Used in | optical fibre (OOK), RFID, TV remote controls | caller ID, old modems, pagers, Bluetooth (GFSK) | Wi-Fi, satellite links, GPS, contactless cards |

For most systems **PSK gives the best overall performance**. When very high speed is needed on a clean link, QAM is used (Wi-Fi, 4G/5G, cable modems).

:::more Quiz 3 Q1 solved: BPSK from 450 to 550 kHz
**(a)** $f_c=\frac{450+550}{2}=500$ kHz. $B=100$ kHz. With $d=1,\ r=1$: $B=2S=2N$, so $N=50$ kbps.

**(b)** Constellations: BPSK at 0° and 180°, QPSK at 45°, 135°, 225°, 315°, and 16-QAM with I and Q each −3, −1, +1, +3.

```fig con set=bpsk,qpsk,q16s z=210
```
:::

:::bn
একটা sine wave-এর তিনটা জিনিস বদলানো যায়: উচ্চতা (amplitude), গতি (frequency), আর শুরুর জায়গা (phase)। যেটা বদলাও, নাম সেটাই: **A**SK, **F**SK, **P**SK।

Bandwidth-এর অঙ্ক সবসময় একই নিয়মে: আগে $B$ বের করো (উপরের − নিচের frequency), তারপর $S=B/(1+d)$, তারপর $N=S\times r$। $r$ বের হয় $L=2^r$ থেকে।

Constellation-এ শুধু দুইটা জিনিস দেখো: dot-গুলো কেন্দ্র থেকে কত রকম **দূরত্বে** (amplitude level), আর কত রকম **কোণে** (phase)।
:::
