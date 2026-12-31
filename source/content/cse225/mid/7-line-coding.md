---
title: Digital transmission: line coding
short: Line coding
desc: NRZ, RZ, Manchester, AMI, MLT-3, 2B1Q and more, with block coding and scrambling
lead: Bits have to become voltages. Each scheme has one or two simple rules. Learn the rule, then draw.
keys: unipolar polar bipolar multilevel nrz-l nrz-i differential manchester pseudoternary b8zs hdb3 8b6t 4d-pam5 baud rate synchronization
---
## Digital to digital conversion {#conversion} | 2–3
Three techniques turn digital data into digital signals: **line coding** (always needed), **block coding** and **scrambling** (sometimes needed).

**Line coding** turns a sequence of bits into a digital signal. The sender **encodes** and the receiver **decodes**.

```fig boxes
alt Digital data is encoded into a digital signal, sent over the link and decoded back
a "0101…101|digital data" 0 0 112 48
b "Encoder" 146 4 84 40 soft
c "Digital|signal" 264 4 84 40 acc
d "Decoder" 382 4 84 40 soft
e "0101…101|digital data" 500 0 112 48
a -> b
b -> c
c -> d
d -> e
text 42 68 "sender" s
text 530 68 "receiver" s
```

## Data element and signal element {#elements} | 4–6
- A **data element** is the smallest piece of information: one bit. It is what we *need* to send.
- A **signal element** is the shortest unit of the signal. It is what we *can* send. It *carries* the data elements.
- $r$ = data elements carried by one signal element.

| r | Meaning |
|---|---|
| 1 | One bit per signal element |
| ½ | Two signal elements for each bit |
| 2 | Two bits in one signal element |
| 4/3 | Four bits in three signal elements |

The number of signal elements per second is the **baud rate** (signal rate):

$$ S=c\times N\times\frac1r $$

$N$ is the bit rate and $c$ is the case factor (usually ½).

:::ex N = 100 kbps, r = 1, c = ½
$$ S=\tfrac12\times100{,}000\times1=50{,}000=50\text{ kbaud} $$
:::

## Synchronization {#sync} | 7–8
The receiver must use the same bit interval as the sender. If its clock is faster or slower, it reads extra bits or misses some.

:::ex Receiver clock 0.1 % faster
At 1 kbps: 1001 bits received instead of 1000. **1 extra bit** per second.
At 1 Mbps: 1,001,000 instead of 1,000,000. **1000 extra bits** per second.
:::

A **self-synchronizing** signal has transitions inside the data, so the receiver can correct its clock.

## Try every scheme {#lab} | 9
```sim code bits=b01001110 s=nrzl,nrzi,man,dman
```

:::tip Hex number or student ID in the question
Write it as bits first, then draw. $(B7)_{16}$: B = 1011 and 7 = 0111, so 10110111. An ID that ends in 065: 65 = 64 + 1, so 01000001 in 8 bits.
:::

| Family | Schemes |
|---|---|
| Unipolar | NRZ |
| Polar | NRZ-L, NRZ-I, RZ, Manchester, differential Manchester |
| Bipolar | AMI, pseudoternary |
| Multilevel | 2B1Q, 8B6T, 4D-PAM5 |
| Multitransition | MLT-3 |

## Unipolar NRZ {#unipolar} | 10
All levels are on one side of the time axis. **1 = positive voltage, 0 = zero.** NRZ (*non-return-to-zero*) means the signal does not go back to zero in the middle of a bit.

```wave
10110 unipolar
```

## Polar NRZ: NRZ-L and NRZ-I {#nrz} | 11
The voltage uses both sides of the axis.

- **NRZ-L (level):** the *level* gives the bit. **0 = +V, 1 = −V.**
- **NRZ-I (invert):** the *change* gives the bit. **1 = change** at the start of the bit, **0 = no change**.

```wave
01001110 nrzl,nrzi
cap NRZ-I starts after a +V level
```

## Polar RZ {#rz} | 12
Three values: positive, negative and zero. The signal goes back to **zero in the middle of each bit**. 1 = positive half, 0 = negative half. It needs two changes per bit, so it takes more bandwidth.

```wave
01001 rz
```

## Manchester and differential Manchester {#manchester} | 13–14
Both always have a transition **in the middle** of the bit. That keeps the receiver synchronized.

- **Manchester** = RZ + NRZ-L. **0: high → low. 1: low → high.**
- **Differential Manchester** = RZ + NRZ-I. The middle transition is only for timing. The *start* of the bit gives the value: **0 = transition at the start, 1 = no transition at the start.**

```wave
010011 man,dman
cap Differential Manchester starts after a +V level
```

:::tip How to draw differential Manchester
Draw the middle transition of every bit first, lightly. Then go bit by bit. If the bit is 0, also jump at its start. If the bit is 1, continue from where you are.
:::

## Bipolar: AMI and pseudoternary {#bipolar} | 15
Three levels: positive, zero and negative.

- **AMI** (*alternate mark inversion*): **0 = zero voltage. 1 = +V and −V in turn.** “Mark” means 1.
- **Pseudoternary** is the opposite: **1 = zero voltage. 0 = +V and −V in turn.**

```wave
010010 ami,pseudo
```

## Multilevel schemes {#multilevel} | 16–18
Named $mBnL$: a pattern of $m$ bits becomes $n$ signal elements with $L$ levels, where $2^m\le L^n$.

**2B1Q** (two binary, one quaternary): two bits in one of four levels, −3, −1, +1, +3. The next level depends on the bits *and* on the sign of the previous level.

| Next bits | Previous level positive | Previous level negative |
|---|---|---|
| 00 | +1 | −1 |
| 01 | +3 | −3 |
| 10 | −1 | +1 |
| 11 | −3 | +3 |

```wave
0011011001 q2b1q
cap Assume the level before the first pair was positive
```

:::fix Slide correction
One table on the slides gives $r=\frac12$ for 2B1Q. One signal element carries **two** bits, so $r=2$ and the average signal rate is $N/4$.
:::

- **8B6T:** 8 bits become 6 signal elements with 3 levels. Used in 100BASE-4T cable.
- **4D-PAM5:** sends over **four wires** at once and uses five levels, −2 to +2. Level 0 is used only for error detection.

## MLT-3 {#mlt3} | 19
**Multiline transmission, three levels:** +V, 0 and −V. Three rules decide the next level.

```flow
Next bit is **0** → no change
Next bit is **1** and the current level is **not 0** → go to 0
Next bit is **1** and the current level **is 0** → go to the opposite of the last non-zero level
```

```wave
01011011 mlt3
cap The levels move in a loop: 0, +V, 0, −V, 0, …
```

## Comparing the schemes {#summary} | 20
| Scheme | Average signal rate | Remarks |
|---|---|---|
| Unipolar NRZ | N/2 | Costly in power, no self-synchronization for long 0s or 1s, DC component |
| NRZ-L | N/2 | No self-synchronization for long 0s or 1s, DC component |
| NRZ-I | N/2 | No self-synchronization for long 0s, DC component |
| Manchester, diff. Manchester | N | Self-synchronizing, no DC component, high bandwidth |
| AMI | N/2 | No self-synchronization for long 0s, no DC component |
| 2B1Q | N/4 | No self-synchronization for some long double-bit patterns |
| 8B6T | 3N/4 | Self-synchronizing, no DC |
| 4D-PAM5 | N/8 | Self-synchronizing, no DC |
| MLT-3 | N/3 | No self-synchronization for long 0s |

:::fix Slide correction
The slide writes “DC” next to AMI. AMI has **no** DC component, because its positive and negative pulses alternate and cancel out.
:::

## Block coding {#block} | 21
**Block coding** adds extra bits. A block of $m$ bits becomes a block of $n$ bits, with $n>m$. It is written **mB/nB**. The extra bits (*redundancy*) help with synchronization and let the receiver notice some errors.

```fig boxes cap="Division, substitution, combination"
alt A stream is divided into groups of m bits, each group is substituted by n bits, and the groups are combined
a "stream of bits" 0 0 420 34
b "m bits" 0 64 120 34 acc
c "m bits" 150 64 120 34 acc
d "m bits" 300 64 120 34 acc
e "n bits" 0 128 120 34 warm
f "n bits" 150 128 120 34 warm
g "n bits" 300 128 120 34 warm
h "coded stream" 0 192 420 34
a -> b
a -> c
a -> d
b -> e
c -> f
d -> g
e -> h
f -> h
g -> h
```

## Scrambling: B8ZS and HDB3 {#scrambling} | 22–23
AMI loses synchronization on a long run of 0s. **Scrambling** replaces the zeros with a special pattern of the same length, so no extra bits are sent.

- **V** (violation) = a pulse that *breaks* the AMI rule: same polarity as the last pulse.
- **B** (bipolar) = a pulse that *follows* the AMI rule.

**B8ZS** (North America): eight 0s become **000VB0VB**.

```wave
100000000 ami,b8zs
cap The first pulse is +V. The eight zeros become 0 0 0 + − 0 − +
```

**HDB3** (outside North America): four 0s become **000V** or **B00V**, so that the number of pulses stays **even**.

| Pulses since the last substitution | Pattern |
|---|---|
| odd | **000V** |
| even | **B00V** |

```wave
1100001000000000 ami,hdb3
```

:::tip In the exam
A waveform drawing comes every semester: [[solved-fall-26#5a|Fall 26 Q5(a)]], [[solved-spring-26#5a|Spring 26 Q5(a)]], [[solved-fall-25#5a|Fall 25 Q5(a)]]. Write the bits on top, draw dotted lines between bits, and state the starting level you assume.
:::
