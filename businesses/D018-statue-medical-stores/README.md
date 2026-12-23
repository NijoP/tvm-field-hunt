# statue medical stores
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D018, left side of the road |
| Category | Pharmacy (map data tags it "medical supply", so it may be a surgical or equipment shop) |
| Where | MG Road, Statue Junction, Thiruvananthapuram |
| Phone | not found |
| Website | none found |
| Open 25 Dec | likely (not confirmed) |
| Owner on site | likely (not confirmed) |
| Priority | 4/5 |
| Confidence | low: one map entry from 2020, nothing else found |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=statue%20medical%20stores%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.4979619,76.9482885) |

## 1. The business
**Very little is public.** The shop appears as "statue medical stores" on OpenStreetMap, on MG Road at Statue Junction. The entry was last edited in May 2020 and is tagged *medical supply*, not *pharmacy*. Two searches found no directory page, phone, website, reviews or hours.

- **Still trading:** not confirmed. Look at the board and shutter before preparing the pitch.
- **What it sells:** presumably medicines, possibly surgical supplies.
- **Prices, scale, branches, ordering method:** not found.

## 2. Its market
**Customers (inferred):** Secretariat and office staff, MG Road shoppers, bus passengers, and patients from nearby clinics.

**Nearby, from map data (straight-line):**
- Manju Medicals, about 470 m: mapped as open 24/7, so better for night needs.
- Neethi Medical Store, about 580 m: the Neethi name is used by cooperative medical stores, so expect price competition.
- Sevana Medicines, about 630 m.
- Apollo Pharmacy has several city stores and home delivery; none was found at Statue.

**Demand drivers (inferred):** clinics and hospitals within 1 km, including an eye hospital at about 220 m, Jubilee Memorial at about 630 m and General Hospital at about 850 m. Monthly diabetes and blood-pressure medicines are steady; fevers rise in the monsoon.

## 3. Finances
No public figures found. Public filings: not found. No registered company name could be identified, so there was nothing to look up.

**ESTIMATE, sales:** 80-200 bills a day x ₹200-350 x 340 days = **about ₹54 lakh to ₹2.4 crore a year**. All three inputs are assumptions. Retail margin is about 16% on price-controlled medicines and 20% on others, so gross margin would be roughly ₹9 lakh to ₹48 lakh.

**Main costs (typical):** stock, rent, pharmacist and counter staff.
**Margin leaks (hypothesis):** expired stock not returned in time, discounts to match chains, regulars who drift to online pharmacies.

**One question that replaces this:** "Oru divasam ethra bill, athil ethra per ellaa maasavum varunnavar aanu?"

## 4. Current bottlenecks
**Observed**
- The shop cannot be found online by name: no phone, hours or reviews turned up. Someone nearby searching for a pharmacy may be sent elsewhere.

**Hypothesis (nothing below is evidenced)**
- Refills depend on the customer remembering.
- Expiry dates are checked by hand.
- Prescription photos arrive on a personal WhatsApp and get buried.

## 5. The fix: an autonomous AI system
**Name: Refill Reminder Desk**

1. At the counter, staff add a willing customer: name, number, medicine, days supplied.
2. Five days before it runs out, the agent asks on WhatsApp whether to keep the refill ready.
3. The customer replies yes, changes the quantity, or sends a new prescription photo.
4. The pharmacist gets a pick list and approves it.
5. The customer is told when it is ready to collect.
6. Each week the agent lists stock expiring within 90 days for return to the distributor.

**Stays with staff:** the pharmacist checks every prescription, dispenses and advises. The agent never recommends a medicine or dose.
**Needs:** WhatsApp number, a refill list built with customer consent, and a stock export with expiry dates from the billing software.
**7 days:** Google profile corrected, and refill reminders for the first 30 regulars.
**30 days:** prescription inbox, pick list, weekly expiry report.

## 6. Cost of building it
| Item | Figure |
|---|---|
| Build effort | 35-45 hours of the founder's own time, plus about 1.5 hours a month of support (planning assumption) |
| One-off cash | ₹1,000: no domain needed, SIM, QR stand and local travel ₹1,000 (assumption) |
| Monthly: server | ₹1,179 (Hostinger KVM 1 at the ₹999 renewal rate + 18% GST, not shared with other clients) |
| Monthly: AI | ₹186 (200 AI replies at ₹0.93 each: 3,000 input + 250 output tokens on Claude Sonnet 5.6 at $2/$10 per million, ₹92.82 per dollar, + 18% GST) |
| Monthly: WhatsApp | ₹54 (400 utility messages at ₹0.115; no marketing messages, + 18% GST; the 200 replies fit in the 1,000 free service messages a month) |
| Monthly total | ₹1,419 |
| 12-month running total | ₹17,032; with one-off cash ₹18,032 |
| Price to the client | ₹30,000 for 12 months (Refill Reminder + Expiry Alert, 12 months) |
| Cash margin over 12 months | ₹11,968, before paying for the founder's time: about ₹190-₹226 per hour |

The price covers the running cost. The problem is the client's payback, not our cost: see section 7. About ₹18,000 would be fairer, but only on a server shared with other clients, and the client still needs about 17 extra ₹500 bills a month to break even. Volumes are assumptions; the server can be shared across clients, which would cut the largest line. Card or UPI gateway fees, where used, are the client's own cost.

## 7. How it helps and grows the business
**Mechanism:** regulars refill here instead of elsewhere, and near-expiry stock goes back in time.

**Conservative 12-month figure:** 15 extra refills a month x ₹300 x 18% margin = ₹810 a month, **about ₹9,700 a year. This does not repay ₹30,000.** The earlier ₹54,000 figure was sales, not profit. Break-even at ₹30,000 needs about **28 extra refill bills a month at ₹500 each**, or an equal saving on expired stock.

**Recommendation:** do not quote ₹30,000 until the owner confirms at least 100 monthly regulars or a real expiry loss. Otherwise offer the smaller price in section 6.

**Measure in month 1:** customers enrolled, reminders answered, refills collected, value of stock returned before expiry.

## 8. How to pitch it
> "Sugar, BP marunnu edukkunna customer ellaa maasavum ningalude kadayil thanne varum. Marunnu theerunnathinu 5 divasam munpe WhatsApp reminder pokum. Expiry aakaaraaya stock-um munpe ariyaam."

**Ask first:** "Ellaa maasavum ore marunnu vaangunna sthiram customers ethra per und?"

**Likely objection:** "Marunninu margin kuravaanu, ithinu paisa illa." **Answer:** "Shariyaanu. Athukondu aadyam regulars-inte ennavum expiry loss-um nokkaam. Kanakku shariyaayaal maathram thudangaam."

## Sources
- https://www.openstreetmap.org/way/800224805 : the only record of the shop: name, position, medical-supply tag, 2020 edit date
- https://rsdebate.nic.in/bitstream/123456789/697417/2/PQ_248_11022019_U644_p513_p513.pdf : 16% and 20% retail margins (search-result summary; the link now redirects)
- https://www.apollopharmacy.in/medical-stores/Thiruvananthapuram : Apollo stores in the city (search-result summary)
- https://api.openstreetmap.org/api/0.6/map : OpenStreetMap extract around the pin; competitor names and straight-line distances (may be out of date)
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : WhatsApp India rates (₹0.115 utility and service, ₹0.8631 marketing), 18% GST, 1,000 free service messages
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md : Meta's own page, confirming the per-message model and the free tier (it links to the rate card but does not print the India amounts)
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 price
- https://zoutons.com/news/hostinger-renewal-price-december-2026 : server price (third-party price tracker)
- https://open.er-api.com/v6/latest/USD : exchange rate, 23 Dec 2026
