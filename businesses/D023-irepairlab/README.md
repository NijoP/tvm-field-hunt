# iRepairLab
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D023, right side of the road |
| Category | Mobile / phone repair |
| Where | Unit on the 1st Floor, Capital Towers, opposite Secretariat, Statue |
| Phone | +91 98099 06090 (directory listing; call to confirm) |
| Website | none found; Facebook page "I Repair Lab" (facebook.com/soofiiphones) |
| Open 25 Dec | likely |
| Owner on site | likely |
| Priority | 4/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=iRepairLab%2C%20Thiruvananthapuram) |

## 1. The business
A phone and tablet repair shop, also listed as "I Repair Lab". Its Facebook description says "Mobile Repair Experts Since 1997", while Justdial gives 2000 as the founding year. It claims a focus on Apple and other major brands, chip-level repair, same-day service, home delivery and a repair warranty.

Justdial extracts show 4.6 from 118 ratings on the newest listing found, and an opening time of 10:00. Services named are screen, motherboard, camera and water-damage repair. Prices, staff numbers and other branches: not found. Customers appear to reach it by walk-in, phone and Facebook.

## 2. Its market
Likely customers are Secretariat and office staff, students and MG Road shoppers who need a phone back the same day (hypothesis). Named competitors:
- **Mobile Lab, Annas Arcade, Spencer Junction, Statue:** Samsung-listed service centre. Better for Samsung warranty; iRepairLab's claimed strength is Apple and board-level work.
- **The Phone Repairs, Thakaraparambu:** 4.7 on ThreeBestRated, 09:30-20:30, closed Sunday; also repairs laptops and watches.
- **The Mobile Care, Vellayambalam:** 4.8 there, open seven days, iPhone and IC-level work. Further away.

Distances were not measured. Exam season, monsoon water damage and new iPhone launches probably move demand (hypothesis).

## 3. Finances
Public figures: not found. No registered company was identified.

**ESTIMATE, not fact:** 6-12 jobs/day x ₹1,200 average x 300 days = ₹21.6 lakh to ₹43.2 lakh a year. Job count and average bill are assumptions.

Main costs: spare parts, technicians, rent, warranty rework. Margin leaks through waiting for parts, uncollected phones and quotes that never return. **Question that replaces this:** "Oru divasam ethra job, sharashari bill ethra?"

## 4. Current bottlenecks
**Observed**
- One negative Justdial review in the search extract describes a long wait for iPad parts and unanswered calls.
- No website or public price guide was found, so every quote needs a person.
- The business appears under two names and with two founding years.

**Hypothesis**
- Job cards are on paper.
- Skilled technicians stop work to answer "is it ready?" calls.
- Quotes are not followed up.

## 5. The fix: an autonomous AI system
**iRepairLab Job Tracker**
1. Reception enters model, fault and phone number; the customer gets a job number.
2. The technician taps a status: checking, waiting for part, ready.
3. The customer is messaged at each change, including a revised date when a part is late.
4. A WhatsApp enquiry with model and fault gets an approved price range and an offer to come in.
5. A quote with no reply gets one follow-up the next day.
6. Ready but uncollected phones are reminded on days 2, 5 and 10.

**Staff keep:** diagnosis, final price, data and passcode handling, warranty claims. **Needs:** price ranges for the 20 commonest repairs, a WhatsApp number, one phone at the counter.

**7 days:** job form and status messages. **30 days:** price replies, quote follow-up, pickup reminders, review link after collection.

## 6. Cost of building it
Assumed monthly volume: 1,200 AI replies (WhatsApp "service" messages), 900 utility and 0 marketing messages. Check it after week 1.

| Item | Amount |
|---|---|
| Build effort | 30-40 hours of the founder's own time (not costed) |
| One-off cash outlay | test SIM and recharge ₹500; test messages ₹300 (allowances) = ₹800 |
| WhatsApp messages | 200 service after 1,000 free and 900 utility at ₹0.115; 0 marketing at ₹0.8631 = ₹126/month |
| AI replies | 1,200 x ₹0.039 = ₹47/month (Claude Haiku 5.5, $0.10/$0.50 per million tokens; 3,000 in + 250 out each; ₹92.42 per dollar) |
| Server and phone line | OVHcloud VPS-1 from ₹420 + line ₹200 (allowance) = ₹620/month |
| Monthly running cost | ₹794 + 18% tax + 15% contingency = ₹1,077 |
| 12-month running total | ₹12,924 |
| Price to the client | ₹30,000 for 12 months (Repair Tracker + WhatsApp quotes, 12 months) |
| **Cash margin over 12 months** | ₹30,000 - ₹12,924 - ₹800 = **₹16,276**, before founder time and income tax |

The listed price covers the running cost, but leaves only about ₹465 per founder hour in year one. If the cheaper model handles Malayalam poorly and every reply needs Claude Sonnet 5.6 (₹0.79 each), the 12-month running total becomes ₹27,507 and the margin ₹1,693. Direct connection to Meta is assumed; a reseller platform adds its own fee.

## 7. How it helps and grows the business
Unanswered calls are the one complaint we could trace, and this answers them without another employee.

**Conservative figure:** 6 extra jobs/month x ₹800 = ₹4,800 sales, or ₹57,600/year. At an assumed 40% margin, ₹1,920/month. **Payback on ₹30,000: about 15.6 months, so this figure does not recover the price within the year.** It needs about 8 extra jobs a month at ₹800, or 6 a month at about ₹1,050. iPhone screen work may average more; ask before quoting any return. If the owner's figures are low, offer a smaller ₹20,000 tracker-only package (status messages only).

**Month 1 proof:** calls per day; jobs opened and closed; quotes sent and accepted; days to collection.

## 8. How to pitch it
> "Chetta, 'phone ready aayo?' enna call edukkaan technician pani nirthenda, status WhatsApp-il thaniye pokum. Quote chodichittu poyavare system orma peduthum. Maasam ettu job koodiyaal cost oru varshathil thirichu varum."

**Ask first:** "Oru divasam ethra call varum, athil ethra ennam 'ready aayo' aanu?"

**Likely objection:** "Njangalkku regular customers undu, ithu venda." **Answer:** "Avarkku vendi thanne. Oru aazhcha ningalude job vechu free-aayi kaanikkaam; call kuranjillenkil edukkenda."

Call first to confirm the shop is open on Christmas Day.

## Sources
- https://www.facebook.com/soofiiphones/ : name confirmed; service claims from search extract
- https://www.justdial.com/Thiruvananthapuram/I-Repair-Lab-Opposite-Secretariat-Statue-Statue-Junction/0471PX471-X471-140513104020-J5U5_BZDET : address, founding year, services, opening time (search extract; page refused automated access)
- https://www.justdial.com/Thiruvananthapuram/IPhones-Repair-Lab-Statue-Junction/0471PX471-X471-140513104020-J5U5_BZDET/reviews : 4.6 from 118 ratings and complaint theme (search extract)
- https://yappe.in/kerala/thiruvananthapuram/irepairlab/335795 : phone and floor, carried over from the batch file; page not opened
- https://www.gsmspecs.com/service-center/samsung/thiruvananthapuram : Mobile Lab address
- https://threebestrated.in/cell-phone-repair-in-thiruvananthapuram-kl : The Phone Repairs and The Mobile Care
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : Meta's rules: service messages charged from 1 Oct 2026 after 1,000 free per number per month; utility messages in the window also charged
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : India rates before GST (₹0.8631 marketing, ₹0.115 utility and service). Meta's own rate-card file was not opened
- https://platform.claude.com/docs/en/about-claude/pricing : AI model prices
- https://www.ovhcloud.com/en-in/vps/ : server price, excluding GST
- https://freepressjournal.in/business/rupee-erases-early-gains-to-close-at-9242-weak-equities-strong-dollar-fuel-currency-woes : ₹92.42 per dollar, 21 Dec 2026 (provisional)
