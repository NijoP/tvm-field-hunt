# SR Cashews
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D085, right side of the road |
| Category | Grocery / food retail |
| Where | Manorama Road, Aristo Junction, Thiruvananthapuram |
| Phone | not found |
| Website | none found |
| Open 25 Dec | likely; not confirmed |
| Owner on site | likely (hypothesis; small shop) |
| Priority | 4/5 |
| Confidence | low; only a map entry proves the shop exists (added July 2026) |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=SR%20Cashews%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.488552,76.9536759) |

## 1. The business
The only public record found is an OpenStreetMap entry added in July 2026 that names SR Cashews and tags it as a nut shop. It is therefore a cashew or dry-fruit retailer, not a general grocery.

- **Products, prices, hours, phone, rating, owner:** not found.
- **Branches:** not found. SR Export in Kollam appears in cashew trade listings, but nothing connects it to this shop, so do not mention it as related.
- **How customers reach it:** presumably walk-in (hypothesis).
- **Registered company:** not found.

Spend the first two minutes looking: grades on display, pack sizes, price tags, gift boxes, and whether a UPI or WhatsApp number is on the board.

## 2. Its market
Aristo Junction is close to Thampanoor's railway and bus stations, so travellers buying something to carry home are the likely trade, along with lodge guests and local households (hypothesis). Kerala Tourism lists cashews among things to buy in the state and tells visitors that price varies with quality and brand, so they should compare.

Distances are straight-line from OpenStreetMap:
- **Krishna Bakery**, about 215 m: catches quick snack purchases.
- **Kailasam Chips** (about 640 m) and **Lachus Chips** (about 650 m): compete for the "take home from Kerala" spend.
- **Maha Chips, East Fort**, about 915 m: 4.3 from 5,907 Google reviews, the strongest known souvenir-snack name.
- **Kollam Kashuvandi**, about 1 km: another nut shop and the most direct rival on the map.

Seasonality (local knowledge, not sourced): Christmas-New Year gifting, Onam hampers, weddings and the Sabarimala travel months.

## 3. Finances
No public figures were found. **ESTIMATE only:** 25-60 bills a day x ₹300-500 x 340 days = ₹25.5 lakh to ₹1.02 crore a year. Every input is an assumption.

Main costs: cashew stock, which dominates, then rent and packing. Retail margin on a commodity nut is thin, so the calculation below assumes 15%. Margin leaks through broken pieces, stale stock and price swings between buying and selling.

**Question that replaces this:** "Oru divasam ethra kilo pokum, gift pack ethra?" 

## 4. Current bottlenecks
**Observed**
- No phone, website, rating or listing could be found under this name. A traveller searching for cashews near the station would not find it in the sources checked.

**Hypothesis**
- No repeat channel exists once a traveller leaves the city.
- Office and wedding gift orders depend on personal contacts.
- Festival demand is guessed rather than pre-ordered.

## 5. The fix: an autonomous AI system
**SR Gift Pack Desk.**

1. A traveller or office scans a QR at the shop, a partner lodge or on a pack, or finds the Google profile.
2. The agent shows today's grades, pack sizes and prices from a sheet the owner edits.
3. It takes a pickup order timed to a train, or a courier order with address and PIN code.
4. It sends a payment link and confirms only when paid.
5. Office orders above a set quantity go to the owner with a draft quote.
6. Before Onam and Christmas it asks past buyers who opted in whether they want to reorder.

**Stays with staff:** buying, grading, packing, courier handover and bulk price. **Needs:** price sheet, stock level, food licence details for the page, a WhatsApp number and a payment account.

**7 days:** Google profile, QR and pickup orders. **30 days:** courier page, office quotes and reorder messages.

## 6. Cost of building it
Assumed monthly volume, not measured: 600 bot replies, 100 confirmations (utility), 300 broadcasts (marketing), 600 AI calls.

| Item | Working | Amount |
|---|---|---|
| Build effort | Founder's time, estimate | 25-35 hours + 2 a month support |
| One-off cash | SIM ₹300, QR standee ₹500 (allowances); .in domain ₹616 + GST | ₹1,527 |
| WhatsApp, monthly | (0 replies above 1,000 free + 100 utility) x ₹0.115 + 300 x ₹0.8631, + GST | ₹319 |
| AI model, monthly | 600 calls, 4,000 in + 300 out tokens; 80% Claude Haiku 5.5, 20% Sonnet 5.6; ₹92.4/USD, + GST | ₹173 |
| Hosting, monthly | $4 DigitalOcean server + GST | ₹436 |
| **Running cost, monthly** | | **₹928** |
| **12-month total cash cost** | | **₹12,662** |
| Price to the client | Gift Pack Orders on WhatsApp + courier page, 12 months | ₹28,000 |
| **Cash margin over 12 months** | Before founder time and income tax | **₹15,338** |
| Stress case | Every AI call on Sonnet 5.6 | cost ₹19,225, margin ₹8,775 |

The price covers the running cost in both cases. The base case pays only about ₹284 per hour of founder time, so ₹34,000 would be a healthier price (it pays about ₹400 an hour). The price is treated as excluding any GST the founder must charge. Payment-link charges (Razorpay: 2% plus GST on the fee) fall on the shop. Bill WhatsApp in INR; Meta's deadline is 31 December 2026.

## 7. How it helps and grows the business
It makes the shop findable and gives a one-time traveller a way to order again.

Conservative case, all assumptions: 10 extra pre-orders a month x ₹500 x 12 = ₹60,000 in sales. At an assumed 15% contribution margin (thin commodity retail, assumption) that is ₹9,000 a year. **That does not recover the ₹28,000 price within 12 months** (payback about 37 months). Break-even inside the year needs about 32 extra pre-orders a month.

**Measure in month 1:** QR scans, pre-orders, courier orders, and office enquiries.

## 8. How to pitch it
> Train-inu munpu order cheythu ready pack eduthu pokaan yaathrakkaarkku saukaryam aakum; veettil ethiyaalum WhatsApp-il veendum order cheyyaam. Office gift order-um ningalude number-il nerittu varum.

**First question:** "Gift pack-um office order-um ippo undo, average ethra roopa?" (Do you sell gift packs or office orders now, and at what value?)

**Likely objection:** "Cheriya kada aanu, ithra venda." Answer: that may be right. If there are no gift or office orders to build on, sell only the Google profile and QR ordering at a smaller price, not the full ₹28,000 package.

## Sources
- https://www.openstreetmap.org/node/13985736133 : name, nut-shop tag, position, July 2026 entry; neighbour distances from the same map
- https://www.keralatourism.org/shopping-options/shop-cashew-nuts-kerala/20/ : cashews as a souvenir, price varies by quality and brand
- https://wanderlog.com/list/geoCategory/361518 : Maha Chips rating and address
- https://www.exportersindia.com/sr-export-kollam/ : SR Export, Kollam, no link established (search result, page not opened)
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md : Meta's rules: per delivered message, 1,000 free service messages per number per month from 1 October 2026, INR billing deadline
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : India rates (service, utility ₹0.115; marketing ₹0.8631; GST extra)
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Haiku 5.5 ($0.10 in / $0.50 out per million tokens) and Sonnet 5.6 ($2 / $10)
- https://www.digitalocean.com/pricing/droplets : $4 a month server
- https://theprint.in/economy/rupee-falls-2-paise-to-close-at-92-40-against-us-dollar/3132935/ : ₹92.40 per USD, December 2026 (search result, page not opened)
- https://www.ovhcloud.com/en-in/domains/tld/in/ : .in domain ₹616 a year before GST
- https://razorpay.com/pricing/ : payment link fee, 2% plus GST on the fee
