# Southloom (Kuravankonam main showroom)
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | C085, left side of the road |
| Category | boutique |
| Where | Prasanthi, TC 4/1228, Kowdiar-Kuravankonam Main Road, 695003 |
| Phone | +91 81380 77377 |
| Website | https://southloom.com |
| Open 25 Dec | likely, not confirmed |
| Owner on site | unknown |
| Priority | 4/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Southloom%20%28Kuravankonam%20main%20showroom%29%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.523572,76.955371) |

## 1. The business
A Kerala handloom and ethnic wear brand, trading as **Southloom Handmade and Organics**.

- **Sells:** Kerala sarees, set mundu, mundu, silk sarees, men's and kids' wear, jewellery, and bulk or uniform orders.
- **Prices found:** set mundu from ₹1,035 to ₹10,450 in search snapshots of its product pages. A reviewer paid around ₹2,500 for handloom dhotis and saw powerloom at ₹700-800.
- **Scale:** it says it began online in 2017. The catalogue is large enough to fill six product sitemaps.
- **Branches:** this showroom, a larger one at Pulayanarkotta, and the "NEXT" western-wear outlet a few metres away.
- **Reputation:** 4.7 from 2,121 Google reviews, as shown on Wanderlog.
- **How customers buy:** showroom, website, and one WhatsApp number that also handles returns.
- **Hours:** sources conflict. The 9-to-5 hours in the first-pass notes belong to the Burger Kitchen map entry, not to Southloom.
- **Registered company:** not found. Online sources disagree on who founded it, so ask rather than use a name.

## 2. Its market
Customers include local families, wedding parties, tourists and online buyers across India and abroad. Demand peaks at Onam, Vishu, weddings, Christmas and Pongal; the site has collections for the last two.

Nearby competition:
- **Navomi Fashion Lounge**, next door on OpenStreetMap: general fashion.
- **Paisley Designer Boutique**, about 660 m away: custom design, which Southloom does less visibly.
- **Aham Designer Boutique**, Sasthamangalam, further away: 4.3 from 1,705 reviews, strong in bridal customisation.

Southloom leads on handloom range, review volume and live weaving. It is weaker on parking and billing speed.

## 3. Finances
No public figures were found.

**ESTIMATE, monthly sales at this showroom only:**
- Low: 30 bills a day x ₹1,500 x 30 days = ₹13.5 lakh
- High: 80 bills a day x ₹2,000 x 30 days = ₹48 lakh

Bill counts and values are guesses, and online sales are excluded. One question replaces them: "Showroom-ilum online-ilum koodi oru divasam ethra bill?"

Main costs are likely stock, staff, rent, advertising and courier. Domestic shipping is free on its basic option, so small online orders and returns are where margin probably leaks (hypothesis).

## 4. Current bottlenecks
**Observed**
- An Onam-season reviewer said waiting to pay took longer than choosing clothes, and suggested tokens.
- Two reviewers mentioned limited parking, one counting three car spaces.
- The returns policy sends defect photos to the same WhatsApp number used for sales, with a reply promised within 2 business days.

**Hypothesis**
- Wedding and uniform enquiries get buried among retail and returns messages.
- Bulk quotes are not followed up on fixed dates.

## 5. The fix: an autonomous AI system
**Name: Southloom Sales Desk**

1. A message arrives on WhatsApp.
2. The assistant sorts it: retail, wedding, bulk or uniform, overseas, order status, or return.
3. For retail it shares matching products from the live catalogue with price and stock.
4. For wedding and bulk it collects quantity, date, budget and sizes, and creates a lead for the sales team.
5. It follows up each quote on days 2, 5 and 10 until the customer answers yes or no.
6. For returns it collects the photo and order number, then passes the case to staff.

**Stays with staff:** bulk pricing, colour matching, refunds, custom weaving.
**Needs:** Shopify read access, bulk price rules, the WhatsApp number, one named person for bulk leads.
**First 7 days:** message sorting and a bulk/wedding lead list with alerts.
**By 30 days:** catalogue answers, quote follow-up, order status, festival broadcasts to opted-in customers.

## 6. Cost of building it
| Item | Working | Amount |
|---|---|---|
| Build effort | founder's own time, not costed in cash | 80-100 hours |
| One-off cash: QR cards and local travel | assumption, get a quote | ₹1,000 |
| AI replies, monthly | 2,000 replies x ₹1.49 | ₹2,970 |
| WhatsApp marketing messages, monthly | 2,000 x ₹0.8631 | ₹1,726 |
| WhatsApp utility messages, monthly | 500 x ₹0.115 | ₹58 |
| WhatsApp service replies, monthly | 3,000 sent, first 1,000 free, then ₹0.115 | ₹230 |
| Server, monthly | one small VPS at its renewal rate | ₹999 |
| GST at 18% on the monthly items | ₹5,983 x 18% | ₹1,077 |
| **Monthly running cost** | | **₹7,060** |
| **12-month running total, with one-off cash** | ₹7,060 x 12 + ₹1,000 | **₹85,718** |
| Price to the client | from the batch file | ₹75,000 |
| **Cash margin over 12 months** | before the founder's time and tax | **-₹10,718** |

The volumes are assumptions. An AI reply is budgeted at 6,000 input and 400 output tokens on Claude Sonnet 5.6 ($2 / $10 per million tokens) at ₹92.82 per dollar. Two ways to lower the total: Claude Haiku 5.5 ($0.10 / $0.50) brings it to ₹45,763, if its Malayalam passes your own test; sharing one server across five clients brings it to ₹74,402.

**The listed ₹75,000 does not cover running costs at this volume.** Suggested price: ₹1,20,000, or ₹75,000 for the build with WhatsApp and AI usage billed at cost. The Haiku figure above does fit within ₹75,000, so test it first.

## 7. How it helps and grows the business
The gain comes from bulk quotes that are chased and past buyers who hear about new collections.

- 1 extra bulk or wedding order a month x ₹15,000 = ₹15,000.
- 2,000 opted-in customers messaged monthly x 1% buying x ₹1,800 = ₹36,000.
- Total ₹51,000 a month in sales. At an assumed 25% margin, ₹12,750 a month, or ₹1,53,000 a year.
- **Payback: about 6 months at ₹75,000, or 9.4 months at ₹1,20,000.** The bulk order alone (₹3,750 a month) would not repay either price within the year.

**Measure in month 1:** bulk leads captured, quotes followed up, orders from each broadcast.

## 8. How to pitch it
> "Wedding, uniform, bulk enquiries WhatsApp-il retail message-inte idayil mungi pokaathe vere list aakki, quote koduthaal follow-up-um system cheyyum. Onam pole thirakkulla samayathum oru bulk order polum miss aavilla."

**Ask first:** "Kazhinja maasam ethra bulk quotation koduthu, athil ethra order aayi?"

**Likely objection:** "Our staff already handle WhatsApp well."
**Answer:** "Sathyam, reviews-ilum staff-ine nalla abhiprayam aanu. Avar customer-nte koode irikkatte; sorting-um follow-up-um system nokkum."

## Sources
- https://southloom.com/pages/contact-us : trading name, address, single call and WhatsApp number, both showrooms
- https://southloom.com : collections, bulk and uniform section
- https://southloom.com/blogs/news/southloom-a-must-visit-shopping-destination-in-kerala : online start in 2017
- https://southloom.com/blogs/news/your-trivandrum-itinerary-sightseeing-shopping-at-southloom : showrooms, live weaving, NEXT
- https://southloom.com/policies/refund-policy : returns by WhatsApp, 2-business-day reply
- https://southloom.com/policies/shipping-policy : free domestic option, international delivery
- https://southloom.com/sitemap.xml : six product sitemaps
- https://southloom.com/products/southloom-kerala-tissue-single-set-mundu-mundum-neriyathum-with-kasavu-border and https://southloom.com/products/southloom-handloom-full-kasavu-warp-and-weft-premium-set-mundu-plain-set-mundu-2-80-mtrs : prices, read in search snapshots
- https://wanderlog.com/list/geoCategory/1849232/best-boutiques-in-thiruvananthapuram-trivandrum : 4.7 from 2,121, billing and parking comments, Aham rating
- https://www.quickerala.com/trivandrum/trivandrum/southloom-com-showroom/451982 : 9 AM to 8 PM, Sunday closed; https://www.facebook.com/southloom/ shows daily 9:30 to 9:30 in search results
- https://www.openstreetmap.org/way/1208319728, https://www.openstreetmap.org/node/7466614393, https://www.openstreetmap.org/node/7467464893 : Burger Kitchen entry, Navomi, Paisley
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : WhatsApp per-message charging, 1,000 free service messages per number per month. The INR rate card linked there (effective 1 October 2026) gives India marketing ₹0.8631, utility ₹0.115, service ₹0.115
- https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026 : second source for the same India rates, and 18% GST on top
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 and Haiku 5.5 token prices
- https://www.hostinger.com/in/vps-hosting : KVM 1 server, ₹599 a month if 24 months are prepaid (₹14,376), renewing at ₹999
- https://open.er-api.com/v6/latest/USD : ₹92.82 per US dollar, 23 December 2026
