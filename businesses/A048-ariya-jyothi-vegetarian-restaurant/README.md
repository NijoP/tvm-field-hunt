# Ariya Jyothi Vegetarian Restaurant
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | A048, right side of the road |
| Category | Pure vegetarian restaurant |
| Where | Pattom Square, Lekshmi Nagar, Pattom, near LIC, 695004 |
| Phone | +91 471 254 5645 |
| Website | none found |
| Open 25 Dec | likely |
| Owner on site | likely |
| Priority | 4/5 |
| Confidence | partly verified (rating, phone, address and reviews checked; hours, prices and owner not found) |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Ariya%20Jyothi%20Vegetarian%20Restaurant%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.5236874,76.9403373) |

## 1. The business
A pure vegetarian South Indian restaurant that people mainly mention for breakfast: rava onion and rava masala dosa, podi masala dosa and poori. Chilli porotta is an evening item. A July 2026 reviewer says it has been there for over two decades.

- **Rating:** 3.6 from 3,391 Google reviews on Wanderlog (892 five-star, 282 one-star).
- **Prices:** no price list found. Reviewers disagree: one calls it reasonable, another says dearer than other veg places.
- **Hours, seats, branches, owner, registered company:** not found.
- **How customers reach it:** walk-in and phone. A Swiggy menu page exists under "Ariya Jyoti", but it showed no readable content, so whether it is taking orders is unconfirmed. The map spells the name "Arya Jyothi"; three spellings can split searches.

## 2. Its market
Customers are likely LIC and other office staff, commuters on the Pattom-Kesavadasapuram road, and local families wanting pure veg (inferred from location and reviews). One reviewer calls it the only good pure veg restaurant nearby.

| Competitor | Distance | Compared with Ariya Jyothi |
|---|---|---|
| Ambalapatt Restaurant, opposite LIC | about 150 m | Rated 3.8 (803). Meals about ₹80, open 7:00-21:30. Also serves beef and chicken, so not pure veg; cleanliness complaints |
| Sri Ananthapuri Vegetarian, Kesavadasapuram | about 660 m | Rated 3.9 (1,106). Pure veg, open 7:00-22:00, separate family dining; mixed service reviews |

Demand is strongest at breakfast. Office closures should cut weekday trade, while vrata seasons such as Sabarimala should raise veg demand (both hypotheses).

## 3. Finances
No public figures or company filing found.

**ESTIMATE, not fact:** 50-70 seats x 5-8 turns a day x ₹90-₹130 average bill x 30 days = **₹6.8 lakh to ₹21.8 lakh sales a month**. Every input is assumed; the only local price anchor is the ₹80 meal at Ambalapatt.

- **One question that replaces it:** "Oru divasam ethra bill adikkum?" (How many bills a day?)
- **Main costs:** vegetables, rice, oil and gas; kitchen and service wages; rent; power.
- **Where margin may leak (hypothesis):** batter and curry waste after a slow day, idle afternoon tables, and delivery-app commission if used.

## 4. Current bottlenecks
**Observed**
- Uneven food: a masala dosa whose crispness varies (July 2026), and "lacking in flavour" (May 2024).
- Wash area and upkeep criticised (July 2023 review and Wanderlog's summary).
- Roadside, paid parking is hard to get, repeated across several reviews.
- No website found.

**Hypothesis**
- People who cannot park go elsewhere, though a ready parcel would keep them.
- Office and party orders arrive by phone at peak time and some are missed.
- Unhappy guests post on Google before telling the manager.

## 5. The fix: an autonomous AI system
**Name: Jyothi Order Desk**

1. A customer scans the counter QR or messages the restaurant's WhatsApp number.
2. The assistant replies in Malayalam or English, shows today's menu, and takes items, quantity and pickup time.
3. It checks the cut-off times and capacity limit the owner set, totals the bill, and sends a UPI link for larger orders.
4. The kitchen gets one clean ticket; the customer gets a "ready" message, so they stop for a minute instead of hunting for parking.
5. After pickup it asks for a rating. A poor one goes to the owner's phone at once. Every customer gets the same Google review link.
6. Monthly, it messages customers who opted in and asks known offices about bulk orders.

**Stays with staff:** cooking, prices, refunds, any order above the limit.
**Needs:** menu with prices, cut-off times, a WhatsApp number, Google profile access, UPI details.
**First 7 days:** menu and parcel ordering live on one number, with QR cards.
**By day 30:** payment links, bulk-order flow, rating alerts, one spelling of the name across Google.

## 6. Cost of building it
Volume assumed per month: 1,500 bot replies (service messages), 200 utility templates, 400 marketing templates.

| Item | Amount |
|---|---|
| Build effort | 30-40 hours of the founder's own time |
| One-off cash | WhatsApp number/SIM ₹500; QR counter cards ₹700; local travel ₹500. Total **₹1,700** (allowances, not quotes) |
| WhatsApp, monthly | [(1,500 - 1,000 free) x ₹0.115 + 200 x ₹0.115 + 400 x ₹0.8631] + 18% GST assumed = ₹502 |
| AI model, monthly | 1,500 replies x (4,000 input + 300 output tokens) on Claude Haiku 5.5 at $0.10/$0.50 per million tokens, ₹92.15/$ = ₹76 |
| Server, monthly | ₹599 + 18% GST assumed = ₹707 (rate needs 24 months, ₹14,376, paid upfront; can be shared across clients) |
| Phone number, monthly | ₹200 allowance |
| **Running cost, monthly** | **₹1,485** |
| **12-month total, including one-off** | **₹19,523** |
| Price to the client | **₹30,000** for 12 months |
| **Cash margin over 12 months** | **₹10,477** before your time and taxes |

The price covers the running cost. Test Malayalam quality first: if replies need Claude Sonnet 5.6 ($2/$10, no prompt caching), AI cost rises to ₹1,520 a month and the margin becomes -₹6,856, so **this price would no longer cover running cost**; cap replies, use caching or charge more. The client pays payment-gateway fees (Razorpay: 2% plus GST on the fee).

## 7. How it helps and grows the business
**Mechanism:** parcels remove the parking problem, and bulk orders use kitchen time between rushes.

**Conservative 12-month figure:** 6 extra bulk or party orders a month x ₹2,000 x 12 = ₹1,44,000 sales. At an assumed 30% contribution that is **₹43,200**. Order count, value and margin are all assumptions.

**Payback:** ₹30,000 / ₹3,600 a month = about **8.3 months**. Break-even needs 4.2 such orders a month, so do not promise more than recovery in year one.

**Prove it in month 1:** count WhatsApp orders, their value, how many came from new numbers, and complaints that reached the owner first.

## 8. How to pitch it
> "Chetta, parking kittathe thirichu pokunna customers-inu parcel ready aakki vechaal aa kachavadam ningalkku thanne kittum. WhatsApp-il order varum, kitchen-il ticket varum, phone edukkaan aalu venda. Oru maasam anchu party order kooduthal kittiyaal package cost thirichu kittum."

**Ask first:** "Raavile thirakkil phone order edukkaan pattaathe pokaarundo?"

**Likely objection:** "Swiggy undallo." **Answer:** "Swiggy puthiya customer-ine tharum. Ithu ningalude sthiram customer-inu, commission illaathe. Randum koode pokatte."

Do not open with the rating; the owner knows it.

## Sources
- https://wanderlog.com/place/details/1163868/ariya-jyothi-vegetarian-restaurant - rating, star split, phone, address, dated reviews
- https://www.swiggy.com/menu/77110 - a listing named "Ariya Jyoti" exists; content not readable
- https://wanderlog.com/place/details/1163983/ambalapatt-restaurant - competitor
- https://wanderlog.com/place/details/1164061 - Sri Ananthapuri, competitor
- https://www.openstreetmap.org/way/1208597980 - map name "Arya Jyothi"; map data also gave the distances
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing - Meta's rules and its INR rate card effective 1 Oct 2026: India marketing ₹0.8631, utility ₹0.115, service ₹0.115 after 1,000 free service messages a month; India INR rates unchanged from 1 Jan 2027; eligible Indian accounts must bill in INR by 31 Dec 2026
- https://platform.claude.com/docs/en/about-claude/pricing - AI model prices
- https://www.hostinger.com/in/vps-hosting - server price and prepayment term
- https://www.investingcube.com/cryptocurrency/usd-inr-forecast-rupee-pulls-back-from-96-78-peak-to-92-15/ - exchange rate of ₹92.15 per dollar, 17 Dec 2026
- https://razorpay.com/pricing/ - payment-gateway fee
