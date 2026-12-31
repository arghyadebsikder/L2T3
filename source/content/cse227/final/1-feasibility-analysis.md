---
title: Feasibility analysis
short: Feasibility
desc: Six tests of feasibility, goals with numbers, the hostel case study, alternative solutions and the system proposal
lead: Before anyone builds a system, answer two questions. Can it be done? Is it worth doing?
keys: operational cultural technical schedule economic legal feasibility deficiency goal sub-goal hostel alternative solution proposal SRS
---
## What it is {#what} | 3–4
**Feasibility analysis** is the process of deciding whether an idea is **workable**. It is a first evaluation, done to see whether the idea is worth pursuing.

It is not done only once. The project is checked again at each of these points, and can be stopped at any of them:

```fig boxes cap="◆ = feasibility checkpoint"
size 620 58
a "Preliminary|investigation" 0 4 104 50 acc
b "Problem|analysis" 140 4 86 50 acc
c "Requirements|analysis" 262 4 104 50
d "Decision|analysis" 402 4 86 50 acc
e "Design" 534 4 86 50
a -> b : ◆
b -> c : ◆
c -> d
d -> e : ◆
```

After decision analysis the approved **system proposal** goes to the design team.

## Six tests {#tests} | 5
| Test | Question | Example of a problem |
|---|---|---|
| **Operational** | Does it meet the requirements? Will people be able to use it? | Clerks cannot use a computer and nobody trains them |
| **Cultural** (political) | Will the people in the organization accept it? | Staff are afraid of losing their jobs |
| **Technical** | Is the technology practical? Do we have the experts? | Needs AI, but the team has never used it |
| **Schedule** | Is the timetable reasonable? | Must be ready before Eid, but needs a year |
| **Economic** | Is it worth the cost? | Costs 10 lakh, saves 1 lakh a year |
| **Legal** | Is it allowed by law and by existing contracts? | Shares patients’ data without permission |

:::tip Remember them: OCTSEL
**O**perational, **C**ultural, **T**echnical, **S**chedule, **E**conomic, **L**egal. The exam usually asks for operational, technical and economic.
:::

## Steps {#steps} | 6–7
It starts when information gathering is finished: the faults of the current system are known, the requirements are agreed, and the **SRS** (software requirement specification) is ready.

```flow
Note the **deficiencies** of the current system
Set **goals** to remove them
Put **numbers** on the goals
Find **alternative solutions**
Check each one against the available resources
**Rank** them and discuss with the user
Write a **system proposal** for the management
```

## Deficiencies and goals {#goals} | 8–10
**Find the deficiency.** Look for three kinds of problems:

| Kind | Ask |
|---|---|
| **Missing functions** | What can the system not do at all? |
| **Unsatisfactory performance** | What is done, but badly, slowly or wrongly? |
| **Excessive cost of operations** | Where is money lost? |

**Set a goal for each one.** A good goal is

- **quantified** (it has a number),
- **reachable** within the limits of the organization,
- **broken down** into sub-goals,
- **agreed** by everyone concerned.

:::ex Turning words into a goal
Words: “Send the bill soon after the end of the month.”
Goal: “Send the bill **within 5 days** after the end of the month.”
:::

## Case study: hostel {#hostel} | 11–16
**Step 1. Deficiencies**

| Missing functions | Unsatisfactory performance | High cost of operations |
|---|---|---|
| 1.1 Store requirements not forecast | 2.1 Bills not accurate, not quick | 3.1 Unpaid and long outstanding bills |
| 1.2 Purchases not combined | 2.2 Student bills not recorded | 3.2 Extras and discounts not shown in store issues |
| 1.3 Daily rate not updated often | 2.3 Issues to cooks depend on opinion | 3.3 Many small purchases at a high price |
| 1.4 Menu not planned for nutrition and low cost | 2.4 Vendors not paid quickly | 3.4 High transport cost |
| | 2.5 Mess bill changes a lot every month | |

**Step 2. Main goals**

| Goal | Text |
|---|---|
| **M1** | Send bills to students within **5 days** of the end of the month |
| **M2** | Control the stock and the issues to cooks, to bring the mess bill down by **10%** |
| **M3** | Balance the menu to meet nutritional requirements |
| **M4** | The new menu must not cost more than the current one |

**Step 3. Sub-goals**

| For M1 (bills) | For M2 (stock) |
|---|---|
| S1.1 Itemized bills with extras and rebates and their dates | S2.1 Pay vendors within 5 days of supply |
| S1.2 Bills change less than 5% from month to month | S2.2 At most 4 purchase trips per month, transport below 1% of the item cost |
| S1.3 Report bills unpaid for 10 days to the chief warden | S2.3 Stock not above 10% of a month’s requirement |
| S1.4 Update the daily rate every day | S2.4 Daily issue to cooks not more than 5% above the calculated value |

:::fix
Slide 16 says that the sub-goals S2.1–S2.4 belong to “M1”. They are about stock and purchases, so they belong to **M2**. Slide 15 prints a deficiency “1.2.2”, which should be 2.2.
:::

## Alternative solutions {#alternatives} | 17–22
| | A: better manual system | B: one PC, updated periodically | C: on-line server with 3 clients |
|---|---|---|---|
| What | Running totals on paper, look-up tables for materials, a list of overdue payments | One PC in the office makes bills, vendor orders, stock control and menu plans | Computers in the mess, the store and the accounts office, always up to date |
| Good | Almost free | Meets the goals at a small cost | The status is known at every minute |
| Bad | Bills still vary, vendors still paid late, does not work for many students | Data is not live | 4 computers for few transactions: too expensive |
| Decision | Rejected | **Chosen** | Rejected |

**Is B feasible?**

- **Technical:** yes. A PC like this is easy to buy.
- **Operational:** yes. The hostel clerks can be trained. The programs are written by a hired analyst/programmer.
- **Economic:** yes. The cost comes back in about 4 months. See [[cost-benefit#payback|Payback]].

## System proposal {#proposal} | 33
The report for the management contains:

1. Introduction and outline
2. DFD of the existing system
3. DFD of the proposed system
4. Alternative solutions
5. New equipment, if any
6. Technical and operational feasibility
7. Cost–benefit analysis
8. New procedures, people and training
9. Expected problems
10. Implementation plan

## Practice {#practice} | 23 and practice sheet
In every question do the same two things: sort the problems into the **three kinds**, then write goals **with numbers**.

:::more Hasan Hospital (slide 23)
> Indoor patients do not pay on time, and their daily requirements are not forecast. Outdoor patients wait long for the doctor and stand in a long line for the ticket. The payment system is fully manual.

**i) Deficiencies**

| Missing functions | Unsatisfactory performance | Excessive cost |
|---|---|---|
| 1.1 No forecast of the daily needs of indoor patients | 2.1 Long waiting time for the doctor | 3.1 Money blocked in unpaid indoor bills |
| 1.2 No way to buy a ticket without standing in line | 2.2 Long queue at the ticket counter | 3.2 Extra staff for manual tickets and payments |
| 1.3 No reminder for unpaid bills | 2.3 Slow and faulty manual payment | |

**ii) Goals and sub-goals**

| Main goal | Sub-goals |
|---|---|
| **M1** Collect 95% of indoor bills within 3 days of release | S1.1 Update each bill daily. S1.2 Send an SMS reminder after 2 days. S1.3 Give a list of unpaid bills to the accounts office every morning |
| **M2** Reduce the waiting time of outdoor patients to 30 minutes | S2.1 Tickets online or by phone. S2.2 A fixed 10-minute slot for each patient. S2.3 At most 5 minutes at the counter |
| **M3** Forecast food, medicine and beds one day ahead | S3.1 List of the next day ready by 6 pm. S3.2 Stock for at most 3 days |
| **M4** Make 80% of all payments digital in 6 months | S4.1 Accept cards and mobile banking. S4.2 Receipt within 1 minute |
:::

:::more MKC chocolates (sheet, example 1)
> MKC sells chocolate from 50 stores. Its growth has slowed, because buyers now shop online. The website cannot sell, and customers go to competitors.

| Missing functions | Unsatisfactory performance | Excessive cost |
|---|---|---|
| 1.1 No online ordering and payment | 2.1 Sales growth has slowed | 3.1 New areas can only be reached by opening expensive stores |
| 1.2 The website cannot host an e-commerce platform | 2.2 Customers are lost to online competitors | |
| 1.3 No sales outside the store areas | | |

| Main goal | Sub-goals |
|---|---|
| **M1** Open an online shop within 6 months | S1.1 All products online with photo, price and stock. S1.2 Cards and mobile payment. S1.3 Orders confirmed within 1 minute |
| **M2** Earn 15% of all sales online in the first year | S2.1 An online campaign every month. S2.2 5% discount on the first order |
| **M3** Deliver to all 64 districts | S3.1 Dhaka within 2 days, other districts within 4 days. S3.2 Damaged parcels below 1% |
:::

:::more Kamalapur Railway Station (sheet, example 2)
> Not enough tickets at the counters, long waiting, and the payment server is down most of the time.

| Missing functions | Unsatisfactory performance | Excessive cost |
|---|---|---|
| 1.1 No simple way to book from home | 2.1 Long waiting time at the counters | 3.1 Many counters and staff |
| 1.2 Passengers cannot see how many seats are left | 2.2 The payment server is often down | 3.2 Sales are lost when the server is down |

| Main goal | Sub-goals |
|---|---|
| **M1** Sell 70% of the tickets online within a year | S1.1 Website and app in Bangla and English. S1.2 Show free seats live. S1.3 At most 4 tickets for one phone number |
| **M2** Waiting time at the counter below 10 minutes | S2.1 Two minutes for each customer. S2.2 A separate queue for online tickets |
| **M3** The server works 99.5% of the time | S3.1 A second server takes over within 1 minute. S3.2 Repairs only between 1 and 4 am |
:::

:::more DIU research projects (sheet, example 3)
> Coordinators get the latest financial position late. Advances are not reconciled. Demands are not sent to sponsors in time. Nobody can answer: which areas get the most grants, which agency aids which projects, and what is the trend?

**Classification**

| Missing functions | Unsatisfactory performance | Excessive cost |
|---|---|---|
| Cannot say which areas get the most grants | The financial position reaches coordinators late | Promised grants are not collected in time, so money is lost |
| Cannot say which agency aids which projects | Advances are reconciled slowly | Advances stay open for a long time |
| Cannot show the trend of grants | Demands are not sent promptly | |

**Goals**

| Main goal | Sub-goals |
|---|---|
| **M1** Give the financial position on the same day | S1.1 Enter all expenses daily. S1.2 Coordinators can see it online |
| **M2** Reconcile every advance within 7 days | S2.1 Automatic reminder on day 5. S2.2 No new advance while an old one is open |
| **M3** Send demands to sponsors 30 days before the due date | S3.1 Reminder after 15 days. S3.2 Overdue grants below 5% |
| **M4** Answer the three questions within 5 minutes | S4.1 Reports by area, by agency and by year |
:::

:::more Dream House builders (sheet, example 4)
> The manager handles estimates, job scheduling and payments by hand for bricklayers, carpenters and plumbers.

| Missing functions | Unsatisfactory performance | Excessive cost |
|---|---|---|
| 1.1 No automatic estimate | 2.1 Estimates are slow and have mistakes | 3.1 Workers sit idle because of bad planning |
| 1.2 No job schedule for workers | 2.2 The manager is overloaded | 3.2 Losses from wrong estimates |
| 1.3 No record of payments | 2.3 Payments are late | |

| Main goal | Sub-goals |
|---|---|
| **M1** Give each customer an estimate within 24 hours | S1.1 Price list updated weekly. S1.2 Difference from the final cost below 5% |
| **M2** Plan every worker one week ahead | S2.1 Idle time below 5%. S2.2 Workers get their plan by SMS on Friday |
| **M3** Send the invoice within 2 days after the job | S3.1 Workers paid by the 5th of the month. S3.2 Unpaid invoices reported after 15 days |
:::

:::bn
Feasibility মানে সোজা কথায়: “কাজটা কি করা যাবে, আর করে কি লাভ হবে?”

Deficiency-র প্রশ্নে গল্পটা পড়ে প্রতিটা সমস্যাকে তিন ভাগের একটায় ফেলো: **নেই** (missing), **আছে কিন্তু খারাপ** (performance), **টাকা নষ্ট হচ্ছে** (cost)।

Goal লেখার সময় সংখ্যা না থাকলে নম্বর কাটা যাবে। “তাড়াতাড়ি bill পাঠাবো” লিখলে হবে না, লিখতে হবে “**5 দিনের** মধ্যে bill পাঠাবো”। সংখ্যাগুলো তুমি নিজেই যুক্তিসঙ্গতভাবে ধরে নিতে পারো।
:::
