# Natesh Bakers & Restaurant, Kowdiar
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | C113, right side of the road |
| Category | bakery |
| Where | Kowdiar Avenue, near Kowdiar Junction and the Tennis Club, ground floor |
| Phone | not found for Kowdiar; a directory shows +91 94473 10028 for the Peroorkada shop |
| Website | none found |
| Open 25 Dec | likely, and probably very busy; not confirmed |
| Owner on site | not known; ask which outlet the owner sits at |
| Priority | 4/5 |
| Confidence | location verified on the map (October 2025); almost nothing else is published about this outlet |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Natesh%20Bakers%20%26%20Restaurant%2C%20Kowdiar%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.519751,76.96065) |

## 1. The business
Bakery and restaurant sharing a ground-floor site at Kowdiar. The map entries, checked in October 2025, show Indian food, outdoor seating, and payment by card, cash, UPI and Google Pay.

- **Products and prices at Kowdiar:** not found.
- **Rating and hours at Kowdiar:** not found.
- **Other outlet:** a directory shows Natesh Bakers at Peroorkada Junction, 3.9 from 191 reviews, 9:30-20:00 daily. That the two share an owner is likely from the name but not confirmed.
- **Reputation:** reviews at Peroorkada mention customers of several decades, wide variety, and a wish for the old yellow tutti-frutti cake to return.
- **How customers reach it:** walk-in, as far as public sources show.
- **Registered company:** not found.

## 2. Its market
Likely customers are Kowdiar households, walkers on the avenue, club visitors and nearby offices (hypothesis). Distances are straight-line from OpenStreetMap.

- **Bread Factory**, about 470 m: part of the Azad group, positioned as a boutique bakery for pastries and cheesecakes, so stronger on brand.
- **Sweet and Soft**, about 440 m, and **The Khunafa Girl**, about 340 m: a neighbourhood bakery and a dessert specialist.
- **Trivandrum Cake House, Rangoon Lane, Kowdiar:** 4.5 from 411 reviews in search results, praised for custom birthday cakes. It is the clearest rival for custom orders.

Natesh's edge is long familiarity and a sit-down restaurant beside the counter. Christmas is the peak: a 15 December 2026 report from Kollam says December cake sales run at more than double other festive periods, with customised cakes above ₹1,000.

## 3. Finances
No public figures were found. **ESTIMATE only:** 150-300 bills a day x ₹120-160 a bill x 350 days = ₹63.0 lakh to ₹1.68 crore a year for bakery and restaurant together. Both inputs are assumptions with no published price behind them.

Main costs: flour, butter, eggs, dry fruit, bakers' wages, rent and power. The same December 2026 report says raisin, ghee and egg costs have risen. Margin leaks through unsold short-life stock and remade cakes.

**Question that replaces this:** "Oru divasam ethra bill, athil cake order ethra?" 

## 4. Current bottlenecks
**Observed**
- Kowdiar has no website, phone number or menu that a search can find.
- One Peroorkada review mentions stale-tasting cake (other outlet, so handle gently).

**Hypothesis**
- Cake orders are written on paper, so dates, spellings and designs go wrong.
- The counter cannot take calls in the Christmas rush.
- Customers who bought a birthday cake last year are not contacted this year.

## 5. The fix: an autonomous AI system
**Natesh Cake Desk.**

1. A customer scans the counter QR or messages on WhatsApp.
2. The agent collects weight, flavour, egg or eggless, message spelling, photo, date and pickup time.
3. It gives the price from the shop's own list and sends a summary for a yes.
4. For custom cakes it sends a payment link; the order counts as confirmed once the advance arrives.
5. Every evening the baker gets the next day's production list.
6. The customer gets a pickup reminder, and a note before the same date next year if they agreed.

**Stays with staff:** baking, design judgement, unusual requests and refunds. **Needs:** price list by weight, daily capacity, lead times, a WhatsApp number and a payment account.

**7 days:** order capture and a daily list. **30 days:** advances, reminders, festival hampers and office snack orders.

## 6. Cost of building it
Assumed monthly volume, not measured: 1,200 bot replies, 300 confirmations (utility), 500 broadcasts (marketing), 1,200 AI calls.

| Item | Working | Amount |
|---|---|---|
| Build effort | Founder's time, estimate | 30-40 hours + 2 a month support |
| One-off cash | SIM ₹300, QR standee ₹500 (allowances) | ₹800 |
| WhatsApp, monthly | (200 replies above 1,000 free + 300 utility) x ₹0.115 + 500 x ₹0.8631, + GST | ₹577 |
| AI model, monthly | 1,200 calls, 4,000 in + 300 out tokens; 80% Claude Haiku 5.5, 20% Sonnet 5.6; ₹92.4/USD, + GST | ₹345 |
| Hosting, monthly | $4 DigitalOcean server + GST | ₹436 |
| **Running cost, monthly** | | **₹1,359** |
| **12-month total cash cost** | | **₹17,103** |
| Price to the client | Cake Order Annual: WhatsApp order bot + advance link + production sheet | ₹35,000 |
| **Cash margin over 12 months** | Before founder time and income tax | **₹17,897** |
| Stress case | Every AI call on Sonnet 5.6 | cost ₹30,229, margin ₹4,771 |

The price covers the running cost in the base case, but if every reply needs the larger model almost nothing is left. Keep the small model as default and cap broadcasts. The price is treated as excluding any GST the founder must charge. Payment-link charges (Razorpay: 2% plus GST on the fee) fall on the bakery. Bill WhatsApp in INR; Meta's deadline is 31 December 2026.

## 7. How it helps and grows the business
Written confirmation reduces remakes, advances cut no-shows, and next-year reminders create repeat orders.

Conservative case, all assumptions: 8 extra cake orders a month x ₹700 x 12 = ₹67,200 in sales. At an assumed 40% contribution margin (bakery assumption) that is ₹26,880 a year. **That does not recover the ₹35,000 price within 12 months** (payback about 16 months). Break-even inside the year needs about 11 extra cake orders a month.

**Measure in month 1:** cake orders captured, mistakes or remakes, advances collected, and calls the counter no longer takes.

## 8. How to pitch it
> Cake order-inte design, peru, date, advance ellam WhatsApp-il thanne ezhuthi confirm aakum, thettu kurayum. Kazhinja varsham birthday cake vaangiyavarkku ee varsham nerathe oru message pokum, order thirichu varum.

**First question:** "Oru maasam ethra custom cake order edukkunnundu, average ethra roopa?" (How many custom cakes a month, and at what average bill?)

**Likely objection:** "Ippo Christmas thirakkaanu, pinne varu." Answer: of course. Take only the owner's name and a time in the first week of January, and leave.

## Sources
- https://www.openstreetmap.org/node/13188737199 : restaurant, outdoor seating, payments (October 2025)
- https://www.openstreetmap.org/node/13188945054 : bakery, ground floor, checked 2 October 2025; neighbour distances from the same map
- https://www.thebetterindia.com/163170/kerala-best-biriyani-azad-news/ : Bread Factory as part of the Azad group
- https://www.keralakaumudi.com/local/kollam/local-news-1837042 : December 2026 cake demand, custom cake price, ingredient costs (Kollam)
- Natesh Bakers Peroorkada (phone, hours, rating, reviews) and Trivandrum Cake House on yappe.in : web-search result only; the directory bars AI agents, so its page was not opened
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md : Meta's rules: per delivered message, 1,000 free service messages per number per month from 1 October 2026, INR billing deadline
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : India rates (service, utility ₹0.115; marketing ₹0.8631; GST extra)
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Haiku 5.5 ($0.10 in / $0.50 out per million tokens) and Sonnet 5.6 ($2 / $10)
- https://www.digitalocean.com/pricing/droplets : $4 a month server
- https://theprint.in/economy/rupee-falls-2-paise-to-close-at-92-40-against-us-dollar/3132935/ : ₹92.40 per USD, December 2026 (search result, page not opened)
- https://razorpay.com/pricing/ : payment link fee, 2% plus GST on the fee
