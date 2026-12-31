---
title: Random access: ALOHA and CSMA
short: ALOHA CSMA
desc: Pure and slotted ALOHA with throughput, CSMA and its persistence methods, CSMA/CD for Ethernet and CSMA/CA for Wi-Fi
lead: Many stations, one shared channel, and nobody in charge. If two speak together, both messages are lost. These protocols are the rules of polite conversation.
keys: multiple access mac collision vulnerable time throughput backoff persistent nonpersistent p-persistent jamming rts cts ack nav difs sifs ethernet wifi
---
## Multiple access {#what} | Week 12.1 · 2–5
When stations share one link (a multipoint or broadcast link), a **multiple-access protocol** decides who may send. These protocols belong to the **media access control (MAC)** sublayer of the data link layer.

```fig boxes
size 610 220
t "Multiple-access protocols" 185 0 240 36 soft
r "Random access" 0 72 190 36 acc
c "Controlled access" 210 72 190 36 acc
h "Channelization" 420 72 190 36 acc
r1 "ALOHA|CSMA|CSMA/CD|CSMA/CA" 20 122 150 84 none
c1 "Reservation|Polling|Token passing" 230 122 150 66 none
h1 "FDMA|TDMA|CDMA" 440 122 150 66 none
t -> r | elbow
t -> c
t -> h | elbow
```

**Random access** (also called contention): no station is above another and none controls another. Every protocol answers four questions:

1. When can I use the medium?
2. What do I do if it is busy?
3. How do I know that my frame arrived?
4. What do I do after a collision?

## Pure ALOHA {#pure} | Week 12.1 · 6–15
Made at the University of Hawaii in the early 1970s for a radio LAN. The rule: **send whenever you have a frame.** Then wait for an acknowledgment (ACK).

```fig chan cap="Red frames overlapped, so they are destroyed. Even a small overlap destroys both. Only frames 1.1 and 3.2 survive."
0-1 1.1, 2.1-3.1 1.2
1.4-2.4 2.1, 3.8-4.8 2.2
1.1-2.1 3.1, 5.6-6.6 3.2
1.6-2.6 4.1, 4.3-5.3 4.2
```

### Procedure
```fig boxes
size 560 352
a "K = 0" 330 0 190 34 round
b "Send the frame" 330 62 190 38 acc
c "Wait 2 × Tp" 330 128 190 38
d "ACK received?" 330 194 190 64 dia
e "Success" 330 306 190 36 round
k "K = K + 1" 120 208 150 36
q "K > Kmax?" 120 124 150 60 dia
w "Choose R, wait TB" 110 62 170 38 warm
x "Abort" 0 306 84 36 round
a -> b
b -> c
c -> d
d -> e : yes
d -> k : no
k -> q
q -> w : no
q -> x : yes | side m=0.5
w -> b
```

- $K$ = number of attempts. $K_{max}$ is usually 15.
- $T_p$ = maximum propagation time $=\dfrac{\text{distance}}{\text{speed}}$.
- $R$ = random number from 0 to $2^K-1$.
- **Backoff time** $T_B=R\times T_p$ (or $R\times T_{fr}$).

Without the random wait, the same two stations would collide again and again.

:::ex Example: stations at most 600 km apart
$T_p=\frac{600\times10^3}{3\times10^8}=\mathbf2$ ms
$K=1$: $R\in\{0,1\}$, so $T_B$ = 0 or 2 ms
$K=2$: $R\in\{0,1,2,3\}$, so $T_B$ = 0, 2, 4 or 6 ms
$K=3$: $R\in\{0,…,7\}$, so $T_B$ = 0, 2, 4, …, 14 ms
$K>10$: it is normally set to 10
:::

```sim backoff
```

:::fix
Slide 10 writes “c. For K = 2, the range is {0, …, 7}”. That range belongs to **K = 3**, because $2^3-1=7$.
:::

### Vulnerable time and throughput
The **vulnerable time** is the period in which another frame can collide with yours. $T_{fr}$ is the time to send one frame.

$$ \text{Pure ALOHA: vulnerable time}=2\times T_{fr} $$
$$ S=G\,e^{-2G} \qquad S_{max}=0.184 \text{ at } G=\tfrac12 $$

$G$ = average number of frames made by the whole system in one frame time. $S$ = average number of successful frames in one frame time.

## Slotted ALOHA {#slotted} | Week 12.1 · 16–21
Divide time into slots of $T_{fr}$. **A station may start only at the beginning of a slot.** If it misses the moment, it waits for the next slot.

```fig chan slots=1 cap="Now frames either overlap completely or not at all"
0-1 1.1, 2-3 1.2
1-2 2.1, 3-4 2.2
1-2 3.1, 5-6 3.2
2-3 4.1, 4-5 4.2
```

$$ \text{vulnerable time}=T_{fr} \qquad S=G\,e^{-G} \qquad S_{max}=0.368 \text{ at } G=1 $$

```fig vuln t=pure,slotted cap="Half the danger time gives double the maximum throughput"
```

```fig plot w=560 h=230
x 0 3
y 0 0.42
xl G
f x*exp(-2*x)
f x*exp(-x) | r
t 0.86 0.2 Pure: max 0.184 at G = 0.5
t 1.75 0.395 Slotted: max 0.368 at G = 1
```

:::ex Example: 200-bit frames on a 200 kbps channel
$T_{fr}=\frac{200}{200\,000}=1$ ms, so frames per second ÷ 1000 gives G.
:::

| Frames per second | G | Pure: S | Pure: survive | Slotted: S | Slotted: survive |
|---|---|---|---|---|---|
| 1000 | 1 | 0.135 | 135 | 0.368 | 368 |
| 500 | ½ | 0.184 | 92 | 0.303 | 151 |
| 250 | ¼ | 0.152 | 38 | 0.195 | 49 |

(The slides multiply frames per second by S. The exact value for 151 is 151.6.)

:::fix
Three misprints about slotted ALOHA: slide 18 is titled “throughput for **pure** ALOHA” but the formula $G\,e^{-G}$ is for **slotted**. Slide 20 writes $1000\times0.0368$ and “386 frames”. It is $1000\times\mathbf{0.368}=\mathbf{368}$. Slide 21 writes 0.0303 for **0.303**.
:::

```sim aloc
```

```sim aloha
```

:::more Quiz 4 Q2 solved: System A and System B
**(a)** A sends at any time: **pure ALOHA**. B sends only at the start of an interval: **slotted ALOHA**.

**(b)** $T_{fr}=200/200\text{ kbps}=1$ ms and $G=500\times1\text{ ms}=0.5$.
A: $S=0.5e^{-1}=0.184$ (18.4%, about 92 of the 500 frames). B: $S=0.5e^{-0.5}=0.303$ (30.3%, about 151 frames).

**(c)** A: vulnerable time $2T_{fr}=2$ ms. B: $T_{fr}=1$ ms. B has half the danger time, so fewer collisions.

**(d)** B is better: higher throughput for the same load. The price is that all stations must be synchronized to the slots.
:::

## CSMA: listen before you talk {#csma} | Week 12.1 · 22–24
**Carrier sense multiple access:** first check the medium, and send only if it is idle. This reduces collisions but **cannot remove them**, because a signal needs time to travel.

```fig spacetime cap="C listens at t₂ and hears nothing, because the signal of B has not arrived yet. So C also sends, and the frames collide."
```

```fig vuln t=csma cap="The vulnerable time of CSMA is only the propagation time, much shorter than a frame time"
```

$$ \text{vulnerable time}=T_p $$

## Persistence methods {#persistence} | Week 12.1 · 25–29
What should a station do when the channel is **busy**?

```fig persist
```

- **1-persistent:** keep listening. The moment the channel is idle, send (with probability 1).
- **Non-persistent:** wait a random time, then listen again.
- **p-persistent:** used when there are time slots. When the channel is idle, send with probability $p$. With probability $q=1-p$ wait for the next slot and check again. If it is busy then, act as if there was a collision and back off.

| | 1-persistent | Non-persistent | p-persistent |
|---|---|---|---|
| If busy | listens all the time | waits a random time | listens all the time |
| If idle | sends at once | sends at once | sends with probability $p$ |
| Collisions | most: all waiting stations send together | fewest | few (for small $p$) |
| Wasted idle time | least | most | medium |
| Used in | traditional Ethernet | – | slotted channels, Wi-Fi |

Compared in [[solved-fall-26#4a|Fall 26 Q4(a)]] and [[solved-fall-25#4c|Fall 25 Q4(c)]].

## CSMA/CD: collision detection {#cd} | Week 12.1 · 30–31
CSMA does not say what to do after a collision. **CSMA/CD** adds it: the station **keeps listening while it sends**. If it hears a collision, it stops at once, sends a short **jamming signal** so everybody notices, waits a random backoff time, and tries again. It is used in **traditional (wired) Ethernet**.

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

Why it works on a wire: the signals are strong, so a station can compare what it sends with what it hears. The frame must be long enough: the station has to be **still sending** when news of the collision comes back, so $T_{fr}\ge2T_p$.

Asked in [[solved-fall-26#4b|Fall 26 Q4(b)]] and [[solved-fall-25#4b|Fall 25 Q4(b)]].

## CSMA/CA: collision avoidance {#ca} | Week 12.1 · 32–33 · Week 12.2 · 2–5
In a **wireless** network a collision cannot be detected while sending:

- the station’s own signal is far stronger than anything it receives,
- many radios cannot send and receive at the same time,
- two stations may be **hidden** from each other, so neither hears the collision.

So collisions are **avoided** with three strategies:

| Strategy | What it does |
|---|---|
| **Interframe space (IFS)** | Even when the channel is idle, wait a little. A far station may already be sending. A shorter IFS means higher priority |
| **Contention window** | Choose a random number of slots and count down. Different stations get different numbers |
| **Acknowledgment** | The receiver sends an ACK, because the sender cannot detect a collision itself |

**Frame exchange**

```fig msgs g=130 cap="A sends to B. C and D hear the CTS and keep quiet until their NAV timer ends."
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

- **DIFS** (DCF interframe space): the wait before the first frame.
- **RTS** (request to send): “I want to send, and I need this much time.”
- **SIFS** (short interframe space): the short wait before each answer.
- **CTS** (clear to send): “Go ahead.” Every station near B hears it.
- **ACK:** “The data has arrived.”
- **NAV** (network allocation vector): a timer in every other station, set from the time written in the RTS or CTS. Until it ends, they do not even check the channel.

```fig boxes cap="The procedure at the sender"
size 590 640
a "Frame ready, K = 0" 370 0 200 34 round
b "Channel free? (wait until yes)" 350 62 240 38
c "Wait IFS" 370 128 200 34
g "Contention window: pick R|from 0 to 2ᴷ − 1, use slot R" 350 190 240 50 warm
h "Send RTS, start a timer" 370 268 200 36
i "CTS in time?" 370 332 200 58 dia
m "Wait IFS, send the frame|start a timer" 370 420 200 48 acc
n "ACK in time?" 370 498 200 58 dia
e "Success" 370 596 200 36 round
k "K = K + 1" 130 344 160 34
q "K < limit?" 130 250 160 58 dia
w "Wait TB" 130 62 160 38
x "Abort" 0 344 90 34 round
a -> b
b -> c
c -> g
g -> h
h -> i
i -> m : yes
i -> k : no
m -> n
n -> e : yes
n -> k : no | side m=0.72
k -> q
q -> w : yes
w -> b
q -> x : no | side m=0.5
```

Asked in [[solved-spring-26#4a|Spring 26 Q4(a)]].

:::more Quiz 4 Q3 solved
**(a)** Collision detection needs a station to hear a weak foreign signal while its own strong signal is on the air. In wireless this is not possible, and with a hidden station the sender hears nothing at all. So collisions must be avoided: CSMA/CA.

**(b)** **RTS** asks for the channel and tells how long it will be used. **CTS** gives permission and warns every station near the receiver. **ACK** confirms that the data arrived.

**(c)** **NAV** is a timer. A station that hears an RTS or CTS copies the duration from it and does not try to send, or even sense the channel, until the timer reaches zero.
:::

## Compare {#compare} | Week 12.1
| | Pure ALOHA | Slotted ALOHA | CSMA | CSMA/CD | CSMA/CA |
|---|---|---|---|---|---|
| Listens first? | no | no | yes | yes | yes |
| Time | any moment | slots | any | any | IFS and slots |
| Vulnerable time | $2T_{fr}$ | $T_{fr}$ | $T_p$ | $T_p$ | $T_p$, less with RTS/CTS |
| After a collision | no ACK, back off | no ACK, back off | not defined | stop, jam, back off | no ACK, back off |
| Used in | early radio networks | satellite, RFID | the base of the others | wired Ethernet | Wi-Fi |

:::bn
**ALOHA**: যখন ইচ্ছা কথা বলো, ধাক্কা লাগলে আবার বলো। **Slotted ALOHA**: শুধু ঘণ্টা বাজলে শুরু করতে পারবে, তাই ধাক্কা অর্ধেক। **CSMA**: আগে শোনো কেউ কথা বলছে কিনা।

**CD** (detection) হলো ধাক্কা লাগলে টের পাওয়া, তারে সম্ভব, তাই Ethernet। **CA** (avoidance) হলো আগে থেকে অনুমতি নেওয়া (RTS/CTS), কারণ বাতাসে ধাক্কা টের পাওয়া যায় না, তাই Wi-Fi।

মনে রাখার উপায়: C**D** = **D**etect = তার (Ethernet), C**A** = **A**void = **A**ir (Wi-Fi)।
:::
