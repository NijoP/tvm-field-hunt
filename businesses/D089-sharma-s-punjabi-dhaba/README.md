# Sharma's Punjabi Dhaba
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D089, left side of the road |
| Category | Restaurant |
| Where | TC 81/2795, Music College Road, Aristo Junction, Thampanoor |
| Phone | +91 98951 15187 |
| Website | none found |
| Open 25 Dec | likely |
| Owner on site | likely |
| Priority | 4/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Sharma%27s%20Punjabi%20Dhaba%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.4891359,76.953762) |

## 1. The business
A North Indian restaurant near the railway station; Restaurant Guru describes it as vegetarian. District lists about ₹500 for two and Restaurant Guru ₹200-400 per person. Older reviews describe a simple room with about 40 seats; a November 2026 review mentions working air conditioning and clean washrooms.

It handles dine-in, takeaway and delivery. A recent reviewer ordered a vegetarian takeaway for 50 people that arrived on time, and the owner replied to thank them. Hours conflict: 08:00-22:30 on Restaurant Guru, about 10:30-23:00 on Zomato.

Swiggy lists "Sharma Dhaba Since 1990" at Aristo Junction, and similarly named Sharma restaurants operate in the city. Whether they are linked is unknown.

## 2. Its market
Likely customers are rail and bus travellers, North Indian residents and visitors, and vegetarian families (hypothesis). Competitors at the same junction:
- **Ariya Nivaas:** 3.9 from 68 District ratings, ₹450 for two, opens 07:30. Better for breakfast and South Indian meals; reviewers mention crowded, rushed dinners.
- **Aasife Biriyani, Teekay Palace Building:** 4.2 from 4.4K ratings, ₹800 for two. Serves the non-vegetarian crowd.
- **Punjabi Dhaba:** a separate, confusingly named restaurant mapped close by.

Sharma's stands out for North Indian vegetarian food. Sabarimala season, holidays and conferences probably raise demand (hypothesis).

## 3. Finances
Public figures: not found. No registered company was identified.

**ESTIMATE, not fact:** 40 seats (from older reviews) x 3-5 turns x ₹225 per person x 350 days = ₹94.5 lakh to ₹1.58 crore a year for dine-in. Turns and working days are assumptions; delivery is extra.

Main costs: dairy, vegetables, cooks, rent, gas, app commission. Margin leaks through wrong dishes remade, slow table turnover and app commission. **Question that replaces this:** "Oru divasam ethra table, sharashari bill ethra?"

## 4. Current bottlenecks
**Observed**
- Google rating of 3.7 from 2,862 ratings on Wanderlog, including 278 one-star ratings.
- District reviews mention slow or inattentive service and occasional order errors; one diner asked for dal makhani and was served rajma.
- A 30 October 2026 review complains of rude staff, while one from November 2026 praises prompt service. Service looks uneven rather than always poor.
- Public hours conflict between listings.

**Hypothesis**
- Orders pass by voice from waiter to kitchen.
- Group orders depend on whoever answers the phone.

## 5. The fix: an autonomous AI system
**Sharma's Group Order and Table Desk**
1. A tour group, office or family messages; the assistant collects headcount, time, menu and spice level.
2. It quotes from the approved list; the owner confirms with one tap.
3. The customer gets a UPI link, a reminder and pickup details.
4. At the table, a QR menu sends the exact dish and table number to a kitchen screen.
5. "Need help" alerts the floor manager; unanswered alerts repeat after three minutes.
6. Every diner gets the same review link; complaints also reach the owner.

**Staff keep:** cooking, serving, refunds, anyone who prefers a waiter. **Needs:** current menu, group rates, kitchen tablet, table numbers, Wi-Fi.

**7 days:** group-order assistant and corrected online hours. **30 days:** QR ordering on all tables, kitchen screen, owner alerts.

## 6. Cost of building it
Assumed monthly volume: 1,500 AI replies (WhatsApp "service" messages), 600 utility and 500 marketing messages. Check it after week 1.

| Item | Amount |
|---|---|
| Build effort | 45-55 hours of the founder's own time (not costed) |
| One-off cash outlay | test SIM and recharge ₹500; test messages ₹300; printed QR cards ₹1,500; basic kitchen tablet ₹9,000 (allowances) = ₹11,300 |
| WhatsApp messages | 500 service after 1,000 free and 600 utility at ₹0.115; 500 marketing at ₹0.8631 = ₹558/month |
| AI replies | 1,500 x ₹0.039 = ₹59/month (Claude Haiku 5.5, $0.10/$0.50 per million tokens; 3,000 in + 250 out each; ₹92.42 per dollar) |
| Server and phone line | OVHcloud VPS-1 from ₹420 + line ₹200 (allowance) = ₹620/month |
| Monthly running cost | ₹1,237 + 18% tax + 15% contingency = ₹1,679 |
| 12-month running total | ₹20,143 |
| Price to the client | ₹40,000 for 12 months (QR Table Order + Review Guard, 12 months) |
| **Cash margin over 12 months** | ₹40,000 - ₹20,143 - ₹11,300 = **₹8,557**, before founder time and income tax |

The listed price covers the running cost, but leaves only about ₹171 per founder hour in year one. **Risk:** if the cheaper model handles Malayalam poorly and every reply needs Claude Sonnet 5.6 (₹0.79 each), the running total becomes ₹38,372 and the result is -₹9,672. Test Malayalam replies before signing, cap monthly replies in the contract, or charge about ₹60,000. Direct connection to Meta is assumed; a reseller platform adds its own fee.

## 7. How it helps and grows the business
Lead with group orders, not with table ordering.

**Batch assumption:** 4 more tables/week x ₹400 = ₹83,200/year in sales. At an assumed 30% margin that is ₹2,080/month and a **19-month payback, which fails the 12-month test.**

**Better conservative case:** 2 extra group orders/month x 50 meals x ₹150 (assumed) = ₹15,000 sales, or ₹1,80,000/year. At 30%, ₹4,500/month. **Payback on ₹40,000: about 8.9 months.** One recent order of 50 shows the demand exists, not how often it occurs.

**Month 1 proof:** group enquiries and confirmations; wrong-dish count; order-to-serve time; new review average.

## 8. How to pitch it
> "Bhaiya, 50 perude order time-il koduthu ennu oru customer review ezhuthiyittundu, nalla kaaryam. Angane ulla group order WhatsApp-il thaniye edukkaan system undaakkaam. Maasam randu order koodiyaal ombathu maasathil cost thirichu kittum."

Be ready to pitch in Hindi if the owner prefers it.

**Ask first:** "Group order maasam ethra varum, aaraanu athu edukkunnathu?"

**Likely objection:** "Customers QR use cheyyilla." **Answer:** "Venda enkil waiter thanne edukkatte. Aadyam group order maathram thudangaam."

Do not open with the bad reviews.

## Sources
- https://www.district.in/dining/trivandrum/sharmas-punjabi-dhaba-palayam : address, phone, price, 4.0 from 59 ratings, complaint themes
- https://restaurant-guru.in/Sharma-Punjabi-Dhaba-Thiruvananthapuram : hours, prices, order for 50, owner replies
- https://wanderlog.com/place/details/1164452/sharmas-punjabi-dhaba : rating breakdown, recent dated reviews
- https://www.tripadvisor.in/Restaurant_Review-g297637-d4930319-Reviews-Sharma_Punjabi_Dhaba-Thiruvananthapuram_Trivandrum_Thiruvananthapuram_District_Ke.html : about 40 seats (search extract; Tripadvisor refused automated access)
- https://www.zomato.com/trivandrum/sharmas-punjabi-dhaba-palayam : hours (search extract)
- https://www.swiggy.com/city/thiruvananthapuram/sharma-dhaba-since-1990-sasthamangalam-rest699603 : similarly named outlet (search extract)
- https://www.district.in/dining/trivandrum/ariya-nivaas-palayam : competitor
- https://www.eazydiner.com/thiruvananthapuram/aasife-biriyani-thampanoor-thiruvananthapuram-701069 : competitor
- https://www.openstreetmap.org/node/7057896385 : position; Punjabi Dhaba nearby
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : Meta's rules: service messages charged from 1 Oct 2026 after 1,000 free per number per month; utility messages in the window also charged
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : India rates before GST (₹0.8631 marketing, ₹0.115 utility and service). Meta's own rate-card file was not opened
- https://platform.claude.com/docs/en/about-claude/pricing : AI model prices
- https://www.ovhcloud.com/en-in/vps/ : server price, excluding GST
- https://freepressjournal.in/business/rupee-erases-early-gains-to-close-at-9242-weak-equities-strong-dollar-fuel-currency-woes : ₹92.42 per dollar, 21 Dec 2026 (provisional)
