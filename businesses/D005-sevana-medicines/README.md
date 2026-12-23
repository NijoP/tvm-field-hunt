# Sevana Medicines
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D005, right side of the road |
| Category | Pharmacy |
| Where | MG Road, Palayam, 695033 (listings also say opposite Palayam Market) |
| Phone | +91 92872 00843 (Mappls listing) |
| Website | https://www.sevanamedicines.com (Sevana chain; link to this branch not confirmed) |
| Open 25 Dec | likely (listed 9:00 AM to 8:30 PM daily), not confirmed |
| Owner on site | unlikely if this is a chain branch; expect a manager |
| Priority | 4/5 |
| Confidence | location and hours good; ownership not confirmed |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Sevana%20Medicines%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.5031544,76.9505207) |

## 1. The business
A pharmacy using the Sevana Medicines name, listed as open 9:00 AM to 8:30 PM every day.

**It is probably part of a chain, so ask first.** Sevana is the brand of A M Pharmaceuticals (India) Pvt Ltd. The company says it began in Thrissur in 2003, is a discount pharmacy chain, and has 60+ branches and 20,000 customers a day. The store list on its website shows only Ernakulam, Kottayam and Thrissur branches, so the link to Palayam is **not proven**.

- **Other shops in the city using the name:** Kesavadasapuram, Pazhavangadi and Killippalam.
- **Prices:** reviewers of the Pazhavangadi shop mention prices below MRP. Discounts at Palayam: not found.
- **Rating:** Justdial showed 3.2 from 35 ratings in a search snapshot.
- **How customers buy:** walk-in and phone. The Kesavadasapuram listing mentions home delivery.

## 2. Its market
Customers are likely to be market shoppers, university and office staff, and long-term patients from nearby areas (hypothesis). Repeat medicines for blood pressure and diabetes give steady demand; fever seasons add peaks.

Nearby competition, from OpenStreetMap:
- **Neethi Medical Store**, about 60 m away: the direct comparison for price-conscious buyers.
- **Statue Medical Stores**, about 630 m away.
- **Manju Medicals**, about 790 m away, tagged 24/7: wins on late hours.

Online pharmacies also compete on discounts.

## 3. Finances
**Public figures, for the company and not this shop:** A M Pharmaceuticals (India) Pvt Ltd, CIN U24233KL2010PTC026018, is active and was incorporated on 17 May 2010. Tracxn puts its revenue in the ₹100-500 crore band for the year to March 2025.

**ESTIMATE for one average branch, only if Palayam belongs to the chain:**
- 20,000 customers a day / 60 branches = about 333 a day
- 333 x ₹250 to ₹400 a bill x 30 days = about ₹25 lakh to ₹40 lakh a month

The bill value is a guess and Palayam may differ from the average. One question replaces it: "Oru divasam ethra bill varum?"

Retail margin on price-controlled medicines is about 16%, and a discount shop keeps less. Expiry and discounts are where margin leaks.

## 4. Current bottlenecks
**Observed**
- At the Pazhavangadi shop, a customer waited an hour while a medicine was fetched from elsewhere, and another found billing staff impolite. These are not Palayam reviews.
- The chain's website offers prescription upload but shows no Thiruvananthapuram store in its list.
- The 3.2 Justdial rating is weaker than the 4.3 magicpin shows for the Kesavadasapuram shop.

**Hypothesis**
- Regular patients get no reminder before their medicines run out.
- Near-expiry stock is found by hand, too late to move to another branch.

## 5. The fix: an autonomous AI system
**Name: Sevana Refill Assistant**

1. At billing, a regular customer agrees to reminders, and staff record the number of days supplied.
2. Five days before the medicine runs out, the assistant sends a WhatsApp reminder.
3. The customer replies "yes", or sends a new prescription photo.
4. The assistant prepares the order, checks it against the stock file and alerts the pharmacist.
5. After the pharmacist approves, it sends the pickup time.
6. Each week it lists stock expiring within 90 days.

**Stays with staff:** checking prescriptions, substitutions, dispensing, all medical advice. The assistant must never recommend a medicine.
**Needs:** billing and stock export, written customer consent for health data, head office approval if it is a chain branch.
**First 7 days:** refill reminders for 50 consenting customers.
**By 30 days:** reply handling, pharmacist queue, weekly expiry list.

## 6. Cost of building it
| Item | Working | Amount |
|---|---|---|
| Build effort | founder's own time, not costed in cash | 35-45 hours |
| One-off cash: QR cards and local travel | assumption, get a quote | ₹1,000 |
| AI replies, monthly | 300 replies x ₹1.49 | ₹446 |
| WhatsApp marketing messages, monthly | 0 x ₹0.8631 | ₹0 |
| WhatsApp utility messages, monthly | 600 x ₹0.115 | ₹69 |
| WhatsApp service replies, monthly | 500 sent, first 1,000 free, then ₹0.115 | ₹0 |
| Server, monthly | one small VPS at its renewal rate | ₹999 |
| GST at 18% on the monthly items | ₹1,514 x 18% | ₹272 |
| **Monthly running cost** | | **₹1,786** |
| **12-month running total, with one-off cash** | ₹1,786 x 12 + ₹1,000 | **₹22,432** |
| Price to the client | from the batch file | ₹30,000 |
| **Cash margin over 12 months** | before the founder's time and tax | **₹7,568** |

The volumes are assumptions. An AI reply is budgeted at 6,000 input and 400 output tokens on Claude Sonnet 5.6 ($2 / $10 per million tokens) at ₹92.82 per dollar. Two ways to lower the total: Claude Haiku 5.5 ($0.10 / $0.50) brings it to ₹16,438, if its Malayalam passes your own test; sharing one server across five clients brings it to ₹11,115.

The listed ₹30,000 covers running costs for one branch with a small margin. It would not cover several branches. For a chain, suggest a paid one-branch pilot at ₹30,000, then a price per branch.

## 7. How it helps and grows the business
The gain is regular patients refilling here every month instead of drifting to another shop.

- 15 extra refills a month x ₹300 = ₹4,500 in sales. At an assumed 12% margin that is only ₹540 a month, or ₹6,480 a year. **That does not repay ₹30,000.**
- Break-even needs about 70 extra refills a month (70 x ₹300 x 12% = ₹2,520).
- With 600 reminders a month, that means about 12% bringing a refill that would otherwise be lost. This is unproven. **Payback in that case: about 12 months.**

Lead with customer retention, not quick profit.

**Measure in month 1:** reminders sent, refills collected, and how many had lapsed before.

## 8. How to pitch it
> "Sir, BP, sugar marunnu theerunnathinu anchu divasam munpu customer-inu WhatsApp reminder pokum. Avar vere kadayil pokaathe ivide thanne varum; pharmacist approve cheythaal mathi."

**Ask first:** "Ee branch-inte software-um offers-um theerumaanikkunnathu ivideyaano, head office-ilaano?"

**Likely objection:** "Head office decides everything."
**Answer:** "Sheri, oru branch-il pilot cheyyaam. Aareyaanu vilikkendathu ennu paranjaal njan avarodu samsaarikkaam."

If it is a chain branch, the goal of the visit is the head office contact, not a sale.

## Sources
- https://www.mappls.com/place-sevana+medicines-mahatma+gandhi+road-palayam-thiruvananthapuram-kerala-695033-o1zs6l@zdata=OC41MDMyMjQrNzYuOTUwNTExKzE3K28xenM2bCsred : this shop's address, phone, hours
- https://www.sevanamedicines.com/ , https://www.sevanamedicines.com/blank-4 , https://www.sevanamedicines.com/stores : chain facts and store list
- https://www.tofler.in/a-m-pharmaceuticals-india-private-limited/company/U24233KL2010PTC026018 : company registration
- https://tracxn.com/d/legal-entities/india/a-m-pharmaceuticals-india-private-limited/__olQ4aWZZjpG1kOHISyOeUXwsIbnXf3QuCHCbYzPLSdQ : revenue band
- https://www.lentlo.com/businesses/sevana-medicals : Pazhavangadi shop reviews
- https://magicpin.in/Thiruvananthapuram/Kesavadasapuram/Pharmacy/Sevana-Medicines/store/1012277 : Kesavadasapuram shop, 4.3 from 15, home delivery
- https://city.webindia123.com/d-t/kerala/thiruvananthapuram/sevana-medicines-killippalam/11457/ : Killippalam shop
- https://www.justdial.com/Thiruvananthapuram/Sevana-Medicines-Opposite-Palayam-Market-Palayam/0471PX471-X471-170723150205-V3N9_BZDET : 3.2 from 35, read in a search snapshot
- https://thesouthfirst.com/health/chemists-to-shut-shops-as-online-pharmacies-slash-prices-and-corner-the-market/ : retail margin of about 16%, online discounts
- https://www.openstreetmap.org/node/7365925427, https://www.openstreetmap.org/node/7365925430, https://www.openstreetmap.org/way/800224805, https://www.openstreetmap.org/node/13999301202 : this shop and competitors
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : WhatsApp per-message charging, 1,000 free service messages per number per month. The INR rate card linked there (effective 1 October 2026) gives India marketing ₹0.8631, utility ₹0.115, service ₹0.115
- https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026 : second source for the same India rates, and 18% GST on top
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 and Haiku 5.5 token prices
- https://www.hostinger.com/in/vps-hosting : KVM 1 server, ₹599 a month if 24 months are prepaid (₹14,376), renewing at ₹999
- https://open.er-api.com/v6/latest/USD : ₹92.82 per US dollar, 23 December 2026
