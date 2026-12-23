# Hotel Pankaj
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D033, right side of the road |
| Category | Hotel / lodge |
| Where | 110 MG Road, opposite the Secretariat, Statue, 695001 |
| Phone | +91 471 2464645 / 2464815 |
| Website | pankajhotel.com no longer works as a hotel site (redirects to /lander) |
| Open 25 Dec | UNCERTAIN: Wanderlog marks the hotel "Temporarily Closed". Call before visiting |
| Owner on site | unknown |
| Priority | 5/5 |
| Confidence | facilities good; current trading status not confirmed |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Hotel%20Pankaj%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.4958271,76.9479098) |

## 1. The business
> **Call first: +91 471 2464645.** Wanderlog marks this hotel "Temporarily Closed", with no date or reason. A booking site still showed prices for 24 December 2026, but such pages can lag. No news report of a closure was found.

A 3-star hotel opposite the Secretariat.

- **Rooms:** 50, centrally air-conditioned.
- **Food and drink:** 3 restaurants and a beer and wine parlour.
- **Events:** Kerala Tourism lists two halls for 150 and 40 guests and a boardroom. Cvent gives 150, 80 and 8.
- **Prices found:** from ₹2,412 on one booking site; ₹3,764 (listed ₹4,601) on Adani One. Undated or changeable.
- **Rating:** 3.7 from 1,126 Google reviews, as shown on Wanderlog.
- **How guests book:** travel sites, phone and walk-in.
- **Owner or registered company:** not found.

## 2. Its market
Customers are likely to be people with work at the Secretariat, business travellers, tourists and small functions (hypothesis). Weekday demand should follow government business; events should follow the wedding season.

Nearby competition, from OpenStreetMap:
- **Chirag Inn**, about 50 m, and **Apex Residency Inn**, about 100 m: smaller alternatives for a simple stay.
- **Hotel Residency Tower**, about 240 m, and **Mayura Rajadhani**, about 330 m: closer rivals for rooms and functions.
- **Hilton Garden Inn**, about 480 m: stronger brand and rooms, likely at a higher price.

Pankaj's advantages are its address, rooftop view and halls. Its weakness is room upkeep.

## 3. Finances
No public figures were found.

**ESTIMATE, monthly room revenue, only if trading normally:**
- Low: 50 rooms x 40% full x ₹2,400 x 30 nights = ₹14.4 lakh
- High: 50 rooms x 60% full x ₹3,764 x 30 nights = ₹33.9 lakh

Occupancy is a guess; the rates are the listed prices. Food, bar and halls are excluded. One question replaces it: "Ippol oru divasam ethra room pokunnundu, maasam ethra function?"

Main costs are likely staff, power for central AC, maintenance, food and travel-site commission. Margin probably leaks through commission and empty hall days (hypothesis).

## 4. Current bottlenecks
**Observed**
- pankajhotel.com, still the address on the map listing, redirects to a "/lander" page with no hotel content. Checked 24 December 2026.
- Wanderlog's review summary cites stained linen, bathroom smell and road noise, alongside praise for location, staff and the rooftop.
- 143 of 1,126 ratings (about 13%) are 1 or 2 stars.
- The "Temporarily Closed" label, if wrong, is itself turning guests away.

**Hypothesis**
- Hall enquiries arrive by phone and are not logged or followed up.
- Room complaints reach the manager only after a bad review.

## 5. The fix: an autonomous AI system
**Name: Pankaj Front Desk Assistant**

1. A guest or event planner writes through the new website or WhatsApp.
2. For rooms, the assistant shares the approved tariff and availability and takes the request.
3. For halls, it collects date, guest count, menu type and budget, then alerts the banquet manager.
4. It follows up unanswered hall quotes on days 2 and 5.
5. During a stay it asks if everything is fine. A cleanliness or noise complaint alerts the duty manager at once and is repeated until closed.

**Stays with staff:** final hall price, refunds, room changes, alcohol service, housekeeping itself.
**Needs:** tariff, hall calendar, photos, a WhatsApp number, domain access or a new domain.
**First 7 days:** one-page website with hall enquiry form and WhatsApp button; corrected listings.
**By 30 days:** room and hall assistant, quote follow-up, complaint alerts, weekly report.

## 6. Cost of building it
| Item | Working | Amount |
|---|---|---|
| Build effort | founder's own time, not costed in cash | 70-90 hours |
| One-off cash: QR cards and local travel | assumption, get a quote | ₹1,000 |
| One-off cash: domain for one year | assumption, get a quote | ₹1,000 |
| AI replies, monthly | 800 replies x ₹1.49 | ₹1,188 |
| WhatsApp marketing messages, monthly | 300 x ₹0.8631 | ₹259 |
| WhatsApp utility messages, monthly | 200 x ₹0.115 | ₹23 |
| WhatsApp service replies, monthly | 1,000 sent, first 1,000 free, then ₹0.115 | ₹0 |
| Server, monthly | one small VPS at its renewal rate | ₹999 |
| GST at 18% on the monthly items | ₹2,469 x 18% | ₹444 |
| **Monthly running cost** | | **₹2,913** |
| **12-month running total, with one-off cash** | ₹2,913 x 12 + ₹2,000 | **₹36,961** |
| Price to the client | from the batch file | ₹90,000 |
| **Cash margin over 12 months** | before the founder's time and tax | **₹53,039** |

The volumes are assumptions. An AI reply is budgeted at 6,000 input and 400 output tokens on Claude Sonnet 5.6 ($2 / $10 per million tokens) at ₹92.82 per dollar. Two ways to lower the total: Claude Haiku 5.5 ($0.10 / $0.50) brings it to ₹20,979, if its Malayalam passes your own test; sharing one server across five clients brings it to ₹25,645.

The listed ₹90,000 covers running costs comfortably. Do not sign or collect payment until the hotel is confirmed as trading.

## 7. How it helps and grows the business
The gain comes from hall enquiries captured and rooms booked without commission. It applies only if the hotel is open.

- 1 extra small function every two months x ₹25,000 = ₹12,500 a month. At an assumed 40% margin, ₹5,000.
- 10 room nights a month moved to direct x ₹2,400 x 15% assumed commission = ₹3,600.
- Total: ₹8,600 a month, or ₹1,03,200 a year.
- **Payback at ₹90,000: about 10.5 months.**

Software will not fix linen or bathrooms. If upkeep is unchanged, expect less.

**Measure in month 1:** hall enquiries logged, quotes followed up, direct room requests, complaints closed the same day.

## 8. How to pitch it
> "Sir, Secretariat-inte munnil ithrayum nalla location-um hall-um undu. Pakshe pazhaya website link ippol hotel page-ilekku pokunnilla. Hall enquiry-um room enquiry-um neritt ningalkku kittaan puthiya site-um WhatsApp assistant-um vekkaam."

**Ask first:** "Hotel ippol full aayi pravarthikkunnundo, atho renovation nadakkunnundo?"

**Likely objection:** "Guests come through travel sites anyway."
**Answer:** "Room-inu sheri. Pakshe hall booking neritt aanu varunnathu; athu thudangaan oru form polum ippol illa."

If it is closed for renovation, offer the website and hall enquiry list as a reopening package.

## Sources
- https://wanderlog.com/place/details/1743397 : "Temporarily Closed" label, 3.7 from 1,126 with star breakdown, review themes, address
- https://www.keralatourism.org/hotels/hotel-pankaj/2439 : rooms, restaurants, halls, phones (supplied by the hotel)
- http://www.pankajhotel.com/ : redirect to /lander, checked 24 December 2026
- https://pankaj.allkeralahotels.net/en/ : from ₹2,412, 3-star, 50 rooms
- https://adanione.com/india-hotels/hotel-pankaj-palayam-thiruvananthapuram-795068 : ₹3,764 and ₹4,601
- https://cvent.com/venues/thiruvananthapuram/hotel/hotel-pankaj/venue-68ae3e91-d723-43f1-b777-e1a6be81221f : hall names and capacities
- https://www.guesty.com/blog/how-much-does-booking-com-charge-hosts/ : typical 15% travel-site commission, read in search results
- https://www.openstreetmap.org/node/309629939, https://www.openstreetmap.org/node/8304969186, https://www.openstreetmap.org/node/14191294901, https://www.openstreetmap.org/node/14476980451, https://www.openstreetmap.org/way/799824570, https://www.openstreetmap.org/way/451550777 : hotel and competitors
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : WhatsApp per-message charging, 1,000 free service messages per number per month. The INR rate card linked there (effective 1 October 2026) gives India marketing ₹0.8631, utility ₹0.115, service ₹0.115
- https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026 : second source for the same India rates, and 18% GST on top
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 and Haiku 5.5 token prices
- https://www.hostinger.com/in/vps-hosting : KVM 1 server, ₹599 a month if 24 months are prepaid (₹14,376), renewing at ₹999
- https://open.er-api.com/v6/latest/USD : ₹92.82 per US dollar, 23 December 2026
