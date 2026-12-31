---
title: Information security and cyber crime
short: Security
desc: Where systems are attacked, malware, phishing, DoS and other computer crimes, evidence, protection tools, encryption, certificates and property rights
lead: Know the attack, say what it damages, and name the defence. The exam asks for all three.
keys: malware virus worm trojan spyware key logger SQL injection phishing spoofing sniffer DoS DDoS identity theft evil twin pharming click fraud firewall intrusion detection antivirus encryption digital certificate copyright patent trade secret confidentiality integrity availability forensics
---
## Where systems are attacked {#where} | 3–5
Computers are used everywhere: education, government, science, publishing, industry, finance, health care, travel and private communication (email, social media, messengers). Every place between the user and the database has its own dangers:

```fig threats
```

**What do we want to protect?** Every impact question can be answered with three words (the **CIA triad**):

| | Means | Broken when |
|---|---|---|
| **Confidentiality** | only allowed people can see the data | a password or card number is stolen |
| **Integrity** | the data is correct and unchanged | someone changes marks or amounts |
| **Availability** | the system works when it is needed | the server is down |

## Malware {#malware} | 6–7
**Malware** = malicious software.

| Type | What it does |
|---|---|
| **Virus** | attaches itself to other programs or files and runs with them |
| **Worm** | independent program, copies itself from computer to computer over a network |
| **Trojan horse** | looks legitimate, but takes control, steals or damages |
| **SQL injection** | sends rogue database commands through an unprotected web form |
| **Spyware** | installs itself secretly, watches your surfing and shows advertising |
| **Key logger** | records every key you press to steal passwords and serial numbers |

:::tip Virus or worm?
A **virus** needs a host file and someone who opens it. A **worm** spreads alone.
:::

## Computer crimes {#crimes} | 8–12
| Crime | What it does |
|---|---|
| **Spoofing** | pretends to be someone else with a fake email address, or redirects a link to a fake site |
| **Sniffer** | a program that watches information travelling over a network |
| **DoS** (denial of service) | floods a server with thousands of false requests until it crashes |
| **DDoS** (distributed DoS) | the same, launched from **many** computers |
| **Identity theft** | steals personal information (ID, licence, card number) to act as someone else |
| **Phishing** | fake websites or emails that look like real businesses and ask for confidential data |
| **Evil twin** | a fake Wi-Fi network that pretends to be trustworthy |
| **Pharming** | sends users to a fake page even when they type the **correct** address |
| **Click fraud** | clicks on an online ad without any interest in buying |

```fig dosfig cap="A DoS uses one connection. A DDoS uses many sources, so blocking one address does not help."
```

```sim dos
```

```sim attack
```

## How phishing works {#phishing} | Asked in Spring 26 and Fall 26
```fig boxes
size 620 56
a "1 Fake message|“avoid a late fine”" 0 2 136 50 warm
b "2 Click|on the link" 162 2 124 50
c "3 Fake site|looks real" 312 2 136 50 warm
d "4 Data stolen|password, card" 474 2 146 50
a -> b
b -> c
c -> d
```

**How to notice it:** the sender’s address is slightly wrong, the text creates fear or hurry, the link does not match the real site, and it asks for a password or card number. A real company never does that.

## Proof of computer crime {#proof} | 13
- **Electronic evidence:** data on computers, emails, instant messages, online transactions. Good control of data saves time and money when a court asks for it.
- **Computer forensics:** the scientific collection, examination, authentication, preservation and analysis of data from storage media, so that a court can accept it. It also recovers **hidden and ambient** data (deleted files, traces).

## Cyber crime {#cyber} | 14–16
**Cyber crime** is a crime that involves a computer device and the Internet. It can be directed against a person, a group, a company or a government, and it can harm reputation, property, body or mind.

Kinds named on the slide: offences against computer data and systems, misuse of devices, computer-related forgery and fraud, child abuse material, and copyright offences.

| What hackers want | What they do with it |
|---|---|
| Financial data | theft, change or sale, blackmail |
| Intellectual property | theft, sale, personal gain |
| Personal data | change, sale |
| Access to systems | sabotage, back doors, exploitation |

## Information security {#security} | 17–19
**Security** = the policies, procedures and technical measures used to prevent unauthorized access, alteration, theft or physical damage to information systems.

| Physical security | Network security | Data security |
|---|---|---|
| locks, guards, cameras, fire protection | access control, antivirus, application security, data loss prevention, email security, mobile device security, security information and event management (SIEM) | protects data from accidental or intentional modification, destruction or disclosure, by physical, administrative and logical controls |

## Tools {#tools} | 20–24
| Tool | How it works | Stops |
|---|---|---|
| **Firewall** | hardware and software between the private network and the Internet. Uses packet filtering, NAT and application proxy filtering | unauthorized access, simple DoS |
| **Intrusion detection system** | watches the hot spots of the network and examines events as they happen | attacks in progress |
| **Antivirus, antispyware** | checks for malware and removes it. Must be updated all the time | viruses, worms, spyware, key loggers |
| **Wireless security** | continually changing keys, authentication with a central server | evil twins, sniffers |
| **Encryption** | turns text into cipher text that others cannot read | sniffers, stolen files |
| **Digital certificate** | proves the identity of a website or user with a trusted third party | phishing, spoofing |

**Encryption with a public key**

```fig boxes
size 620 56
a "Sender" 0 6 74 42
b "Encrypt with the|public key" 100 2 130 50 soft
c "Scrambled|message" 256 2 110 50 warm
d "Decrypt with the|private key" 392 2 130 50 soft
e "Recipient" 546 6 74 42
a -> b
b -> c
c -> d
d -> e
```

Everybody may know the public key. Only the recipient has the private key.

**Digital certificate:** a **certification authority (CA)** checks the user’s identity, stores it on the CA server and creates an encrypted certificate with the owner’s ID and a copy of the owner’s public key. The lock sign in the browser means that the site has one.

## Attack and defence {#answers} | For the exam
| Attack | Damages | Prevention |
|---|---|---|
| **Phishing** | confidentiality (passwords, cards), then integrity. Trust is lost | user training, email filter, two-factor authentication, digital certificate, a report button, official warnings |
| **DoS / DDoS** | availability: no login, no orders, lost income | firewall and IPS, rate limiting, load balancer, cloud protection (CDN), extra servers, a plan for emergencies |
| **Spyware, key logger** | confidentiality, slow devices | antispyware, updates, only official apps, OTP, virtual keyboard |
| **SQL injection** | all three: data can be read, changed or deleted | check every input, prepared statements, few rights for the database user |
| **Identity theft** | confidentiality, integrity | OTP, strong passwords, alerts for new devices |
| **Sniffer, evil twin** | confidentiality | HTTPS everywhere, VPN, WPA3 |

Solved questions: [[solved-spring-26#1a|phishing]], [[solved-spring-26#1b|DoS and spyware]], [[solved-fall-26#3a|two incidents at a school]], [[solved-fall-25#2c|security strategy for a fitness club]].

:::more Phishing at TechKart (Summer 25)
> A new online shop is attacked: users type their login data on a fake website. How does phishing compromise user data? Recommend at least two preventive measures.

**How the data is lost:** customers get a link to a copy of TechKart. The page looks the same, so they type email and password. The attacker logs in to the real shop, sees address and order history, changes the phone number, and orders with the saved card. If the same password is used for email or a bank, these accounts are lost too.

**Measures**

1. **Two-factor authentication (OTP).** A stolen password alone is not enough.
2. **Digital certificate and one official address,** shown clearly in every email: “We only use techkart.example”.
3. **Email protection and take-down.** Filter fake senders, watch for look-alike addresses and have fake sites removed.
4. **Teach the customers** with short warnings in the app and a “report phishing” button.
:::

## Ethics and property rights {#rights} | 25–26
**Ethics** = the principles of right and wrong that people use to choose how to behave. Professional associations (for example ACM) publish **codes of conduct** for their members.

| Right | Protects | How long |
|---|---|---|
| **Trade secret** | work that belongs to a business and is not public | as long as it stays secret |
| **Copyright** | a work against copying | life of the author + 70 years |
| **Patent** | an exclusive right to the idea of an invention | 20 years |

:::note
These periods are the ones on the slide (US law). In Bangladesh copyright lasts for the life of the author plus 60 years.
:::

:::bn
Impact-এর প্রশ্নে CIA দিয়ে ভাবো: **C** তথ্য কি অন্যের হাতে গেল? **I** তথ্য কি বদলে গেল? **A** system কি চলছে?

Phishing = **C** নষ্ট (password চুরি)। DDoS = **A** নষ্ট (server বন্ধ)। প্রথমটায় মানুষকে ধোঁকা দেওয়া হয়, দ্বিতীয়টায় server-কে চাপে ফেলা হয়।

প্রতিটা ব্যবস্থার পাশে এক লাইনে লেখো **কীভাবে** কাজ করে। শুধু “firewall দিতে হবে” লিখলে পুরো নম্বর আসে না।
:::
