# Sri Ananthapuri Vegetarian Restaurant
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | A074, right side of the road |
| Category | restaurant |
| Where | NSP Nagar, opposite Kedaram shopping centre, Kesavadasapuram |
| Phone | +91 94461 09083 (Wanderlog) |
| Website | none found |
| Open 25 Dec | likely (listed as open daily, 07:00-22:00; holiday hours not confirmed) |
| Owner on site | likely (not confirmed) |
| Priority | 4/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Sri%20Ananthapuri%20Vegetarian%20Restaurant%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.5294286,76.9387317) |

## 1. The business
A pure vegetarian South Indian restaurant on the main road at NSP Nagar, Kesavadasapuram, opposite Kedaram shopping centre. Listed as open daily 07:00-22:00, with a family dining area.

- **Known for:** dosas, including mushroom masala dosa. Reviewers call it affordable and not oily.
- **Ratings:** Google 3.9 from 1,106 reviews and Tripadvisor 4.0 from 8, both as shown on Wanderlog.
- **Menu prices:** not found.
- **Reach today:** walk-in and phone. No website and no Swiggy or Zomato page turned up in search; check the apps before saying so to the owner. Branches: not found. "New Ananthapuri" in Jawahar Nagar is a separate Swiggy listing; no link was established.

## 2. Its market
**Customers (inferred):** commuters, students, office staff, nearby families and vegetarian travellers.

**Nearby, from map data (straight-line):**
- Iyers Kitchen, about 200 m: the name suggests vegetarian; not verified.
- KFC (about 120 m), Wow! Momo (220 m), Domino's (360 m): stronger apps and delivery, different food.
- Paragon, about 500 m: a full-service restaurant, mapped as open 07:00-22:30.
- Arya Jyothi, about 670 m: ghee masala dosa seen at ₹170 on Swiggy, so it has an online menu.

Sri Ananthapuri's edge is an affordable pure-veg meal with family seating. **Seasonality (hypothesis):** Onam, the Sabarimala season and temple-festival periods lift vegetarian demand; weekday mornings are the daily peak.

## 3. Finances
No public figures found. Public filings: not found. No registered company name could be identified, so there was nothing to look up.

**ESTIMATE, sales:** 60-90 seats x 4-6 turns x ₹110-140 average bill x 360 days = **about ₹95 lakh to ₹2.7 crore a year**. Seats, turns and bill are all assumptions. The only local price markers found are masala dosas at ₹98 (Alankar, Vattiyoorkavu) and ₹170 (Arya Jyothi).

**Main costs (typical):** ingredients, kitchen and service staff, rent, gas.
**Margin leaks (hypothesis):** missed party orders, food left after the breakfast peak, billing disputes.

**One question that replaces this:** "Oru divasam ethra bill, average bill ethra?"

## 4. Current bottlenecks
**Observed (reviews summarised on Wanderlog)**
- Vada is served with dosa by default and charged unless the customer refuses it.
- Service was slow on early-morning visits.
- One reviewer reported staff shouting after a complaint about a fly in a drink.
- Roadside parking is hard to find.
- 104 of the 1,106 Google ratings are 1 or 2 stars (about 9%).

**Hypothesis**
- Party and office orders arrive by phone during rush and are lost or written down wrongly.
- There is no list of regular customers to message on a slow day.

## 5. The fix: an autonomous AI system
**Name: Ananthapuri Order Desk**

1. A customer scans a QR code or messages on WhatsApp.
2. The agent sends the menu and answers price and timing questions.
3. For a parcel or party order it takes items, quantity, date and time, and asks clearly "Vada veno?" so nothing unwanted is billed.
4. It repeats the order and total; the customer confirms.
5. The kitchen or owner gets an alert and accepts or declines.
6. It sends a pickup reminder, then asks for feedback. Unhappy replies go to the owner privately.
7. Twice a month it sends an owner-approved offer to customers who opted in.

**Stays with staff:** accepting large orders, prices, discounts, cooking, complaint handling.
**Needs:** WhatsApp number, menu with prices, party minimum and notice period, access to the Google profile.
**7 days:** WhatsApp menu, order capture and owner alert.
**30 days:** party-order flow, feedback routing, opt-in list and first broadcast, updated Google profile.

## 6. Cost of building it
| Item | Figure |
|---|---|
| Build effort | 30-40 hours of the founder's own time, plus about 1.5 hours a month of support (planning assumption) |
| One-off cash | ₹1,000: no domain needed, SIM, QR stand and local travel ₹1,000 (assumption) |
| Monthly: server | ₹1,179 (Hostinger KVM 1 at the ₹999 renewal rate + 18% GST, not shared with other clients) |
| Monthly: AI | ₹465 (500 AI replies at ₹0.93 each: 3,000 input + 250 output tokens on Claude Sonnet 5.6 at $2/$10 per million, ₹92.82 per dollar, + 18% GST) |
| Monthly: WhatsApp | ₹631 (150 utility messages at ₹0.115 and 600 marketing messages at ₹0.8631, + 18% GST; the 500 replies fit in the 1,000 free service messages a month) |
| Monthly total | ₹2,276 |
| 12-month running total | ₹27,309; with one-off cash ₹28,309 |
| Price to the client | ₹30,000 for 12 months (Restaurant Direct: WhatsApp order bot + Google profile clean-up + monthly offer broadcast, 1 year) |
| Cash margin over 12 months | ₹1,691, before paying for the founder's time: about ₹29-₹35 per hour |

The price covers the running cost.  Volumes are assumptions; the server can be shared across clients, which would cut the largest line. Card or UPI gateway fees, where used, are the client's own cost.

## 7. How it helps and grows the business
**Mechanism:** party and parcel enquiries get an answer during rush, and regulars get a reason to return.

**Conservative 12-month figure:** 6 extra orders a month x ₹2,000 = ₹12,000 in sales; at an assumed 30% margin, ₹3,600 a month, **about ₹43,200 a year gross**. Payback on ₹30,000 takes about **8.3 months**. Break-even is just over 4 such orders a month; below that the package does not pay for itself.

**Measure in month 1:** WhatsApp enquiries, confirmed orders and their value, orders received during rush, complaints caught privately.

## 8. How to pitch it
> "Rush time-il varunna party order-um parcel order-um onnum miss aakilla. WhatsApp-il menu pokum, order edukkum, ningalude phone-il alert varum. Maasam 5 nalla order adhikam kittiyaal package cost recover aakum."

**Ask first:** "Oru aazhcha ethra party order varunnu, rush-il ethra call edukkaan pattaathe pokunnu?"

**Likely objection:** "Swiggy und, phone und, pinne enthinaa?" **Answer:** "App-il customer number app-inte kayyil aanu. Ivide customer list ningaludethaanu, order-inu commission illa."

## Sources
- https://wanderlog.com/place/details/1164061 : address, phone, hours, ratings, star breakdown, review themes
- https://www.swiggy.com/menu/77110 : Arya Jyothi dosa price (search-result summary; page returned no readable text)
- https://www.swiggy.com/restaurants/alankar-pure-veg-restaurant-vattiyoorkavu-circle-ambalamukku-thiruvananthapuram-365163 : Alankar dosa price (search-result summary)
- https://www.swiggy.com/city/thiruvananthapuram/new-ananthapuri-restaurant-jawahar-nagar-rest107462 : the similarly named outlet (search-result summary)
- https://www.openstreetmap.org/way/905061762 : map entry for the restaurant
- https://api.openstreetmap.org/api/0.6/map : OpenStreetMap extract around the pin; competitor names and straight-line distances (may be out of date)
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : WhatsApp India rates (₹0.115 utility and service, ₹0.8631 marketing), 18% GST, 1,000 free service messages
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md : Meta's own page, confirming the per-message model and the free tier (it links to the rate card but does not print the India amounts)
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 price
- https://zoutons.com/news/hostinger-renewal-price-december-2026 : server price (third-party price tracker)
- https://open.er-api.com/v6/latest/USD : exchange rate, 23 Dec 2026
