---
title: Controlled access
short: Polling Token
desc: Reservation, polling with select and poll, and token passing with its four ring topologies
lead: Here nobody speaks without permission. The stations agree on who has the right to send, so there are no collisions.
keys: reservation polling select poll primary secondary token ring predecessor successor nak ack sel bus star dual
---
## The idea {#idea} | Week 12.2 · 6
In **controlled access** the stations consult one another to find which one has the right to send. A station cannot send unless it is authorized. There are three methods:

| Method | Who gives permission? |
|---|---|
| Reservation | you book your turn before sending |
| Polling | a primary station asks each one |
| Token passing | you may send only while you hold the token |

## Reservation {#reservation} | Week 12.2 · 7–8
Time is divided into intervals. Each interval starts with a **reservation frame** that has one **minislot for each station**. A station that wants to send puts a 1 in its own minislot. Then the stations that booked send their data in order.

```fig resv cap="5 stations. First interval (right): stations 1, 3 and 4 booked. Second: only station 1. Third: nobody."
-
1
1 3 4
```

If there are $N$ stations, there are exactly $N$ minislots. No collision is possible, but the reservation frame costs time even when nobody wants to send.

## Polling {#polling} | Week 12.2 · 9–11
One device is the **primary**, the others are **secondary**. **All data goes through the primary**, even from one secondary to another. The primary decides who may use the link. It has two functions.

:::cols 2
:::div
**Select:** the primary **has something to send**. It first asks whether the target is ready.

```fig msgs g=120
actors Primary A B
Primary -> B : SEL
B -> Primary : ACK
Primary -> B : Data
B -> Primary : ACK
```
:::
:::div
**Poll:** the primary **wants to receive**. It asks each device in turn whether it has data.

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

In the poll picture A has nothing to send and answers **NAK**. So the primary asks B, and B answers with data.

| | Select | Poll |
|---|---|---|
| Used when | the primary has data to send | the primary is ready to receive |
| Direction of data | primary → secondary | secondary → primary |
| First frame | **SEL** with the address of the receiver | **Poll** to each secondary in turn |
| Answer if ready | ACK (“I am ready”) | the data frame |
| Answer if not | NAK or no answer | NAK (“nothing to send”), then the next one is polled |
| Last frame | ACK from the secondary | ACK from the primary |

**Drawback:** if the primary fails, the whole system goes down.

Asked in [[solved-fall-25#4a|Fall 25 Q4(a)]] and [[solved-spring-26#4c|Spring 26 Q4(c)]].

## Token passing {#token} | Week 12.2 · 12–13
The stations form a **logical ring**. Each one has a **predecessor** and a **successor**. A special small packet, the **token**, goes round. Only the station holding the token may send. When it has no more data, it passes the token to its successor.

```sim token
```

The ring is **logical**: the stations do not have to be wired in a circle.

```fig rings cap="1 → 2 → 3 → 4 → 1 in every case. Blue dashed lines show the logical ring, or the backup ring of the dual ring."
```

| Topology | Note |
|---|---|
| Physical ring | if one link breaks, the whole system fails |
| Dual ring | a second ring in the opposite direction, used in an emergency (FDDI) |
| Bus ring | stations on one cable, each knows the address of its successor (Token Bus) |
| Star ring | the wiring inside a hub makes the ring. A broken link is bypassed (Token Ring) |

**The token needs care:** it can get lost or damaged, a station must not keep it too long, and priorities can be given to some stations.

## Compare {#compare} | Week 12.2
| | Reservation | Polling | Token passing |
|---|---|---|---|
| Control | shared, through the reservation frame | one primary | shared, through the token |
| Extra traffic | $N$ minislots in every interval | poll, SEL, ACK, NAK frames | the token |
| Weak point | time wasted when few stations send | the primary | lost token |
| Collisions | none | none | none |

:::bn
**Select** আর **Poll** গুলিয়ে যায়, তাই সোজা মনে রাখো: primary-র কাছে দেওয়ার মতো কিছু থাকলে **Select** (“তুমি কি নেওয়ার জন্য তৈরি?”), আর primary নিতে চাইলে **Poll** (“তোমার কি কিছু পাঠানোর আছে?”)।

Token passing হলো microphone হাতে হাতে দেওয়ার মতো: যার হাতে mic, শুধু সেই কথা বলতে পারে।
:::
