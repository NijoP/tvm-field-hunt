# Femina's He & She Beauty Saloon and Spa
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | B024, left side of the road |
| Category | salon |
| Where | Near Mandhi Manzil, Ulloor (Kesavadasapuram - Venjaramoodu Road), 695011 |
| Phone | +91 89072 88617 (own website). WhatsApp button uses +91 96339 28599 |
| Website | https://feminas.in |
| Open 25 Dec | likely (listed hours cover all 7 days), not confirmed |
| Owner on site | likely |
| Priority | 4/5 |
| Confidence | good on identity and contact; revenue is an estimate |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Femina%27s%20He%20%26%20She%20Beauty%20Saloon%20and%20Spa%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.529543499999999,76.9299732) |

## 1. The business
**Name to use: Feminas Family Makeover Studio.** Wanderlog's page for that studio describes it under the older "He & She" name, and both names share the phone number 89072 88617. Check the signboard.

- **Sells:** bridal makeup, facials, hair, spa, manicure and pedicure, mehendi.
- **Prices found:** WeddingBazaar lists bridal makeup at ₹15,000 and guest makeup at ₹5,000. Everyday service prices: not found.
- **Scale:** its site claims 30+ years and 50,000+ clients (its own claim). Wanderlog says established in 1990.
- **Hours:** 10 AM to 8 PM on its site; Wanderlog shows slightly longer hours, all 7 days.
- **Booking today:** phone, WhatsApp and a "Book Now" page.
- **Branches and registered company:** not found.

The first-pass note that it had no website or listing was wrong. Do not tell the owner that Google cannot find them.

## 2. Its market
Customers are likely to be Ulloor and Medical College residents, hospital staff, students and wedding families (hypothesis). Demand should peak in the wedding season, Onam, Christmas and New Year.

Nearby competition:
- **Meduza Hair Salon**, about 970 m away on OpenStreetMap: hair-focused, with less visible bridal work.
- **Square One Beauty Parlour**, Kesavadasapuram, in the same directory: no reviews or prices found.
- **Lakme Salon, PMG Road**, further away: national brand trust.

Feminas is stronger on bridal range and years in business. It is weaker on consistency of reviews.

## 3. Finances
No public figures were found.

**ESTIMATE, monthly sales:**
- Everyday services: 10-20 clients a day x ₹600 x 30 days = ₹1,80,000 to ₹3,60,000
- Bridal: 2-5 bookings a month x ₹15,000 = ₹30,000 to ₹75,000
- Total: about ₹2.1 lakh to ₹4.35 lakh a month

Client counts and the ₹600 bill are guesses. One question replaces them: "Oru divasam ethra clients varum, average bill ethra?"

Main costs are likely staff, rent, products and electricity. Margin probably leaks through empty weekday chairs, no-shows and discounting; the site advertises a flat 50% off bridal packages.

## 4. Current bottlenecks
**Observed**
- Wanderlog shows 4.3, while the salon's site claims a 4.9 Google rating. A customer who checks will see the gap.
- Two detailed negative reviews concern microblading results that differed from what the client expected.
- The site calls the studio both "women-exclusive" and "unisex", which is confusing for families and men.
- On 24 December 2026 the home page loaded but its services, offers and contact pages returned a server error in our check. Retry on your phone before mentioning it.

**Hypothesis**
- Nobody reminds clients when their next facial or hair colour is due.
- WhatsApp enquiries wait while staff are with clients.

## 5. The fix: an autonomous AI system
**Name: Feminas Rebook Assistant**

1. A client messages on WhatsApp or scans the counter QR code.
2. The assistant answers from the approved price list, offers free slots and books one.
3. It sends a reminder the day before and lets the client reschedule.
4. After the visit it asks for feedback. Unhappy replies go straight to the owner.
5. It suggests the next visit at the right gap, for example 30 days after a facial.
6. For bridal enquiries it collects date, venue and budget, then hands over to the owner.

**Stays with staff:** skin advice, microblading consent, bridal quotes, refunds. Every client gets the same public review link, whatever their feedback.
**Needs:** service list with prices and durations, staff timings, the WhatsApp number.
**First 7 days:** WhatsApp booking with day-before reminders for five services.
**By 30 days:** all services, rebooking reminders, bridal enquiry list, corrected website wording.

## 6. Cost of building it
| Item | Working | Amount |
|---|---|---|
| Build effort | founder's own time, not costed in cash | 35-45 hours |
| One-off cash: QR cards and local travel | assumption, get a quote | ₹1,000 |
| AI replies, monthly | 500 replies x ₹1.49 | ₹743 |
| WhatsApp marketing messages, monthly | 400 x ₹0.8631 | ₹345 |
| WhatsApp utility messages, monthly | 300 x ₹0.115 | ₹34 |
| WhatsApp service replies, monthly | 800 sent, first 1,000 free, then ₹0.115 | ₹0 |
| Server, monthly | one small VPS at its renewal rate | ₹999 |
| GST at 18% on the monthly items | ₹2,121 x 18% | ₹382 |
| **Monthly running cost** | | **₹2,503** |
| **12-month running total, with one-off cash** | ₹2,503 x 12 + ₹1,000 | **₹31,038** |
| Price to the client | from the batch file | ₹35,000 |
| **Cash margin over 12 months** | before the founder's time and tax | **₹3,962** |

The volumes are assumptions. An AI reply is budgeted at 6,000 input and 400 output tokens on Claude Sonnet 5.6 ($2 / $10 per million tokens) at ₹92.82 per dollar. Two ways to lower the total: Claude Haiku 5.5 ($0.10 / $0.50) brings it to ₹21,049, if its Malayalam passes your own test; sharing one server across five clients brings it to ₹19,721.

The listed ₹35,000 covers running costs with a thin margin. Suggested price: ₹48,000, or ₹35,000 with a shared server.

## 7. How it helps and grows the business
The gain comes from existing clients returning sooner and fewer missed enquiries.

- Conservative case: 8 extra visits a month x ₹600 = ₹4,800 a month in sales.
- At an assumed 60% left after products and commission, that is ₹2,880 a month, or ₹34,560 a year.
- **Payback at ₹35,000: about 12 months.** At 12 extra visits a month it is about 8 months. One extra ₹15,000 bridal booking shortens it further.

**Measure in month 1:** bookings made on WhatsApp, reminders sent, returning clients, no-shows.

## 8. How to pitch it
> "Ma'am, facial kazhinju oru maasam aakumbol client-ne nammude system thanne WhatsApp-il ormippikkum, slot-um book cheyyum. Ningal client-nte koode irikkumbol varunna enquiry-um miss aavilla."

**Ask first:** "Oru pravashyam vanna client veendum varunnundo ennu ippo engane ariyum?"

**Likely objection:** "We already have a website and WhatsApp."
**Answer:** "Athu nallathaanu, athu maattanda. Reply-um reminder-um booking-um aalillaathe nadakkum, athaanu puthiyathu."

Do not open with the negative reviews.

## Sources
- https://feminas.in/ : current name, services, hours, phone, WhatsApp link, 50% bridal offer, 4.9 and 30+ years claims
- https://wanderlog.com/place/details/12333014/feminas-family-makeover-studio : older name on the same studio, 4.3 rating, hours, address, review themes, 1990
- https://www.zoompo.com/femina-s-he-she-beauty-saloon-spa-thiruvananthapuram-kerala/ : older name with the same phone; gives a different address (Gurukripa Tower, Akkulam Road); Square One listing
- https://www.weddingbazaar.com/bridal-makeup-artists/thiruvananthapuram/feminas-family-makeover-studio : ₹15,000 bridal, ₹5,000 guest makeup
- https://salons.lakmesalon.in/lakme-salon-pmg-road-thiruvananthapuram-beauty-parlour-pmg-road-thiruvananthapuram-349681/Home : Lakme Salon at PMG Road
- https://www.openstreetmap.org/node/14398211160, https://www.openstreetmap.org/node/13086399232 : salon location and Meduza Hair Salon
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : WhatsApp per-message charging, 1,000 free service messages per number per month. The INR rate card linked there (effective 1 October 2026) gives India marketing ₹0.8631, utility ₹0.115, service ₹0.115
- https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026 : second source for the same India rates, and 18% GST on top
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 and Haiku 5.5 token prices
- https://www.hostinger.com/in/vps-hosting : KVM 1 server, ₹599 a month if 24 months are prepaid (₹14,376), renewing at ₹999
- https://open.er-api.com/v6/latest/USD : ₹92.82 per US dollar, 23 December 2026
