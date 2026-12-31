---
title: Solved Final: Fall 25
short: Fall 25
key: F25
meta: Batch 66 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/1203
desc: Fitness centre: marketing channels, payment systems, monthly invoice, QR code tests, access control, PERT with a change request
---
## 1(a) | 5 marks · CO1 | e-commerce#channels Channels
:::more The scenario (Fitness Center Automation System)
You have been assigned to develop a Fitness Center Automation System for a 3-branch fitness club that runs in Dhaka, Chattogram and Sylhet. The centers are open from 6 am to 11 pm and provide gym workouts, personal training, group fitness classes and nutrition consultations. The system must handle three membership plans: **Regular (Tk. 2,500/month), Premium (Tk. 4,500/month) and Elite (Tk. 7,000/month)**, along with a mandatory **registration fee of Tk. 3,000**. Optional services include **personal training (Tk. 1,500 per session)** and **nutrition consultations (Tk. 800)** for non-Elite members, while Elite members receive nutrition consultations for free.

For security, passwords must follow strict strength rules, login is restricted to **one device at a time**, and changing devices needs **OTP** verification. Members are able to schedule group classes with limited seats (Yoga, HIIT, Cardio Dance), and the system must track attendance and generate class occupancy reports. Entry to the fitness center is controlled using a **QR-code digital pass, which becomes inactive if payment is overdue**. Members are also required to complete a health declaration form upon registration, so that the system can recommend appropriate exercises according to medical constraints or health conditions.

Your task is to design a system that efficiently manages memberships, payments, scheduling, attendance, health data and secure access control across all branches while ensuring a smooth user experience.
:::

:::ask
Explain how the Fitness Center can use digital marketing channels (email, social media, SMS, app notifications) to promote upcoming classes and boost member engagement.
:::

**Plan:** for each channel say **when**, **what** and **why**. The system already has attendance, plans and class seats, so every message can be personal.

| Channel | Use it for | Example | Why this channel |
|---|---|---|---|
| **Email** | longer news, once a week | Sunday: the class plan of the week, a tip from a trainer, the member’s own attendance report | space for details and pictures, costs almost nothing |
| **Social media** | reaching new people and building a community | 30-second video of a HIIT class, a member’s before-and-after story, a live Yoga session on Friday, an event page with “Interested” | people share it, ads can target people near a branch |
| **SMS** | short and urgent | “Cardio Dance today 7 pm, Sylhet: 3 seats left. Reply YES” | works without Internet, read within minutes |
| **App notifications** | members at the right moment | “Your Yoga class starts in 2 hours”, “We have not seen you for 7 days. Book a free HIIT trial” | one tap opens the booking page, free of cost |

**A plan for one new class** (Yoga, starts on Monday)

```fig boxes
size 620 56
a "7 days before|social media video" 0 2 136 50
b "4 days before|email with schedule" 162 2 136 50
c "1 day before|app: book now" 324 2 136 50 acc
d "3 hours before|last seats by SMS" 486 2 134 50
a -> b
b -> c
c -> d
```

**More engagement:** a monthly challenge (12 visits = a free nutrition consultation), points for bringing a friend, a poll “Which class do you want next?”.

**Rules:** ask for permission, at most one SMS a week, always offer “stop”, and never mention health data in a message.

**Measure:** opened emails, bookings from each channel, and the class occupancy report of the system.

:::ans Answer
**Social media** to attract, **email** to inform, **app notifications** to remind, and **SMS** for the last seats. Together they fill the classes and bring back members who stopped coming.
:::

:::bn
শুধু channel-এর নাম না, প্রতিটার জন্য **কখন, কী লেখা হবে, কেন** এই তিনটা জিনিস দাও। গল্পের জিনিস ব্যবহার করো: Yoga, HIIT, Cardio Dance, তিনটা শহর, limited seat।
:::

## 1(b) | 3 marks · CO1 | e-commerce#payment Electronic payment
:::ask
The system processes online payments for memberships and training fees. Compare three electronic payment systems and argue which is most suitable for this fitness center.
:::

| | Mobile financial service (bKash, Nagad) | Credit / debit card | Bank transfer |
|---|---|---|---|
| How | wallet on the phone, PIN and OTP | card through a payment gateway | from account to account |
| Speed | confirmed within seconds | within seconds | minutes to a day |
| Who has it | almost every member | mostly people with a bank account | people with online banking |
| Monthly payment | the app sends a reminder, one tap | can be charged **automatically** | must be done by hand each month |
| Cost for the club | about 1–2% | about 1.5–3% | very low |
| Weak point | daily limits | card data must be protected | nobody knows at once whether it is paid |

**What does this club need?** Small amounts every month (Tk. 2,500 to 7,000), quick confirmation, because the **QR pass must become active at once**, and members in three cities.

- Bank transfer is too slow for the QR pass.
- Cards are good for automatic payment, but many members have none.
- Mobile financial services confirm at once and nearly everybody has them.

:::ans Answer
**Mobile financial service** is the most suitable main method. Offer **cards as the second choice** for Elite members who want automatic monthly payment.
:::

## 2(a) | 5 marks · CO2 | input-output-design#invoice Invoice
:::ask
Design a **Monthly Payment Invoice** for the members. It may include Invoice Number, Member Details, Base Membership Fee, Registration Fee (if applicable), Optional Services (PT Sessions, Nutrition Consultations), Discount (if any), Total Payable Amount, Payment Status (Paid/Unpaid), Due Date, Payment Gateway Reference ID.
:::

**Example:** a new Premium member in her first month with 4 training sessions and 1 nutrition consultation.

```invoice
head FITZONE CLUB | Dhaka · Chattogram · Sylhet · 09600-000000 | MONTHLY INVOICE
info Invoice no. | FZ-2026-11-0286
info Billing month | November 2026
info Invoice date | 01 Nov 2026
info Due date | 07 Nov 2026
part Member
f Name | Nusrat Jahan
f Member ID | CTG-01457
f Mobile | 01911-000000
part Membership
f Plan | Premium
f Branch | Chattogram
f Joined | 01 Nov 2026
cols Description | Qty | Unit price | Amount (Tk)
row Base membership fee, Premium | 1 | 4,500 | 4,500
row Registration fee (first month only) | 1 | 3,000 | 3,000
row Personal training session | 4 | 1,500 | 6,000
row Nutrition consultation | 1 | 800 | 800
sum Subtotal | 14,300
sum Discount: welcome offer, 10% of base fee | −450
total Total payable | 13,850
stamp PAID
foot Paid on 03 Nov 2026 by bKash · Payment gateway reference ID: PG-88F2-41C7
foot The QR pass stops working when an invoice is unpaid after the due date.
```

**What changes for other members**

| Member | Base fee | Registration | Nutrition |
|---|---|---|---|
| Regular | 2,500 | only in the first month | 800 each |
| Premium | 4,500 | only in the first month | 800 each |
| Elite | 7,000 | only in the first month | **0 (free)** |

:::ans Answer
$4500+3000+4\times1500+800-450=\mathbf{13\,850}$ Tk. All ten items of the question are on the invoice.
:::

:::bn
এখানে দামগুলো scenario-তেই দেওয়া আছে, তাই নিজের মতো দাম বসানো যাবে না। Registration fee শুধু **প্রথম মাসে**, আর Elite হলে nutrition **0**। এই দুইটা নিয়ম দেখালে examiner খুশি হবেন।
:::

## 2(b) | 7 marks · CO2 | system-testing#cases Test case design
:::ask
Create test cases and test data required to evaluate the functionality of the **QR-code-based login/access system**.
:::

**Plan:** read the rules in the scenario. Each rule gives at least one valid and one invalid test: payment on time, one device only, OTP for a new device, open 6 am to 11 pm, three branches.

**Common test data:** member CTG-01457 (Premium, paid until 30 Nov, due date 07 Dec), phone P1, branch Chattogram.

| Test ID | Description | Test data | Expected result | Actual result | Status |
|---|---|---|---|---|---|
| | **Valid** | | | | |
| TC-01 | Normal entry | Valid QR on phone P1, 05 Dec, 5 pm | Gate opens, attendance saved | As expected | Pass |
| TC-02 | Entry at another branch | Same QR at Sylhet | Gate opens, branch “Sylhet” saved | As expected | Pass |
| TC-03 | Login on a new phone | Phone P2, right OTP 482913 | P2 works, P1 is logged out | As expected | Pass |
| | **Boundary** | | | | |
| TC-04 | Last day of payment | Unpaid, 07 Dec, 11 pm | Gate opens | As expected | Pass |
| TC-05 | First overdue day | Unpaid, 08 Dec, 6 am | “Payment overdue”, gate stays closed | As expected | Pass |
| TC-06 | Opening hour | 5:59 am and 6:00 am | Closed at 5:59, opens at 6:00 | As expected | Pass |
| TC-07 | Paid a minute ago | Overdue member pays at 6:10 pm, scans at 6:11 pm | Pass is active again | Still blocked for 10 minutes | **Fail** |
| | **Invalid** | | | | |
| TC-08 | Unknown or damaged QR | Random QR code | “Code not valid”, attempt recorded | As expected | Pass |
| TC-09 | Screenshot sent to a friend | Picture of the QR, 2 minutes old | “Code expired” (the code changes every 30 seconds) | As expected | Pass |
| TC-10 | Same pass twice | Second scan while the member is inside | “Already inside”, staff is called | As expected | Pass |
| TC-11 | Wrong OTP on a new phone | 000000, three times | Account locked for 15 minutes, SMS to the member | As expected | Pass |
| TC-12 | Scanner offline | Network cut for 5 minutes | Scanner uses its saved list, sends the data later | As expected | Pass |

:::ans Answer
12 cases: 3 valid, 4 boundary, 5 invalid. **TC-07 failed** in this example: the payment status reaches the gate too late. It is reported, fixed and tested again.
:::

:::note Assumptions
The scenario does not say how long a QR code is valid or when an account is locked. The 30 seconds, 3 tries and 15 minutes are my choice. Write your own assumptions above the table.
:::

## 2(c) | 5 marks · CO2 | information-security#tools Tools, information-security#answers Attack and defence
:::ask
Analyze the system and outline a security and access control strategy that protects member information and prevents unauthorized access to facilities.
:::

**Step 1. What must be protected?**

| Asset | Danger |
|---|---|
| Health declarations | very private, a leak hurts the member |
| Personal data, payments | identity theft, fraud |
| Accounts | shared or stolen passwords |
| The building | entry without membership or payment |

**Step 2. Three layers of defence**

| Layer | Measure | How it protects |
|---|---|---|
| **1. Who are you?** (authentication) | strong passwords (8+ characters, A–Z, a–z, 0–9, symbol), **one device at a time**, **OTP** for a new device | a stolen password alone is not enough, accounts cannot be shared |
| **2. What may you see?** (authorization) | **role-based access control** | everybody sees only what the job needs |
| **3. May you enter?** (physical) | QR pass that changes every 30 seconds, checked against payment and identity, turnstile, photo on the guard’s screen, CCTV | no entry with a screenshot, with an overdue payment or for a second person |

**Step 3. Roles**

| Role | Own profile | Health data | Payments | Class lists | Settings |
|---|---|---|---|---|---|
| Member | yes | own only | own only | book | no |
| Trainer | yes | **only of own trainees** | no | own classes | no |
| Reception | yes | no | status only | yes | no |
| Accountant | yes | no | yes | no | no |
| Admin | yes | no | yes | yes | yes, every action is logged |

**Step 4. Protecting the data itself**

- **Encryption:** HTTPS on the way, encrypted storage for health data. Card data stays with the payment gateway.
- **Audit log:** who opened which record, and when. Strange behaviour gives an alarm.
- **Firewall, antivirus, updates, daily backup** in a second place.
- **People:** training for the staff, agreement of the member before health data is collected, accounts closed on the day someone leaves.

:::ans Answer
Combine **strong login (password + one device + OTP)**, **role-based access** so that health data is seen only by the member and the own trainer, **encryption and logging**, and a **changing QR pass linked to the payment status** at the gate.
:::

:::bn
তিনটা প্রশ্ন দিয়ে উত্তর সাজাও: **তুমি কে?** (login, OTP), **তুমি কী দেখতে পারবে?** (role), **তুমি কি ঢুকতে পারবে?** (QR, gate)। তারপর তথ্যের জন্য encryption আর backup যোগ করো।
:::

## 3 I | 4 marks · CO3 | critical-path#method Five steps
:::ask
The following table shows the time and dependency of the different activities to complete the system.

| Activity | A | B | C | D | E | F | G | H | I | J | K |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Dependency | – | A | – | A, C | B | C | D, E | D, F | G, H | E, F | I, J |
| Duration | 5 | 7 | 4 | 6 | 4 | 5 | 4 | 8 | 6 | 7 | 5 |

**I.** Draw the complete PERT diagram showing all dependencies. Do not skip nodes, label all activities and arrows clearly.
:::

```plan f25
A | - | 5
B | A | 7
C | - | 4
D | A, C | 6
E | B | 4
F | C | 5
G | D, E | 4
H | D, F | 8
I | G, H | 6
J | E, F | 7
K | I, J | 5
```

**Plan:** six activities wait for two others: D, G, H, I, J and K. At each of these places dummies are needed.

```pert f25 cw=112
expect 31 : A B E G I K
at S 0 1, A 1 0, A+C 1 1, C 1 2, B 2 0, D 2 1, F 2 2, E 3 0, D+E 3 1, D+F 3 2, G 4 1, H 4 2, E+F 4 3, J 5 3, I 5 1, K 6 1
cap Above: ES–time–EF. Below: LF–time–LS. Critical events {nodes}.
```

:::ans Answer
The network has 16 events, 11 activities and 10 dummies. No dependency of the table is missing.
:::

:::note Fewer dummies are also right
H and G start in different events, so H may also end directly where G ends, without a dummy. The same is true for J and I. The slides always use a dummy, so this drawing does too.
:::

## 3 II | 4 marks · CO3 | critical-path#method Five steps
:::ask
Show forward and backward calculation and determine the Early Start (ES), Early Finish (EF), Late Start (LS) and Late Finish (LF) of all activities.
:::

**Forward pass:** ES = the largest EF of what it waits for.

```cpm f25 fwd
```

**Backward pass:** LF = the smallest LS of what needs it. Begin with K.

```cpm f25 bwd
```

**All together**

```cpm f25 all
```

:::bn
D-এর LF বের করতে সাবধান: D-এর পরে G আর H দুইজনই আছে। G-এর LS 16, H-এর LS 12। ছোটটা নিতে হবে, তাই D-এর LF = **12**। অনেকে শুধু G দেখে 16 লিখে ফেলে।
:::

## 3 III | 2 marks · CO3 | critical-path#parts The parts
:::ask
Using your calculations, determine the complete critical path and the total project duration.
:::

Activities with slack 0: A, B, E, G, I, K.

```cpm f25 paths
```

:::ans Answer
Critical path: **A → B → E → G → I → K** = 5 + 7 + 4 + 4 + 6 + 5 = **31 weeks**
:::

The duration unit is not printed in the table. Weeks are used, because part IV speaks of “3 extra weeks”.

## 3 IV | 5 marks · CO3 | critical-path#change When the client changes the plan
:::ask
The client unexpectedly requests a change that adds **3 extra weeks to Activity E**. Evaluate its impact on the critical path, total project duration, slack distribution of affected tasks, and whether the project delay is avoidable or not. (Show calculation and reasoning.)
:::

**Step 1. Slack of E is 0,** so E is critical. Every extra week makes the project a week longer.

**Step 2. New calculation** with E = 4 + 3 = 7 weeks

```cpm f25 all add=E:3
```

```gantt f25 add=E:3 was=1
cap The thin grey line is the old plan.
```

**Step 3. Compare**

| | Before | After | Why |
|---|---|---|---|
| Project | 31 weeks | **34 weeks** | 5 + 7 + **7** + 4 + 6 + 5 = 34 |
| Critical path | A–B–E–G–I–K | **the same** | it only became longer |
| Slack of C | 2 | **5** | its path did not change, but the end moved by 3 |
| Slack of D and H | 1 | **4** | the same reason |
| Slack of F | 3 | **6** | the same reason |
| Slack of J | 3 | **3** | J waits for E, so it moved 3 weeks too |

**Step 4. Is it avoidable?**

**No, not with slack.** E has none. The only way is **crashing**: shorten critical activities after E (G, I or K) by 3 weeks together, for example with more people in I (6 weeks → 4) and K (5 weeks → 4). D and H now have 4 weeks of slack, so some of their people can help. This costs money, so the client who asked for the change should agree to the price or to the new date.

:::ans Answer
The project takes **34 weeks** instead of 31. The critical path stays **A–B–E–G–I–K**. C, D, F and H each gain 3 weeks of slack, J keeps 3. The delay is **not avoidable** unless G, I or K is shortened.
:::

:::bn
Critical activity-তে সময় বাড়লে উত্তর সবসময় একই রকম: project ঠিক ততটাই লম্বা হবে, path একই থাকবে, অন্য path-এর কাজগুলোর slack ততটাই বাড়বে।

ব্যতিক্রম শুধু সেই কাজগুলো যারা ঐ কাজের **পরে** আসে, যেমন J। ওরা নিজেরাও পিছিয়ে যায়, তাই slack বাড়ে না।
:::
