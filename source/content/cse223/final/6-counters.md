---
title: Counters
short: Counters
desc: Ripple and synchronous counters, up and down counting, decade and MOD-N design with excitation tables
lead: A counter is a row of flip-flops that steps to the next number at every clock pulse. The only question is who tells each flip-flop when to toggle.
keys: ripple asynchronous synchronous mod modulus decade up down frequency divider truncated excitation design
---
## What a counter is {#what} | 2–5
A **counter** is a sequential circuit that counts the clock pulses arriving at its clock input. The value stored in the flip-flops is the count.

$$ n \text{ flip-flops} \Rightarrow \text{at most } 2^n \text{ states, counting } 0 \text{ to } 2^n-1 $$

**Modulus (MOD)** is the number of different states before the count repeats. For a MOD-N counter use the smallest $n$ with

$$ 2^n \ge N $$

| Counter | MOD | Flip-flops | Counts |
|---|---|---|---|
| 2-bit | 4 | 2 | 0 to 3 |
| 3-bit | 8 | 3 | 0 to 7 |
| Decade (BCD) | 10 | 4 | 0 to 9 |
| 4-bit | 16 | 4 | 0 to 15 |
| Seconds of a clock | 60 | 6 | 0 to 59 |

**Uses:** digital clocks, time measurement, frequency counters, frequency dividers, A to D converters, triangular wave generators.

:::fix
Slide 5 says an n-bit ripple counter is “also known as MOD n counter”. An n-bit counter has $2^n$ states, so it is **MOD $2^n$**. A 3-bit counter is MOD-8, not MOD-3.
:::

## Ripple (asynchronous) counter {#ripple} | 5–10
Only the first flip-flop gets the outside clock. **Each next flip-flop is clocked by the output of the one before it.** All of them are in toggle mode ($J=K=1$).

```circuit
in CLK@21
Q0 = JKN 1 CLK 1 "FF0" @ 1 6
Q1 = JKN 1 Q0 1 "FF1" @ 2 6
Q2 = JKN 1 Q1 1 "FF2" @ 3 6
clk CLK
out Q0^ Q1^ Q2^
read Q2 Q1 Q0
dec
trace Q2 Q1 Q0 : init 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 | 000
gap 1 0
cap 3-bit ripple up counter. Bubbles mean negative edge. $Q_0$ is the LSB, although it is drawn on the left.
```

- $Q_0$ toggles at every falling edge of CLK.
- $Q_1$ toggles when $Q_0$ goes 1 → 0.
- $Q_2$ toggles when $Q_1$ goes 1 → 0.

```clock u=46
CLK clock 1 2 1 8
Q0 = T- 1 CLK
Q1 = T- 1 Q0
Q2 = T- 1 Q1
read Q2 Q1 Q0
dec
cap Read a column from bottom to top: $Q_2Q_1Q_0$ counts 000, 001, 010, … 111, 000.
```

**Frequency divider.** $Q_0$ has half the clock frequency, $Q_1$ a quarter, $Q_2$ an eighth.

$$ f_{Q_n}=\frac{f_{CLK}}{2^{\,n+1}} $$

**The weakness.** The change “ripples” from one flip-flop to the next, so the delays add up. Going from 111 to 000, $Q_2$ falls only after three delays.

$$ t_{total}=n\times t_{pd} $$

| Advantages | Disadvantages |
|---|---|
| Easy to design with T or JK flip-flops | Delay grows with the number of bits |
| Few parts, no extra gates | Wrong counts for a moment while it ripples (counting errors at high clock speed) |
| Good for low speed and for divide-by-n | Extra feedback logic is needed to cut the sequence short |

## Synchronous counter {#synchronous} | 11–15
**Every flip-flop gets the same clock**, so all outputs change together. It is also called a **parallel counter**. Now each flip-flop must be told *whether* to toggle.

Look at a binary count: a bit flips exactly when **all the lower bits are 1**.

$$ J_0=K_0=1 \qquad J_1=K_1=Q_0 $$
$$ J_2=K_2=Q_0Q_1 \qquad J_3=K_3=Q_0Q_1Q_2 $$

```circuit
in CLK@24
Q0 = JKN 1 CLK 1 "FF0" @ 1 6
Q1 = JKN Q0 CLK Q0 "FF1" @ 2 6
g1 = AND Q0 Q1 @ 3 2
Q2 = JKN g1 CLK g1 "FF2" @ 4 6
g2 = AND g1 Q2 @ 5 2
Q3 = JKN g2 CLK g2 "FF3" @ 6 6
clk CLK
out Q0^ Q1^ Q2^ Q3^
read Q3 Q2 Q1 Q0
dec
trace Q3 Q2 Q1 Q0 : init 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 | 1010 | 1011 | 1100 | 1101 | 1110 | 1111 | 0000
cap 4-bit synchronous up counter (MOD-16). The slides call the outputs $Q_A,Q_B,Q_C,Q_D$, with $Q_A$ as the LSB.
```

```clock u=22 rh=40
CLK clock 1 2 1 16
Q0 = T- 1 CLK
Q1 = T- Q0 CLK
a := Q0Q1
Q2 = T- a CLK
b := aQ2
Q3 = T- b CLK
read Q3 Q2 Q1 Q0
dec
hide a b
```

## Synchronous or asynchronous {#compare} | 16
| | Synchronous counter | Asynchronous (ripple) counter |
|---|---|---|
| Clock | the same clock goes to every flip-flop | only the first gets the clock, the rest are clocked by the previous output |
| Outputs change | all together | one after another |
| Delay | one flip-flop delay (plus a gate) | $n$ flip-flop delays |
| Speed | faster | slower |
| Design | more complex, needs gates | simple, few or no gates |
| Decoding errors | none | present while it ripples |
| Sequence | any sequence can be designed | only a fixed sequence |
| Also called | parallel counter | serial or ripple counter |

This comparison came in [[solved-fall-26#2d|Fall 26 Q2(d)]] and [[solved-spring-26#2b|Spring 26 Q2(b)]].

## Up and down counters {#up-down} | 17–22
Two 2-bit ripple counters with the same parts. The only difference is **which output feeds the next clock**.

:::cols 2
:::div
**Up:** clock the next from $Q$

```circuit
in CLK@16
Q0 = TN 1 CLK "FF0" @ 1 4
Q1 = TN 1 Q0 "FF1" @ 2 4
clk CLK
out Q0^ Q1^
read Q1 Q0
dec
trace Q1 Q0 : init 00 | 01 | 10 | 11 | 00
```
:::
:::div
**Down:** clock the next from $Q'$

```circuit
in CLK@16
Q0 Q0n = TN 1 CLK "FF0" @ 1 4
Q1 = TN 1 Q0n "FF1" @ 2 4
clk CLK
out Q0^ Q1^
read Q1 Q0
dec
trace Q1 Q0 : init 00 | 11 | 10 | 01 | 00
```
:::
:::

```clock
CLK clock 1 2 1 5
Q0 = T- 1 CLK
Q0' = not Q0
Q1 = T- 1 Q0'
read Q1 Q0
dec
cap Down counter: $Q_1$ toggles when $Q_0'$ falls, that is, when $Q_0$ rises. The count goes 00, 11, 10, 01, 00.
```

An **up/down counter** has a control input M. On the slide, **M = 0 counts up and M = 1 counts down**.

```fa
grid 118 84
a @ 2 0 "000"
b @ 3.3 .75 "001"
c @ 3.9 2 "010"
d @ 3.3 3.25 "011"
e @ 2 4 "100"
f @ .7 3.25 "101"
g @ .1 2 "110"
h @ .7 .75 "111"
a -> b : 0 | c=.16
b -> c : 0 | c=.16
c -> d : 0 | c=.16
d -> e : 0 | c=.16
e -> f : 0 | c=.16
f -> g : 0 | c=.16
g -> h : 0 | c=.16
h -> a : 0 | c=.16
b -> a : 1 | c=.16
c -> b : 1 | c=.16
d -> c : 1 | c=.16
e -> d : 1 | c=.16
f -> e : 1 | c=.16
g -> f : 1 | c=.16
h -> g : 1 | c=.16
a -> h : 1 | c=.16
norun
cap 3-bit up/down counter. The number on an arrow is M. Clockwise is up, anticlockwise is down.
```

In a synchronous up/down counter each stage toggles when all lower bits are 1 (up) or all are 0 (down):

$$ T_0=1 \qquad T_1=M'Q_0+MQ_0' \qquad T_2=M'Q_0Q_1+MQ_0'Q_1' $$

```circuit
in M@4 CLK@30
Q0 Q0n = TN 1 CLK "FF0" @ 1 12
t1 = XOR M Q0 @ 2 3
Q1 Q1n = TN t1 CLK "FF1" @ 3 12
u = AND #Q0 #Q1 #Mn @ 4 0
d = AND #Q0n #Q1n #M @ 4 9
Mn = NOT M @ 1 -3
t2 = OR u d @ 5 4
Q2 = TN t2 CLK "FF2" @ 6 12
clk CLK
name Mn "M′"
out Q0^ Q1^ Q2^
read Q2 Q1 Q0
dec
say M : M = 1: counting down
say 1 : M = 0: counting up
trace Q2 Q1 Q0 : init 000 | 001 | 010 | 011 | 100 | 101 | M=1 100 | 011 | 010 | 001 | 000 | 111 | M=0 000
```

## MOD-N: stopping early {#mod-n} | Needed for design questions
A counter that uses fewer than $2^n$ states is a **truncated** counter. There are two ways.

### Way 1: ripple counter with a reset
Let it count to N, detect N with a NAND gate, and clear every flip-flop at once.

```circuit
in CLK@21
Q0 = JKNC 1 CLK 1 c "FF0" @ 1 6
Q1 = JKNC 1 Q0 1 c "FF1" @ 2 6
Q2 = JKNC 1 Q1 1 c "FF2" @ 3 6
Q3 = JKNC 1 Q2 1 c "FF3" @ 4 6
c = NAND #Q3 #Q1 @ 1 26
clk CLK
out Q0^ Q1^ Q2^ Q3^
read Q3 Q2 Q1 Q0
dec
gap 1 0
trace Q3 Q2 Q1 Q0 : init 0000 | 0001 | 0010 | 0011 | 0100 | 0101 | 0110 | 0111 | 1000 | 1001 | 0000 | 0001
cap Decade (MOD-10) counter. At 1010 (ten) both $Q_3$ and $Q_1$ are 1, the NAND gives 0, and CLR′ = 0 clears everything. So 9 is followed by 0.
```

### Way 2: design a synchronous counter
```flow
Find the number of flip-flops: smallest $n$ with $2^n\ge N$
Write the state table: present state and next state. States that are never used are X
Add the J and K columns from the excitation table
Make one K-map for each J and K and simplify, using the X cells
Draw the circuit with one common clock
```

**Example: MOD-6 (0 to 5) with JK flip-flops.** $n=3$. States 110 and 111 are never used.

| Q₂Q₁Q₀ | Next | J₂ K₂ | J₁ K₁ | J₀ K₀ |
|---|---|---|---|---|
| 000 | 001 | 0 X | 0 X | 1 X |
| 001 | 010 | 0 X | 1 X | X 1 |
| 010 | 011 | 0 X | X 0 | 1 X |
| 011 | 100 | 1 X | X 1 | X 1 |
| 100 | 101 | X 0 | 0 X | 1 X |
| 101 | 000 | X 1 | 0 X | X 1 |
| 110, 111 | X | X X | X X | X X |

:::cols 2
:::div
```kmap
vars Q2 Q1 Q0
ones 3
dc 4 5 6 7
expect Q1Q0
cap $J_2=Q_1Q_0$
```
:::
:::div
```kmap
vars Q2 Q1 Q0
ones 5
dc 0 1 2 3 6 7
expect Q0
cap $K_2=Q_0$
```
:::
:::div
```kmap
vars Q2 Q1 Q0
ones 1
dc 2 3 6 7
expect Q2'Q0
cap $J_1=Q_2'Q_0$
```
:::
:::div
```kmap
vars Q2 Q1 Q0
ones 3
dc 0 1 4 5 6 7
expect Q0
cap $K_1=Q_0$
```
:::
:::

$J_0$ and $K_0$ contain only 1 and X, so $J_0=K_0=1$.

```circuit
in CLK@26
Q0 = JKN 1 CLK 1 "FF0" @ 1 6
j1 = AND #Q2n Q0 @ 2 2
Q1 = JKN j1 CLK Q0 "FF1" @ 3 6
j2 = AND Q1 #Q0 @ 4 2
Q2 Q2n = JKN j2 CLK #Q0 "FF2" @ 5 6
clk CLK
out Q0^ Q1^ Q2^
read Q2 Q1 Q0
dec
trace Q2 Q1 Q0 : init 000 | 001 | 010 | 011 | 100 | 101 | 000
```

**Last check: the unused states.** Put 110 into the equations: $J_1K_1=00$ holds $Q_1$, $J_2K_2=00$ holds $Q_2$, $Q_0$ toggles, so 110 → 111. Then 111 → 000. The counter finds its own way back, so it is **self-starting**.

## Design any counter {#design} | Practice
Choose N and the flip-flop. Compare the table and the equations with your own work.

```sim cdes n=7 ff=JK
```

Exam designs: [[solved-spring-26#3b|MOD-7]], [[solved-fall-26#2b|0 to 9 seconds counter]], [[solved-fall-25#3b|4-bit synchronous]] and [[solved-fall-25#1a|the car park up/down counter]].

:::bn
Counter বুঝতে একটা জিনিসই দেখো: binary গোনার সময় কোন bit কখন উল্টে যায়? যখন তার **নিচের সব bit 1** থাকে, ঠিক তখন।

**Ripple** counter-এ আগের flip-flop-এর output-ই পরেরটার clock, তাই পরিবর্তনটা ঢেউয়ের মতো একটার পর একটা যায় আর delay জমতে থাকে। **Synchronous** counter-এ সবার clock এক, তাই সবাই একসাথে বদলায়, কিন্তু কে toggle করবে সেটা AND gate দিয়ে বলে দিতে হয়।

MOD-10 মানে 0 থেকে 9, মোট 10টা state। 10 নিজে কখনো থাকে না।
:::
