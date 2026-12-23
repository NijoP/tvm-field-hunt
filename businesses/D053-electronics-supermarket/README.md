# Electronics supermarket
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D053, left side of the road |
| Category | Electronics shop (exact product range not confirmed) |
| Where | MG Road, opposite Govt. Ayurveda College, Pulimoodu, 695001 |
| Phone | 0471 2330987 (directory listing; call to confirm) |
| Website | none found |
| Open 25 Dec | likely |
| Owner on site | likely |
| Priority | 4/5 in the batch; suggest 2/5 until the product range is known |
| Confidence | name and location verified in several sources; everything else is thin |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Electronics%20supermarket%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.4914365,76.9474508) |

## 1. The business
Listed as **Electronics Super Market**. A directory classes it as an electronics shop, opening at 10:00 on working days. Vendor data in a document on the IIST website also lists it at "Opp. Govt. Ayurveda College, M.G. Road", which suggests it has been registered as an institutional supplier.

Whether it sells components, home electronics or computers: not found. Prices, website, branches, ordering method and a dependable review count: not found. A search summary mentions a similarly named shop at Elankath Complex, Overbridge; whether it is a branch or an old address is unknown.

OpenStreetMap tags it as a supermarket, probably because of the name. **Look at the shelves before pitching.**

## 2. Its market
The shop sits on a busy retail stretch: OpenStreetMap shows Pothys, Max, Bhima and Kalyan Jewellers nearby. Buyers could be walk-in shoppers, technicians, students or government institutions (hypothesis). Named alternatives:
- **Vrinda Electronics, Thakaraparambu:** a component trader that lists Arduino boards online. Better at being found by product.
- **Lakshmi Electricals, near Ayurveda College Junction:** a Havells-authorised dealer; overlaps only if this shop sells electrical goods.
- **Reliance Digital, MG Road, Chalai:** a national chain; competes only on home electronics.

Distances were not measured. College project season and the March government year-end would matter if it sells components (hypothesis).

## 3. Finances
Public figures: not found. No registered company was identified.

**ESTIMATE, not fact:** 30-60 bills/day x ₹500 average x 300 days = ₹45 lakh to ₹90 lakh a year. Both inputs are guesses because the product range is unknown; this is the weakest estimate in the batch.

Likely costs: stock, rent on MG Road, salaries. Margin may leak through dead stock, out-of-stock enquiries and late institutional payments (hypothesis). **Question that replaces this:** "Kooduthal vilkkunnathu enthaanu, oru divasam ethra bill?"

## 4. Current bottlenecks
**Observed**
- No website, product list or online catalogue was found.
- The phone number was missing from the map entry, and little current information is public.

**Hypothesis**
- Staff answer repeated "do you have this?" calls.
- Quotations to colleges and offices are not chased.
- AMC renewals may not apply at all; nothing found shows that the shop sells service contracts.

## 5. The fix: an autonomous AI system
**Stock Enquiry and Quotation Assistant** (replaces the AMC idea unless the owner confirms AMC work)
1. A customer sends a part name or photo on WhatsApp.
2. The assistant matches it to the shop's list and replies with price and availability, or asks staff.
3. For an institution, it collects quantity, GST details and delivery place and drafts a quotation.
4. The owner approves; the quotation goes out.
5. Follow-ups go on days 3 and 7 until the buyer says yes or no.
6. Items asked for but not stocked are listed weekly as a buying guide.

**Staff keep:** prices, discounts, credit, technical advice. **Needs:** a stock or price list (even a photographed register), a quotation format, a WhatsApp number.

**7 days:** enquiry replies for the 100 commonest items. **30 days:** quotation drafts, follow-up, weekly missed-item list.

## 6. Cost of building it
Assumed monthly volume: 1,500 AI replies (WhatsApp "service" messages), 400 utility and 0 marketing messages. Check it after week 1.

| Item | Amount |
|---|---|
| Build effort | 40-50 hours of the founder's own time (not costed) |
| One-off cash outlay | test SIM and recharge ₹500; test messages ₹300 (allowances) = ₹800 |
| WhatsApp messages | 500 service after 1,000 free and 400 utility at ₹0.115; 0 marketing at ₹0.8631 = ₹104/month |
| AI replies | 1,500 x ₹0.039 = ₹59/month (Claude Haiku 5.5, $0.10/$0.50 per million tokens; 3,000 in + 250 out each; ₹92.42 per dollar) |
| Server and phone line | OVHcloud VPS-1 from ₹420 + line ₹200 (allowance) = ₹620/month |
| Monthly running cost | ₹782 + 18% tax + 15% contingency = ₹1,062 |
| 12-month running total | ₹12,741 |
| Price to the client | ₹40,000 for 12 months (AMC + Quote Follow-up System, 12 months) |
| **Cash margin over 12 months** | ₹40,000 - ₹12,741 - ₹800 = **₹26,459**, before founder time and income tax |

The listed price covers the running cost, but leaves only about ₹588 per founder hour in year one. If the cheaper model handles Malayalam poorly and every reply needs Claude Sonnet 5.6 (₹0.79 each), the 12-month running total becomes ₹30,970 and the margin ₹8,230. Direct connection to Meta is assumed; a reseller platform adds its own fee. **A lower price is still advised:** the benefit in section 7 does not support ₹40,000. A ₹15,000 starter with enquiry replies only, capped at 500 a month, would cost about ₹10,416 a year to run.

## 7. How it helps and grows the business
The gain would be fewer lost enquiries and quotations that get an answer.

**Conservative figure:** 3 more quotations/month x ₹2,500 = ₹7,500 sales, or ₹90,000/year. At an assumed 15% margin, ₹1,125/month. **Payback on ₹40,000: about 36 months, which is not a fair sale.** At ₹15,000 it is about 13 months. The full package makes sense only if the shop wins institutional orders of roughly ₹22,500 or more a month in extra sales at that margin.

**Month 1 proof:** enquiries logged; share answered within 10 minutes; quotations sent and won; most-requested missing items.

## 8. How to pitch it
> "Chetta, 'ee saadhanam undo?' ennu WhatsApp-il chodichaal udane price-um stock-um parayaan oru system undaakkaam. College, office quotation koduthaal marannu pokaathe follow-up cheyyum. Aadyam cheruthaayi oru maasam nokkaam."

**Ask first:** "Ivide kooduthal vilkkunnathu enthaanu, college/office quotation varaarundo?" If the answer is no quotations, thank them and leave a card.

**Likely objection:** "Ivide ellaam nerittu varunna customers aanu." **Answer:** "Sheri. Appo chodichittu kittaathe poya items-inte list maathram oru aazhcha eduthu nokkaam."

Do not mention AMC unless they do.

## Sources
- https://thiruvananthapuram.idbf.in/276663/electronics-super-market : name, address, phone, 10:00 opening (search extract; page refused automated access)
- https://www.iist.ac.in/sites/default/files/2025-06/tender_info.pdf : vendor-list entry with name and address (file metadata dates it to 2018)
- https://www.openstreetmap.org/way/798760419 : map position and neighbouring shops
- https://www.indiamart.com/vrinda-electronics/aboutus.html : Vrinda Electronics (search extract)
- https://partners.havells.com/ : Lakshmi Electricals dealer listing (search extract)
- https://www.bajajfinserv.in/bmall/reliance-digital-in-mahatma-gandhi-rd-chalai-bazaar/dsf : Reliance Digital location (search result)
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : Meta's rules: service messages charged from 1 Oct 2026 after 1,000 free per number per month; utility messages in the window also charged
- https://www.freepressjournal.in/tech/how-much-does-india-have-to-pay-for-whatsapp-messages-from-october-1 : India rates before GST (₹0.8631 marketing, ₹0.115 utility and service). Meta's own rate-card file was not opened
- https://platform.claude.com/docs/en/about-claude/pricing : AI model prices
- https://www.ovhcloud.com/en-in/vps/ : server price, excluding GST
- https://freepressjournal.in/business/rupee-erases-early-gains-to-close-at-9242-weak-equities-strong-dollar-fuel-currency-woes : ₹92.42 per dollar, 21 Dec 2026 (provisional)
