# Chirag Inn
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D031, right side of the road |
| Category | Hotel (3-star on booking sites) |
| Where | MG Road, opposite Secretariat South Gate, Statue |
| Phone | 0471-2555556, 8589994020 (own website); +91 85899 94025 (Trip.com) |
| Website | https://www.chiraginn.in (live, looks unfinished) |
| Open 25 Dec | likely (24-hour front desk; rates were on sale for 25-31 Dec) |
| Owner on site | unknown |
| Priority | 4/5 |
| Confidence | mostly verified from its own site and booking sites; owner not found |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Chirag%20Inn%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.4962898,76.9480062) |

## 1. The business
A business hotel on MG Road, Statue, opposite the Secretariat's south gate. **It does have its own website**, contrary to earlier notes.

- **Rooms:** 44 on its own site. Trip.com shows both 43 and 47, so ask.
- **Food and events:** its site names a pure veg restaurant (Swagath), a multi-cuisine one (Malabar Paradise), a roof garden (Thanal) and a hall for over 180. Check which are running.
- **Price:** from $24 a night on Kayak for 30-31 Dec, about ₹2,200; other rooms $26-$65.
- **Rating:** 7.1/10 from 89 reviews on Kayak; 7.2 from 86 on Trip.com.
- **How customers book:** booking sites, phone, walk-in, and a website form that shows no price or availability.
- **Branches, owner, registered company:** not found.

## 2. Its market
Guests are likely people with Secretariat business, families, and travellers using the station about 1 km away. Assembly sittings, exams, weddings and the December-January season should lift demand (hypothesis).

| Competitor | Distance | Compared with Chirag Inn |
|---|---|---|
| Hotel Pankaj | next door | From $42, dearer; 5.8, but only 2 reviews |
| Hotel Town Tower | about 190 m | From $30; 8.4 from only 7 reviews |
| Hotel Regency Grande | about 0.7 km | From $28; 8.3 from 122 reviews. The strongest like-for-like rival |
| Hilton Garden Inn | about 430 m | From $59; 8.7 from 1,167 reviews. A different budget |

Chirag Inn wins on location (10/10 on Kayak) and price. It loses on cleanliness (5/10) and breakfast (4/10).

## 3. Finances
No public figures or filing found.

**ESTIMATE, not fact (rooms only):** 44 rooms x 50%-65% occupancy x ₹1,900-₹2,300 x 30 nights = **₹12.5 lakh to ₹19.7 lakh a month**. Occupancy is assumed; the rate is set around Kayak's lowest price. Restaurants and hall are extra.

- **One question that replaces it:** "Kazhinja maasam ethra room-night poyi, athil ethra booking site vazhi?"
- **Main costs:** staff, power for air-conditioning, linen, repairs, commission.
- **Where margin leaks:** an industry review puts 2026 booking-site commission generally at 15-25%. On a ₹2,200 room that is ₹330-₹550. The hotel's actual rate is unknown.

## 4. Current bottlenecks
**Observed**
- The website still has "Lorem ipsum" filler on its Contact and About pages, and its testimonials stop at 2015.
- The booking form asks for room type and guests but gives no price.
- Guests report noisy or weak air-conditioning, dark or shabby rooms, and "no service after 10 p.m." (Trip.com, February-April 2025).
- Room counts and phone numbers differ between sites.

**Hypothesis**
- Late enquiries go unanswered and the guest books through an app.
- Hall enquiries are not followed up.
- Repeat official visitors still book through a commission site.

## 5. The fix: an autonomous AI system
**Name: Night Desk**

1. A guest messages or taps "Book on WhatsApp" at any hour. The assistant gives room types, photos and that day's price from a sheet the front desk controls.
2. It takes dates, guests and ID name, and asks the desk to confirm the room. If the desk set aside rooms for direct sale, it confirms those itself.
3. It sends a UPI advance link, then the confirmation and a map pin.
4. During the stay, "AC not working" becomes a ticket to the duty manager, with a reminder if nobody closes it.
5. At checkout it thanks the guest, sends the same Google link to everyone, and offers a direct rate for the next visit.
6. Hall enquiries get a date check, a quote request to the manager and two follow-ups.

**Stays with staff:** prices, room allocation, ID checks, refunds, repairs.
**Needs:** daily rate and availability, photos, website access, UPI details. No channel-manager link in this price.
**First 7 days:** WhatsApp enquiry replies and corrected Contact page.
**By day 30:** new booking page, advance link, room tickets, checkout message.

## 6. Cost of building it
The hotel already owns its domain, so none is budgeted.

Volume assumed per month: 1,500 bot replies (service messages), 200 utility templates, 150 marketing templates.

| Item | Amount |
|---|---|
| Build effort | 35-45 hours of the founder's own time |
| One-off cash | WhatsApp number/SIM ₹500; QR counter cards ₹700; local travel ₹500. Total **₹1,700** (allowances, not quotes) |
| WhatsApp, monthly | [(1,500 - 1,000 free) x ₹0.115 + 200 x ₹0.115 + 150 x ₹0.8631] + 18% GST assumed = ₹248 |
| AI model, monthly | 1,500 replies x (4,000 input + 300 output tokens) on Claude Haiku 5.5 at $0.10/$0.50 per million tokens, ₹92.15/$ = ₹76 |
| Server, monthly | ₹599 + 18% GST assumed = ₹707 (rate needs 24 months, ₹14,376, paid upfront; can be shared across clients) |
| Phone number, monthly | ₹200 allowance |
| **Running cost, monthly** | **₹1,231** |
| **12-month total, including one-off** | **₹16,467** |
| Price to the client | **₹45,000** for 12 months |
| **Cash margin over 12 months** | **₹28,533** before your time and taxes |

The price covers the running cost. Test Malayalam quality first: if replies need Claude Sonnet 5.6 ($2/$10, no prompt caching), AI cost rises to ₹1,520 a month and the margin becomes ₹11,199. The client pays payment-gateway fees (Razorpay: 2% plus GST on the fee).

## 7. How it helps and grows the business
**Mechanism:** late enquiries answered at once, and returning guests booking direct.

**Conservative 12-month figure:** 4 extra direct room-nights a month x ₹2,200 = ₹1,05,600 sales a year. After an assumed ₹400 a night for cleaning, linen and power, that leaves **₹86,400**.

**Payback:** ₹45,000 / ₹7,200 a month = about **6.3 months**. Break-even is about 25 room-nights in the year. Repair problems will limit reviews, so do not promise a rating.

**Prove it in month 1:** enquiries after 22:00, reply time, direct room-nights, advances collected, tickets closed.

## 8. How to pitch it
> "Sir, Secretariat-inte munnil ithrayum nalla location undallo. Raathri vilikkunna guest-inu udane rate-um photo-yum WhatsApp-il kittiyaal avar app-il pokilla, commission ningalkku thanne. Maasam naalu room-night mathi, cost aaru maasathil thirichu kittum."

**Ask first:** "Raathri pathu mani kazhinju varunna enquiry aaraanu nokkunnathu?"

**Likely objection:** "Booking.com-il ninnu guests varunnundallo." **Answer:** "Athu nirthenda. Randaamathu varunna guest-ine direct aakkaam, aa commission aanu laabham."

Mention the website filler text privately and politely; it is an easy first fix. The general manager is the likely decision-maker.

## Sources
- https://www.chiraginn.in and https://chiraginn.in/contact.php, /about.php, /booking.php - rooms, restaurants, hall, phones, filler text, form
- https://ph.trip.com/hotels/thiruvananthapuram-hotel-detail-9393608/chirag-inn - rating, room counts, phone, dated reviews
- https://www.kayak.com/Thiruvananthapuram-Hotels-Chirag-Inn.2383825.ksp - prices, category scores, competitor prices and ratings
- https://hospitalitynet.org/opinion/4133893/ - 15-25% commission benchmark
- https://www.openstreetmap.org/node/11047720405 - location; map data also gave some distances
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing - Meta's rules and its INR rate card effective 1 Oct 2026: India marketing ₹0.8631, utility ₹0.115, service ₹0.115 after 1,000 free service messages a month; India INR rates unchanged from 1 Jan 2027; eligible Indian accounts must bill in INR by 31 Dec 2026
- https://platform.claude.com/docs/en/about-claude/pricing - AI model prices
- https://www.hostinger.com/in/vps-hosting - server price and prepayment term
- https://www.investingcube.com/cryptocurrency/usd-inr-forecast-rupee-pulls-back-from-96-78-peak-to-92-15/ - exchange rate of ₹92.15 per dollar, 17 Dec 2026
- https://razorpay.com/pricing/ - payment-gateway fee
