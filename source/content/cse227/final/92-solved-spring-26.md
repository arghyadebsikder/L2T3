---
title: Solved Final: Spring 26
short: Spring 26
key: S26
meta: Batch 67 · 40 marks · 2 hours
paper: https://ourdiu.com/questions/1392
desc: Eco-friendly fashion store: phishing, DoS and spyware, shop page and invoice, payment tests, Gantt, network, change request, payback and NPV
---
## 1(a) | 3 marks · CO1 | information-security#phishing How phishing works
:::more The scenario (sustainable fashion store)
Suppose you are opening an online store that focuses on fashion products that are sustainable and produced ethically, such as clothing, footwear, accessories and home textiles, targeted at environmentally conscious consumers. The site will have the categories men, women, shoes, bags and home textiles, further divided into dresses, tops, jackets and eco-friendly fabrics. The products will display the name, images, in-depth description of the material, eco-certifications, size and price, and customers will be able to filter products by category, size, color, price range and certification.

To create an account, the customer has to provide a valid email address and mobile number, and a password of at least eight characters with one capital letter, one small letter, one digit and one special character. High-value transactions demand two-factor authentication. The user is able to browse, add to the cart and make an order, where the system checks the availability of the product in real time. The accepted orders automatically create invoices with any applicable discounts, shipping fees and promotional offers, and allow payment by credit/debit card, mobile banking or cash on delivery.

The site will be equipped with seasonal discounts and package deals for returning customers, and a feedback and rating system. Inventory, management of category and sales reports can be tracked by admins.
:::

:::ask
Explain how users of the proposed system may become victims of a phishing attack.
:::

**Phishing** means fake websites or messages that look like a real business and ask for confidential data.

**How it can happen here**

```fig boxes
size 620 56
a "1 Fake offer|“70% off today”" 0 2 126 50 warm
b "2 Customer clicks|in a hurry" 158 2 136 50
c "3 Copy of the shop|asks login and card" 326 2 142 50 warm
d "4 Attacker orders|with that login" 500 2 120 50
a -> b
b -> c
c -> d
```

| Way | Example | What is stolen |
|---|---|---|
| Fake **offer** by email, SMS or Facebook | “Seasonal sale 70% off. Log in here” with a link to a look-alike address | email and password |
| Fake **order problem** | “Your invoice could not be paid. Enter your card again” | card number, CVV |
| Fake **support call or message** | “We need the OTP to cancel your order” | the OTP, so even two-factor protection is lost |

**Why users believe it:** the page copies the logo and the products, the offer looks like the shop’s real seasonal discounts, and the message creates hurry. The invoice mails of the real shop also make a fake invoice look normal.

**Result:** the attacker logs in, sees the address, phone and orders, uses the saved card, and may try the same password on other sites.

:::ans Answer
Users become victims when a fake message brings them to a copy of the shop, where they type their password, card number or OTP themselves. No technical break-in is needed: the user is tricked.
:::

:::bn
Phishing মানে মাছ ধরা: টোপ (offer বা ভয়) ফেলে মানুষকে দিয়েই তার password লিখিয়ে নেওয়া। উত্তরে গল্পের সাথে মিলিয়ে উদাহরণ দাও: fashion store হলে “sale” বা “invoice”-এর টোপ।
:::

## 1(b) | 4 marks · CO1 | information-security#answers Attack and defence
:::ask
Explain the impact of Denial of Service (DoS) and spyware attacks on the system’s availability, user data security, and overall customer trust. Also, suggest suitable security measures to prevent these threats.
:::

**In one line:** a **DoS** attack floods the server with false requests until it cannot answer. **Spyware** installs itself secretly and watches what the user does.

| Impact on | DoS | Spyware |
|---|---|---|
| **Availability** | The site is slow or down. No browsing, no cart, no payment, above all on sale days | The site works, but the customer’s own device becomes slow |
| **User data security** | No data is stolen directly. Orders can break in the middle, and the attack can hide another attack | Passwords, card numbers and habits are copied. Admin accounts can be lost too |
| **Customer trust** | “The shop never works.” They buy elsewhere | “After shopping there my card was misused.” Much harder to win back |

**Security measures**

| Against DoS | Against spyware |
|---|---|
| **Firewall and rate limiting:** too many requests from one address are blocked | **Antivirus and antispyware** on all office computers, updated daily |
| **Load balancer and extra cloud servers:** the traffic is shared | **Two-factor authentication:** a copied password alone is useless |
| **CDN / cloud protection:** false traffic is filtered before it reaches the shop | **Card data never stored in the shop:** the payment gateway keeps it |
| **Intrusion detection:** an alarm at the first strange peak | **Advice to users:** install apps only from official stores, keep the phone updated |

:::ans Answer
DoS hurts **availability**, spyware hurts **confidentiality** of user data, and both destroy **trust**. Filtering, load sharing and monitoring stop DoS. Antispyware, two-factor login and good habits stop spyware.
:::

## 2(a) | 7 marks · CO2 | input-output-design#web Web forms, input-output-design#invoice Invoice
:::ask
Design the main browsing page with category filters, sorting options and cart functionality of the system interface. Include a sample invoice layout showing discounts, shipping charges, loyalty points and promotions.
:::

**Part 1. Browsing page.** Three columns: filters on the left, products in the middle, cart on the right.

```html
<div class="uiw"><div class="ui" style="min-width:640px" role="img" aria-label="Drawing of the shop page: filters on the left, four product cards in the middle, the cart on the right"><div class="ut"><i></i><i></i><i></i><b>GreenThread · Women</b></div><div class="un"><span>Men</span><span class="on">Women</span><span>Shoes</span><span>Bags</span><span>Home textiles</span><span style="margin-left:auto">Search…</span><span>My account</span><span class="on">Cart (3)</span></div><div class="shop"><div class="flt"><h5><i class="bdg">1</i> Category</h5><label class="on">Dresses</label><label>Tops</label><label>Jackets</label><label>Eco fabrics</label><h5>Size</h5><label>S</label><label class="on">M</label><label>L</label><h5>Colour</h5><label class="on">Green</label><label>White</label><h5>Price (Tk)</h5><label class="on">1,000–3,000</label><label>above 3,000</label><h5>Certification</h5><label class="on">GOTS</label><label>Fair Trade</label></div><div><div class="bar"><span>38 products</span><span><i class="bdg">2</i> Sort by <b>Price ▼</b></span></div><div class="grd"><div class="crd"><svg viewBox="0 0 120 58"><path d="M52 8h16l4 14-6 4 10 26H44l10-26-6-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>Organic cotton dress<br><b>Tk 2,400</b> · ★ 4.7<br><small>GOTS · organic</small><u>Add to cart</u></div><div class="crd"><svg viewBox="0 0 120 58"><path d="M46 14l10-6h8l10 6 6 12-8 4v20H48V30l-8-4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>Hemp summer top<br><b>Tk 1,250</b> · ★ 4.5<br><small>Fair Trade</small><u>Add to cart</u></div><div class="crd"><svg viewBox="0 0 120 58"><path d="M42 22h36l4 28H38zM50 22c0-16 20-16 20 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>Recycled tote bag<br><b>Tk 650</b> · ★ 4.8<br><small>recycled</small><u>Add to cart</u></div><div class="crd"><svg viewBox="0 0 120 58"><path d="M38 12q22 6 44 0-6 18 0 36-22-6-44 0 6-18 0-36z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>Linen cushion cover<br><b>Tk 480</b> · ★ 4.6<br><small>GOTS · linen</small><u style="opacity:.45">Out of stock</u></div></div></div><div class="crt"><h5><i class="bdg">3</i> Your cart</h5><p><span>Cotton dress, M</span><b>2,400</b></p><p><span>Tote bag × 2</span><b>1,300</b></p><p class="tot"><span>Subtotal</span><b>3,700</b></p><p style="color:var(--ok)"><span>Winter sale: 10% off at checkout</span></p><u>Checkout</u></div></div></div></div>
```

| | Part | Why it is designed like this |
|---|---|---|
| 1 | **Filters** with tick boxes: category, size, colour, price, certification | nothing to type, several choices at once, all five filters of the scenario |
| 2 | **Sorting** as a drop-down list: price low to high, newest, rating | one line, always in the same place |
| 3 | **Cart** always visible, with − and + for the quantity and the subtotal | the customer sees the cost before checkout. Products that are not in stock cannot be added |

**Part 2. Invoice**

```invoice
head GREENTHREAD | Sustainable fashion · Banani, Dhaka · 09600-000000 | INVOICE
info Invoice no. | GT-2026-03418
info Order date | 14 Dec 2026
part Customer
f Name | Tania Islam
f Mobile | 01812-000000
part Delivery
f Address | House 4, Road 7, Sylhet
f Expected | 17 Dec 2026
cols Item | Qty | Unit price | Amount (Tk)
row Organic cotton dress, M | 1 | 2,400 | 2,400
row Recycled tote bag | 2 | 650 | 1,300
row Linen cushion cover | 2 | 480 | 960
sum Subtotal | 4,660
sum Promotion: winter sale 10% | −466
sum Package deal: 2 bags | −100
sum Loyalty points used: 200 | −200
sum Shipping charge | 80
total Total payable | 3,974
stamp PAID
foot Paid by card, transaction 7F20-99C1. New loyalty points: 39 (1 point for each Tk 100). Return within 7 days.
```

:::ans Answer
The page has filters, sorting, product cards with stock status, and a cart. The invoice shows all four things from the question: discount, shipping, loyalty points and promotion. $4660-466-100-200+80=\mathbf{3974}$ Tk ✓
:::

:::bn
7 নম্বরের প্রশ্ন, তাই দুইটা আলাদা ছবি আঁকো: page আর invoice। প্রতিটা অংশের পাশে 1, 2, 3 লিখে নিচে এক লাইনে কারণ বলো।

Scenario-তে filter-এর নাম দেওয়া আছে: category, size, color, price range, certification। পাঁচটাই যেন ছবিতে থাকে।
:::

## 2(b) | 6 marks · CO2 | system-testing#cases Test case design, system-testing#sqa Quality factors
:::ask
Design comprehensive test cases for the payment modules. Include positive, negative and boundary test cases. Explain how these tests ensure reliability, security and user satisfaction.
:::

**Assumption:** two-factor authentication (OTP) is needed for orders of **Tk 10,000 or more**. The scenario says “high-value”, so I choose a number.

| Test ID | Description | Test data | Expected result | Status |
|---|---|---|---|---|
| | **Positive** | | | |
| TC-01 | Card payment | 4111 1111 1111 1111, expiry 12/28, Tk 3,974 | Paid, invoice created | Pass |
| TC-02 | Mobile banking | bKash 01812-000000, right PIN | Paid, stock reduced by 1 | Pass |
| TC-03 | Cash on delivery | Address in Sylhet | Order accepted, invoice “Due” | Pass |
| | **Boundary** | | | |
| TC-04 | Just below the 2FA limit | Tk 9,999 | No OTP asked | Pass |
| TC-05 | Exactly the limit | Tk 10,000 | OTP asked | Pass |
| TC-06 | Last item in stock | Stock 1, two customers pay at the same second | One succeeds, the other sees “Out of stock” and pays nothing | Pass |
| | **Negative** | | | |
| TC-07 | Wrong card number | 4111 1111 1111 1112 | “Card number is not valid” | Pass |
| TC-08 | Expired card | Expiry 10/25 | “Card has expired” | Pass |
| TC-09 | Wrong OTP three times | 000000 | Payment blocked, SMS to the customer | Pass |
| TC-10 | Not enough balance | Balance 1,000, order 3,974 | “Payment failed”, cart is kept | Pass |
| TC-11 | Gateway does not answer | Connection cut after OTP | No double charge, status “Pending”, automatic check | Pass |
| TC-12 | Rogue text in the coupon box | `' OR 1=1 --` | “Coupon is not valid”, no database error | Pass |

(In the exam add a column *Actual result*, as in [[solved-fall-26#1b|Fall 26 Q1(b)]].)

**How the tests help**

| Goal | Tests | Why |
|---|---|---|
| **Reliability** | TC-06, TC-11 | the system stays correct when two people buy at once or the network fails |
| **Security** | TC-05, TC-09, TC-12 | stolen cards, guessed OTPs and SQL injection do not work |
| **User satisfaction** | TC-01 to TC-03, TC-10 | every payment method works, clear messages, the cart is not lost |

:::ans Answer
12 test cases: 3 positive, 3 boundary, 6 negative. Together they show that the payment is correct, safe and friendly, before a real customer pays.
:::

## 3(a) I | 3 marks · CO3 | project-management#gantt Gantt chart
:::ask
The following table shows the time and dependency of the different activities for the above system.

| !Task | Description | Dependency | Weeks |
|---|---|---|---|
| A | Requirement analysis | None | 2 |
| B | Stakeholder meeting | None | 3 |
| C | System design | A | 2 |
| D | Architecture planning | B | 4 |
| E | Database design & setup | B | 3 |
| F | Front-end development (UI/UX) | D, E | 2 |
| G | Back-end development (logic & APIs) | C, F | 2 |
| H | Integration of front-end and back-end | F | 3 |
| I | User registration & authentication module | F, G, H | 3 |
| J | Product catalog and filter system | I | 2 |
| K | Shopping cart & order processing | H, I, J | 2 |

**I.** Construct a Gantt chart for the project.
:::

```plan s26
A | - | 2
B | - | 3
C | A | 2
D | B | 4
E | B | 3
F | D, E | 2
G | C, F | 2
H | F | 3
I | F, G, H | 3
J | I | 2
K | H, I, J | 2
```

Each task starts when the last task it depends on has ended. For example F waits for D (week 7) and E (week 6), so it starts at **week 7**. I waits for F (9), G (11) and H (12), so it starts at **week 12**.

```gantt s26 slack=1
cap Dashed boxes show slack. The project ends at week 19.
```

:::ans Answer
The Gantt chart ends at **week 19**.
:::

## 3(a) II | 5 marks · CO3 | critical-path#method Five steps
:::ask
Draw the complete network diagram, clearly showing all dependencies. Label all nodes and activities properly.
:::

```pert s26
expect 19 : B D F H I J K
cap Above: ES–time–EF. Below: LF–time–LS. The thin dotted curves are dependencies that are already guaranteed.
```

**The dummies**

- **d₁:** F waits for D and E.
- **d₂:** G waits for C and F.
- **d₃:** I waits for G and H.

**The dotted curves.** The table also says that I depends on F, and K depends on H and I. These are already true: I waits for H, and H waits for F. K waits for J, and J waits for I. They change no number, but drawing them shows **all** dependencies.

:::ans Answer
The network has 12 events (0 to 11), 11 activities and 3 dummies.
:::

## 3(a) III | 2 marks · CO3 | critical-path#method Five steps
:::ask
Determine the critical path and calculate the total project duration. Show all necessary calculations.
:::

**Forward pass** (largest EF of what it waits for)

```cpm s26 fwd
```

**Backward pass** (smallest LS of what needs it)

```cpm s26 bwd
```

**Slack**

```cpm s26 all
```

:::ans Answer
Critical path: **B → D → F → H → I → J → K** = 3 + 4 + 2 + 3 + 3 + 2 + 2 = **19 weeks**
:::

## 3(a) IV | 5 marks · CO3 | critical-path#change When the client changes the plan
:::ask
The client unexpectedly requests a change that adds **3 extra weeks to Activity B** and **1 extra week to C**. Evaluate its impact on the critical path, total project duration, slack distribution of affected tasks, and whether the project delay is avoidable or not. Analyze this and show calculation and reasoning.
:::

**Step 1. Look at the slack before the change:** B has slack **0** (critical). C has slack **6**.

**Step 2. New times:** B = 3 + 3 = 6 weeks, C = 2 + 1 = 3 weeks.

```cpm s26 all add=B:3,C:1
```

```gantt s26 add=B:3,C:1 was=1
cap The thin grey line is the old plan. Everything after B moves by 3 weeks.
```

**Step 3. Compare**

| | Before | After | Why |
|---|---|---|---|
| Project | 19 weeks | **22 weeks** | B is critical, so all 3 weeks count |
| Critical path | B–D–F–H–I–J–K | the same: 6 + 4 + 2 + 3 + 3 + 2 + 2 = 22 | |
| Slack of A | 6 | **8** | everything it feeds is later by 3, C is longer by 1: 6 + 3 − 1 |
| Slack of C | 6 | **8** | 6 + 3 − 1 = 8 |
| Slack of E and G | 1 and 1 | 1 and 1 | they move together with their neighbours |

**Step 4. Is the delay avoidable?**

- **C: yes.** One extra week is less than its slack of 6. It causes no delay at all.
- **B: no, not by itself.** B has no slack, so the project becomes 3 weeks longer. It can only be won back by **crashing** critical activities that come later: for example more developers for F and H, or doing J and K partly in parallel. That costs extra money.

:::ans Answer
The project grows from **19 to 22 weeks**, and the critical path stays **B–D–F–H–I–J–K**. The week added to C is absorbed by its slack. The 3 weeks added to B are **not avoidable** unless later critical activities are shortened.
:::

:::bn
দুইটা পরিবর্তন আলাদা করে বিচার করো। C-এর slack ছিল 6, বাড়লো 1, তাই সমস্যা নেই। B-এর slack 0, বাড়লো 3, তাই পুরো 3 সপ্তাহই project-এ যোগ হলো।

মজার ব্যাপার: project লম্বা হওয়ায় A আর C-এর হাতে সময় **বেড়ে গেছে** (6 থেকে 8)। এটাই “slack distribution”।
:::

## 4(a) | 2 marks · CO3 | cost-benefit#payback Payback period
:::ask
For the proposed sustainable fashion marketplace, investors are planning a total one-time investment of **BDT 8,200,000**, which includes system development, cloud server infrastructure, initial inventory setup and logistics support. In addition, the project will incur annual maintenance and operational costs of **BDT 250,000** over the next six years. The expected annual benefits, including revenue from online sales, subscription-based fashion boxes, loyalty program incentives and operational efficiency improvements, are estimated at **BDT 1,050,000 per year**.

Calculate the payback period (PBP), the time required to recover the initial investment.
:::

$$ \text{net benefit}=1\,050\,000-250\,000=800\,000\text{ BDT per year} $$
$$ \text{PBP}=\frac{8\,200\,000}{800\,000}=\mathbf{10.25}\text{ years} $$

:::ans Answer
PBP = **10.25 years** (10 years and 3 months). That is longer than the six years of the project.
:::

## 4(b) | 3 marks · CO3 | cost-benefit#npv Present value and NPV
:::ask
Using a 6.5% discount rate, calculate the Net Present Value (NPV) of the project over six years.
:::

$$ PV_n=\frac{800\,000}{(1.065)^n} $$

| Year | Net benefit | $1/(1.065)^n$ | Present value | Added up |
|---|---|---|---|---|
| 1 | 800,000 | 0.9390 | 751,174 | 751,174 |
| 2 | 800,000 | 0.8817 | 705,327 | 1,456,501 |
| 3 | 800,000 | 0.8278 | 662,279 | 2,118,780 |
| 4 | 800,000 | 0.7773 | 621,858 | 2,740,639 |
| 5 | 800,000 | 0.7299 | 583,905 | 3,324,544 |
| 6 | 800,000 | 0.6853 | 548,267 | **3,872,811** |

$$ NPV=3\,872\,811-8\,200\,000=\mathbf{-4\,327\,189}\text{ BDT} $$

:::ans Answer
NPV = **−4,327,189 BDT**. It is negative, so with these numbers the project is **not** economically feasible in six years. The investors should lower the first investment or find more yearly income.
:::

**Check:** six years bring only 6 × 800,000 = 4,800,000 BDT, even without discounting. That is less than 8,200,000, so the NPV must be negative ✓

:::bn
NPV ঋণাত্মক আসলে ভয় পেও না, এটাই সঠিক উত্তর। ছোট একটা check করো: ছয় বছরে মোট আয় 48 লাখ, খরচ 82 লাখ, তাহলে লাভ হওয়ার কোনো উপায়ই নেই।
:::
