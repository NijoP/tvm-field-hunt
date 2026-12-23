# Guardian Health Care
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | B066, side of the road not known |
| Category | home nursing & equipment rental |
| Where | Pazhaya Road, near Arya's Hotel, Medical College |
| Phone | +91 70256 96411 (also WhatsApp); +91 97474 24193; taxi: +91 94472 20651, +91 75105 40651 |
| Website | https://hitvm.in/business/guardianhealthcare.html (page on a local directory, not its own domain) |
| Open 25 Dec | likely (not confirmed) |
| Owner on site | likely (not confirmed) |
| Priority | 5/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Guardian%20Health%20Care%2C%20Thiruvananthapuram) |

## 1. The business
A home-care agency at Pazhaya Road, near Arya's Hotel, Medical College (695011). Its directory page lists 24/7 nursing and patient care, palliative and elderly care, maternity and baby care, physiotherapy at home, blood-sample collection, a patient taxi, and rental of wheelchairs, hospital beds, oxygen concentrators and surgical instruments.

- **Prices:** none published.
- **Scale, branches, staff numbers, licences:** not found.
- **Reviews:** none found.
- **Reach today:** phone and a "Chat on WhatsApp" button on the directory page. The taxi has separate numbers.

## 2. Its market
**Customers:** families of patients leaving hospital, elderly people living alone, and relatives abroad arranging care. The Medical College area is the natural catchment (inference from the address).

**Competitors (exact distances not established):**
- MedRent Thiruvananthapuram: equipment rental with its own site and WhatsApp ordering; one-month prepaid minimum; no prices shown.
- KIMSHEALTH home care: hospital brand and doctors, but by appointment, with nursing listed 07:00-20:00. **Guardian's 24/7 claim is the clear difference.**
- Medifyhome: national site that publishes prices.
- Thooval Premium Home Health Care and Lifecare Health Service, Kumarapuram: directory listings.

**Demand** is steady all year. Hypothesis: urgent requests cluster around hospital discharge and nights.

## 3. Finances
No public figures found. Public filings: not found. No registered company name could be identified, so there was nothing to look up.

**Price markers (Medifyhome, a competitor):** 24-hour elderly care ₹26,000-29,000 for 30 days; foldable wheelchair ₹999; hospital beds ₹2,999-8,999; 5-litre oxygen concentrator ₹3,999. Rental prices are its general rates, taken here as monthly.

**ESTIMATE, gross billing:** 10-30 active care placements x ₹26,000-29,000 x 12 = ₹31 lakh to ₹1.04 crore; plus 10-40 items on rent x ₹999-3,999 x 12 = ₹1.2 lakh to ₹19 lakh. **Total about ₹32 lakh to ₹1.24 crore a year.** Placement and rental counts are assumptions. Most care billing goes out again as carer wages.

**Margin leaks (hypothesis):** rentals that run past their due date unpaid, idle equipment, carers unassigned between cases.

**One question that replaces this:** "Ippol ethra patients-inu staff und, ethra item rent-il und?"

## 4. Current bottlenecks
**Observed**
- No own website; the only page found sits on a shared directory.
- Nine services and four phone numbers on one page, with no prices and no enquiry form noted.
- No public reviews found, so a worried family has nothing to check.

**Hypothesis**
- Night enquiries wait until morning and go to whoever replies first.
- Rental due dates and duty rosters are kept in a notebook or in one person's head.

## 5. The fix: an autonomous AI system
**Name: Guardian Care Desk**

1. A family messages at any hour.
2. The agent replies at once and asks: what care, which area, from when, how many hours, male or female carer.
3. If the message suggests an emergency, it says to call 108 and alerts the on-call person. It never gives medical advice.
4. It sends the approved price range and a summary to the coordinator.
5. The coordinator confirms a carer; the agent sends the family the details.
6. For rentals it records item, deposit and due date, then reminds the family 3 days before, offering renewal or pickup.
7. Each evening it sends tomorrow's duty list and flags unfilled shifts.

**Stays with staff:** choosing and checking carers, clinical questions, final price, collecting money.
**Needs:** the WhatsApp number, price ranges, carer list, rental register, one on-call contact. Health details need consent and limited access.
**7 days:** 24-hour enquiry capture with coordinator alerts.
**30 days:** rental reminders, roster, own website, review requests.

## 6. Cost of building it
| Item | Figure |
|---|---|
| Build effort | 35-45 hours of the founder's own time, plus about 2 hours a month of support (planning assumption) |
| One-off cash | ₹2,061: .in domain ₹1,061 (₹899 + 18% GST), SIM, QR stand and local travel ₹1,000 (assumption) |
| Monthly: server | ₹1,179 (Hostinger KVM 1 at the ₹999 renewal rate + 18% GST, not shared with other clients) |
| Monthly: AI | ₹559 (600 AI replies at ₹0.93 each: 3,000 input + 250 output tokens on Claude Sonnet 5.6 at $2/$10 per million, ₹92.82 per dollar, + 18% GST) |
| Monthly: WhatsApp | ₹41 (300 utility messages at ₹0.115; no marketing messages, + 18% GST; the 600 replies fit in the 1,000 free service messages a month) |
| Monthly total | ₹1,778 |
| 12-month running total | ₹21,337; with one-off cash ₹23,398 |
| Price to the client | ₹50,000 for 12 months (Home Care Growth Pack: enquiry assistant, rental reminders, roster, website, 1 year) |
| Cash margin over 12 months | ₹26,602, before paying for the founder's time: about ₹386-₹451 per hour |

The price covers the running cost.  Volumes are assumptions; the server can be shared across clients, which would cut the largest line. Card or UPI gateway fees, where used, are the client's own cost.

## 7. How it helps and grows the business
**Mechanism:** a fast answer at night wins cases, and reminders keep rentals paid or returned.

**Conservative 12-month figure:** 1 extra month-long placement a month x ₹26,000 x 20% agency margin (assumed) = ₹5,200 a month, **about ₹62,400 a year gross**. Payback on ₹50,000 takes about **9.6 months**. Rental recoveries would be extra and are not counted. If the agency margin is nearer 10%, it needs 2 such placements a month.

**Measure in month 1:** enquiries between 8 pm and 8 am, reply time, enquiries turned into cases, overdue rentals recovered.

## 8. How to pitch it
> "Raathri 2 manikku varunna enquiry-kkum udane reply pokum, case vere aalkku pokilla. Wheelchair, bed, oxygen rental-inte due date system thanne orkkum. Final decision eppozhum ningaludethu thanne."

**Ask first:** "Raathri varunna WhatsApp message-inu ippol aaraanu reply cheyyunnathu, ethra neram edukkum?"

**Likely objection:** "Patient kaaryam aanu, machine samsaarichaal shariyaakilla." **Answer:** "Medical advice onnum system parayilla. Details eduthu ningale vilikkum; emergency aanenkil 108 vilikkaan parayum."

## Sources
- https://hitvm.in/business/guardianhealthcare.html : services, address, all phone numbers, WhatsApp link
- https://medicalrentaltrivandrum.web.app/ : MedRent offer and terms
- https://www.kimshealth.org/trivandrum/home-care : KIMSHEALTH services and hours
- https://medifyhome.com/?p=509435 : care prices on its Trivandrum page
- https://medifyhome.com/?p=45981 : equipment rental prices
- https://www.quickerala.com/trivandrum/kumarapuram/thooval-premium-home-health-care/472224 : Thooval listing (search result only)
- https://www.quickerala.com/trivandrum/home-nursing/home-nursing-service/sbct-7383-dt-12 : Lifecare listing (search-result summary)
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : WhatsApp India rates (₹0.115 utility and service, ₹0.8631 marketing), 18% GST, 1,000 free service messages
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md : Meta's own page, confirming the per-message model and the free tier (it links to the rate card but does not print the India amounts)
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 price
- https://zoutons.com/news/hostinger-renewal-price-december-2026 : server price (third-party price tracker)
- https://open.er-api.com/v6/latest/USD : exchange rate, 23 Dec 2026
- https://zoutons.com/news/hostinger-domain-price-india-2026 : .in domain renewal price (third-party price tracker)
