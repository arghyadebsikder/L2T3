---
title: Analog to analog: AM, FM, PM
short: AM FM PM
desc: Why an analog signal is modulated, amplitude, frequency and phase modulation, their bandwidths and the radio bands
lead: Your voice is already analog. We still put it on a carrier, so that every radio station can have its own place in the spectrum.
keys: modulation carrier radio broadcast bandwidth beta 530 1700 khz 88 108 mhz vco
---
## Why modulate an analog signal? {#why} | Week 5.2 · 2–3
**Analog-to-analog conversion** (analog modulation) represents analog information by an analog signal. It is needed when

- the medium is **bandpass** in nature (radio), or
- only a bandpass channel is available to us.

Every station talks in the same low band (0 to a few kHz). Modulation moves each one to its own carrier frequency, so they do not mix.

## Amplitude modulation {#am} | Week 5.2 · 4–5
The **amplitude** of the carrier follows the changing amplitude of the information. Frequency and phase stay the same.

```fig ana ty=am cap="The dashed outline (envelope) has the shape of the information signal."
```

$$ B_{AM}=2B $$

$B$ is the bandwidth of the information (audio) signal.

```fig bands unit=kHz cap="AM radio: 530 to 1700 kHz, 10 kHz for each station"
ch "station" 530 540
ch "station" 540 550
ch "station" 550 560
etc 560 576
ch "station" 576 586 as 1690 1700
```

Audio of 5 kHz needs $2\times5=10$ kHz, which is exactly one AM station.

## Frequency modulation {#fm} | Week 5.2 · 6–7
The **frequency** of the carrier follows the voltage of the information. The peak amplitude and phase stay constant. When the voltage is high the wave is squeezed, when it is low the wave is stretched.

```fig ana ty=fm
```

$$ B_{FM}=2(1+\beta)B $$

$\beta$ depends on the modulation technique. A common value is 4.

:::fix
The blue box on slide 6 prints $B_{FM}=2(1\times\beta)B$. It must be a **plus** sign: $2(1+\beta)B$, as in the small figure on the same slide.
:::

FM radio uses **88 to 108 MHz** with **200 kHz** for each station. Neighbouring slots are left empty so that stations do not disturb each other.

```fig bands unit=MHz cap="FM radio: 88 to 108 MHz. The dark slots have no station."
ch "station" 88 88.2
gap 88.2 88.4
ch "station" 88.4 88.6
etc 88.6 88.8
ch "station" 88.8 89 as 107.4 107.6
gap 89 89.2
ch "station" 89.2 89.4 as 107.8 108
```

## Phase modulation {#pm} | Week 5.2 · 8
The **phase** of the carrier follows the voltage of the information. The peak amplitude and frequency stay constant.

```fig ana ty=pm
```

$$ B_{PM}=2(1+\beta)B $$

FM and PM look alike. In FM the frequency shift follows the **voltage itself**. In PM it follows **how fast the voltage is changing** (its derivative). That is why a PM modulator is a differentiator followed by a VCO.

## Compare {#compare} | Week 5.2 · 3–8
| | AM | FM | PM |
|---|---|---|---|
| What changes | amplitude | frequency | phase |
| What stays constant | frequency, phase | amplitude, phase | amplitude, frequency |
| Bandwidth | $2B$ | $2(1+\beta)B$ | $2(1+\beta)B$ |
| Noise | poor | good | good |
| Circuit | multiplier and oscillator | VCO | differentiator and VCO |
| Broadcast band | 530–1700 kHz, 10 kHz each | 88–108 MHz, 200 kHz each | – |

```sim amfm
```

:::ex Worked example: a 10 kHz voice
AM: $2\times10=\mathbf{20}$ kHz
PM with $\beta=5$: $2(1+5)\times10=\mathbf{120}$ kHz
:::

Asked in [[solved-spring-26#1c|Spring 26 Q1(c)]].

:::bn
AM-এ কথা অনুযায়ী ঢেউয়ের **উচ্চতা** বদলায়, FM-এ বদলায় ঢেউয়ের **ঘনত্ব**। ঝড় বা মেশিনের noise সাধারণত উচ্চতা নষ্ট করে, তাই AM radio-তে শব্দ আসে, FM-এ কম আসে।

Bandwidth-এর সূত্র দুইটা মাত্র: AM হলে $2B$, আর FM বা PM হলে $2(1+\beta)B$। $\beta=0$ বসালে দুইটা একই হয়ে যায়, এভাবে মনে রাখতে পারো।
:::
