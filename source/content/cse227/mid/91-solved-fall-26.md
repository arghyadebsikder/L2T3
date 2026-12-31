---
title: Solved Mid: Fall 26
short: Fall 26
key: F26
meta: Batch 68 · 25 marks · 1 hour 30 minutes
paper: https://ourdiu.com/questions/2056
desc: Garment factory: information types, feasibility and specification, sources, DFD level 0 and 1, batch release tree and table
---
## 1(a) | 4 marks · CO1 | information-and-systems#types Four types of information
:::more The scenario (Garment Factory Management System)
A garment factory plans to introduce an automated Garment Factory Management System to manage its different operations. At present, the factory uses paper forms and separate spreadsheets, which cause many problems.

The system will store buyer and order details, style and size specifications, fabric and accessory stock, production targets and daily output, inspection results, shipment details, and employee, financial, and compliance records. Buyers provide order specifications, merchandisers register orders and update delivery dates, storekeepers record material receipts and issues, production supervisors submit cutting and sewing output, quality inspectors record defects and rework, the finishing and shipping teams update packing and dispatch information; and the accounts and HR staff maintain payment, payroll, and employee records.

The system will generate daily production and inventory reports, weekly production-performance summaries, monthly defect-rate and material-consumption reports, and delivery-delay reports for supervisors and department managers. It will also provide annual production trends, overall production costs, buyer demand patterns, and profitability summaries to help the factory manager plan future capacity, budgets, and business expansion. Furthermore, the system will prepare records and reports required for labour-law compliance, tax reporting, workplace safety inspections, and export documentation.

Before a batch is released for shipment, the system checks its quality-inspection result. If the defect rate is above 3%, the batch is sent for rework and then inspected again. If the defect rate is 3% or lower, the system checks whether the full order quantity has been packed. If the order is incomplete, the batch is held and the production supervisor is notified. If the order is complete, the system checks whether the required shipping documents and buyer/payment clearance are available. If both are available, shipment is approved; otherwise, dispatch is put on hold until the missing requirement is resolved.

The factory has computers and a local network but needs a secure central database, backup facilities, and staff training. Some employees prefer the manual process. The system must protect confidential buyer, order, financial, and employee information and be implemented within nine months.
:::

:::ask
Identify the operational, tactical, strategic, and statutory information required for the above system. Explain how the identified information helps in improving the efficiency of the system.
:::

| Type | Information in this factory | Used by |
|---|---|---|
| **Operational** | Order details, material receipts and issues, daily cutting and sewing output, defects and rework, packing and dispatch, daily production and inventory reports | Storekeepers, supervisors, inspectors, shipping team |
| **Tactical** | Weekly production-performance summary, monthly defect-rate and material-consumption reports, delivery-delay reports | Department managers |
| **Strategic** | Annual production trends, overall production cost, buyer demand patterns, profitability summary | Factory manager |
| **Statutory** | Labour-law records, tax reports, workplace safety inspection records, export documents | Government and buyers’ auditors |

**How each type improves efficiency**

- **Operational:** everybody sees the same up-to-date stock and output. No time is lost searching paper forms, and production does not stop because a fabric has run out.
- **Tactical:** if the defect rate of one line rises, the manager sees it this month and can retrain workers or change a machine before many orders are late.
- **Strategic:** demand and profit trends help to decide on new machines, budget and which buyers to focus on.
- **Statutory:** reports come directly from stored data, so the factory avoids fines, delayed exports and last-minute paperwork.

:::bn
মনে রাখার সহজ উপায় হলো **সময়**। দৈনিক = operational, সাপ্তাহিক বা মাসিক = tactical, বার্ষিক = strategic, আর আইন বা সরকারের জন্য = statutory। প্রশ্নের গল্পেই “daily”, “weekly/monthly”, “annual” আর “labour-law, tax” শব্দগুলো আছে। সেখান থেকেই উদাহরণ তুলে দাও।

দ্বিতীয় অংশটা (efficiency কীভাবে বাড়ে) অনেকে বাদ দেয়। প্রতিটা type-এর জন্য অন্তত এক লাইন লেখো।
:::

## 1(b) | 4 marks · CO1 | life-cycle#steps The nine steps
:::ask
Explain the major activities of the feasibility study and final system specification phases of the SDLC for the given Garment Factory Management System scenario. Also, describe how each phase influences the system design.
:::

### Feasibility study
**Activities**

1. **Set goals with numbers.** For example: daily reports ready the same day, no batch above a 3% defect rate leaves the factory, system running in nine months.
2. **Find alternatives.** (a) Buy ready-made garment software. (b) Build a custom system on the local network. (c) Only improve the spreadsheets.
3. **Check each alternative.**

| Feasibility | In this factory |
|---|---|
| **Technical** | Computers and a local network exist. A secure central database and backup are still needed. |
| **Operational** | Some employees prefer the manual process, so training and support are necessary. |
| **Economic** | Cost of software, server, backup and training against savings from fewer delays and less rework |
| **Schedule** | Must be finished within nine months |
| **Legal** | Must protect confidential data and follow labour, tax and export rules |

4. **Choose the best alternative** within these limits and write the feasibility report.

**Influence on the design:** the existing network leads to a central database on a local server. The short time leads to a modular design where orders, stock and production come first. The staff’s habits lead to simple screens that look like the present paper forms.

### Final specifications
**Activities**

1. Improve the SRS: every input, process, report, user role and rule is written precisely.
2. Fix the business rules, such as the 3% defect limit and the shipment conditions.
3. State the quality needs: access rights, backup, response time.
4. Give the document to the users, discuss it, and **reach an agreement**.

**Influence on the design:** it becomes the contract for the designers. The report list decides which data the database must hold. The release rule becomes a decision table and then a program. User roles decide who can see payroll or buyer data. The same document is used to prepare the test plan.

:::ans Short version
The feasibility study decides **whether and how** to build the system. The final specification decides **exactly what** to build.
:::

:::bn
**Feasibility study** মানে “করা সম্ভব কি না, আর কোন পথে করলে ভালো”। **Final specification** মানে “ঠিক কী বানানো হবে, user-এর সাথে লিখিত সম্মতি”।

গল্প থেকে প্রমাণ দাও: network আছে (technical), কিছু কর্মী রাজি না (operational), ৯ মাস সময় (schedule), গোপন তথ্য (legal)। শেষে “influence on design” অংশটা আলাদা করে লিখতে ভুলো না।
:::

## 2(a) | 2 marks · CO2 | information-gathering#sources Strategy and sources
:::ask
Identify relevant sources of information for gathering system requirements from the given scenario. Also specify appropriate information-gathering techniques for each source and justify your answer.
:::

| Source | Technique | Why |
|---|---|---|
| Factory manager, department managers | **Interview** | Few people, and their needs (trends, costs, plans) must be discussed in depth |
| Supervisors, storekeepers, inspectors, shipping team | **Questionnaire** and short interviews | Many people with the same kind of work, quick to compare |
| Cutting, sewing, inspection and packing floor | **On-site observation** | Shows the real workflow and where the delays are |
| Paper forms, spreadsheets, old reports | **Review of documents** | Shows which data exists and what is missing or repeated |
| Labour, tax, safety and export rules | **Review of procedures** | Statutory reports must follow a fixed format |
| Buyers | **Interview** or e-mail questionnaire | They give order specifications and expect status updates |

:::bn
তিনটা কলাম বানাও: **source, technique, why**। নিয়ম সোজা: মানুষ **কম** হলে interview, মানুষ **বেশি** হলে questionnaire, **কাগজ** হলে review, **কাজ** দেখতে হলে observation।
:::

## 2(b) | 2 marks · CO2 | information-gathering#types Structured and unstructured
:::ask
Classify the information collected from the identified sources as structured or unstructured, providing relevant examples from the above scenario and write some advantages and disadvantages of these two formats in information processing.
:::

| | Structured | Unstructured |
|---|---|---|
| Form | Fixed fields, rows and columns | Free text, talk, pictures |
| Examples here | Order quantity and delivery date, stock receipts and issues, daily output, defect rate, payroll, yes/no and rating answers | Interview notes, employees’ opinions about the manual process, buyers’ e-mails about style, an inspector’s remarks, photos of defects |
| Advantages | Easy to store, search, count and turn into reports; fewer mistakes | Rich in detail; shows reasons, feelings and unexpected problems |
| Disadvantages | Inflexible; misses what the form does not ask | Hard to search and compare; takes time; two people may read it differently |

**In processing:** structured data goes straight into database tables. Unstructured data must first be read, sorted and coded, for example grouping all remarks about “late fabric”.

:::bn
টেবিলে বসানো যায় এমন তথ্য = **structured** (যেমন quantity, date, defect rate)। কথায়, ছবিতে বা মতামতে থাকা তথ্য = **unstructured** (যেমন কর্মীরা কেন হাতে লেখা পছন্দ করে)।

প্রথমটা computer-এর জন্য সহজ, দ্বিতীয়টা থেকে “কেন” জানা যায়।
:::

## 3 | 7 marks · CO2 | data-flow-diagrams#method How to draw a DFD
:::ask
Construct the Level 0 and Level 1 Data Flow Diagram (DFD) for the Garment Factory Management System.
:::

### Level 0 (context diagram) · 2 marks
```dfd
size 880 600
p s "Garment factory/management/system" @ 440 300 r=80
e b "Buyer" @ 90 80
e m "Merchandiser" @ 440 45
e k "Storekeeper" @ 790 80
e v "Production/supervisor" @ 90 300
e t "Shipping team" @ 790 300
e q "Quality/inspector" @ 90 520
e a "Accounts and/HR staff" @ 790 520
e f "Factory and/dept. managers" @ 300 560
e g "Government" @ 580 560
b -> s : Order specification ;; gap=34 lx=26
s -> b : Order status ;; gap=34 lx=-20
m -> s : Orders,/delivery dates ;; t=.4 side=-1
k -> s : Material receipts/and issues ;; side=-1 lx=26 ly=-2
v -> s : Cutting and/sewing output ;; gap=36
s -> v : Hold notice ;; gap=36
t -> s : Packing and/dispatch info ;; gap=36
s -> t : Shipment decision ;; gap=36
q -> s : Defects and rework ;; side=1 lx=-44
a -> s : Payment, payroll,/employee data ;; side=1 lx=40
s -> f : Production and/profit reports ;; side=-1 lx=-6
s -> g : Compliance and/tax reports ;; side=-1 lx=10
```

### Level 1 · 5 marks
```dfd
size 960 760
e b "Buyer" @ 75 32
e m "Merchandiser" @ 75 138
e k "Storekeeper" @ 75 210
e v "Production/supervisor" @ 75 330
e q "Quality/inspector" @ 75 450
e t "Shipping team" @ 75 570
e a "Accounts and/HR staff" @ 75 690
p p1 "1.0/Manage/orders" @ 320 80 r=44
p p2 "2.0/Control/materials" @ 320 210 r=44
p p3 "3.0/Record/production" @ 320 330 r=46
p p4 "4.0/Inspect/quality" @ 320 450 r=42
p p5 "5.0/Release/shipment" @ 320 570 r=44
p p6 "6.0/Manage pay/and staff" @ 320 690 r=46
s d1 "Order file" @ 570 80
s d2 "Material file" @ 570 210
s d3 "Production file" @ 570 330
s d4 "Quality file" @ 570 450
s d5 "Shipment file" @ 570 570
s d6 "Finance, staff file" @ 570 690
p p7 "7.0/Generate/reports" @ 780 380 r=48
e f "Managers" @ 890 200
e g "Government" @ 885 570
b -> p1 : Order specification ;; gap=24 ly=-2
p1 -> b : Order status ;; gap=24 lx=-8 ly=1
m -> p1 : Orders, dates ;; side=-1 ly=0 lx=6
k -> p2 : Receipts, issues
v -> p3 : Daily output
q -> p4 : Defects, rework
t -> p5 : Packing, documents ;; gap=30
p5 -> t : Approve or hold ;; gap=30
p5 -> v : Hold notice ;; t=.72 lx=-46 ly=14
a -> p6 : Payment, payroll
p1 -> d1 : Order
p2 -> d2 : Stock change
p3 -> d3 : Output
p4 -> d4 : Defect rate
p5 -> d5 : Dispatch data
p6 -> d6 : Accounts, records
d4 -> p5 : Inspection result ;; side=-1 lx=44 ly=-2
d6 -> p5 : Payment clearance ;; side=1 lx=46 ly=6
d1 -> p7 : Orders ;; t=.3 lx=8
d2 -> p7 : Stock ;; t=.3 lx=6
d3 -> p7 : Output ;; t=.36
d4 -> p7 : Defects ;; t=.36 side=-1 lx=4
d5 -> p7 : Delays ;; t=.3 side=-1 lx=8
d6 -> p7 : Costs ;; t=.3 side=-1 lx=8
p7 -> f : Daily to/annual reports ;; side=1 lx=-88
p7 -> g : Compliance,/tax, export ;; side=1 lx=-92
```

**Check:** every entity of level 0 is here again, every process has an input and an output, and no entity touches a file directly.

:::bn
Level 0-তে **একটাই গোল**, চারপাশে সব মানুষ। কোনো file থাকবে না।

Level 1-এ সেই গোলটাকে ভেঙে ৬-৭টা process বানাও। সাজানোর সহজ কৌশল: **বামে entity, মাঝে process, ডানে file**। তাহলে তীর গুলো কাটাকাটি করবে না। গল্পের প্রতিটা বাক্য থেকে একটা করে process পাবে: “merchandisers register orders” → Manage orders, “storekeepers record” → Control materials, এভাবে।
:::

## 4(a) | 3 marks · CO2 | process-specification#tree Decision tree
:::ask
Develop a decision tree for the batch-release procedure described in the scenario.
:::

The conditions must be tested in this order: defect rate → full quantity packed → documents → clearance.

```tree table=f26-t
Defect rate/above 3%?
  Yes -> =Rework, then/inspect again
  No -> Full order/packed?
    No -> =Hold batch, notify/supervisor
    Yes -> Shipping documents/available?
      No -> =Dispatch on hold
      Yes -> Buyer and payment/clearance?
        No -> =Dispatch on hold
        Yes -> =Approve shipment
```

:::bn
Decision tree-তে প্রশ্ন গুলো **গল্পের ক্রমেই** বসাতে হবে। আগে defect rate, কারণ সেটা 3%-এর বেশি হলে বাকি কিছু দেখার দরকারই নেই। প্রতিটা শাখার শেষে অবশ্যই একটা action থাকবে।
:::

## 4(b) | 3 marks · CO2 | process-specification#table Decision table
:::ask
Develop a decision table for the same procedure.
:::

Each leaf of the tree becomes one rule.

```dtable id=f26-t
c Defect rate above 3% | Y | N | N | N | N
c Full order quantity packed | - | N | Y | Y | Y
c Shipping documents available | - | - | N | Y | Y
c Buyer and payment clearance | - | - | - | N | Y
a Send for rework and inspect again | X | | | | 
a Hold the batch | | X | | | 
a Notify the production supervisor | | X | | | 
a Put dispatch on hold | | | X | X | 
a Approve the shipment | | | | | X
```

**Check:** 4 conditions give $2^4=16$ combinations. The rules cover $8+4+2+1+1=16$, so nothing is missing.

:::bn
Tree-এর প্রতিটা শেষ মাথা = table-এর একটা column (rule)। যে শর্ত আর দেখার দরকার নেই সেখানে “–” দাও।

শেষে গুনে দেখো: একটা “–” মানে 2টা case, দুইটা “–” মানে 4টা, তিনটা মানে 8টা। যোগফল $2^n$ হলে table সম্পূর্ণ।
:::
