# Chellam Umbrella Mart
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | A049, left side of the road |
| Category | umbrella / mattress retail |
| Where | Chellam Umbrella Mart, near Pattom Girls High School, Pattom, 695004 |
| Phone | +91 94956 89838 (two directories; call to confirm). Duroflex store line: 080 7182 0262 |
| Website | none found |
| Open 25 Dec | likely (a Friday; directory hours are Monday to Saturday), not confirmed |
| Owner on site | likely |
| Priority | 4/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Chellam%20Umbrella%20Mart%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.5238479,76.939873) |

## 1. The business
An umbrella and bag shop that also hosts a Duroflex Experience Hub.

- **Mattresses:** Duroflex's page for this store shows ₹8,295 (LiveIn) and ₹12,585 (Back Magic Pro), plus pillows at ₹2,234 and a bed at ₹26,316.
- **Reputation:** the Duroflex hub shows 4.8 from 347 reviews, the latest dated 12 December 2026. These are for the mattress hub, not the umbrella counter.
- **Registration:** a business-data site lists "M/S Chellam Umbrella Mart Pattom" as a partnership set up on 23 May 2007, a Udyam micro enterprise whose registered activity is making umbrellas.
- **Hours:** Quickerala lists 9:30 AM to 6:30 PM, closed Sunday. Not confirmed by the shop.
- **How customers reach it:** walk-in, phone, and the call and "schedule a visit" buttons on the Duroflex page.
- **Branches:** a Pazhavangadi shop with the same name appears in search results only. Whether it has the same owners is not verified. Umbrella and bag prices: not found.

## 2. Its market
Customers are likely to be Pattom households, school families and commuters on the main road (hypothesis). Umbrella demand should peak before school reopening and the monsoon; mattress demand should follow house moves and weddings.

Nearby competition, from OpenStreetMap:
- **Indroyal** furniture, about 60 m away: a wider home range, and the first place a mattress shopper can compare.
- **Pepperfry Studio**, about 800 m away: strong online catalogue, open until 8 PM or later.

Duroflex also lists an authorised dealer at Ambalamukku (5.0, but only 11 reviews). Chellam's advantage is 347 reviews and a hub where people can try the mattress.

## 3. Finances
No public revenue figure was found.

**ESTIMATE, monthly sales:**
- Mattresses: 10-25 a month x ₹10,000 = ₹1,00,000 to ₹2,50,000
- Umbrellas and bags: 15-40 bills a day x ₹500 x 26 days = ₹1,95,000 to ₹5,20,000
- Total: about ₹2.95 lakh to ₹7.7 lakh a month

The unit counts and the ₹500 bill are guesses. The ₹10,000 sits between the two listed mattress prices. One question replaces all this: "Oru maasam ethra mattress pokum, average bill ethra?"

Main costs are likely stock, rent, staff and unsold seasonal stock. Margin probably leaks through brand discounts and umbrellas carried past the season (hypothesis).

## 4. Current bottlenecks
**Observed**
- One 3-star review on the Duroflex page says "Not a welcoming experience". It is an exception; most comments praise the staff.
- The visible online presence belongs to Duroflex. No website for Chellam itself was found, and one directory page for it has no products.

**Hypothesis**
- People who try a mattress and say "we will think about it" are not followed up.
- Past umbrella buyers are not on any contact list, so each monsoon starts from zero.

## 5. The fix: an autonomous AI system
**Name: Chellam Follow-up Assistant**

1. A visitor scans a QR code at the mattress display and agrees to WhatsApp messages.
2. The assistant asks size, budget and firmness, then sends the matching models at prices the shop has approved.
3. It follows up on day 2 and day 6, answers questions, and offers a time to visit.
4. When someone is ready to buy, it alerts the shop with a short summary.
5. In May it sends one umbrella offer to customers who opted in.

**Stays with staff:** discounts, stock confirmation, payment, delivery, complaints.
**Needs:** price list, a WhatsApp number, and Duroflex's agreement if its name or offers are used.
**First 7 days:** QR capture and one automatic follow-up for mattress enquiries.
**By 30 days:** full catalogue answers, umbrella customer list, weekly summary to the owner.

## 6. Cost of building it
| Item | Working | Amount |
|---|---|---|
| Build effort | founder's own time, not costed in cash | 40-50 hours |
| One-off cash: QR cards and local travel | assumption, get a quote | ₹1,000 |
| AI replies, monthly | 400 replies x ₹1.49 | ₹594 |
| WhatsApp marketing messages, monthly | 500 x ₹0.8631 | ₹432 |
| WhatsApp utility messages, monthly | 150 x ₹0.115 | ₹17 |
| WhatsApp service replies, monthly | 600 sent, first 1,000 free, then ₹0.115 | ₹0 |
| Server, monthly | one small VPS at its renewal rate | ₹999 |
| GST at 18% on the monthly items | ₹2,042 x 18% | ₹368 |
| **Monthly running cost** | | **₹2,409** |
| **12-month running total, with one-off cash** | ₹2,409 x 12 + ₹1,000 | **₹29,913** |
| Price to the client | from the batch file | ₹30,000 |
| **Cash margin over 12 months** | before the founder's time and tax | **₹87** |

The volumes are assumptions. An AI reply is budgeted at 6,000 input and 400 output tokens on Claude Sonnet 5.6 ($2 / $10 per million tokens) at ₹92.82 per dollar. Two ways to lower the total: Claude Haiku 5.5 ($0.10 / $0.50) brings it to ₹21,921, if its Malayalam passes your own test; sharing one server across five clients brings it to ₹18,596.

The listed ₹30,000 barely covers running costs, leaving almost nothing for 40-50 hours of work. Suggested price: ₹45,000, or keep ₹30,000 only with a shared server and the cheaper model.

## 7. How it helps and grows the business
The gain comes from mattress shoppers who leave undecided and are reminded while still choosing.

- Conservative case: 1 extra mattress a month x ₹12,000 = ₹1,44,000 a year in sales.
- At an assumed 20% margin that is ₹2,400 a month, or ₹28,800 a year.
- **Payback at ₹30,000: about 12.5 months**, so this case alone does not repay the fee within the year. It takes 13 extra mattresses. Umbrella sales would be on top, but are unproven.

**Measure in month 1:** people who scanned, quotes sent, and purchases by those people.

## 8. How to pitch it
> "Chetta, mattress try cheythittu 'aalochikkam' ennu paranju pokunnavare WhatsApp-il nammal thanne follow-up cheyyum. Oru maasam onno rando sale koodi kittiyaal mathi. Mazhakkaalathinu munpu pazhaya customers-inu umbrella offer-um ayakkaam."

**Ask first:** "Mattress nokkiyittu vaangathe pokunnavar aazhchayil ethra per undu?"

**Likely objection:** "Duroflex already sends us leads."
**Answer:** "Athu Duroflex-inte list aanu. Ithu kadayil neritt vannavarude, ningalude swantham list aanu."

## Sources
- https://stores.duroflexworld.com/mattress-shop/thiruvananthapuram/pattom/duroflex-experience-hub-in-pattom-thiruvananthapuram--7RAZio/home : address, phone, prices, 4.8 from 347 reviews, review dates
- https://stores.duroflexworld.com/mattress-shop/thiruvananthapuram/pattom/duroflex-experience-hub-in-pattom-thiruvananthapuram--7RAZio/reviews : review wording
- https://stores.duroflexworld.com/location/kerala/thiruvananthapuram : other Duroflex dealers in the district
- https://www.thecompanycheck.com/org/chellam-umbrella-mart-pattom/1befb3bbaa : partnership, 2007 date, Udyam micro enterprise
- https://www.quickerala.com/trivandrum/pattom/chellam-umbrella-mart/302523 : listed hours
- https://magicpin.in/Thiruvananthapuram/Kesavadasapuram/Other/Chellam-Umbrella-Mart/store/360414 and https://o2osell.com/shops/chellam-umbrella-mart : mobile number; empty product page
- https://www.openstreetmap.org/node/3898452807, https://www.openstreetmap.org/node/3898452806, https://www.openstreetmap.org/node/14384071073 : shop location, Indroyal, Pepperfry Studio
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing : WhatsApp per-message charging, 1,000 free service messages per number per month. The INR rate card linked there (effective 1 October 2026) gives India marketing ₹0.8631, utility ₹0.115, service ₹0.115
- https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026 : second source for the same India rates, and 18% GST on top
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 and Haiku 5.5 token prices
- https://www.hostinger.com/in/vps-hosting : KVM 1 server, ₹599 a month if 24 months are prepaid (₹14,376), renewing at ₹999
- https://open.er-api.com/v6/latest/USD : ₹92.82 per US dollar, 23 December 2026
