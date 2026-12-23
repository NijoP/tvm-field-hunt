# Hotel Chinnus
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | A076, right side of the road |
| Category | restaurant |
| Where | Chinnu's Lane, NSP Nagar, Kesavadasapuram |
| Phone | 0471 2540018 (restaurant, per the group website); 0471 2540019 is listed there as Chinnus Guest House |
| Website | hotelchinnus.in (group site for the Venjarammoodu convention centre; only links to this restaurant) |
| Open 25 Dec | likely |
| Owner on site | unknown |
| Priority | 4/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Hotel%20Chinnus%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.5302121,76.9390737) |

## 1. The business
A Kerala, Chinese and North Indian restaurant open 07:30-22:00 daily, with takeaway, delivery and card payment. Restaurant Guru lists ₹200-400 per person. Swiggy's search extract shows ₹250 for two, three porottas with beef stew at ₹239, and a 4.5 rating from 38K+ ratings.

It is part of a group. The group website names Hotel Chinnus at Kesavadasapuram and Ulloor and a Chinnus Guest House at Kesavadasapuram as sister concerns of Chinnus Convention Centre, Venjarammoodu, which offers a 1,000+ seat hall and in-house catering. Swiggy also shows a Pothencode/Venjarammoodu outlet. Orders arrive by walk-in, phone and delivery apps.

## 2. Its market
Customers are likely local families, commuters and students around Kesavadasapuram (hypothesis). Named competitors in the same locality:
- **Paragon, Ulloor Road:** 4.6 from 438 District ratings, ₹1,200 for two. Stronger on reputation and service; much dearer.
- **Aasife Biryani, Kesavadasapuram:** about ₹700 for two and 4.5 from about 5K ratings in an EazyDiner extract. Stronger on one signature product.

Chinnus is cheaper than both, opens for breakfast and has a wide menu. Exact distances were not measured. Onam, Christmas, weddings and office parties likely drive bulk orders (hypothesis).

## 3. Finances
Public figures: not found. No registered company was identified.

**ESTIMATE, not fact:** 80 seats x 3-5 turns x ₹150 average per person x 350 days = ₹1.26 crore to ₹2.1 crore a year for dine-in at this outlet. Seats, turns and average spend are assumptions; delivery is extra.

Main costs: ingredients, staff, gas, rent or upkeep, app commission. Margin leaks through app commission, waste and unanswered bulk enquiries. **Question that replaces this:** "Oru divasam sharashari ethra bill, athil ethra Swiggy/Zomato?"

## 4. Current bottlenecks
**Observed**
- Google rating of 3.2 from 2,037 ratings on Restaurant Guru, far below the Swiggy figure.
- Two recent Google reviews there complain about price against portion, and one says the cashier did not take responsibility for the problem.
- The group site takes hall bookings but has no ordering route for this restaurant.
- Directories publish the guest-house number for the restaurant.

**Hypothesis**
- Party orders are missed at rush hour.
- Repeat customers are not recorded.

## 5. The fix: an autonomous AI system
**Chinnus Party Order and Feedback Desk**
1. A customer messages or scans the QR card on the bill.
2. The assistant asks date, headcount, menu and pickup or delivery, then quotes from an approved list.
3. The manager confirms with one tap; the customer receives a UPI link and a reminder.
4. After the meal, the customer is asked for feedback. A complaint goes to the manager immediately. Everyone gets the same Google review link, happy or not.
5. Opted-in customers receive one monthly offer.
6. Hall and room enquiries are passed to the right sister unit.

**Staff keep:** cooking, discounts, refunds, any food-safety complaint. **Needs:** party menu and prices, minimum notice, delivery limits, the correct number, Google profile access.

**7 days:** party-order bot and corrected phone number. **30 days:** feedback alerts, monthly offer, Ulloor outlet if wanted.

## 6. Cost of building it
Assumed monthly volume: 1,800 AI replies (WhatsApp "service" messages), 600 utility and 1,000 marketing messages. Check it after week 1.

| Item | Amount |
|---|---|
| Build effort | 35-45 hours of the founder's own time (not costed) |
| One-off cash outlay | test SIM and recharge ₹500; test messages ₹300; printed QR cards ₹1,500 (allowances) = ₹2,300 |
| WhatsApp messages | 800 service after 1,000 free and 600 utility at ₹0.115; 1,000 marketing at ₹0.8631 = ₹1,024/month |
| AI replies | 1,800 x ₹0.039 = ₹71/month (Claude Haiku 5.5, $0.10/$0.50 per million tokens; 3,000 in + 250 out each; ₹92.42 per dollar) |
| Server and phone line | OVHcloud VPS-1 from ₹420 + line ₹200 (allowance) = ₹620/month |
| Monthly running cost | ₹1,715 + 18% tax + 15% contingency = ₹2,327 |
| 12-month running total | ₹27,924 |
| Price to the client | ₹30,000 for 12 months (Restaurant Direct: WhatsApp order bot + Google profile clean-up + monthly offer broadcast, 1 year) |
| **Cash margin over 12 months** | ₹30,000 - ₹27,924 - ₹2,300 = **-₹224**, before founder time and income tax |

**The listed price does not cover the cost at this volume.** **Risk:** if the cheaper model handles Malayalam poorly and every reply needs Claude Sonnet 5.6 (₹0.79 each), the running total becomes ₹49,799 and the result is -₹22,099. Test Malayalam replies before signing, cap monthly replies in the contract, or charge about ₹60,000. Direct connection to Meta is assumed; a reseller platform adds its own fee. **Recommended:** cap the monthly offer at 400 contacts in year one, which cuts the running total to ₹19,491; otherwise charge ₹40,000.

## 7. How it helps and grows the business
The gain is direct bulk orders without app commission, plus problems reaching the manager before they become reviews.

**Conservative figure:** 6 extra bulk orders/month x ₹2,000 = ₹12,000 sales; at an assumed 30% margin, ₹3,600/month or ₹43,200/year. **Payback on ₹30,000: about 8.3 months** (11.1 months at ₹40,000). Any rating improvement is a bonus and is not counted.

**Month 1 proof:** party enquiries received, quoted and confirmed; reply time; complaints resolved the same day; new Google reviews and their average.

## 8. How to pitch it
> "Chetta, rush time-il vilikkunna party order onnum miss aakaruthallo. WhatsApp-il headcount, menu, time ellaam eduthu ningalkku tharum, ningal OK paranjaal mathi. Maasam 6 order koodiyaal ettu-ombathu maasathil cost thirichu kittum."

**Ask first:** "Party order ippo aaraanu edukkunnathu, maasam ethra varum?"

**Likely objection:** "Swiggy-il nalla order undu." **Answer:** "Athu thudaratte. Ithu commission illatha bulk order-inu maathram."

Do not open with the 3.2 rating or any food-safety remark. Ask whether the owner or a manager decides for the whole group.

## Sources
- https://restaurant-guru.in/Hotel-Chinnus-Thiruvananthapuram : hours, prices, Google 3.2 from 2,037, recent reviews
- https://hotelchinnus.in/ : sister concerns, phone numbers, convention-centre facilities
- https://www.swiggy.com/city/thiruvananthapuram/hotel-chinnus-keshavadasapuram-vellayambalam-rest212089 : Swiggy rating and prices (search extract; page returned no content to us)
- https://www.swiggy.com/city/thiruvananthapuram/hotel-chinnus-pothencode-rest839453 : further outlet (search extract)
- https://www.district.in/dining/trivandrum/paragon-restaurant-kesavadasapuram : competitor
- https://www.eazydiner.com/thiruvananthapuram/aasife-biryani-kesavadasapuram-thiruvananthapuram-700777 : competitor (search extract)
- https://www.openstreetmap.org/way/799115976 : location
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : Meta's rules: service messages charged from 1 Oct 2026 after 1,000 free per number per month; utility messages in the window also charged
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : India rates before GST (₹0.8631 marketing, ₹0.115 utility and service). Meta's own rate-card file was not opened
- https://platform.claude.com/docs/en/about-claude/pricing : AI model prices
- https://www.ovhcloud.com/en-in/vps/ : server price, excluding GST
- https://freepressjournal.in/business/rupee-erases-early-gains-to-close-at-9242-weak-equities-strong-dollar-fuel-currency-woes : ₹92.42 per dollar, 21 Dec 2026 (provisional)
