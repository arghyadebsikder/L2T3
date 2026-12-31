---
title: Flip-flops
short: Flip-flops
desc: Clock edges, SR, JK, D and T flip-flops, race-around and master-slave, waveforms, and latch against flip-flop
lead: A latch listens for as long as it is enabled. A flip-flop listens for one instant: the clock edge. That is what makes counters and registers possible.
keys: edge triggered pgt ngt jk toggle race around master slave characteristic excitation table timing diagram waveform rise time fall time pulse width
---
## Pulses and the clock {#pulse} | Lecture 22 · 2–10
A real pulse needs time to rise and fall.

```fig risefall cap="Rise time $t_r$: 10% to 90%. Fall time $t_f$: 90% to 10%. Pulse width $t_w$: between the two 50% points."
```

- **Positive pulse:** the active level is HIGH. **Negative pulse:** the active level is LOW.
- **Clock:** a steady square wave that tells every flip-flop when to act.
- **Synchronous system:** outputs change only at a clock edge. **Asynchronous:** outputs can change any time an input changes.

```fig edges cap="PGT = positive-going transition (0 → 1). NGT = negative-going transition (1 → 0). They are also called edges."
```

On the symbol, a **triangle** at CLK means “works at an edge”. A **bubble** in front of it means the **negative** edge.

The inputs S, R, J, K, D and T are **synchronous control inputs**. They only prepare the change. The clock edge makes it happen.

## SR flip-flop {#sr} | Lecture 22 · 11–15
```circuit
in S@4=1 CLK@13 R@22
Q Qn = SRP S CLK R "SR" @ 1 6
clk CLK
out Q Qn
read Q
say SR : S = R = 1 is not allowed
say S : Ready to set at the next rising edge
say R : Ready to reset at the next rising edge
say 1 : Ready to hold
trace Q : 1 | S=0 R=1 0 | R=0 0 | S=1 1
```

| CLK | S | R | Next Q |
|---|---|---|---|
| ↑ | 0 | 0 | Q (no change) |
| ↑ | 0 | 1 | 0 (reset) |
| ↑ | 1 | 0 | 1 (set) |
| ↑ | 1 | 1 | ambiguous, do not use |
| 0, 1 or ↓ | X | X | Q (no change) |

```clock
CLK clock 1 2 1 5
S 0 ^1.8 v4.2 ^6.3
R 0 ^4.2 v6.3
Q = SR+ S R CLK : 0
Q' = not Q
marks a c e g i
expect Q 01011
cap The slide’s waveform. S goes HIGH between a and b, but Q waits for the next rising edge, c.
```

**Inside an edge-triggered flip-flop** there are three parts:

```flow
**Edge detector:** turns the clock edge into a very short pulse (a NOT gate’s delay AND the clock)
**Pulse steering:** two NAND gates send that pulse to the set side or the reset side
**NAND latch:** remembers the result
```

## JK flip-flop {#jk} | Lecture 22 · 16–19 · Flip-flops 6
J works like S (set) and K works like R (clear). The bad case is now useful: **J = K = 1 toggles** Q.

```circuit
in J@4=1 CLK@13 K@22=1
Q Qn = JKP J CLK K "JK" @ 1 6
clk CLK
out Q Qn
read Q
say JK : Toggle at the next rising edge
say J : Set at the next rising edge
say K : Reset at the next rising edge
say 1 : No change at the next rising edge
trace Q : 1 | 0 | 1 | K=0 1 | J=0 1 | K=1 0
```

:::cols 2
:::div
| J | K | Next Q |
|---|---|---|
| 0 | 0 | Q (no change) |
| 0 | 1 | 0 (reset) |
| 1 | 0 | 1 (set) |
| 1 | 1 | Q′ (**toggle**) |
:::
:::div
$$ Q_{next}=JQ'+K'Q $$

Check it: with $J=K=1$ it gives $Q'$. With $J=K=0$ it gives $Q$.
:::
:::

**Inside:** Q is fed back to the K gate and Q′ to the J gate. So a set pulse passes only if Q is 0, and a reset pulse passes only if Q is 1.

```circuit
in J@3=1 CLK@13 K@23
a = AND #Qn J CLK @ 1 3
b = AND CLK K #Q @ 1 18
Q = NOR b Qn @ 2 4
Qn = NOR Q a @ 2 18
out Q Qn
start Q=0 Qn=1
say ! : Race-around: Q keeps toggling while CLK = 1
say CLK' : CLK = 0: Q holds
say 1 : CLK = 1: J and K are working
gap 6 2
cap Clocked JK flip-flop: two 3-input ANDs and a NOR latch. The small labels Q and Q′ are the feedback wires. Now set J = K = CLK = 1 and read the next section.
```

```clock
CLK clock 1 2 1 6
J 1 v2.4 ^6.2 v10
K 0 ^4.3 v8.4 ^10
Q = JK- J K CLK : 0
expect Q 110110
marks a b c d e f
cap Negative-edge JK: now Q changes only when CLK falls. Step through it.
```

## Race-around {#race} | Flip-flops 7
In the clocked JK above, put $J=K=1$ and keep the clock at 1. Q toggles. The new Q comes back through the feedback, so it toggles **again**, and again, until the clock falls. The final value is unpredictable. This is the **race-around condition**.

$$ \text{It happens when } t_{pulse} > t_{propagation} $$

:::cols
:::ex Short pulse
Make the clock pulse shorter than the flip-flop’s delay. Hard to do reliably.
:::
:::ex Edge triggering
The flip-flop looks only at the edge. By the time Q comes back, the edge is gone.
:::
:::ex Master–slave
Two latches in a row. The master opens while CLK = 1, the slave opens while CLK = 0. They are never open together, so the loop is cut.
:::
:::

```circuit
in J@8=1 CLK@17 K@26=1
j = AND #Qn J @ 1 6
k = AND K #Q @ 1 25
M Mn = SRL j CLK k "Master" @ 2 10
n = NOT CLK @ 2 32
Q Qn = SRL M n Mn "Slave" @ 3 10
clk CLK
start M=0 Q=0
out Q Qn
read M Q
say CLK : CLK = 1: the master listens, the slave holds
say 1 : CLK = 0: the slave copies the master
trace M Q : 11 | 00 | 11
name M "M"
cap Master–slave JK with J = K = 1. Tap CLK itself to see the two halves: M changes when CLK rises, Q only when CLK falls. One pulse, one toggle.
```

## D flip-flop {#d} | Lecture 22 · 20–22
**D for data (or delay).** At the edge, Q copies D. That is all. It is a JK with $J=D$ and $K=D'$.

:::cols 2
:::div
```circuit
in D@4=1 CLK@14
Q Qn = DP D CLK "D" @ 1 2
clk CLK
out Q Qn
read Q
say D : D = 1: Q will become 1
say 1 : D = 0: Q will become 0
trace Q : 1 | D=0 0 | D=1 1
```
:::
:::div
```circuit
in D@4=1 CLK@16
n = NOT D @ 1 20
Q Qn = JKP D CLK n "JK" @ 2 2
clk CLK
out Q Qn
read Q
label n "D′"
trace Q : 1 | D=0 0
```
:::
:::

$$ Q_{next}=D $$

```clock
CLK clock 1 2 1 6
D 0 ^.5 v2.6 ^3.4 v3.8 ^6.4 v9.6
Q = D+ D CLK : 0
expect Q 100110
cap The short D pulse between edges 2 and 3 is ignored: no edge happened while D was 1.
```

Use: **parallel data transfer**. Eight D flip-flops on one clock store a byte in one edge.

## T flip-flop {#t} | Lecture 22 · 24
Tie J and K together and call the input **T** (toggle).

:::cols 2
:::div
| T | Next Q |
|---|---|
| 0 | Q (no change) |
| 1 | Q′ (toggle) |

$$ Q_{next}=T\oplus Q $$
:::
:::div
```circuit
in T@4=1 CLK@14
Q Qn = TP T CLK "T" @ 1 2
clk CLK
out Q Qn
read Q
trace Q : 1 | 0 | T=0 0 | T=1 1
```
:::
:::

With T = 1, Q completes one cycle for every **two** clock pulses. So a T flip-flop divides the frequency by 2. This is the seed of every counter.

## Excitation tables {#tables} | Needed for design questions
A truth table asks “what will Q become?”. A design question asks the reverse: “Q must go from this to that, so what do I put on the inputs?” That is the **excitation table**.

| Q → Q next | S R | J K | D | T |
|---|---|---|---|---|
| 0 → 0 | 0 X | 0 X | 0 | 0 |
| 0 → 1 | 1 0 | 1 X | 1 | 1 |
| 1 → 0 | 0 1 | X 1 | 0 | 1 |
| 1 → 1 | X 0 | X 0 | 1 | 0 |

JK has the most X entries, so it usually gives the simplest equations. You will use this in [[counters#mod-n|counter design]].

## Latch or flip-flop {#latch-vs-ff} | Latch and flip-flop note
Both are **bistable**: they store one bit and have two outputs, Q and Q′.

| | Latch | Flip-flop |
|---|---|---|
| Triggering | **level**: works the whole time it is enabled | **edge**: works only at the clock edge |
| Clock input | no clock (may have an enable) | always has a clock |
| Output changes | at any time while enabled | once per clock cycle |
| Built from | logic gates | latches and gates |
| Speed and size | faster, fewer gates | slower, more gates |
| Glitches on the input | can pass to the output | ignored between edges |
| Used in | temporary storage, switch debouncing | counters, registers, synchronous circuits |
| Examples | SR latch, D latch | D, JK and T flip-flop |

```clock
CLK clock 1 3 1.5 3
D 0 ^.5 v1.6 ^2 v3 ^4.6 v5 ^6.4 v7.7
latch = D D CLK
flip-flop = D+ D CLK : 0
end 9
cap Same D, same clock. The latch copies D the whole time CLK is 1. The flip-flop copies D only at each rising edge.
```

:::fix
Row 8 of the note’s table says latches “cannot be built from gates”. That is not right, and row 4 of the same table says both are made of gates. A latch is two cross-coupled NOR or NAND gates.
:::

## Draw your own waveform {#practice} | Practice
Tap the J and K lines to change them. Q is worked out for you.

```sim ffw type=jk
```

Exam waveforms: [[solved-fall-26#2a|Fall 26 Q2(a)]] (JK), [[solved-spring-26#2a|Spring 26 Q2(a)]] (SR) and [[solved-fall-25#2a|Fall 25 Q2(a)]] (SR, starts at 1).

:::bn
Waveform আঁকার নিয়ম তিন ধাপ: (১) clock-এর active edge গুলোতে নিচ পর্যন্ত dotted line টানো। (২) প্রতিটা edge-এর **ঠিক আগে** J, K (বা S, R) কত ছিল সেটা পড়ো। (৩) table দেখে Q ঠিক করো, আর পরের edge পর্যন্ত Q একদম সোজা রাখো।

Edge-এর মাঝখানে input যতই ওঠানামা করুক, flip-flop সেটা দেখে না। Latch কিন্তু দেখে। এটাই দুইটার মূল পার্থক্য।
:::
