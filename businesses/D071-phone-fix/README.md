# Phone Fix
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D071, left side of the road |
| Category | Mobile / phone repair |
| Where | Thampanoor, station road, Thiruvananthapuram |
| Phone | not found |
| Website | none found |
| Open 25 Dec | unknown |
| Owner on site | likely |
| Priority | 4/5 |
| Confidence | low: one map entry from July 2023. Confirm the shop still exists |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Phone%20Fix%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.4880593,76.9492068) |

## 1. The business
**Very little is public.** The only record found is an OpenStreetMap entry named "Phone Fix", tagged as a mobile phone shop and last edited on 13 July 2023. It gives no phone, hours or website.

- **Services, prices, reviews, owner, branches, registered company:** not found.
- **How customers reach it:** presumably walk-in (hypothesis).

A search also surfaced "V Phone Fix" in the East Fort area. Nothing links the two shops, so **do not quote V Phone Fix's reviews here**.

Before going in, check that the shop is there, read the signboard and note the services displayed.

## 2. Its market
The pin is in Thampanoor, near the central railway and bus stations. Likely customers are travellers with urgent charger, battery or screen problems, plus nearby shop and office staff (hypothesis). Travel periods and festival phone buying should lift demand.

Nearby competition:
- **Zeeq Mobiles**, about 270 m, and **Zeeq Cellphone Repairs**, about 350 m, on OpenStreetMap: two outlets with published hours, 10 AM to 8:30 PM.
- **The Phone Repairs**, Thakaraparambu (distance not measured): featured by ThreeBestRated, has a website and offers a warranty on all repairs.

These rivals are easier to find and trust online. Phone Fix's possible edge is being on the station side for quick jobs.

## 3. Finances
No public figures were found.

**ESTIMATE, monthly repair sales:**
- Low: 5 jobs a day x ₹800 x 26 days = ₹1,04,000
- High: 12 jobs a day x ₹1,500 x 26 days = ₹4,68,000

Job counts and values are guesses. For scale, a 2025 comparison put screen replacement on ₹25,000 phones at about ₹5,000 to ₹9,000, so a few screen jobs change the total a lot. One question replaces this: "Oru divasam ethra repair varum, average bill ethra?"

Main costs are likely spare parts, rent and technician pay. Margin probably leaks through wrong parts, warranty redo work and phones never collected (hypothesis).

## 4. Current bottlenecks
**Observed**
- No website, phone number, hours or review page was found under this name. Travellers comparing shops online will find the competitors above first. Check Google Maps on your phone before saying this.

**Hypothesis**
- Job details are kept on paper slips.
- "Is it ready?" calls interrupt the technician.
- Customers who ask a price and leave are not contacted again.
- Repaired phones sit uncollected, tying up money.

## 5. The fix: an autonomous AI system
**Name: Phone Fix Job Tracker**

1. Staff enter the phone model, fault and customer number at the counter, in under a minute.
2. The customer gets a WhatsApp job number and an estimate from the shop's own price list.
3. When the technician changes the status, the customer is told automatically.
4. The assistant answers "ready aayo?" at any hour from the job record.
5. It reminds customers on days 1, 3 and 7 to collect the phone.
6. It messages people who asked a price but did not leave the phone, once, if they agreed.

**Stays with staff:** diagnosis, final price, warranty decisions, handling customer data on phones.
**Needs:** price list for common repairs, a WhatsApp number, one phone or computer at the counter.
**First 7 days:** digital job card with "received" and "ready" messages.
**By 30 days:** price replies, pickup reminders, price-enquiry follow-up, Google profile.

## 6. Cost of building it
| Item | Working | Amount |
|---|---|---|
| Build effort | founder's own time, not costed in cash | 35-45 hours |
| One-off cash: QR cards and local travel | assumption, get a quote | ₹1,000 |
| AI replies, monthly | 400 replies x ₹1.49 | ₹594 |
| WhatsApp marketing messages, monthly | 150 x ₹0.8631 | ₹129 |
| WhatsApp utility messages, monthly | 600 x ₹0.115 | ₹69 |
| WhatsApp service replies, monthly | 800 sent, first 1,000 free, then ₹0.115 | ₹0 |
| Server, monthly | one small VPS at its renewal rate | ₹999 |
| GST at 18% on the monthly items | ₹1,792 x 18% | ₹322 |
| **Monthly running cost** | | **₹2,114** |
| **12-month running total, with one-off cash** | ₹2,114 x 12 + ₹1,000 | **₹26,368** |
| Price to the client | from the batch file | ₹30,000 |
| **Cash margin over 12 months** | before the founder's time and tax | **₹3,632** |

The volumes are assumptions. An AI reply is budgeted at 6,000 input and 400 output tokens on Claude Sonnet 5.6 ($2 / $10 per million tokens) at ₹92.82 per dollar. Two ways to lower the total: Claude Haiku 5.5 ($0.10 / $0.50) brings it to ₹18,377, if its Malayalam passes your own test; sharing one server across five clients brings it to ₹15,051.

The listed ₹30,000 covers running costs with a thin margin. Suggested price: ₹40,000, or ₹30,000 with a shared server.

## 7. How it helps and grows the business
The gain comes from quicker quotes, fewer interruptions and phones collected sooner.

- Conservative case: 6 extra jobs a month x ₹800 = ₹4,800 in sales, or ₹57,600 a year.
- At an assumed 50% left after parts, that is ₹2,400 a month, or ₹28,800 a year.
- **Payback at ₹30,000: about 12.5 months**, so this case just misses. It takes 7 extra jobs a month to repay within the year.

Time saved on calls is a real benefit but is not counted.

**Measure in month 1:** jobs logged, status calls per day before and after, quotes that became jobs.

## 8. How to pitch it
> "Chetta, 'phone ready aayo?' ennu chodichu varunna call-ukal kuraykkaam. Status maarumbol customer-inu WhatsApp thaniye pokum, ningalkku pani nirthaathe cheyyaam."

**Ask first:** "Oru divasam 'ready aayo' ennu chodichu ethra call varum?"

**Likely objection:** "This is a small shop, a notebook is enough."
**Answer:** "Notebook customer-ine vilikkilla. Oraazhcha free aayi job card try cheyyoo, pani kurayunnundo ennu nokkaam."

Offer the free week only if you are willing to bear its cost.

## Sources
- https://www.openstreetmap.org/node/11044461706 : the only record found for this shop, edited 13 July 2023
- https://www.openstreetmap.org/node/5271875388, https://www.openstreetmap.org/way/1196317212 : Zeeq outlets and hours
- https://threebestrated.in/cell-phone-repair-in-thiruvananthapuram-kl : The Phone Repairs, location, hours, warranty
- https://www.indiatvnews.com/web-stories/technology/screen-replacement-cost-of-popular-smartphone-brands-compared-2025-01-04-969502 : screen replacement price range
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : WhatsApp per-message charging, 1,000 free service messages per number per month. The INR rate card linked there (effective 1 October 2026) gives India marketing ₹0.8631, utility ₹0.115, service ₹0.115
- https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026 : second source for the same India rates, and 18% GST on top
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 and Haiku 5.5 token prices
- https://www.hostinger.com/in/vps-hosting : KVM 1 server, ₹599 a month if 24 months are prepaid (₹14,376), renewing at ₹999
- https://open.er-api.com/v6/latest/USD : ₹92.82 per US dollar, 23 December 2026
