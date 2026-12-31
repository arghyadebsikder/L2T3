---
title: Process specification
short: Decisions
desc: Data dictionary, structured English, decision tables and decision trees with solved examples
lead: A DFD shows that a process exists. This lesson describes exactly how it decides.
keys: decision tree decision table structured english data dictionary condition stub action entry
---
## Describing a process {#why} | 3
After the DFD, each process must be specified precisely. There are three tools.

| Tool | Best when |
|---|---|
| **Structured English** | The logic is short and the user must understand it |
| **Decision table** | There are many conditions and many combinations |
| **Decision tree** | The conditions must be tested in a fixed order |

## Data dictionary {#dictionary} | 4
A **data dictionary** is a structured list of every data element in the system: data flows, data stores, the data inside the stores, and processes.

| No. | Data name | Description | Characters |
|---|---|---|---|
| 1 | ISBN | ISBN number | 10 |
| 2 | TITLE | Title | 60 |
| 3 | SUB | Book subjects | 80 |
| 4 | ANAME | Author name | 15 |

## Structured English {#english} | 9–10
Looks like a programming language but without strict syntax. It uses IF, THEN, ELSE and indentation. The user must be able to read it.

```text
IF customer pays advance
   THEN give 5% discount
ELSE
   IF purchase amount >= 10,000
      THEN IF the customer is a regular customer
              THEN give 5% discount
              ELSE no discount
           ENDIF
      ELSE no discount
   ENDIF
ENDIF
```

## Decision tree {#tree} | 5–6
A **decision tree** starts from one node and branches into the possible outcomes. Read it from left to right. Here is the same discount rule. Use *Try a case* and watch the table light up too.

```tree table=t-adv
Advance payment?
  Yes -> =Give 5% discount
  No -> Purchase ≥ 10,000?
    Yes -> Regular customer?
      Yes -> =Give 5% discount
      No -> =No discount
    No -> =No discount
```

## Decision table {#table} | 7–8
A **decision table** has four parts, separated by double lines.

```html
<div class="map" style="grid-template-columns:1fr 1fr;max-width:460px;margin:16px auto"><div style="background:var(--soft)"><b>Condition stub</b><small>All conditions to check</small></div><div><b>Condition entry</b><small>Y, N or – for each rule</small></div><div style="background:var(--soft)"><b>Action stub</b><small>All possible actions</small></div><div><b>Action entry</b><small>X marks the action to take</small></div></div>
```

Each column on the right is one **rule**. A dash (–) means the condition does not matter for that rule.

```dtable id=t-adv
c Advance payment | Y | N | N | N
c Purchase ≥ 10,000 | - | Y | Y | N
c Regular customer | - | Y | N | -
a Give 5% discount | X | X | | 
a No discount | | | X | X
```

```flow
List every condition and every action
Follow each path of the tree. Each leaf becomes one rule
Write Y, N or – for the conditions, and X for the action
Check: every rule has an action, and no two rules are the same
```

:::tip How many rules?
With $n$ yes/no conditions there are at most $2^n$ rules. Dashes join rules that lead to the same action. Here 3 conditions could give 8 rules, but 4 are enough: 4 + 1 + 1 + 2 = 8.
:::

## Example 1: book discount {#ex-books} | 11–13
:::ask
Bookstores get a trade discount of 25% if they order 6 or more copies per title. Libraries and individuals get 5% on 6–19 copies, 10% on 20–49 copies and 15% on 50 copies or more.
:::

```tree table=t-book
Customer?
  Bookstore -> Copies per title?
    6 or more -> =25% discount
    less than 6 -> =No discount
  Library or individual -> Copies per title?
    50 or more -> =15% discount
    20 to 49 -> =10% discount
    6 to 19 -> =5% discount
    less than 6 -> =No discount
```

```dtable id=t-book
c Bookstore | Y | Y | N | N | N | N
c Library or individual | N | N | Y | Y | Y | Y
c Copies per title | ≥ 6 | < 6 | ≥ 50 | 20–49 | 6–19 | < 6
a 25% discount | X | | | | | 
a 15% discount | | | X | | | 
a 10% discount | | | | X | | 
a 5% discount | | | | | X | 
a No discount | | X | | | | X
```

```text
IF customer is a bookstore
   THEN IF copies >= 6 THEN 25% discount ELSE no discount ENDIF
ELSE (library or individual)
   IF copies >= 50 THEN 15% discount
   ELSE IF copies >= 20 THEN 10% discount
   ELSE IF copies >= 6 THEN 5% discount
   ELSE no discount
   ENDIF
ENDIF
```

:::note What the slide leaves out
The slide shows only the four rules that give a discount. The two “less than 6” rules are added here so that every order has an answer.
:::

## Example 2: grades {#ex-grade} | 14
:::ask
Below 60% attendance the grade is F, whatever the mark is. Otherwise: 0–39 is F, 40–49 is C, 50–59 is B, 60–69 is A, above 69 is A+.
:::

```tree table=t-grade
Attendance ≥ 60%?
  No -> =F
  Yes -> Mark?
    70 or more -> =A+
    60 to 69 -> =A
    50 to 59 -> =B
    40 to 49 -> =C
    0 to 39 -> =F
```

```dtable id=t-grade
c Attendance ≥ 60% | N | Y | Y | Y | Y | Y
c Mark | - | ≥ 70 | 60–69 | 50–59 | 40–49 | 0–39
a Grade A+ | | X | | | | 
a Grade A | | | X | | | 
a Grade B | | | | X | | 
a Grade C | | | | | X | 
a Grade F | X | | | | | X
```

:::fix Slide correction
The slide gives A for 60–69 and A+ for “69 and above”, so 69 fits both. Here A+ starts at 70.
:::

## Example 3: invoice discount {#ex-invoice} | 15
:::ask
A mail order house gives 20% discount on an invoice of \$3,000 or over, 10% between \$2,000 and \$2,999, 5% between \$1,000 and \$1,999, and nothing under \$1,000.
:::

```tree table=t-inv
Invoice total?
  $3,000 or more -> =20% discount
  $2,000 to $2,999 -> =10% discount
  $1,000 to $1,999 -> =5% discount
  under $1,000 -> =No discount
```

```dtable id=t-inv
c Total ≥ \$3,000 | Y | N | N | N
c Total \$2,000–\$2,999 | - | Y | N | N
c Total \$1,000–\$1,999 | - | - | Y | N
a 20% discount | X | | | 
a 10% discount | | X | | 
a 5% discount | | | X | 
a No discount | | | | X
```

## Example 4: qualifying for a degree {#ex-degree} | 16
:::ask
Physics ≥ 50 and Mathematics ≥ 40 → qualifies. If Physics is below 50, it must be above 40 and Mathematics ≥ 50. If Mathematics is below 40 and Physics ≥ 60, repeat Mathematics. In all other cases the student fails.
:::

```tree table=t-deg
Physics?
  60 or more -> Mathematics ≥ 40?
    Yes -> =Qualifies
    No -> =Repeat Mathematics
  50 to 59 -> Mathematics ≥ 40?
    Yes -> =Qualifies
    No -> =Fails
  41 to 49 -> Mathematics ≥ 50?
    Yes -> =Qualifies
    No -> =Fails
  40 or less -> =Fails
```

```dtable id=t-deg
c Physics | ≥ 60 | ≥ 60 | 50–59 | 50–59 | 41–49 | 41–49 | ≤ 40
c Mathematics | ≥ 40 | < 40 | ≥ 40 | < 40 | ≥ 50 | < 50 | -
a Qualifies | X | | X | | X | | 
a Repeat Mathematics | | X | | | | | 
a Fails | | | | X | | X | X
```

## Practice sheet {#practice} | Practice sheet
Try each one on paper first.

:::more 1. Bengali Food Company
Credit card: accept if the customer’s record is good (no discount), otherwise reject. Cash: above 1000 BDT gives 25%, 500 to 1000 BDT gives 15%, below 500 BDT gives no discount.

```tree table=t-food
Payment method?
  Credit card -> Record good?
    Yes -> =Accept,/no discount
    No -> =Reject order
  Cash -> Amount (BDT)?
    more than 1000 -> =Accept,/25% discount
    500 to 1000 -> =Accept,/15% discount
    less than 500 -> =Accept,/no discount
```

```dtable id=t-food
c Pays by credit card | Y | Y | N | N | N
c Record is good | Y | N | - | - | -
c Cash amount (BDT) | - | - | > 1000 | 500–1000 | < 500
a Accept the order | X | | X | X | X
a Reject the order | | X | | | 
a 25% discount | | | X | | 
a 15% discount | | | | X | 
a No discount | X | | | | X
```

```text
IF payment is by credit card
   THEN IF record is good THEN accept, no discount
        ELSE reject order ENDIF
ELSE (cash)
   accept order
   IF amount > 1000 THEN 25% discount
   ELSE IF amount >= 500 THEN 15% discount
   ELSE no discount ENDIF
ENDIF
```
:::

:::more 2. High Tech Computer
Distributor: 500 or more → 25%, otherwise 15%. Reseller: 6–19 → 5%, 20–49 → 10%, 50–99 → 15%, 100 or more → 20%. Individual: 3 or more → 5%, otherwise none.

```tree table=t-ht
Customer type?
  Distributor -> Computers?
    500 or more -> =25%
    less than 500 -> =15%
  Reseller -> Computers?
    100 or more -> =20%
    50 to 99 -> =15%
    20 to 49 -> =10%
    6 to 19 -> =5%
    less than 6 -> =No discount
  Individual -> Computers?
    3 or more -> =5%
    less than 3 -> =No discount
```

```dtable id=t-ht
c Distributor | Y | Y | N | N | N | N | N | N | N
c Reseller | N | N | Y | Y | Y | Y | Y | N | N
c Individual | N | N | N | N | N | N | N | Y | Y
c Computers | ≥ 500 | < 500 | ≥ 100 | 50–99 | 20–49 | 6–19 | < 6 | ≥ 3 | < 3
a 25% | X | | | | | | | | 
a 20% | | | X | | | | | | 
a 15% | | X | | X | | | | | 
a 10% | | | | | X | | | | 
a 5% | | | | | | X | | X | 
a No discount | | | | | | | X | | X
```
:::

:::more 3. Azure Isle Resort
Base price for the hotel. Beach bungalow +10%, villa +15%. Returning customers get −4%. If the date is within one month: 50% full → −12%, 70% full → −6%, 85% full → −4%. The three parts are **independent**, so three small trees are clearer than one big one.

```tree
Dwelling?
  Hotel -> =Base price
  Beach bungalow -> =Base price + 10%
  Villa -> =Base price + 15%
```

```tree
Returning customer?
  Yes -> =Discount 4%
  No -> =No discount
```

```tree
Within one month?
  Yes -> Resort is how full?
    50% -> =Discount 12%
    70% -> =Discount 6%
    85% -> =Discount 4%
    more -> =No discount
  No -> =No discount
```

```text
price = base price
IF bungalow THEN add 10% ELSE IF villa THEN add 15% ENDIF
IF returning customer THEN subtract 4% ENDIF
IF date is within one month
   THEN IF resort is 50% full THEN subtract 12%
        ELSE IF 70% full THEN subtract 6%
        ELSE IF 85% full THEN subtract 4%
        ENDIF
ENDIF
```

The sheet gives only the points 50%, 70% and 85%. In a real system you would ask for the ranges between them.
:::

:::more 4. BdFashion Ltd.
Platinum: below 1000 taka 5%, otherwise 7%. Golden: below 1000 taka 4%, otherwise 6%. General: always 2%. Only registered customers get a discount.

```tree table=t-bd
Registered?
  Yes -> Customer type?
    Platinum -> Purchase ≥ 1000?
      Yes -> =7%
      No -> =5%
    Golden -> Purchase ≥ 1000?
      Yes -> =6%
      No -> =4%
    General -> =2%
  No -> =No discount
```

```dtable id=t-bd
c Registered | Y | Y | Y | Y | Y | N
c Customer type | Platinum | Platinum | Golden | Golden | General | -
c Purchase ≥ 1000 | Y | N | Y | N | - | -
a 7% | X | | | | | 
a 6% | | | X | | | 
a 5% | | X | | | | 
a 4% | | | | X | | 
a 2% | | | | | X | 
a No discount | | | | | | X
```
:::

## Comparing the three {#compare} | 2, 3
| | Structured English | Decision table | Decision tree |
|---|---|---|---|
| Form | Text | Matrix | Picture |
| Easy for users | Yes | Needs practice | Yes, easiest |
| Order of tests | Shown | Not shown | Shown clearly |
| Finding a missing case | Hard | **Easy** | Medium |
| Turning it into code | Easy | Medium | Easy |

Exam questions of this kind: [[solved-fall-26#4a|Fall 26 Q4]], [[solved-spring-26#4a|Spring 26 Q4]], [[solved-fall-25#3a|Fall 25 Q3]].
