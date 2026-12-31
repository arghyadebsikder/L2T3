---
title: Channelization: FDMA, TDMA, CDMA
short: FDMA CDMA
desc: Sharing a channel by frequency, by time or by code, FDM against FDMA, Walsh tables, and CDMA encoding and decoding step by step
lead: Give every station its own piece of the channel: its own frequency, its own moment, or its own language.
keys: fdma tdma cdma walsh table chip sequence orthogonal encoding decoding guard band guard time synchronization silent
---
## The idea {#idea} | Week 13 · 3–4
**Channelization** is a multiple-access method in which the available bandwidth of a link is shared among stations in **time**, in **frequency**, or through **code**.

```fig mac3
```

A classroom picture: if all students answer at once there is chaos. The teacher (the protocol) makes them speak one at a time, or in separate groups.

## FDMA {#fdma} | Week 13 · 5–7
**Frequency division multiple access:** the bandwidth is divided into **frequency bands**, one for each station.

- A band belongs to one station **all the time**.
- Each station uses a **bandpass filter** to stay inside its band.
- Small **guard bands** separate the bands to prevent interference.
- Good for **stream data** (a continuous flow that may not be packetized).

**FDM and FDMA are not the same thing**

| FDM | FDMA |
|---|---|
| a **physical layer** technique | a **data link layer** access method |
| combines the loads of low-bandwidth channels and sends them on one high-bandwidth channel | each station tells its physical layer to make a bandpass signal from its data |
| the channels that are combined are low-pass | the signal must be created inside the allocated band |
| a multiplexer modulates and combines the signals | there is no physical multiplexer, each station filters its own signal |
| the multiplexer shifts the bandwidth of each channel | the signals are mixed when they reach the common channel |

## TDMA {#tdma} | Week 13 · 8–9
**Time division multiple access:** the stations share the **same frequency**, and each has its own **time slot**.

- A station sends only in its own slot.
- The hard part is **synchronization**: each station must know exactly where its slot begins.
- Propagation delay makes this difficult when the stations are far apart, so **guard times** are added between slots.

## CDMA {#cdma} | Week 13 · 10–13
**Code division multiple access:** one channel, the **whole bandwidth**, and **all stations send at the same time**.

- Different from FDMA: only one channel fills the whole bandwidth.
- Different from TDMA: there is no timesharing.

**CDMA simply means communication with different codes.** In a crowded room two people can talk in Bangla if nobody else understands it, two others in French. Everybody shares the same air, but each pair hears only its own language.

**The mathematics.** Every station has a code $c$. The codes have two properties:

$$ c_i\cdot c_j=0 \quad(i\ne j) \qquad\qquad c_i\cdot c_i=\text{number of stations} $$

Each station sends $d\cdot c$, and the channel carries the sum:

$$ \text{channel}=d_1c_1+d_2c_2+d_3c_3+d_4c_4 $$

To hear station 1, multiply the channel by $c_1$. Every other term becomes 0 and $4\times d_1$ is left. Divide by 4.

## Walsh table: making the codes {#walsh} | Week 13 · 14
The code of a station is a sequence of numbers called **chips**. They come from the **Walsh table**. Start with $W_1=[+1]$ and double it again and again:

$$ W_{2N}=\begin{bmatrix}W_N & W_N\\ W_N & \overline{W_N}\end{bmatrix} $$

$\overline{W_N}$ is $W_N$ with every sign changed.

$$ W_2=\begin{bmatrix}+1&+1\\+1&-1\end{bmatrix} \qquad W_4=\begin{bmatrix}+1&+1&+1&+1\\+1&-1&+1&-1\\+1&+1&-1&-1\\+1&-1&-1&+1\end{bmatrix} $$

Each **row** is the code of one station:

| Station | Code |
|---|---|
| 1 | $c_1=[+1\ +1\ +1\ +1]$ |
| 2 | $c_2=[+1\ -1\ +1\ -1]$ |
| 3 | $c_3=[+1\ +1\ -1\ -1]$ |
| 4 | $c_4=[+1\ -1\ -1\ +1]$ |

The number of codes must be a power of 2. For 5 to 8 stations use $W_8$.

## Encoding and decoding {#encode} | Week 13 · 15–17
**Rules for data:** bit 0 → **−1**, bit 1 → **+1**, silent → **0**.

**The slide’s example:** stations 1 and 2 send 0, station 3 is silent, station 4 sends 1.

| Station | Data | Code | Data × code |
|---|---|---|---|
| 1 | −1 | +1 +1 +1 +1 | −1 −1 −1 −1 |
| 2 | −1 | +1 −1 +1 −1 | −1 +1 −1 +1 |
| 3 | 0 | +1 +1 −1 −1 | 0 0 0 0 |
| 4 | +1 | +1 −1 −1 +1 | +1 −1 −1 +1 |
| **Channel** | | | **−1 −1 −3 +1** |

```fig cdma d=-1,-1,0,1
```

**Decoding: what did station 2 send?** Multiply the channel by $c_2$ and add:

$$ (-1)(+1)+(-1)(-1)+(-3)(+1)+(+1)(-1)=-1+1-3-1=-4 $$
$$ -4\div4=-1 \Rightarrow \text{bit }\mathbf0 \;✓ $$

**And station 3?** $(-1)(+1)+(-1)(+1)+(-3)(-1)+(+1)(-1)=0$ → **silent** ✓

Now try any case. The buttons start with the question from [[solved-spring-26#4b|Spring 26 Q4(b)]].

```sim cdma n=A,B,C,D d=1,-1,-1,0
```

## Compare {#compare} | Week 13
| | FDMA | TDMA | CDMA |
|---|---|---|---|
| Shares by | frequency | time | code |
| Bandwidth for one station | a part | all, for a short time | all, all the time |
| Can all send together? | yes, in different bands | no, one after another | yes, in the same band |
| Separation | guard bands, filters | guard times | orthogonal codes |
| Main problem | wasted guard bands | synchronization | power control, more complex |
| Example | 1G (AMPS) | 2G (GSM) | 3G, GPS |

:::bn
তিনটা নামের প্রথম অক্ষরই উত্তর: **F** = Frequency আলাদা, **T** = Time আলাদা, **C** = Code আলাদা।

CDMA-র অঙ্ক পাঁচ ধাপে: (১) bit-কে −1, +1 বা 0 বানাও, (২) Walsh table থেকে code নাও, (৩) data × code করো, (৪) column ধরে যোগ করো, এটাই channel, (৫) যাকে শুনতে চাও তার code দিয়ে channel গুণ করে যোগ করো আর station সংখ্যা দিয়ে ভাগ করো।

উত্তর −1 হলে bit 0, +1 হলে bit 1, 0 হলে সে চুপ ছিল।
:::
