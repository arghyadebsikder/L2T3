---
title: Data, information and systems
short: Information
desc: Types of information, management levels, qualities of information, and what a system is
lead: Who needs which information, what makes information good, and what we mean by the word system.
keys: strategic tactical operational statutory MIS DSS BDP OLTP batch open closed deterministic probabilistic
---
## Data and information {#data} | 3
| Data | Information |
|---|---|
| Raw material | Processed data |
| Collecting it costs money, so collect only what is necessary and enough | Helps to run an organization efficiently |
| Mostly used by machines | Used by managers to take action |
| Useless until it is processed | Useful for decisions |

```fig boxes
alt Data is processed into information
a "Data|raw facts" 0 0 110 46
b "Processing" 170 0 110 46 soft
c "Information|used for decisions" 340 0 140 46 acc
a -> b
b -> c
```

## Four types of information {#types} | 4–6
| Type | Used for | Shopkeeper example |
|---|---|---|
| **Operational** | Day-to-day work | Daily sales, items to reorder, overstocked items, overdue payments |
| **Tactical** | Short-range decisions to improve profit and performance | Fast and slow items, reliable suppliers, sales trends |
| **Strategic** | Long-range planning and direction. Less structured. | Open a new branch? Start an e-shop? Sell new kinds of items? |
| **Statutory** | Required by law and sent to the government | Income tax account, sales tax account |

```sim info
```

:::tip How to decide
Ask two questions: *Who needs it?* and *For how long a view?* Today → operational. This season → tactical. The next few years → strategic. The government asked → statutory.
:::

## Management levels {#levels} | 7, 9, 22
Different managers need different information. Higher up there is **less** of it and it is **less structured**.

```fig pyramid cap="Management pyramid"
```

| Level | Volume of information | Structure | Decision | Computer system |
|---|---|---|---|---|
| **Top** managers (chief executive) | Low, condensed | Unstructured | Strategic, long-range | DSS |
| **Middle** managers (production, marketing, materials, finance, HR) | Medium, moderately processed | Moderately structured | Tactical, short-range | MIS |
| **Line** managers | Large, detailed reports | Highly structured | Operational, day-to-day | BDP |

## Why we need information systems {#need} | 8
- Organizations grow, so the amount of data grows
- Data must be processed in time for quick action
- Better information makes a company more competitive
- Organizations are more complex and spread over many places
- The same data can be processed in different ways for different people

## Qualities of information {#quality} | 10
| Quality | How to make sure of it |
|---|---|
| **Accurate** | Check the input and the processing rules |
| **Complete** | Include all the data |
| **Timely** | Give it at the right time |
| **Trustworthy** | Do not hide unpleasant information |
| **Relevant** | Understand what the user needs |
| **Brief** | Summarize |
| **Up to date** | Include everything up to now |
| **Significant** | Use a clear format and charts |

## What is a system {#system} | 11–15
The word comes from the Greek *systema*: an organized relationship among working parts.

:::def System
An orderly grouping of interdependent components, linked together according to a plan, to achieve a specific objective.
:::

**Five characteristics**

| Characteristic | Meaning |
|---|---|
| Organization | Structure and order |
| Interaction | How each component works with the others |
| Interdependence | The parts depend on each other |
| Integration | The parts work together although each has its own job |
| Central objective | One common goal, real or stated |

**Elements of a system**

```fig boxes cap="Everything inside the dashed line belongs to the system"
alt Input goes to the processor and becomes output, control guides the processor, feedback goes from output to control
sys "Boundary" 120 0 330 196 dash
i "Input" 0 92 80 44
p "Processor" 170 92 110 44 acc
c "Control" 170 30 110 38 soft
f "Feedback" 330 30 100 38 soft
o "Output" 490 92 80 44
i -> p
p -> o
c -> p
o -> f : | elbow
f -> c
text 285 226 "Environment: everything outside"
size 572 232
```

- **Input and output:** what enters for processing, and the result
- **Processor:** changes input into output
- **Control:** guides the system
- **Feedback:** compares the output with a standard
- **Environment:** the larger system around it
- **Boundary and interface:** the limits of the system

## Types of system {#system-types} | 17–20
| Pair | First | Second |
|---|---|---|
| **Physical / abstract** | You can touch it. A desk is static, a computer is dynamic. | An idea or a model of a real or planned system |
| **Deterministic / probabilistic** | The result is certain: 2 hydrogen + 1 oxygen → water | The result is only likely: weather forecast, mail delivery |
| **Open / closed** | Exchanges things with its environment and adapts: an open cup of coffee | Isolated from the environment: a cup with a lid, a closed bottle. A completely closed system is rare. |
| **Formal / informal** | Follows the organization chart, with positions and lines of authority | Based on people. Meets personal needs and helps to solve work problems. |

## Computer-based information systems {#cbis} | 21–30
| | BDP | MIS | DSS |
|---|---|---|---|
| Full name | Business data processing | Management information system | Decision support system |
| Information | Operational | Tactical | Strategic |
| What it does | Records and processes transactions | Analyses routine data with statistics and operations research | Uses models, simulation, old data, graphs and some AI |
| Examples | Payroll, orders, reservations, stock control, fund transfer | HR, library, enrolment, academic and grading systems | Clinical DSS, group DSS, climate, logistics and financial planning |

**Steps of BDP:** enter data → edit and check → control check (is it correct and reasonable?) → store clean data in a database.

**Two ways to process**

- **OLTP** (online transaction processing): immediate. Checking a bank balance, booking a railway ticket.
- **Batch processing:** a large amount at regular times. Exam results at the end of a semester, payroll every month.

:::tip In the exam
“Identify the operational, tactical, strategic and statutory information” comes with a long story every time: [[solved-fall-26#1a|Fall 26 Q1(a)]], [[solved-spring-26#1a|Spring 26 Q1(a)]], [[solved-fall-25#1a|Fall 25 Q1(a)]].
:::
