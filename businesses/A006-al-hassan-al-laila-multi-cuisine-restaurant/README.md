# Al Hassan / Al Laila Multi Cuisine Restaurant
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | A006, left side of the road |
| Category | restaurant |
| Where | Plamoodu, opposite QRS and the Ather showroom, 695004 |
| Phone | +91 471 400 0003 (current listing); older map entry shows +91 99460 33833 |
| Website | none found |
| Open 25 Dec | likely; listed open daily 12:00-24:00, holiday hours not confirmed |
| Owner on site | not known; ask |
| Priority | 4/5 |
| Confidence | partly verified; the current name must be read off the signboard |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Al%20Hassan%20/%20Al%20Laila%20Multi%20Cuisine%20Restaurant%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.5142401,76.9456658) |

## 1. The business
Arabian and multicuisine restaurant with a ground-floor takeaway counter and limited seating. Popular dishes named on its listing: Afghani tandoor chicken, chicken biriyani, chicken kurma, chicken stew, oratti and porotta.

- **Name:** the current listing says Al Laila Multi Cuisine Restaurant, while its description still says Al Hassan Family Restaurant and one summary says Matbakh Al Laila. The 2023 map entry says AL-HASSAN. A rename or change of ownership is likely but not confirmed.
- **Rating:** 3.9 from 3,123 Google reviews, including 177 one-star and 134 two-star.
- **Price point:** one 2023 review gives ₹116 for a single chicken biriyani. No current menu was found.
- **How customers reach it:** walk-in, phone and Zomato (a reviewer ordered there).
- **Branches and registered company:** not found.

## 2. Its market
Customers are likely commuters, office staff and residents on the PMG-Pattom road (hypothesis). Straight-line distances are from OpenStreetMap.

- **Bab Arabia**, about 660 m: the direct Arabian rival, 4.2 from 8,861 reviews, open to midnight. Praised for ambience and service; criticised for price against portion and for parking. This restaurant can win on price.
- **Porotta Hut** (about 315 m), **Tharavattil** (about 700 m) and **Zam Zam** (about 820 m) also compete for the same meal. Their ratings were not checked.

Seasonality (local knowledge, not sourced): evenings and weekends, Ramadan iftar orders (expected from early February 2027), Onam and year-end parties.

## 3. Finances
No public figures were found. **ESTIMATE only:** 120-220 covers a day x ₹180-250 a head x 350 days = ₹75.6 lakh to ₹1.93 crore a year. Covers and spend per head are assumptions; the only price evidence is the 2023 biriyani review.

Main costs: meat and rice, kitchen wages, rent, gas and app commission. Margin probably leaks through app commission (2026 press reports put Swiggy/Zomato at around 16-30%), refunds on wrong orders, and price rises that annoy regulars.

**Question that replaces this:** "Oru divasam ethra bill, average ethra roopa?" 

## 4. Current bottlenecks
**Observed (reviews on its listing)**
- A Zomato customer reported receiving uncooked chicken instead of chilli beef, and a drink packed in a plastic bag.
- One reviewer said food quality has declined while prices rose.
- Service "wasn't much satisfactory" for a three-star reviewer; seating is limited and the fans are noisy.
- Two names and two phone numbers are in circulation online.

**Hypothesis**
- Party and bulk enquiries are lost at rush hour.
- No list of regular customers exists.

## 5. The fix: an autonomous AI system
**Al Laila Order Desk** (use the name on the signboard).

1. A customer scans the QR or messages the restaurant's WhatsApp number.
2. The agent sends the menu, takes items, quantity, time and pickup or delivery, and reads the order back for a yes.
3. The confirmed order goes to the counter phone in one fixed format; nothing is cooked from an unconfirmed chat.
4. Orders above a set value go to the owner with a suggested quote.
5. After pickup it asks for a rating. Low scores go privately to the owner; every customer gets the same Google review link.
6. Once a month it messages only customers who agreed to offers.

**Stays with staff:** cooking, packing check, delivery, refunds and party prices. **Needs:** priced menu, delivery rules, a WhatsApp number and Google profile access.

**7 days:** menu bot taking pickup orders, plus one consistent name and phone on Google. **30 days:** party quotes, feedback routing and the first opt-in broadcast.

## 6. Cost of building it
Assumed monthly volume, not measured: 1,200 bot replies, 200 confirmations (utility), 500 broadcasts (marketing), 1,200 AI calls.

| Item | Working | Amount |
|---|---|---|
| Build effort | Founder's time, estimate | 30-40 hours + 2 a month support |
| One-off cash | SIM ₹300, QR standee ₹500 (allowances) | ₹800 |
| WhatsApp, monthly | (200 replies above 1,000 free + 200 utility) x ₹0.115 + 500 x ₹0.8631, + GST | ₹564 |
| AI model, monthly | 1,200 calls, 4,000 in + 300 out tokens; 80% Claude Haiku 5.5, 20% Sonnet 5.6; ₹92.4/USD, + GST | ₹345 |
| Hosting, monthly | $4 DigitalOcean server + GST | ₹436 |
| **Running cost, monthly** | | **₹1,345** |
| **12-month total cash cost** | | **₹16,941** |
| Price to the client | Restaurant Direct: WhatsApp order bot + Google profile clean-up + monthly offer broadcast, 1 year | ₹30,000 |
| **Cash margin over 12 months** | Before founder time and income tax | **₹13,059** |
| Stress case | Every AI call on Sonnet 5.6 | cost ₹30,066, margin -₹66 |

The price covers the base case but **not** the stress case. Test Malayalam quality on the small model before signing, or quote more. The base case pays only about ₹221 per hour of founder time, so ₹41,000 would be a healthier price (it pays about ₹400 an hour). The price is treated as excluding any GST the founder must charge. Bill WhatsApp in INR; Meta's deadline is 31 December 2026.

## 7. How it helps and grows the business
Read-back confirmation attacks the wrong-order complaint, direct orders avoid app commission, and party enquiries get an answer during the rush.

Conservative case, all assumptions: 6 extra party or bulk orders a month x ₹2,000 x 12 = ₹1,44,000 in sales. At an assumed 30% contribution margin (food business assumption) that is ₹43,200 a year. Payback is about 8.3 months against ₹30,000. Break-even inside the year needs about 5 extra party or bulk orders a month.

**Measure in month 1:** direct WhatsApp orders, party enquiries answered, wrong-order complaints, and the Google rating.

## 8. How to pitch it
> Chetta, rush time-il varunna party orders-um parcel orders-um WhatsApp-il thanne edukkaam, app commission illaathe. Order customer confirm cheytha shesham maathram kitchen-il varum, appo thettu kurayum.

**First question:** "Ippo Zomato vazhi varunna order-um phone vazhi varunna order-um ethra veetham aanu?" (How do app and phone orders split today?)

**Likely objection:** "Zomato undallo." Answer: keep Zomato for new customers. This is for people who already know you, so repeat and party orders come direct.

## Sources
- https://wanderlog.com/place/details/1164450 : name, address, phone, hours, rating, dishes, ₹116 biriyani, complaints
- https://www.openstreetmap.org/node/7044636297 : Al-Hassan name, second phone, 12:00-23:00 hours (edited December 2023)
- https://wanderlog.com/place/details/1236798 : Bab Arabia rating, hours, praise and complaints
- https://www.openstreetmap.org : names and distances of nearby restaurants
- https://www.outlookbusiness.com/corporate/zomato-tweaks-delivery-fee-model-for-restaurants-to-boost-order-level-profitability : app commission around 16-30% (search result, page not opened)
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md : Meta's rules: per delivered message, 1,000 free service messages per number per month from 1 October 2026, INR billing deadline
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : India rates (service, utility ₹0.115; marketing ₹0.8631; GST extra)
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Haiku 5.5 ($0.10 in / $0.50 out per million tokens) and Sonnet 5.6 ($2 / $10)
- https://www.digitalocean.com/pricing/droplets : $4 a month server
- https://theprint.in/economy/rupee-falls-2-paise-to-close-at-92-40-against-us-dollar/3132935/ : ₹92.40 per USD, December 2026 (search result, page not opened)
