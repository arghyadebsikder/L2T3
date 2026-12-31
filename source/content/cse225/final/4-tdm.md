---
title: Time division multiplexing
short: TDM
desc: Frames and slots, the four standard calculations, empty slots, three ways to handle unequal rates, and the digital hierarchy
lead: Instead of giving everyone a piece of the bandwidth, give everyone the whole link for a short moment, again and again.
keys: synchronous slot frame interleaving synchronizing bit multilevel multiple slot pulse stuffing ds-0 ds-1 t1 digital hierarchy
---
## The idea {#idea} | Week 9 · 7
**TDM** is a digital process. The connections share **time**: each one uses the whole link, but only during its own **time slot**.

```fig tdm cap="Three inputs. Each frame holds one unit from every input, always in the same order."
A1 A2 A3
B1 B2 B3
C1 C2 C3
```

## Synchronous TDM {#synchronous} | Week 9 · 8
Each input has a fixed slot in every frame.

- One **frame** = one slot for every input (plus synchronizing bits, if any).
- If an input unit lasts $T$ and there are $n$ inputs, each output slot lasts $T/n$.
- The link is $n$ times **faster**, and each unit is $n$ times **shorter**.

### The four questions of every exam
$n$ sources of $R$ bps, $k$ bits in each slot, $s$ synchronizing bits in each frame:

| Question | Formula |
|---|---|
| A. Frame size | $n\times k+s$ bits |
| B. Frame rate | $R\div k$ frames per second |
| C. Frame duration | $1\div$ frame rate |
| D. Output data rate | frame rate × frame size |

**Why the frame rate is $R/k$:** each frame takes only $k$ bits from a source. A source that makes $R$ bits every second needs $R/k$ frames every second to send them all.

```sim tdmc
```

Solved with these steps: [[solved-spring-26#2b|Spring 26 Q2(b)]], [[solved-fall-25#2b|Fall 25 Q2(b)]] and [[solved-fall-26#2b|Fall 26 Q2(b)]].

## Empty slots {#empty} | Week 9 · 9
Synchronous TDM is not always efficient. If a source has nothing to send, **its slot is still sent, empty**.

```fig tdm cap="The second input is silent and the third misses one unit. Not one frame is full."
A1 A2 A3
- - -
C1 - C3
D1 D2 D3
```

Frame 1 has three slots filled, frame 2 has two, and frame 3 has three.

## Unequal data rates {#rates} | Week 9 · 10–13
Until now all inputs had the same rate. When they do not, there are three strategies.

### 1. Multilevel multiplexing
**Use when** one rate is a multiple of another. Combine the slow lines first, until all lines are equal.

```fig boxes cap="Two 20 kbps lines become one 40 kbps line. Then four equal 40 kbps lines give 160 kbps."
size 590 196
a "20 kbps" 0 0 80 30 none
b "20 kbps" 0 40 80 30 none
m "MUX" 120 6 64 58 soft
c "40 kbps" 0 86 80 30 none
d "40 kbps" 0 124 80 30 none
e "40 kbps" 0 162 80 30 none
f "MUX" 330 20 80 156 acc
o "160 kbps" 480 82 90 30 none
a -> m
b -> m
m -> f : 40 kbps
c -> f
d -> f
e -> f
f -> o
```

### 2. Multiple-slot allocation
**Use when** one rate is a multiple of another. Give the fast line more than one slot in each frame.

```fig boxes cap="The 50 kbps line is split into two 25 kbps lines, so it gets two slots in every frame."
size 590 196
a "50 kbps" 0 20 80 30 none
s "DEMUX" 120 6 74 58 soft
c "25 kbps" 0 86 80 30 none
d "25 kbps" 0 124 80 30 none
e "25 kbps" 0 162 80 30 none
f "MUX" 330 6 80 186 acc
o "125 kbps" 480 84 90 30 none
a -> s
s -> f : 25 kbps | off=-14
s -> f : 25 kbps | off=14
c -> f
d -> f
e -> f
f -> o
```

:::fix
The note on slide 12 says “a 50-**kHz** data rate”. A data rate is in **kbps**.
:::

### 3. Pulse stuffing
**Use when** the rates are **not** multiples of each other. Add dummy bits to the slow lines until they match the fastest line. Also called **bit padding** or **bit stuffing**.

```fig boxes cap="4 kbps of dummy bits turn 46 kbps into 50 kbps"
size 590 124
a "50 kbps" 0 0 80 30 none
b "50 kbps" 0 44 80 30 none
c "46 kbps" 0 88 80 30 none
p "Pulse stuffing" 130 84 124 38 warm
f "MUX" 350 0 80 120 acc
o "150 kbps" 490 45 90 30 none
a -> f
b -> f
c -> p
p -> f : 50 kbps
f -> o
```

| | Multilevel | Multiple-slot | Pulse stuffing |
|---|---|---|---|
| Rates are multiples? | yes | yes | no |
| What is done | slow lines are combined first | the fast line gets extra slots | dummy bits are added to slow lines |
| Extra part | a small MUX | a small DEMUX | a stuffing unit |
| Wasted bits | none | none | the dummy bits |

## Digital hierarchy {#hierarchy} | Week 9 · 14
Telephone companies multiplex digital voice in levels, called **digital signal (DS) service**.

```fig hier t=TDM
24 × 64 kbps (DS-0) | DS-1 | 1.544 Mbps | 24 voice channels
4 DS-1 | DS-2 | 6.312 Mbps | 96 voice channels
7 DS-2 | DS-3 | 44.376 Mbps | 672 voice channels
6 DS-3 | DS-4 | 274.176 Mbps | 4032 voice channels
```

$$ \text{overhead}=\text{actual rate}-(\text{number of DS-0}\times64\text{ kbps}) $$

| Level | DS-0 channels | Data only | Actual | Total overhead |
|---|---|---|---|---|
| DS-1 | 24 | 1.536 Mbps | 1.544 Mbps | **8 kbps** |
| DS-2 | 96 | 6.144 Mbps | 6.312 Mbps | **168 kbps** |
| DS-3 | 672 | 43.008 Mbps | 44.376 Mbps | **1.368 Mbps** |
| DS-4 | 4032 | 258.048 Mbps | 274.176 Mbps | **16.128 Mbps** |

Where 64 kbps comes from: a voice channel is sampled 8000 times per second with 8 bits each. See [[mid/pcm-and-transmission|PCM]]. The overhead bits are for synchronization and control.

This was asked in [[solved-spring-26#2a|Spring 26 Q2(a)]].

## Interleaving names {#names} | Quiz 3 Q4
The quiz gave four names, one for each input, and $T=12$ ms. The MUX takes **one character from each name** for every frame. Type your own names.

```sim tdmn
```

Slot duration $=T/n=12/4=\mathbf{3}$ ms. Each frame lasts $T=12$ ms.

:::bn
TDM হলো পালা করে কথা বলা: প্রত্যেকে অল্প সময়ের জন্য পুরো link পায়। FDM হলো সবাই একসাথে কথা বলে, কিন্তু আলাদা সুরে।

চারটা প্রশ্নের জন্য একটা জিনিস বুঝলেই হবে: **এক frame-এ প্রতিটা source থেকে মাত্র k bit যায়**। তাই source-এর rate-কে k দিয়ে ভাগ করলেই প্রতি সেকেন্ডে কয়টা frame লাগবে সেটা পাবে। Source-এর সংখ্যা দিয়ে গুণ করবে না, এটা একটা সাধারণ ভুল।
:::
