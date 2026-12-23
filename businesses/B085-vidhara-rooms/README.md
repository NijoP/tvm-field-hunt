# Vidhara Rooms
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | B085, right side of the road |
| Category | lodging |
| Where | Vidhara Tower, Kumarapuram Junction, 695011 |
| Phone | 94473 43460 |
| Website | none found |
| Open 25 Dec | likely (listed as a 24-hour front desk) |
| Owner on site | likely |
| Priority | 5/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Vidhara%20Rooms%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.5138549,76.9272235) |

## 1. The business
A budget guest house renting rooms by the day and month near the Medical College.

- **Prices found:** EaseMyTrip shows rooms from ₹1,089; Bag2Bag shows from ₹799. Undated, so check the tariff board.
- **Facilities listed:** AC rooms, 24-hour front desk, some balconies, desk, paid airport shuttle.
- **Ratings:** Booking.com snapshots range from 5.9 to 7.8 out of 10 on different dates. Do not quote one number.
- **How guests book:** Booking.com and other travel sites, phone and walk-in. No own website was found.
- **Number of rooms, branches and registered company:** not found.

## 2. Its market
Customers are likely to be patients' families, medical visitors, exam candidates and short-stay workers (hypothesis). The hospital itself drives demand: Wikipedia reports 80,000 admissions a year and 90-95% bed occupancy, so need is spread over the year.

Nearby competition:
- **Rams Guest House**, Burma Road, Kumarapuram: about ₹867 a night in October 2025, so cheaper.
- **Hotel Paradise** (about 590 m) and **Raj Tourist Home** (about 640 m), on OpenStreetMap: no prices or reviews checked.

Vidhara's advantages are its junction location, 24-hour desk and monthly rooms. Parking is its weak point.

## 3. Finances
No public figures were found.

**ESTIMATE, monthly room revenue:**
- Low: 10 rooms x 50% full x ₹900 x 30 nights = ₹1,35,000
- High: 20 rooms x 70% full x ₹1,100 x 30 nights = ₹4,62,000

Room count and occupancy are guesses; the rates sit around the listed prices. One question replaces them: "Ethra room undu, innale ethra room pokiyirunnu?"

Main costs are likely rent or loan, electricity, cleaning, staff and commission. Industry guides put Booking.com commission at about 15%, roughly ₹150 on a ₹1,000 room. The owner's actual rate is in their contract.

## 4. Current bottlenecks
**Observed**
- A March 2024 guest booked through an app, arrived at night and was told there was no room because no advance had been paid, although the app said pay at the property.
- A June 2024 guest found the fare on arrival differed from the booking.
- A Bag2Bag guest reported no parking except the public road, and mosquitoes in non-AC rooms.
- Another guest praised the manager and the location near the Medical College.

**Hypothesis**
- Availability is kept in a notebook or in someone's head, so app bookings and walk-ins collide.
- Night calls from families at the hospital go unanswered.

## 5. The fix: an autonomous AI system
**Name: Vidhara Room Desk**

1. A guest messages on WhatsApp at any hour, or an app booking arrives by email.
2. The assistant checks the shared room calendar and replies with the available room and the exact fare.
3. It sends a UPI payment link for a small advance and confirms only after payment is received.
4. It sends the map link, check-in time and honest parking advice.
5. It messages app guests before arrival to reconfirm, which targets the "no room" problem.
6. It keeps a waiting list for monthly rooms.

**Stays with staff:** ID checks, cash, refunds, special rates, any overbooking.
**Needs:** room list and tariff, the booking email inbox, a UPI or payment gateway account, staff marking walk-ins on the calendar.
**First 7 days:** WhatsApp replies with fare, photos and location, plus the shared calendar.
**By 30 days:** advance payments, app-booking reconfirmation, one-page website, monthly-room list.

## 6. Cost of building it
| Item | Working | Amount |
|---|---|---|
| Build effort | founder's own time, not costed in cash | 45-55 hours |
| One-off cash: QR cards and local travel | assumption, get a quote | ₹1,000 |
| One-off cash: domain for one year | assumption, get a quote | ₹1,000 |
| AI replies, monthly | 600 replies x ₹1.49 | ₹891 |
| WhatsApp marketing messages, monthly | 100 x ₹0.8631 | ₹86 |
| WhatsApp utility messages, monthly | 200 x ₹0.115 | ₹23 |
| WhatsApp service replies, monthly | 900 sent, first 1,000 free, then ₹0.115 | ₹0 |
| Server, monthly | one small VPS at its renewal rate | ₹999 |
| GST at 18% on the monthly items | ₹1,999 x 18% | ₹360 |
| **Monthly running cost** | | **₹2,359** |
| **12-month running total, with one-off cash** | ₹2,359 x 12 + ₹2,000 | **₹30,311** |
| Price to the client | from the batch file | ₹40,000 |
| **Cash margin over 12 months** | before the founder's time and tax | **₹9,689** |

The volumes are assumptions. An AI reply is budgeted at 6,000 input and 400 output tokens on Claude Sonnet 5.6 ($2 / $10 per million tokens) at ₹92.82 per dollar. Two ways to lower the total: Claude Haiku 5.5 ($0.10 / $0.50) brings it to ₹18,325, if its Malayalam passes your own test; sharing one server across five clients brings it to ₹18,995.

The listed ₹40,000 covers running costs, with a modest margin.

## 7. How it helps and grows the business
The gain comes from night enquiries answered, fewer failed arrivals and repeat guests booking directly.

- Conservative case: 6 extra room nights a month x ₹1,000 = ₹6,000. At an assumed 80% left after cleaning and power, ₹4,800.
- 10 nights a month moved from apps to direct x ₹150 commission = ₹1,500.
- Total: about ₹6,300 a month, or ₹75,600 a year.
- **Payback at ₹40,000: about 6.3 months.**

**Measure in month 1:** direct bookings, night enquiries answered, and guests turned away after booking.

## 8. How to pitch it
> "Chetta, Medical College-il varunna bystanders raathri vilikkumbozhum room undo ennu WhatsApp appo thanne parayum, advance-um vaangum. Direct aayi varunna booking-inu commission kodukkenda."

**Ask first:** "App vazhi book cheytha aal varumbol room illaathe vannittundo?"

**Likely objection:** "Booking.com is enough for us."
**Answer:** "Booking.com nirthanda. Oru pravashyam vanna guest aduthathavana neritt book cheyyatte, athinu commission illa."

## Sources
- https://www.lentlo.com/businesses/vidhara-rooms : facilities, location, 2024 reviews on the refused booking, changed fare and the manager
- https://www.easemytrip.com/hotels/vidhara-rooms-2507898/ : rooms from ₹1,089
- https://bag2bag.in/hotels-stay/thiruvananthapuram/kumarapuram/vidhara-rooms : from ₹799; parking and mosquito review
- https://bookitbutton.booking.com/hotel/in/vidhara-rooms.en-gb.html : Booking.com listing. Scores were read in search snapshots because the page blocks automated reading
- https://www.momondo.com/hotels/thiruvananthapuram/Rams-Guest-House.mhd2869231.ksp : Rams Guest House location and price level, read in search results
- https://www.guesty.com/blog/how-much-does-booking-com-charge-hosts/ : commission range 10-25%, about 15% on average, read in search results
- https://en.wikipedia.org/wiki/Government_Medical_College,_Thiruvananthapuram : admissions and bed occupancy
- https://www.openstreetmap.org/node/8948649411, https://www.openstreetmap.org/node/7128212287, https://www.openstreetmap.org/way/763042303 : phone, daily and monthly rooms, 24/7 tag, nearby hotels
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : WhatsApp per-message charging, 1,000 free service messages per number per month. The INR rate card linked there (effective 1 October 2026) gives India marketing ₹0.8631, utility ₹0.115, service ₹0.115
- https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026 : second source for the same India rates, and 18% GST on top
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 and Haiku 5.5 token prices
- https://www.hostinger.com/in/vps-hosting : KVM 1 server, ₹599 a month if 24 months are prepaid (₹14,376), renewing at ₹999
- https://open.er-api.com/v6/latest/USD : ₹92.82 per US dollar, 23 December 2026
