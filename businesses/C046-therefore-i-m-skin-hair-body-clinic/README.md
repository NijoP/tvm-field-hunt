# Therefore I'm (Skin, Hair & Body Clinic)
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | C046, left side of the road |
| Category | clinic |
| Where | Ground Floor, Unispace, Pattom-Kowdiar Road, Kuravankonam |
| Phone | +91 90723 44011 (clinic website); +91 90722 42222 appears in a directory |
| Website | https://www.thereforeim.in (clinic and booking); https://thereforeim.com (product shop) |
| Open 25 Dec | unknown; the website lists Mon-Sat 9:00-19:00 and 25 Dec is a Friday |
| Owner on site | unlikely; corporate office is in Kochi |
| Priority | 4/5 in the batch; suggest 3/5, because it is a chain with booking already online |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Therefore%20I%27m%20%28Skin%2C%20Hair%20%26%20Body%20Clinic%29%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.522609,76.950412) |

## 1. The business
**This is a chain branch, not a single clinic.** Therefore I'm began in 2015 in Thrissur as "Hair Fair", took its present name in 2021 and opened a corporate office in Kochi. The About page says seven clinics in five cities; the locations page lists six, including this one.

It treats skin, hair, body and wellness concerns. Its site says most PRP hair patients take 6-8 sessions, 3-4 weeks apart, then maintenance. Consultation carries a ₹500 registration fee. It also sells its own products, for example a face wash at ₹390, Skin Collagen at ₹1,315 and a hair bundle at ₹2,290. Treatment prices: not found.

**Booking already works online:** patients pick clinic, date and time, log in with a WhatsApp code and pay by Razorpay or at the clinic. The baseline claim that no booking exists was wrong.

## 2. Its market
Customers are likely higher-income residents of Kowdiar, Kuravankonam and Pattom, and brides before the wedding season (hypothesis). Named competitors:
- **Au Naturale Specialist Clinics, Pattom-Kowdiar Road, Kuravankonam:** dermatology, cosmetology and surgery on the same road.
- **Dr Yogiraj Centre, Pattom:** led by a named dermatologist; ₹850 consultation in one directory.

Therefore I'm is stronger on online booking and its own products. A single-doctor clinic may offer more continuity with one doctor (hypothesis).

## 3. Finances
The operator is Nilufer Aesthetics Private Limited (CIN U74993KL2018PTC052775), incorporated 5 April 2018, active, with ₹2 lakh paid-up capital. An aggregator's table shows **total income of ₹4,19,14,195 for FY 2024-25**, but the same page also gives a ₹10-100 crore band, so treat the figure as unverified. It covers the whole company, not this branch.

**ESTIMATE for this branch, not fact:** ₹4.19 crore / 6 clinics = about ₹70 lakh, if clinics were equal and product sales nil. A range of ₹45-90 lakh is reasonable only on that basis.

Main costs: doctors, therapists, devices, consumables, rent, advertising. Margin leaks when patients stop mid-course. **Question:** "6-session course edukkunnavaril ethra per complete cheyyunnu?"

## 4. Current bottlenecks
**Observed**
- The callback form promises a reply "within one working day", which is slow for someone comparing clinics.
- The clinic and product shop run on two separate websites.
- Two phone numbers are in public use.

**Hypothesis**
- Multi-session patients drop out midway.
- Product buyers are not prompted when a refill is due.
- Branch staff send reminders by hand.

## 5. The fix: an autonomous AI system
**Course Completion and Refill Assistant** (an addition to the existing booking system)
1. When a session is marked complete, the next one is proposed at the doctor's chosen interval.
2. The patient confirms or changes the slot on WhatsApp.
3. A missed session triggers two polite messages, then a call task for staff.
4. A callback request gets an instant reply, basic answers and a slot offer.
5. Product customers receive a refill prompt near the expected finish date.
6. The branch manager sees unfinished courses every Monday.

**Staff keep:** diagnosis, treatment choice, side effects, photographs, prices. **Needs:** head-office approval, export or API access to the booking system and shop, course intervals, patient consent.

**7 days:** instant callback reply plus reminders from a branch spreadsheet. **30 days:** booking-system link, refill flow, weekly report.

## 6. Cost of building it
Assumed monthly volume: 2,500 AI replies (WhatsApp "service" messages), 1,500 utility and 1,000 marketing messages. Check it after week 1.

| Item | Amount |
|---|---|
| Build effort | 45-60 hours of the founder's own time (not costed) |
| One-off cash outlay | test SIM and recharge ₹500; test messages ₹300 (allowances) = ₹800 |
| WhatsApp messages | 1,500 service after 1,000 free and 1,500 utility at ₹0.115; 1,000 marketing at ₹0.8631 = ₹1,208/month |
| AI replies | 2,500 x ₹0.039 = ₹98/month (Claude Haiku 5.5, $0.10/$0.50 per million tokens; 3,000 in + 250 out each; ₹92.42 per dollar) |
| Server and phone line | OVHcloud VPS-1 from ₹420 + line ₹200 (allowance) = ₹620/month |
| Monthly running cost | ₹1,926 + 18% tax + 15% contingency = ₹2,614 |
| 12-month running total | ₹31,368 |
| Price to the client | ₹75,000 for 12 months (Skin Clinic Annual: booking + course reminders + product refill flow) |
| **Cash margin over 12 months** | ₹75,000 - ₹31,368 - ₹800 = **₹42,832**, before founder time and income tax |

The listed price covers the running cost, but leaves only about ₹816 per founder hour in year one. If the cheaper model handles Malayalam poorly and every reply needs Claude Sonnet 5.6 (₹0.79 each), the 12-month running total becomes ₹61,749 and the margin ₹12,451. Direct connection to Meta is assumed; a reseller platform adds its own fee.

## 7. How it helps and grows the business
Filling booked courses is cheaper than advertising for new patients.

**Conservative figure:** 5 recovered sessions/month x ₹2,000 (assumed price) = ₹10,000/month or ₹1,20,000/year in revenue. At an assumed 60% contribution, ₹6,000/month. **Payback on ₹75,000: about 12.5 months, just outside the term.** About 6 recovered sessions a month are needed to break even within the year. If the actual session price is higher, payback shortens.

**Month 1 proof:** open courses; overdue sessions; sessions recovered; callback reply time; refill orders.

## 8. How to pitch it
> "Online booking ningalkku already nannaayi undu, athu maattenda. Course pakuthiyil nirthunna patients-ne thirichu konduvaraan aanu njangal varunnathu. Maasam aaru session recover aayaal oru varshathil cost thirichu kittum."

**Ask first:** "Kochi office aano ivide thanne aano ithu theerumaanikkunnathu?" Then ask about course completion.

**Likely objection:** "Head office-inu CRM undu." **Answer:** "Nallathu. Ee branch-il maathram oru maasam overdue patients-inte list vechu test cheyyaam, result Kochi-kku ayakkaam."

Treat this visit as a way to get the Kochi contact, not a same-day close.

## Sources
- https://www.thereforeim.in/our-locations : address, phone, hours, branch list
- https://www.thereforeim.in/book-a-consultation : booking steps, ₹500 fee, payment
- https://www.thereforeim.in/about-us : history, Kochi office, clinic count
- https://www.thereforeim.in/ : treatment courses
- https://www.thereforeim.in/talk-to-an-expert : callback promise
- https://thereforeim.com/ : product prices and company name (search extracts; the shop blocks automated visits)
- https://qorpiq.com/company/nilufer-aesthetics-private-limited/U74993KL2018PTC052775 : company data, conflicting revenue figures
- https://www.whatclinic.com/beauty-clinics/india/trivandrum : Au Naturale (search extract)
- https://threebestrated.in/dr-k-yogiraj-mbbs-md-dv-dermatologist-doctors-thiruvananthapuram-kl-q345G : Dr Yogiraj fee (search extract)
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : Meta's rules: service messages charged from 1 Oct 2026 after 1,000 free per number per month; utility messages in the window also charged
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : India rates before GST (₹0.8631 marketing, ₹0.115 utility and service). Meta's own rate-card file was not opened
- https://platform.claude.com/docs/en/about-claude/pricing : AI model prices
- https://www.ovhcloud.com/en-in/vps/ : server price, excluding GST
- https://freepressjournal.in/business/rupee-erases-early-gains-to-close-at-9242-weak-equities-strong-dollar-fuel-currency-woes : ₹92.42 per dollar, 21 Dec 2026 (provisional)
