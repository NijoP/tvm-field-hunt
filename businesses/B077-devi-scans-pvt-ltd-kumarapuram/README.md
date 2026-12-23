# Devi Scans Pvt Ltd (Kumarapuram)
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | B077, right side of the road |
| Category | scan centre & lab |
| Where | Medical College-Kumarapuram Road, opp. Medical College High School |
| Phone | 0471 407 2786 / 0471 407 2725; customer care +91 80866 73866 |
| Website | https://www.deviscans.com |
| Open 25 Dec | likely, but hours conflict (24 hours, or 6 am to 10 pm); call first |
| Owner on site | unknown; this is the head office, so ask for administration or the Managing Director |
| Priority | 4/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Devi%20Scans%20Pvt%20Ltd%20%28Kumarapuram%29%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.518329,76.92826) |

## 1. The business
The head office of a Kerala diagnostic chain that says it began in 1984. Its website lists about 40 locations. The earlier note that no official website exists was wrong: it is deviscans.com.

- **Services:** MRI, CT, ultrasound, DEXA, mammography, X-ray, echo, TMT, ECG, EEG, dental OPG, a full laboratory and home collection.
- **Accreditation:** the site claims NABL, NABH and ISO; a CGHS directory lists it as NABH accredited and CGHS empanelled.
- **Reputation:** 4.2 from 1,491 Google reviews. Justdial about 4.1 from roughly 1,472.
- **Prices:** its own MRI prices were not found. CGHS rates listed: CBC ₹270, lipid profile ₹441.
- **How patients reach it:** phone and doctor referral. The site has "Book Now" and a results portal; no WhatsApp link was found in the home page code.

## 2. Its market
Customers are patients referred from the Medical College area, CGHS and ECHS beneficiaries, insurers and corporate clients. Demand follows referrals more than seasons; fever months should lift lab work (hypothesis).

Competitors in the city (distances not measured):
- **Aarthi Scans**, Thiruvananthapuram: publishes prices, brain MRI ₹3,500 by day and ₹2,750 at night, with online booking. Better on price clarity and booking.
- **Travancore Scans**: also in the CGHS directory.

Devi's strengths are its range, its branches and a 40-year name. Its public weakness is waiting and communication.

## 3. Finances
**Public:** Devi Scans Pvt Ltd, CIN U85195KL1994PTC008358, incorporated 16 November 1994, paid-up capital ₹2.10 crore. Tofler shows revenue up 5.29% and net profit up 15.0% (year not clearly stated) and lists secured charges including Yes Bank ₹13.1 crore and Kotak ₹9.1 crore; the page does not make clear which are still open. Actual revenue is behind a paywall.

**ESTIMATE for one MRI machine only:** 15 to 25 scans a day x ₹3,000 to ₹4,000 x 26 to 30 days = about **₹11.7 lakh to ₹30 lakh a month**. Scan count and machine count are assumptions; the price follows Aarthi's published rates.

Main costs: equipment finance and maintenance, radiologists, staff, power. A machine is a fixed cost, so an empty slot is lost margin.

One question that replaces the estimate: "How many MRI slots a day do you have, and how many go unused?"

## 4. Current bottlenecks
**Observed (individual reviews, not measured rates)**
- An MRI was rescheduled after a machine fault, and the patient felt staff were not open about it.
- A patient with a 12 pm slot reports being scanned at 4:45 pm.
- One reviewer waited over 45 minutes for an X-ray report that was already ready, and says the complaint number was not answered.
- Complaints about changing-room and washroom cleanliness, and reception manner.
- Other reviewers praise polite, quick staff.

**Hypothesis**
- Delays are known at the machine but not passed to waiting patients.
- Complaints reach Google before they reach management.

## 5. The fix: an autonomous AI system
**Slot and Feedback Agent** for the MRI and CT desk at Kumarapuram.

1. Staff enter the day's slots, or the agent reads them from the booking software if access is given.
2. When staff mark a delay or fault, the agent messages every affected patient with the new time and a choice: accept, move or cancel.
3. A cancelled slot is offered to the waiting list at once.
4. When a report is ready, the patient gets a notice, not the medical result itself.
5. Every patient is asked for feedback. Urgent complaints go to the duty manager with a timer. The Google link goes to everyone, never only to happy patients.

**Stays with staff:** medical questions, contrast and implant safety checks, priority for emergencies, reports.
**Needs:** the slot list, a duty-manager contact, patient consent, data-protection sign-off, vendor agreement if software is linked.
**7 days:** manual slot board with delay messages for one MRI machine.
**30 days:** waiting list, report-ready notices, complaint timer, monthly management report.

## 6. Cost of building it
| Item | Working | Amount |
|---|---|---|
| Build effort | founder's own time, estimate; plus about 2 hours a month of support | 70-90 hours |
| One-off cash | no domain needed; printing and test costs ₹1,500 (assumption) | ₹1,500 |
| Hosting, monthly | small VPS at the ₹999 renewal rate + 18% GST | ₹1,179 |
| AI replies, monthly | 3,000 replies x (3,000 input + 200 output tokens) on Claude Sonnet 5.6 = $0.008 each, at ₹100 per dollar + 18% tax | ₹2,832 |
| WhatsApp, monthly | 3,000 service (first 1,000 free, rest at ₹0.115), 4,000 utility at ₹0.115, 0 marketing at ₹0.8631, + 18% GST | ₹814 |
| Monthly running total | | ₹4,825 |
| 12-month running total | running only | ₹57,900 |
| Total cash cost, 12 months | running + one-off | ₹59,400 |
| Price to the client | Slot & Feedback Pack: WhatsApp slot updates, QR complaint alerts, monthly report, 1 year | ₹80,000 |
| **Cash margin over 12 months** | before the founder's time, travel and income tax | **₹20,600** |

The price covers the running cost. Volumes are planning assumptions, not the client's data. Sharing one server across five clients would cut the 12-month cash cost to about ₹48,084. The ₹100 per dollar rate is a buffer over the last close found (₹95.89, 18 September 2026). One WhatsApp reseller quotes higher rates (₹1.09 marketing, ₹0.145 utility), so check the rate card when you sign up.

## 7. How it helps and grows the business
**Mechanism:** fewer patients walk out during a delay, and freed slots are refilled.

**Conservative 12-month figure (assumptions):** 3 saved MRI scans a month at ₹3,500 = **₹1,26,000 in revenue**. At an assumed 80% contribution, about ₹1,00,800.

**Payback:** about 9 to 10 months against ₹80,000. One saved scan a week is enough to beat it.

**Measure in month 1:** patients delayed, patients told before arrival, slots refilled, complaints closed within a day.

## 8. How to pitch it
"Sir, 1984 muthal ulla peru aanu Devi. MRI machine delay aayaal patient ivide vannu kaathirikkunnathinu munpe thanne puthiya time WhatsApp-il ariyikkaam, ozhivaaya slot waiting list-inu kodukkaam. Slot-um rating-um randum safe aakum."

**Ask first:** "MRI delay aayaal ippo patient-ine aaraanu vilichu parayunnath?"

**Likely objection:** "We already have software and a customer care team." **Answer:** "Keep both. This only covers the gap between the machine desk and the waiting patient. Try it on one MRI machine first."

Do not open with the bad reviews. Decisions may need the Managing Director, whom the website names as Noushad Abdul Rahuman.

## Sources
- https://www.deviscans.com/ : history, services, locations, phones, leadership, accreditations, booking and portal links
- https://cghshospitals.com/facility/devi-scans-private-limited-2884 : 4.2 from 1,491, 24 hours, CGHS rates, MRI and cleanliness reviews
- https://in.infoaboutcompanies.com/Catalog/KL/Thiruvananthapuram/Medical-Centre/Devi-Scans : 6 am-10 pm hours, report delay and reception reviews
- https://www.justdial.com/Thiruvananthapuram/Devi-Scans-Pvt-Ltd-Near-Medical-College-Kumarapuram/0471P471STD2001204_BZDET/reviews : 12 pm slot scanned at 4:45 pm; Justdial rating (seen in search results; the page itself refused a direct fetch)
- https://www.tofler.in/devi-scans-pvt-ltd/company/U85195KL1994PTC008358 : incorporation, growth rates, charges
- https://www.zaubacorp.com/DEVI-SCANS-PVT-LTD-U85195KL1994PTC008358 : one of the registry pages behind the paid-up capital figure (seen in search results; the page itself refused a direct fetch)
- https://aarthiscan.com/scans-and-tests/trivandrum/mri-scan/ : competitor MRI prices and booking
- https://cghshospitals.com/facility/travancore-scans-pvt-ltd-2930 : Travancore Scans listing (seen in search results)
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md : WhatsApp charging rules; 1,000 free service messages per number per month; service and in-window utility messages charged since 1 October 2026; INR billing deadline 31 December 2026
- https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026 : India rates, ₹0.8631 marketing and ₹0.115 utility, plus 18% GST (reseller page, not Meta's own rate card)
- https://www.ibtimes.co.in/whatsapp-business-messages-become-paid-october-1-india-prices-rules-what-changes-906727 : ₹0.115 for utility and service messages
- http://m.aisensy.com/blog/whatsapp-per-message-pricing-update-effective-january-1-2026/ : the higher reseller rates
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 at $2 input and $10 output per million tokens
- https://zoutons.com/news/hostinger-vps-price-india-2026 : VPS renewal ₹999 a month before tax
- https://www.deccanherald.com/business/rupee-closes-unchanged-at-9589-against-us-dollar-4150798 : rupee at 95.89 (seen in search results)
- https://support.google.com/contributionpolicy/answer/7400114 : Google bars incentives for reviews and selectively asking happy customers
