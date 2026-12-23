# Dr. Ramachandran's Diagnostic Services
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | B078, unknown side of the road |
| Category | diagnostic centre |
| Where | Near Medical College Higher Secondary School, Kumarapuram, Medical College P.O. |
| Phone | 9847043944, 9895047985, 0471-2442465, 2446441, 2443944 |
| Website | https://drramachandranonline.com |
| Open 25 Dec | unknown (a Friday; normal hours are Mon-Sat 8:00-16:00, holiday not stated) |
| Owner on site | unknown; three doctors are named on the site |
| Priority | 4/5 |
| Confidence | mostly verified from its own website; review data not re-verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Dr.%20Ramachandran%27s%20Diagnostic%20Services%2C%20Thiruvananthapuram) |

## 1. The business
An independent diagnostic centre that claims 45 years of experience and ISO 9001:2015 certification. Its site says it is recognised by ISRO, VSSC, TTP and CGHS. Named doctors: Dr. M Ramachandran, Dr. Veena Choodamani and Dr. Mahadevan R.

- **Services:** clinical lab, digital X-ray, ultrasound, ECG, lung function test, hormone and culture tests, diabetes clinic, home sample collection.
- **Listed prices:** complete body check-up ₹3,500; smaller body check-up, diabetic assessment and new-joiner medical ₹2,000 each; heart and respiratory packages ₹3,500; abdomen scan ₹700; anomaly scan ₹2,000. Four women's health packages show no price.
- **Hours:** Monday to Saturday, 8:00-16:00.
- **Branches:** one location listed.
- **How customers reach it:** walk-in, five phone numbers, email and a website form. The site advertises online reports.
- **Registered company:** not found. Do not assume Dr. Ramachandran is the current owner.

## 2. Its market
Customers are likely Medical College patients, local families, people with diabetes, new government recruits, and staff of the recognised organisations (the first two inferred from location).

| Competitor | Compared with this centre |
|---|---|
| Hindlabs, TRIDA complex, opposite Medical College | HLL's lab, open 24/7, claims up to 60% lower costs, 21 collection centres. Hard to beat on price or hours |
| Dr Lal PathLabs, Kumarapuram Road | National brand, 4.3 rating, open to 20:00 and on Sunday mornings; a collection point, not a doctor-led scan centre |
| Metropolis, Avittom Road, Kumarapuram | National brand; its page was blocked, so details not checked |

This centre's edge is named doctors and scans, X-ray and lab in one place. Demand is steady; recruitment rounds and fever season should add peaks (hypothesis).

## 3. Finances
No public figures or filing found.

**ESTIMATE, not fact:** 40-80 patients a day x ₹400-₹600 average bill x 26 days = **₹4.2 lakh to ₹12.5 lakh a month**. Patient count and average are assumed; the listed ₹400-₹3,500 prices only bound the bill.

- **One question that replaces it:** "Oru divasam ethra patients varum, athil ethra per package edukkum?"
- **Main costs:** reagents, technicians and doctors' fees, machine servicing, rent, power.
- **Where margin may leak (hypothesis):** idle scan slots, and diabetic patients who take the next HbA1c elsewhere.

## 4. Current bottlenecks
**Observed**
- Closes at 16:00 with no Sunday hours, while rivals run later or all day.
- The packages page has prices but no booking step; booking sits in a separate form.
- Four women's packages carry no price.
- No WhatsApp link was found on the packages page in this check; an earlier check reported one elsewhere on the site.

**Hypothesis**
- After-hours enquiries wait until morning.
- Nobody calls last year's check-up customers.
- Staff spend time on "is my report ready?" and fasting questions.

## 5. The fix: an autonomous AI system
**Name: Recall Desk**

1. A patient messages at any hour. The assistant gives listed prices, fasting instructions approved by the centre, and free slots.
2. It books the visit or home collection and sends a reminder the evening before.
3. When staff mark a report ready, it sends a notice with the existing report link, never the values in chat.
4. For patients who agreed, it schedules the next visit on the interval the doctor sets: for example three months for HbA1c, one year for a check-up.
5. On that date it offers a slot, books the reply, and follows up once only.
6. Anything about symptoms or results goes to staff.

**Stays with staff:** all medical advice, results, abnormal-value calls, prices, recall intervals.
**Needs:** price list, slot rules, a consented patient list with last test and date, a named approver. Health data needs written consent, limited access and a deletion rule.
**First 7 days:** price, fasting and booking replies.
**By day 30:** reminders, report-ready notices, recall for one group (diabetes).

## 6. Cost of building it
Volume assumed per month: 1,200 bot replies (service messages), 400 utility templates, 300 marketing templates.

| Item | Amount |
|---|---|
| Build effort | 35-45 hours of the founder's own time |
| One-off cash | WhatsApp number/SIM ₹500; QR counter cards ₹700; local travel ₹500. Total **₹1,700** (allowances, not quotes) |
| WhatsApp, monthly | [(1,200 - 1,000 free) x ₹0.115 + 400 x ₹0.115 + 300 x ₹0.8631] + 18% GST assumed = ₹387 |
| AI model, monthly | 1,200 replies x (4,000 input + 300 output tokens) on Claude Haiku 5.5 at $0.10/$0.50 per million tokens, ₹92.15/$ = ₹61 |
| Server, monthly | ₹599 + 18% GST assumed = ₹707 (rate needs 24 months, ₹14,376, paid upfront; can be shared across clients) |
| Phone number, monthly | ₹200 allowance |
| **Running cost, monthly** | **₹1,355** |
| **12-month total, including one-off** | **₹17,955** |
| Price to the client | **₹50,000** for 12 months |
| **Cash margin over 12 months** | **₹32,045** before your time and taxes |

The price covers the running cost. Test Malayalam quality first: if replies need Claude Sonnet 5.6 ($2/$10, no prompt caching), AI cost rises to ₹1,216 a month and the margin becomes ₹18,178. The client pays payment-gateway fees (Razorpay: 2% plus GST on the fee).

## 7. How it helps and grows the business
**Mechanism:** patients already served return on time, and evening enquiries become bookings.

**Conservative 12-month figure:** 10 extra ₹2,000 packages a month = ₹2,40,000 sales a year. At an assumed 40% contribution after reagents and fees that is **₹96,000**.

**Payback:** ₹50,000 / ₹8,000 a month = about **6.3 months**. Break-even is 5.2 packages a month.

**Prove it in month 1:** after-hours enquiries, bookings from them, recall messages sent, and the share that booked. Repeat visits need a full quarter to show.

## 8. How to pitch it
> "Doctor, kazhinja varsham check-up cheytha patients-ine ee varsham aarenkilum vilikkunnundo? Njangalude system avarude date nokki WhatsApp-il ormippikkum, slot book cheyyum. Maasam aaru package kooduthal vannaal thanne cost cover aakum."

**Ask first:** "HbA1c cheyyunna patients moonnu maasam kazhinju thirichu varunnathu track cheyyunnundo?"

**Likely objection:** "Patient data purathu pokumo?" **Answer:** "Result onnum chat-il varilla. Consent thanna patients-inte peru, number, date maathram. Access doctor theerumaanikkum."

Visit mid-afternoon; mornings are fasting-sample time.

## Sources
- https://drramachandranonline.com/ - services, prices, doctors, phones, 45-year and ISO claims
- https://drramachandranonline.com/contact/ - address and hours
- https://drramachandranonline.com/packages/ - package prices, unpriced women's packages
- https://drramachandranonline.com/about-us/ - recognition claims
- https://hindlabs.in/polyclinics/about-us/thiruvananthapuram - Hindlabs hours, services, cost claim
- https://labs.lalpathlabs.com/amp/dr-lal-pathlabs-patient-service-centre-diagnostic-centre-kumarapuram-road-thiruvananthapuram-289055/Home - Dr Lal hours and rating
- https://www.metropolisindia.com/lab/diagnostic-centre-in-avittom-road-kumarapuram-thiruvananthapuram - Metropolis location (seen in search results; page blocked)
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing - Meta's rules and its INR rate card effective 1 Oct 2026: India marketing ₹0.8631, utility ₹0.115, service ₹0.115 after 1,000 free service messages a month; India INR rates unchanged from 1 Jan 2027; eligible Indian accounts must bill in INR by 31 Dec 2026
- https://platform.claude.com/docs/en/about-claude/pricing - AI model prices
- https://www.hostinger.com/in/vps-hosting - server price and prepayment term
- https://www.investingcube.com/cryptocurrency/usd-inr-forecast-rupee-pulls-back-from-96-78-peak-to-92-15/ - exchange rate of ₹92.15 per dollar, 17 Dec 2026
- https://razorpay.com/pricing/ - payment-gateway fee
