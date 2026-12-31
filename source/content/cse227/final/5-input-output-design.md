---
title: Input and output design
short: Forms Invoice
desc: Good form design, the seven sections, captions, good and bad examples, output methods, reports, invoices and solved practice sheets
lead: Rubbish in, rubbish out. The quality of what people type decides the quality of what the system prints.
keys: form design invoice receipt captions heading identification instructions body signature totals comments menu internal external detailed exception report dashboard screen interface
---
## Input decides output {#input} | 3–4
The quality of the system **input** determines the quality of the system **output**. Well-designed forms and screens have six qualities:

| Quality | Means |
|---|---|
| **Effectiveness** | serves its purpose |
| **Accuracy** | the right data goes in |
| **Ease of use** | no long explanation is needed |
| **Consistency** | the same things look the same everywhere |
| **Simplicity** | nothing extra on the page |
| **Attractiveness** | people like to use it |

## Good form design {#form} | 5–8
Four guidelines:

1. Make forms **easy to fill in**.
2. Make sure they meet the **purpose** for which they are designed.
3. Design them for **accurate** completion.
4. Keep them **attractive**.

**Form flow:** left to right, top to bottom. A form that sends you to the bottom and then back to the top has poor flow.

**Seven sections of a form.** Grouping makes a form easy:

```screen paper
title {1} MEGHNA TRADERS · EMPLOYEE EXPENSE VOUCHER
row {2} Employee ID: [E-1047] | Voucher no.: [2026-118] | Department: [Sales]
text {3} Fill one line for each day. Attach all receipts. Write the amounts in Taka.
th {4} Date | Place | Transport | Food | Hotel | Total
tr 03 Nov | Cumilla | 420 | 350 | 0 | 770
tr 04 Nov | Cumilla | 380 | 400 | 1,200 | 1,980
tr {6} **Totals** | | 800 | 750 | 1,200 | **2,750**
row {5} Signature of employee: [ ] | Approved by: [ ] | Date: [ cal]
row {7} Comments: [Visited two new dealers]
```

| | Section | What it holds |
|---|---|---|
| 1 | **Heading** | name of the organization and title of the form |
| 2 | **Identification and access** | codes used to file the form and find it again |
| 3 | **Instructions** | how to fill it in |
| 4 | **Body** | the main data, about half of the form |
| 5 | **Signature and verification** | who filled it, who approved it, when |
| 6 | **Totals** | sums, in the last row or column |
| 7 | **Comments** | room for anything unusual |

## Captions {#captions} | 9
A caption tells the person what to write.

```fig captions
```

Boxed captions are the clearest: the text and the space for the answer stay together.

## Input methods {#methods} | 10
| On-line | Off-line |
|---|---|
| The user types the data directly, guided by prompts on the screen | The user fills a paper form, for example for college admission |
| Checked at once | A data entry operator types it later |

## Good and bad design {#goodbad} | 11–13
**Dates and times.** Say what goes where:

```fig goodbad
```

**Choices need codes.**

| Bad | Good |
|---|---|
| Tick as applicable: Individual, Joint family, Parent or guardian of a minor | Write the number in the box: 1 = Individual, 2 = Joint family, 3 = Parent or guardian of a minor |
| The data entry operator does not know what to type | One digit, no confusion |

**Name and address.** If the caption stands between two empty lines, people write on the wrong one. Put the caption clearly beside or above its own line, and give enough boxes for a long address.

**Menus.** Offer the choices with a number:

```screen
title Student records
text Select one
text **1** Enter a new student record
text **2** Delete a student record
text **3** Change a student record
row Your choice: [1]
```

A better modern version uses three buttons, so nothing can be typed wrongly.

## Web forms {#web} | 14–19
- Put related fields together and use **drop-down lists**, radio buttons and tick boxes instead of free text.
- Mark the fields that must be filled with a star.
- Check the data at once and show a clear message beside the field.
- A **dynamic** page shows only the parts that are needed. It is faster than sending the user from page to page.

```screen
title Create your account
nav Home | Shop | !Register | Help
row Full name*: [Rafi Rahman] | Mobile number*: [01712-345678]
row Email*: [rafi@example.com] | Date of birth: [14 / 03 / 2004 cal]
row Password*: [••••••••] At least 8 characters: A–Z, a–z, 0–9 and a symbol | Repeat password*: [••••••••]
row I am interested in: [x] Clothing [x] Shoes [ ] Bags
row Contact me by: (x) Email ( ) SMS
btn Clear | !Create account
```

## Output design {#output} | 20–23
**Which output method?**

| Method | Advantages | Disadvantages |
|---|---|---|
| **Printer** | cheap, handles large volumes, reliable | needs paper and supplies, may be slow, bad for the environment |
| **Display screen** | interactive, live, quiet | needs cabling and space, sometimes a print is still needed |
| **Audio, podcasts** | hands stay free, good for one person | needs earphones, limited use |
| **DVD, CD-ROM** | large capacity, multimedia | needs a computer to read it |
| **Email, web, RSS** | no paper, easy to update, reaches many people | formatting is limited, websites need constant care |

**Who gets it?**

| Kind | Meaning | Example |
|---|---|---|
| **Internal output** | stays inside, supports users and managers | monthly sales report |
| **External output** | leaves the system, starts or confirms an action of the receiver | invoice, ticket, receipt |

**What kind of report?**

| Report | Shows | Example |
|---|---|---|
| **Detailed** | everything, with little or no filtering. Serves as an audit trail | all sales of today |
| **Exception** | only what breaks a rule or standard | items below the reorder level |
| **Summary** (top management) | important results as pie charts, bar charts and maps | sales by district, for strategic decisions |

A **dashboard** puts several such charts on one screen to help with decisions.

## Invoice {#invoice} | 27–28
An invoice is the most common external output, and it has been in every recent Final. Check that yours has all these parts:

```invoice
head {1} SOUNDSTAGE BOOKS | 12 New Market, Dhaka · 01700-000000 | {2} INVOICE
info Invoice no. | 301231
info Date | 21 Nov 2026
info Order no. | 346910
info Payment due | 30 Nov 2026
part {3} Bill to
f Name | Karim Uddin
f Phone | 01812-000000
part Ship to
f Address | House 9, Road 4, Khulna
f Courier | Sundarban
cols {4} Description | Qty | Unit price | Amount (Tk)
row Digital Logic Design | 2 | 450 | 900
row Data Communications | 1 | 620 | 620
row Notebook, 200 pages | 5 | 70 | 350
sum {5} Subtotal | 1,870
sum Discount (10%) | −187
sum Shipping | 80
total {6} Total payable | 1,763
stamp {7} PAID
foot Payment: bKash, transaction 9KD72XQ1. Return within 7 days with this invoice. Thank you!
```

| | Part | | Part |
|---|---|---|---|
| 1 | Seller: name, address, phone | 5 | Subtotal, discount, shipping, tax |
| 2 | Title, invoice number, dates | 6 | **Total payable** (make it bold) |
| 3 | Customer details | 7 | Payment status, method and reference |
| 4 | Items: quantity × unit price = amount | | |

:::tip In the exam
Use **your own numbers** and make sure they add up. The rule of the story (discount, late fine, free service) must be visible in the calculation.
:::

## Practice sheet {#practice} | From the Drive
:::more Example 1: Testy Food, order slip in 30 seconds
> A fast-food restaurant sells all kinds of potatoes. The order slip must be so simple that a server fills it in and the kitchen reads it within 30 seconds. The data also goes to the stock system.

**a) Input form.** Only ticks and small numbers, no writing. The codes help the stock system.

```screen paper
title TESTY FOOD · ORDER SLIP
row Slip no.: [0457] | Time: [ ] | Server: [ ] | Type: (x) Eat here ( ) Take away
th Code | Potato | Price | Qty | Toppings (tick)
tr P1 | Baked potato | 120 | [&nbsp;&nbsp;&nbsp;] | □ Cheese +30  □ Butter +15  □ Chili +10
tr P2 | French fries, small | 90 | [&nbsp;&nbsp;&nbsp;] | □ Cheese +30  □ Mayo +20  □ Chili +10
tr P3 | French fries, large | 140 | [&nbsp;&nbsp;&nbsp;] | □ Cheese +30  □ Mayo +20  □ Chili +10
tr P4 | Potato wedges | 130 | [&nbsp;&nbsp;&nbsp;] | □ Cheese +30  □ Mayo +20  □ BBQ +20
row Total (Tk): [ ] | Paid by: ( ) Cash ( ) Card ( ) Mobile
```

**b) Output screen** for the clerk, in the same order as the slip:

```screen
title Testy Food · Order 0457
nav !Orders | Stock | Reports
row Slip no.: [0457] | Date: [24 Nov 2026] | Type: [Eat here v]
th Code | Item | Topping | Qty | Price | Amount
tr P1 | Baked potato | Cheese | 2 | 150 | 300
tr P3 | French fries, large | Mayo | 1 | 160 | 160
tr | | | | **Total** | **460**
btn Cancel | Print | !Save order
```
:::

:::more Example 2: Daffodil Library, computer sign-in
**a) Screen for students.** A display has three sections: heading (1), body (2), comments and instructions (3).

```screen
title {1} Daffodil Library · Computer sign-in
row {2} Student ID*: [261-15-000] | Password*: [••••••]
row Computer no.: [PC-14] | Purpose: [Assignment v] | Time needed: [1 hour v]
btn Clear | !Sign in
text {3} Sign out before you leave. After 60 minutes the computer locks itself. Help: desk 2.
```

**b) Paper form for visitors,** with all seven sections labelled:

```screen paper
title {1} DAFFODIL LIBRARY · VISITOR COMPUTER LOG
row {2} Form no.: [L-2026-331] | Computer no.: [PC-14] | Date: [ cal]
text {3} For visitors who are not students. Please write in block letters, one line for each visit.
th {4} Name | Time in | Purpose (1 = study, 2 = email, 3 = other) | Time out | Minutes
tr &nbsp; | | | |
tr &nbsp; | | | |
tr {6} **Total minutes of the day** | | | |
row {5} Signature of visitor: [ ] | Checked by librarian: [ ]
row {7} Comments: [ ]
```
:::

:::more Example 3: Maverick Transport, archival data
**a) Archival data to check**

| Group | Documents |
|---|---|
| Operations | bills of lading, delivery schedules, driver log books, route plans |
| Vehicles | maintenance and fuel records of the 626 tractors, accident reports |
| Warehouse | stock lists, loading records, space plans |
| Customers | contracts with shippers and receivers, complaints |
| Money | invoices, payment records, yearly accounts |
| People and rules | personnel files, training records, policy manuals, insurance and licences |

**b) Sampling plan.** Nobody can read the papers of 15 years, so:

1. **Sort** the documents into the groups above (stratified sampling).
2. Read **all** yearly reports and policy manuals. They are few and give the overview.
3. For everyday papers take the **last two years**, and every 50th document (systematic sampling).
4. Add papers from the busiest and the quietest month of each year.
5. Look at **exceptions** separately: accidents, late deliveries, complaints.
6. Stop when new documents show nothing new.
:::

:::more Example 4: Z Fry, order form and invoice
> Customers order on the website with food name, quantity, spice level, phone and email. Discount: regular customer 2%. Regular **and** order above 1000 BDT: 15%. Not regular but above 1000 BDT: 10%. Two platters that cost more than 500: 5%. Otherwise none.

**a) Order form**

```screen
title Z Fry · Place your order
nav Home | Menu | !Order | My orders
row Food name*: [Chicken platter v] | Quantity*: [2 +-]
row Spice level: ( ) Mild (x) Medium ( ) Hot
row Phone number*: [01712-345678] | Email address*: [nabila@example.com]
row Payment: (x) Online ( ) Selected bank ( ) Cash on delivery
text ✓ In stock. Delivery in about 40 minutes.
btn Add another item | !Confirm order
```

**b) Invoice** for a regular customer who orders above 1000 BDT, so the discount is 15%:

```invoice
head Z FRY | Dhanmondi, Dhaka · 09600-000000 | INVOICE
info Invoice no. | ZF-10428
info Date | 24 Nov 2026
part Customer
f Name | Nabila Haque
f Type | Regular
part Delivery
f Phone | 01712-345678
f Copy to | Customer and accounts
cols Food | Qty | Unit price | Amount (BDT)
row Chicken platter, medium | 2 | 420 | 840
row Spicy wings, hot | 1 | 260 | 260
row Soft drink | 2 | 40 | 80
sum Subtotal | 1,180
sum Regular and above 1000: 15% | −177
sum Delivery | 60
total Total payable | 1,063
stamp UNPAID
foot Pay online or at a selected bank. Reports of all invoices go to the accounts section.
```
:::

:::more Example 5: Smart Technologies, order form and invoice
> Discount. **Distributors:** 25% for 500 computers or more, otherwise 15%. **Resellers:** 6–19: 5%, 20–49: 10%, 50–99: 15%, 100 or more: 20%. **Individuals:** 3 or more: 5%, otherwise none.

**a) Online order form**

```screen
title Smart Technologies · New order
nav Products | !New order | My orders | Support
row Customer type: ( ) Distributor (x) Reseller ( ) Individual
row Company or name*: [Tech Corner] | Phone*: [01911-000000] | Email*: [buy@techcorner.example]
row Product*: [Laptop, 14 inch v] | Quantity*: [24 +-] | Delivery date: [05 Dec 2026 cal]
row Delivery address*: [Agrabad, Chattogram]
text Your discount: **10%** (reseller, 20–49 computers). The clerk checks the order and adds the shipment cost.
btn Save as draft | !Send order
```

**b) Invoice** (reseller, 24 computers → 10%)

```invoice
head SMART TECHNOLOGIES | IDB Bhaban, Dhaka | INVOICE
info Invoice no. | ST-2026-0912
info Date | 25 Nov 2026
info Order no. | 5518
info Payment due | 10 Dec 2026
part Customer
f Name | Tech Corner
f Type | Reseller
part Delivery
f Address | Agrabad, Chattogram
f Date | 05 Dec 2026
cols Product | Qty | Unit price | Amount (Tk)
row Laptop, 14 inch | 24 | 62,000 | 1,488,000
sum Subtotal | 1,488,000
sum Reseller discount (10%) | −148,800
sum Shipment | 3,500
total Total payable | 1,342,700
stamp DUE
foot Copy to the accounting department (accounts receivable).
```
:::

:::more Quiz 2(b): hospital appointment page
> Patients log in, search doctors by specialization, view free slots, book, and receive a confirmation. Describe three interface components and sketch the booking page.

| Component | Why it is needed |
|---|---|
| **Search with a drop-down list** of specializations | The patient does not have to spell “cardiology”, and only existing departments can be chosen |
| **Slot picker:** a calendar and buttons for free times | Only free slots can be clicked, so double booking is impossible |
| **Confirmation box** with the summary and a clear button | The patient checks doctor, date and time once more before booking, and then gets an SMS |

```screen
title City Hospital · Book an appointment
nav Home | Find a doctor | !Appointments | My records | Log out
row Specialization*: [Cardiology v] | Doctor*: [Dr. Sultana Ahmed v] | Date*: [02 Dec 2026 cal]
h Free time slots
row Choose one: ( ) 10:00 ( ) 10:20 (x) 10:40 ( ) 11:20 ( ) 11:40
h Patient
row Name: [Arif Hossain] | Phone*: [01815-000000] | Reason: [Chest pain]
text **Summary:** Dr. Sultana Ahmed, 02 Dec 2026, 10:40 am, room 305, fee Tk. 1,000
btn Back | !Confirm appointment
```
:::

:::bn
Form design-এর মূল কথা: মানুষকে যত **কম লিখতে** হয় তত ভালো। যেখানে সম্ভব drop-down, tick box বা radio button দাও, তাহলে ভুলও কম হবে।

Invoice আঁকার সময় প্রশ্নে যেগুলো চেয়েছে (receipt number, discount, due, transaction ID ইত্যাদি) সেগুলোর একটা checklist বানিয়ে নাও, তারপর একটা একটা করে বসাও। শেষে যোগফল মিলিয়ে দেখো।
:::
