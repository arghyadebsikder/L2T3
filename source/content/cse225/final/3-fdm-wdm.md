---
title: Multiplexing: FDM and WDM
short: FDM WDM
desc: Sharing one link, frequency division with guard bands, the analog hierarchy, AMPS, and wavelength division for optical fibre
lead: One wide road, many lanes. Multiplexing lets several signals share one link at the same time.
keys: multiplexer demultiplexer guard band group supergroup master jumbo amps optical fiber prism wavelength channel overhead
---
## Why share a link? {#why} | Week 8 · 2–4
When the bandwidth of a link is **greater** than what two devices need, the link can be shared. **Multiplexing** is the set of techniques that sends several signals at the same time over a single link.

```fig boxes cap="n lines share one link. A channel is the part of the link that carries one pair."
size 600 108
i "n input|lines" 0 30 70 48 none
m "MUX|many to one" 110 20 110 68 acc
d "DEMUX|one to many" 380 20 110 68 acc
o "n output|lines" 530 30 70 48 none
i -> m
m -> d : 1 link, n channels
d -> o
```

| | FDM | WDM | TDM |
|---|---|---|---|
| Shares | frequency | wavelength (colour) of light | time |
| For | analog signals | analog (light) signals | digital signals |

## Frequency division multiplexing {#fdm} | Week 8 · 5–7
Each sender **modulates a different carrier frequency**. The modulated signals are added and travel together. FDM works when the link bandwidth is greater than the combined bandwidth of the signals.

**Guard bands** are strips of unused bandwidth between channels, so that neighbours do not overlap.

```fig fdmx
```

:::cols
:::ex At the MUX
1. Each signal modulates its own carrier $f_1,f_2,f_3$.
2. The results are added into one **composite signal**.
:::
:::ex At the DEMUX
1. **Filters** split the composite signal.
2. **Demodulators** remove the carriers.
:::
:::

## Calculating the bandwidth {#examples} | Week 8 · 8–10
$$ B_{link}=n\times B_{channel}+(n-1)\times B_{guard} $$

$n$ channels have only $n-1$ gaps between them.

:::ex Example 1: three voice channels of 4 kHz, link from 20 to 32 kHz, no guard bands
$3\times4=12$ kHz, which fills the link exactly.
:::

```fig bands
ch "Channel 1" 20 24
ch "Channel 2" 24 28
ch "Channel 3" 28 32
link "12 kHz" 20 32
```

:::ex Example 2: five channels of 100 kHz, guard band 10 kHz
$5\times100+4\times10=\mathbf{540}$ kHz
:::

```fig bands
ch "100" 0 100
gap 100 110
ch "100" 110 210
gap 210 220
ch "100" 220 320
gap 320 330
ch "100" 330 430
gap 430 440
ch "100" 440 540
link "540 kHz" 0 540
```

Plan your own link. The numbers in the boxes are from [[solved-fall-26#2a|Fall 26 Q2(a)]].

```sim fdm
```

## Analog hierarchy {#hierarchy} | Week 9 · 2
Telephone companies multiplex in levels, step by step.

```fig hier t=FDM
12 voice (4 kHz) | Group | 48 kHz | 12 voice channels
5 groups | Supergroup | 240 kHz | 60 voice channels
10 supergroups | Master group | 2.52 MHz | 600 voice channels
6 master groups | Jumbo group | 16.984 MHz | 3600 voice channels
```

**Overhead** is the extra bandwidth used for guard bands between the parts.

| Level | Parts × size | Needed | Actual | Added at this level |
|---|---|---|---|---|
| Group | 12 × 4 kHz | 48 kHz | 48 kHz | 0 |
| Supergroup | 5 × 48 kHz | 240 kHz | 240 kHz | 0 |
| Master group | 10 × 240 kHz | 2.4 MHz | 2.52 MHz | **120 kHz** |
| Jumbo group | 6 × 2.52 MHz | 15.12 MHz | 16.984 MHz | **1.864 MHz** |

:::more Quiz 3 Q3 solved: channels, theoretical bandwidth and overhead
**(a) Voice channels:** 12, $12\times5=60$, $60\times10=600$, $600\times6=3600$.

**(b) Theoretical bandwidth** = channels × 4 kHz: 48 kHz, 240 kHz, 2.4 MHz, 14.4 MHz.

**(c) Total overhead** = actual − theoretical: 0, 0, $2.52-2.4=0.12$ MHz, $16.984-14.4=\mathbf{2.584}$ MHz.
The part added **only at the jumbo level** is $16.984-6\times2.52=\mathbf{1.864}$ MHz. (The other $6\times0.12=0.72$ MHz was already inside the master groups: $1.864+0.72=2.584$ ✓.)

**(d)** is the hierarchy drawing above.
:::

## Uses of FDM {#uses} | Week 9 · 3–4
- AM and FM radio broadcasting
- Television broadcasting
- First-generation cellular phones (AMPS)

:::ex AMPS example
824 to 849 MHz for sending, 869 to 894 MHz for receiving, 30 kHz for each user in each direction.
$25\text{ MHz}\div30\text{ kHz}=833.33$. In reality there are 832 channels, 42 of them for control.
$832-42=\mathbf{790}$ users at the same time
:::

## Wavelength division multiplexing {#wdm} | Week 9 · 5–6
**WDM** is FDM for light. An optical fibre has a very high data rate, and one signal alone would waste most of it. So several laser beams, each with its own **wavelength (colour)**, travel in the same fibre.

```fig wdm cap="A prism bends each colour by a different angle. One prism combines the beams, the other separates them."
```

$$ \lambda=\frac{c}{f} \qquad\text{different frequency}\Rightarrow\text{different wavelength} $$

- The MUX and DEMUX handle light, so they are **prisms** (or gratings), not electronic circuits.
- The channels are light beams at very high frequencies, but the idea is the same as FDM.

:::note What if the exam asks “which modulation is used in optical fibre?”
Say two things. The **multiplexing** technique for fibre is **WDM**. Each beam itself is switched on and off by the bits, which is **ASK (on-off keying)**. See [[solved-spring-26#2c|Spring 26 Q2(c)]] and [[solved-fall-25#2c|Fall 25 Q2(c)]].
:::

:::bn
রাস্তার lane-এর মতো ভাবো। FDM-এ প্রতিটা গাড়ির আলাদা lane (frequency), সবাই একসাথে চলে। Guard band হলো দুই lane-এর মাঝের ফাঁকা জায়গা, যাতে ধাক্কা না লাগে।

অঙ্কে সবচেয়ে সাধারণ ভুল: 4টা channel হলে guard band **3টা**, 4টা না। আর শেষে সবসময় তুলনা করো: লাগবে কত, আর link-এ আছে কত।

WDM হলো একই জিনিস, শুধু তারের বদলে fibre আর frequency-র বদলে আলোর রং।
:::
