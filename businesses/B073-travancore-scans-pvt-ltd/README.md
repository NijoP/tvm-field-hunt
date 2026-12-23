# Travancore Scans Pvt Ltd
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | B073, left side of the road |
| Category | scan centre & lab |
| Where | Oommens Building, Pazhaya Road, Medical College P.O |
| Phone | 0471 2441070 / 2449070 |
| Website | travancorescans.in (still returning a WordPress "critical error", HTTP 500, on 24 Dec 2026) |
| Open 25 Dec | likely (listed open 24 hours) |
| Owner on site | unknown |
| Priority | 4/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Travancore%20Scans%20Pvt%20Ltd%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.519252,76.93149) |

## 1. The business
A diagnostic centre in Oommens Building, open 24 hours according to its listing. Its archived website (December 2024) describes a 1.5 Tesla MRI, multislice CT, an automated laboratory, health packages, home collection, corporate enquiries, a test-booking page, online reports and paramedical education. It is on the CGHS panel and that listing calls it NABH accredited.

CGHS rates shown there: CBC ₹270, ECG ₹158, thyroid test ₹405, HbA1c ₹270, lipid profile ₹441. The centre's private and MRI prices: not found. Other branches: not found. With the website down, patients probably reach it by referral, walk-in and phone.

## 2. Its market
Patients come through the Medical College area, CGHS referrals, insurers and employers. Named competitors:
- **Devi Scans:** 370 m away on the CGHS listing; also on that panel.
- **Hindlabs, Medical College campus:** government-owned HLL's centre, likely the price competitor.
- **Metro Scans, Medical College-Ulloor Road:** its chain advertises 3 Tesla MRI and more than ten branches.

An aggregator quotes roughly ₹3,500-9,500 for MRI by body part in the city, not for this centre. Travancore's strengths are 24-hour service and MRI, CT and lab in one building. Demand follows hospital referrals and pre-insurance or job checkups, not festivals (hypothesis).

## 3. Finances
Travancore Scans Pvt Ltd (CIN U85195KL1994PTC007810) was incorporated on 31 March 1994 and is active. Paid-up capital is ₹49.99 lakh. A filings aggregator puts revenue in the **₹1-10 crore band** for both FY 2023-24 and FY 2024-25; the exact figure is paywalled. It lists five open charges (secured loans). A separate company, Travancore Scans MRI Pvt Ltd, also exists; its role is unconfirmed.

Main costs: equipment finance and maintenance, radiologists, technicians, reagents, power. Margin leaks through idle scanner slots, no-shows and queues that send patients elsewhere. **Question:** "Oru divasam ethra MRI slot, athil ethra ozhinju kidakkum?"

## 4. Current bottlenecks
**Observed**
- The website fails, so its booking, home-collection and report pages are unreachable.
- Reviews on the CGHS listing describe over 2 hours for fasting blood collection (November 2025), over 2 hours for a 10:30 pm MRI without clear updates, and nearly 4 hours for a short test. One reviewer said an emergency delayed an MRI by about an hour but praised price and staff.
- The rating shown is 3.2 from 336 Google reviews.

**Hypothesis**
- Fasting and non-fasting patients share one queue.
- Nobody owns the task of telling waiting patients about a delay.

## 5. The fix: an autonomous AI system
**Travancore Scans Flow Desk**
1. A patient books by WhatsApp, website or reception and receives a token and time.
2. The assistant sends approved preparation instructions and offers fasting patients the earliest slots.
3. Staff tap "running late" or "emergency"; every affected patient gets a new time at once.
4. A patient who cannot wait is offered another slot, and the freed slot goes to the waiting list.
5. When a report is ready, the patient gets a notice to collect it; no medical result is sent in chat.
6. Corporate enquiries go to a named person and are chased until answered.

**Staff keep:** all clinical advice, MRI safety and contrast screening, emergencies, reports. **Needs:** hosting login, slot lengths, preparation sheets, reception tablet, written patient consent for messages.

**7 days:** website restored or replaced with a one-page booking form. **30 days:** tokens, delay alerts, waiting list, corporate follow-up.

## 6. Cost of building it
Assumed monthly volume: 4,000 AI replies (WhatsApp "service" messages), 5,000 utility and 0 marketing messages. Check it after week 1.

| Item | Amount |
|---|---|
| Build effort | 50-65 hours of the founder's own time (not costed) |
| One-off cash outlay | test SIM and recharge ₹500; test messages ₹300; reception tablet stand and signs ₹2,500 (allowances) = ₹3,300 |
| WhatsApp messages | 3,000 service after 1,000 free and 5,000 utility at ₹0.115; 0 marketing at ₹0.8631 = ₹920/month |
| AI replies | 4,000 x ₹0.039 = ₹157/month (Claude Haiku 5.5, $0.10/$0.50 per million tokens; 3,000 in + 250 out each; ₹92.42 per dollar) |
| Server and phone line | OVHcloud VPS-1 from ₹420 + line ₹200 (allowance) = ₹620/month |
| Monthly running cost | ₹1,697 + 18% tax + 15% contingency = ₹2,303 |
| 12-month running total | ₹27,636 |
| Price to the client | ₹75,000 for 12 months (Scan Centre Flow Pack: website repair, WhatsApp slots/tokens, delay alerts, 1 year) |
| **Cash margin over 12 months** | ₹75,000 - ₹27,636 - ₹3,300 = **₹44,064**, before founder time and income tax |

The listed price covers the running cost, but leaves only about ₹766 per founder hour in year one. **Risk:** if the cheaper model handles Malayalam poorly and every reply needs Claude Sonnet 5.6 (₹0.79 each), the running total becomes ₹76,246 and the result is -₹4,546. Test Malayalam replies before signing, cap monthly replies in the contract, or charge about ₹95,000. Direct connection to Meta is assumed; a reseller platform adds its own fee.

## 7. How it helps and grows the business
Restoring the site recovers lost enquiries; delay messages stop waiting patients from walking out.

**Conservative figure:** 8 recovered tests/month x ₹1,500 = ₹12,000/month or ₹1,44,000/year in revenue. With an assumed 50% contribution after reagents and doctor fees, ₹6,000/month. **Payback on ₹75,000: about 12.5 months, slightly beyond the term.** The centre needs about 9 recovered tests a month to break even within the year. One extra MRI a week would change this, so get the real MRI price first.

**Month 1 proof:** waiting time from arrival to collection; website bookings; no-shows; slots refilled; complaints about waiting.

## 8. How to pitch it
> "Sir, website ippo error aanu kaanikkunnathu, athu vazhi varunna booking nashtamaakunnu. Aadyam athu sheriyaakkaam. Pinne WhatsApp token vechaal fasting patients-inu wait kurayum, MRI late aayaal avarkku munkootti message pokum."

**Ask first:** "Website down aayittu ethra naalaayi, booking ippo engane varunnu?"

**Likely objection:** "Emergency varumbol delay ozhivaakkaan pattilla." **Answer:** "Sheriyaanu. Delay maattaan alla, ariyikkaan aanu. Ariyichaal patient kaathirikkum."

Ask reception for the administrator; a company with several directors may need board approval.

## Sources
- https://cghshospitals.com/facility/travancore-scans-pvt-ltd-2930 : hours, rating, reviews, CGHS rates, Devi Scans distance
- https://travancorescans.in/ : HTTP 500 checked directly
- http://web.archive.org/web/20241219071546/https://travancorescans.in/ : services, booking pages, phones as of Dec 2024
- https://qorpiq.com/company/travancore-scans-pvt-ltd/U85195KL1994PTC007810 : incorporation, capital, revenue band, charges
- https://www.insiderbiz.in/company/TRAVANCORE-SCANS-PVT-LTD : registered address and capital (this older page shows no charges)
- https://qorpiq.com/company/travancore-scans-mri-private-limited/U85195KL2003PTC016559 : related company (search extract)
- https://medifyhome.com/?p=79536 : indicative MRI prices; Metro Scans and Hindlabs locations
- https://www.justdial.com/Thiruvananthapuram/3-Tesla-MRI-Scanning-Centres/nct-11275804 : Metro Scans claims (search extract)
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : Meta's rules: service messages charged from 1 Oct 2026 after 1,000 free per number per month; utility messages in the window also charged
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : India rates before GST (₹0.8631 marketing, ₹0.115 utility and service). Meta's own rate-card file was not opened
- https://platform.claude.com/docs/en/about-claude/pricing : AI model prices
- https://www.ovhcloud.com/en-in/vps/ : server price, excluding GST
- https://freepressjournal.in/business/rupee-erases-early-gains-to-close-at-9242-weak-equities-strong-dollar-fuel-currency-woes : ₹92.42 per dollar, 21 Dec 2026 (provisional)
