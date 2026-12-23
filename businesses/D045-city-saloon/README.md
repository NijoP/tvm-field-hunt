# City Saloon
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D045, right side of the road |
| Category | Salon / barber |
| Where | MG Road, Pulimoodu / GPO, Thiruvananthapuram |
| Phone | not found |
| Website | none found |
| Open 25 Dec | likely (not confirmed) |
| Owner on site | likely (not confirmed) |
| Priority | 4/5 |
| Confidence | low: one map entry (edited June 2024), nothing else found |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=City%20Saloon%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.4943498,76.9475929) |

## 1. The business
**Very little is public.** "City Saloon" is mapped as a hairdresser off MG Road near Pulimoodu and the GPO; the entry was last edited in June 2024. No directory page, phone, website, reviews, prices or hours were found.

- **Still trading:** not confirmed, though the map edit is fairly recent.
- **What it sells:** haircuts and grooming (from the map tag). The name suggests a traditional men's barber shop; check at the door.
- **Chairs, branches, owner:** not found.
- **Reach today:** presumably walk-in.

## 2. Its market
**Customers (inferred):** office workers from the Secretariat and GPO area, MG Road shop staff, and lodge guests.

**Competitors:**
- Fashion Factory, about 660 m: mapped as open daily 09:00-20:00.
- Central Saloon Barbershop, about 810 m: likely the closest like-for-like; the similar name may confuse people searching.
- Mirror, about 640 m: beauty salon and spa.
- Urban Company's Salon Prime: men's haircut at home for ₹259, with app booking and slot times. Better on convenience, dearer than a basic barber.
- Fair Professional, Kannammoola (over 1 km): 4.2 from 11,396 Google reviews, shown on Wanderlog. It shows how much reviews matter.

**Demand (hypothesis):** weekends, month-start and pre-festival days are full; weekday mid-mornings are empty.

## 3. Finances
No public figures found. Public filings: not found. No registered company name could be identified, so there was nothing to look up.

**ESTIMATE, sales:** 2-4 chairs x 8-12 customers a day each x ₹150-250 x 310 days = **about ₹7.4 lakh to ₹37 lakh a year**. Chairs and customers are assumptions. The price range rests on Urban Company's ₹259 and one undated review quoting ₹150 at another city salon.

**Main costs (typical):** barbers' wages or share, rent, power and water, blades and products.
**Margin leaks (hypothesis):** idle chairs on weekdays, and customers who leave when they see a queue.

**One question that replaces this:** "Oru divasam ethra per varunnu, ethra chair und?"

## 4. Current bottlenecks
**Observed**
- No phone, hours or reviews could be found under the shop's name, so a visitor searching nearby is unlikely to choose it.

**Hypothesis (nothing below is evidenced)**
- Walk-in only, so Saturday queues and empty weekday chairs exist side by side.
- No record of who the regulars are or when they last came.

## 5. The fix: an autonomous AI system
**Name: City Saloon Chair Filler**

1. A customer scans the QR code at the mirror, or gives a number at billing, and agrees to reminders.
2. Four weeks after a visit the agent messages: "Time for a haircut?" and offers quiet weekday slots first.
3. The customer taps a slot; the agent confirms and updates the day's list.
4. One hour before, it sends a reminder.
5. If someone cancels, it offers that slot to a waiting customer.
6. After the visit it asks for a Google review.
7. Each night the owner gets tomorrow's list on WhatsApp.

**Stays with staff:** the haircut, walk-ins, prices, choice of barber.
**Needs:** a WhatsApp number, services with price and minutes, working hours, number of chairs.
**7 days:** Google profile set up, QR code at the mirror, reminders running.
**30 days:** slot booking, cancellation refill, review requests.

Keep walk-ins as they are. A barber shop should not have to run a screen.

## 6. Cost of building it
| Item | Figure |
|---|---|
| Build effort | 35-45 hours of the founder's own time, plus about 1 hours a month of support (planning assumption) |
| One-off cash | ₹1,000: no domain needed, SIM, QR stand and local travel ₹1,000 (assumption) |
| Monthly: server | ₹1,179 (Hostinger KVM 1 at the ₹999 renewal rate + 18% GST, not shared with other clients) |
| Monthly: AI | ₹186 (200 AI replies at ₹0.93 each: 3,000 input + 250 output tokens on Claude Sonnet 5.6 at $2/$10 per million, ₹92.82 per dollar, + 18% GST) |
| Monthly: WhatsApp | ₹54 (400 utility messages at ₹0.115; no marketing messages, + 18% GST; the 200 replies fit in the 1,000 free service messages a month) |
| Monthly total | ₹1,419 |
| 12-month running total | ₹17,032; with one-off cash ₹18,032 |
| Price to the client | ₹25,000 for 12 months (Salon Booking + Reminder Bot, 12 months) |
| Cash margin over 12 months | ₹6,968, before paying for the founder's time: about ₹122-₹148 per hour |

The price covers the running cost. The problem is the client's payback, not our cost: see section 7. About ₹15,000 would be fairer, but only on a server shared with other clients, and the client still needs 10-11 extra visits a month to break even. Volumes are assumptions; the server can be shared across clients, which would cut the largest line. Card or UPI gateway fees, where used, are the client's own cost.

## 7. How it helps and grows the business
**Mechanism:** regulars come back every 4 weeks instead of every 6, on quieter days.

**Conservative 12-month figure:** 8 extra visits a month x ₹200 = ₹1,600; if 60% stays after the barber's share (assumed), ₹960 a month, **about ₹11,500 a year. This does not repay ₹25,000.** The earlier ₹28,800 was sales at ₹300 a visit. Break-even at ₹25,000 needs about **17-18 extra visits a month**.

**Recommendation:** ask about chairs and daily customers first. Quote ₹25,000 only to a shop with 4 or more chairs; otherwise use the smaller price in section 6.

**Measure in month 1:** numbers collected, reminders sent, visits from reminders, weekday visits before and after.

## 8. How to pitch it
> "Weekday-il ozhinju kidakkunna chair niraykkaam. Naalu aazhcha kazhinjaal customer-kku reminder thaniye pokum, avar slot edutthu varum. Ningal onnum type cheyyenda."

**Ask first:** "Aazhchayil ethu divasam aanu chair kooduthal ozhinju kidakkunnathu?"

**Likely objection:** "Ente customers ellaam sthiram varunnavar aanu, ithu venda." **Answer:** "Nalla kaaryam. Avar aaru aazhchakku pakaram naalu aazhchayil vannaal athu thanne laabham. Aadyam 30 perkku nokki, result kandittu theerumaanikkaam."

## Sources
- https://www.openstreetmap.org/way/774874547 : the only record of the shop: name, position, hairdresser tag, 2024 edit date
- https://www.urbancompany.com/thiruvananthapuram-mens-grooming : ₹259 men's haircut at home
- https://wanderlog.com/place/details/5813189 : Fair Professional address and rating; the ₹150 haircut review came from a search-result summary of this page
- https://api.openstreetmap.org/api/0.6/map : OpenStreetMap extract around the pin; competitor names and straight-line distances (may be out of date)
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : WhatsApp India rates (₹0.115 utility and service, ₹0.8631 marketing), 18% GST, 1,000 free service messages
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md : Meta's own page, confirming the per-message model and the free tier (it links to the rate card but does not print the India amounts)
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 price
- https://zoutons.com/news/hostinger-renewal-price-december-2026 : server price (third-party price tracker)
- https://open.er-api.com/v6/latest/USD : exchange rate, 23 Dec 2026
