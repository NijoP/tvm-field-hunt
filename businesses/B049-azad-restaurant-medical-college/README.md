# Azad Restaurant (Medical College)
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | B049, right side of the road |
| Category | restaurant |
| Where | Medical College-Ulloor Road, near Sree Narayana Guru Mandir, Ulloor, 695011 |
| Phone | 97458 97454 (Wanderlog); District lists 0471 307 0605 |
| Website | Facebook page only: https://m.facebook.com/pages/Azad/200671273298067 |
| Open 25 Dec | likely; Friday hours listed 9:30-22:00, Christmas hours not confirmed |
| Owner on site | unlikely at this branch; the Azad group is run by a chairman and family managing directors |
| Priority | 4/5 |
| Confidence | partly verified; ownership of this branch by the group should be confirmed |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Azad%20Restaurant%20%28Medical%20College%29%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.5254454,76.9285466) |

## 1. The business
Family restaurant known for biriyani, with porotta, pathiri, appam and egg roast, seafood and Chinese dishes. It has AC and non-AC dining.

- **Price point:** ₹500 for two on District.
- **Ratings:** Google 4.1 from 3,630 reviews; District 3.5 from 81.
- **Heritage:** the Azad name began with an eatery at Vallakadavu in 1940, founded by Meeran Pillai Pareed Kunju (M.P. Azad).
- **Group today:** a May 2026 company release names Abdul Nazar Azad as chairman, Nazeera Nazar as managing director, and Mahin, Wazim and Ozman Azad as managing directors heading its verticals. The newer brand 1940 India by Azad has outlets at Vazhuthacaud and Lulu Mall; Bread Factory and Azad Bakery are sister businesses.
- **How customers reach it:** walk-in and phone. No own ordering page was found.
- **Registered company:** the release says "Azad Corporate House"; no matching filing was found.

## 2. Its market
The Medical College campus, its hospitals, students, staff and bystanders are the likely core trade (hypothesis from location). Distances are straight-line from OpenStreetMap.

- **Indian Coffee House**, about 210 m, and **Malabar Restaurant**, about 220 m: everyday meals close to the same footfall.
- **Mandi Manzil**, about 500 m: competes for group rice-and-meat meals.
- **Paragon**, about 760 m: ₹1,200 for two on District, so much dearer, with 4.3 for food from 435 ratings. Some diners call its biriyani inconsistent too.

Azad's edge is price and an 85-year name. Seasonality (local knowledge, not sourced): hospital shifts all year, college events, Ramadan evenings (expected from early February 2027) and Onam.

## 3. Finances
No public figures were found for this branch or the group. **ESTIMATE only:** 200-400 covers a day x ₹250 a head (District's ₹500 for two) x 355 days = ₹1.77 crore to ₹3.55 crore a year. The cover count is an assumption.

Main costs: meat and rice, a large kitchen and service team, rent and gas. Biriyani is cooked in large batches, so margin leaks when demand is misjudged: leftovers on slow days, sell-outs on busy ones.

**Question that replaces this:** "Oru divasam ethra biriyani pokum?" 

## 4. Current bottlenecks
**Observed**
- Roadside parking is the main complaint on its listing.
- A District reviewer says other Azad branches are good and advises avoiding Ulloor, citing service.
- Biriyani reviews are split between high praise and "overcooked rice".
- District's menu was last updated four years ago and carries a different phone number.
- A directory lists www.azad.in as the group site, but that address now opens Azad Engineering, an unrelated company.

**Hypothesis**
- Department and hostel bulk orders arrive by phone with no written record.
- Batch size is decided by habit, not by pre-orders.

## 5. The fix: an autonomous AI system
**Azad Biriyani Pre-order Desk.**

1. A customer scans a QR or messages the branch and picks parcel or bulk.
2. The agent takes quantity, time, name and contact, and reads the order back.
3. Bulk orders above a set limit get a manager-approved price and a payment link for the advance.
4. At fixed cut-off times the kitchen receives one total, so batches match confirmed demand.
5. The customer gets a "ready" message and collects without hunting for parking.
6. Diners can scan a table QR; poor service scores reach the manager within minutes, and all diners get the same Google link.

**Stays with staff:** cooking, packing, prices and complaint calls. **Needs:** menu, bulk rates, cut-off times, WhatsApp number and group approval.

**7 days:** parcel pre-order with a pickup alert. **30 days:** bulk quotes, advances, kitchen totals and feedback alerts.

## 6. Cost of building it
Assumed monthly volume, not measured: 1,800 bot replies, 300 confirmations (utility), 600 broadcasts (marketing), 1,800 AI calls.

| Item | Working | Amount |
|---|---|---|
| Build effort | Founder's time, estimate | 40-50 hours + 2 a month support |
| One-off cash | SIM ₹300, QR standee ₹500 (allowances) | ₹800 |
| WhatsApp, monthly | (800 replies above 1,000 free + 300 utility) x ₹0.115 + 600 x ₹0.8631, + GST | ₹760 |
| AI model, monthly | 1,800 calls, 4,000 in + 300 out tokens; 80% Claude Haiku 5.5, 20% Sonnet 5.6; ₹92.4/USD, + GST | ₹518 |
| Hosting, monthly | $4 DigitalOcean server + GST | ₹436 |
| **Running cost, monthly** | | **₹1,715** |
| **12-month total cash cost** | | **₹21,375** |
| Price to the client | Biriyani Pre-order Pack: WhatsApp bulk/parcel orders, QR feedback, 1 year | ₹45,000 |
| **Cash margin over 12 months** | Before founder time and income tax | **₹23,625** |
| Stress case | Every AI call on Sonnet 5.6 | cost ₹41,064, margin ₹3,936 |

The price covers the running cost in the base case, but if every reply needs the larger model almost nothing is left. Keep the small model as default and cap broadcasts. The price is treated as excluding any GST the founder must charge. Payment-link charges (Razorpay: 2% plus GST on the fee) fall on the restaurant. Bill WhatsApp in INR; Meta's deadline is 31 December 2026.

## 7. How it helps and grows the business
Pickup by appointment works around parking, and confirmed counts reduce wasted batches.

Conservative case, all assumptions: 6 extra bulk orders a month x ₹3,000 x 12 = ₹2,16,000 in sales. At an assumed 30% contribution margin (food business assumption) that is ₹64,800 a year. Payback is about 8.3 months against ₹45,000. Break-even inside the year needs about 5 extra bulk orders a month.

**Measure in month 1:** pre-orders per day, bulk enquiries converted, leftover portions, and service scores.

## 8. How to pitch it
> Parking illaathathu kondu pokunna customer-ude order nashtappedaruthu; WhatsApp-il pre-order cheythu vannaal udane eduthu pokaam. Hospital-um college-um tharunna bulk biriyani order ellam oru sthalathu record aakum, kitchen-inu nerathe count kittum.

**First question:** "Bulk order-inte rate-um package-um theerumaanikkunnathu ivide aano, atho Azad office-il aano?" (Who decides: this branch or head office?)

**Likely objection:** "Owner ivide illa." Answer: understood. May we show the branch manager a two-minute demo and get the right contact at the group office? One branch can be the trial.

## Sources
- https://wanderlog.com/place/details/1138097 : address, phone, hours, rating, dishes, parking complaint
- https://www.district.in/dining/trivandrum/azad-restaurant-ulloor : ₹500 for two, second phone, 3.5 rating, old menu, branch criticism
- https://www.theweek.in/magazine/theweek/leisure/2025/04/05/azad-hotels-history-is-as-layered-as-its-famed-biryani.html : 1940 origin, founder, batch cooking, family management
- https://www.thebetterindia.com/163170/kerala-best-biriyani-azad-news/ : Bread Factory and Azad Bakery
- https://www.tribuneindia.com/news/business/1940-india-by-azad-indias-first-slow-food-fast-service-ethnic-restaurant-brand-opens-second-outlet-at-lulu-mall-thiruvananthapuram/ : company release naming directors and new outlets
- https://azad.in/ : now Azad Engineering
- https://www.district.in/dining/trivandrum/paragon-restaurant-kesavadasapuram : Paragon price and rating (search result, page not opened)
- https://www.openstreetmap.org/node/4710027277 : location; neighbour distances from the same map
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md : Meta's rules: per delivered message, 1,000 free service messages per number per month from 1 October 2026, INR billing deadline
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : India rates (service, utility ₹0.115; marketing ₹0.8631; GST extra)
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Haiku 5.5 ($0.10 in / $0.50 out per million tokens) and Sonnet 5.6 ($2 / $10)
- https://www.digitalocean.com/pricing/droplets : $4 a month server
- https://theprint.in/economy/rupee-falls-2-paise-to-close-at-92-40-against-us-dollar/3132935/ : ₹92.40 per USD, December 2026 (search result, page not opened)
- https://razorpay.com/pricing/ : payment link fee, 2% plus GST on the fee
