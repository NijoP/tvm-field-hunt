# Vedhika Fashion Studio
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | C150, right side of the road |
| Category | boutique |
| Where | SFS Icon, Vellayambalam-Sasthamangalam Rd, opposite Axis Bank |
| Phone | +91 98477 50010 / WhatsApp chat support +91 471 406 9940 |
| Website | https://vedhika.in |
| Open 25 Dec | likely; the store page lists 10 am-8 pm including Fridays |
| Owner on site | likely |
| Priority | 5/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Vedhika%20Fashion%20Studio%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.511512,76.968335) |

## 1. The business
A women's designer boutique with one showroom and an online store. The website says two childhood friends, **Maithri and Anupama**, started it. A 2015 blog names Maithri Srikant Anand as founder and creative head. Justdial gives 2012 as the year of establishment.

- **Prices on its site:** Kanchipuram sarees about ₹20,700 to ₹58,600; Kanjivaram ₹5,300 to ₹59,900; kurtis ₹1,900 to ₹17,800; Vedhika Lite sarees ₹1,900 to ₹3,200.
- **Range:** bridal, Ajrakh one-of-a-kind pieces, designer blouses.
- **Hours:** store 10 am to 8 pm every day.
- **Reputation:** 4.0 from 262 ratings on Justdial.
- **Branches:** one store found.
- **How customers reach it:** walk-in, online checkout, phone, email and WhatsApp chat. The contact page says it tries to answer within 24 hours.

## 2. Its market
Customers are likely local women buying for weddings and festivals, and online buyers. Onam, the wedding season and Vishu should be the peaks (hypothesis; ask).

Competitors on or near the same road (distances not measured; ratings from directories):
- **Foenix Couture**, Vellayambalam-Sasthamangalam Road: 4.8 from 54.
- **House of Em Kay Designer Studio**, Vellayambalam: 4.8 from 79.
- **Avanthika Boutique**: 4.7 from 45, custom wedding sarees and gowns.
- **Aham Designer Boutique**, Kurups Lane, Sasthamangalam: 4.2 from 100.
- **Jayalakshmi Silks**, MG Road: 4.0 from 8,676. It is further away but has far greater range.

Vedhika has more ratings than the small studios but a lower score. Its edge is a working online store with clear prices.

## 3. Finances
Turnover: not found. IndiaMART lists the legal status as a **partnership**, GST-registered in July 2017. An ordinary partnership does not publish accounts. If it is an LLP it would have filings with the company registry; that was not checked.

**ESTIMATE, not fact:** 4 to 10 bills a day x ₹4,000 to ₹7,000 x 30 days = about **₹4.8 lakh to ₹21 lakh a month**, store and online together. Bill count and average value are assumptions, set between kurti and silk prices on the site.

Main costs: stock, rent on a prime road, staff, tailoring, shipping, advertising. Margin probably leaks through slow silk stock and discounts to clear it (hypothesis).

One question that replaces the estimate: "How many bills do you make on a normal day, and how many are above ₹20,000?"

## 4. Current bottlenecks
**Observed**
- The site promises a reply within 24 hours. A bride comparing shops may not wait that long.
- Store and office hours differ across its own pages and a city guide.
- Its rating is below the small studios on the same road.

**Hypothesis**
- High-value silk and bridal enquiries are answered by hand and go cold.
- Past buyers are not told when matching new stock arrives.
- Video shopping is not offered in a structured way.

## 5. The fix: an autonomous AI system
**Vedhika Style Assistant** on WhatsApp.

1. A customer sends a message or photo. The agent asks occasion, colour, budget and date.
2. It replies with matching items that are in stock on the website, with links and prices.
3. For bridal or anything above ₹20,000 it offers a store visit or video call and books a named staff member.
4. If there is no purchase, it follows up once after two days and once before the event date.
5. Past buyers who agreed to messages hear about new stock in their price range, at most twice a month.

**Stays with staff:** bargaining, blouse design, fabric advice, exchanges, the video call itself.
**Needs:** product feed or store admin access, staff calendar, return policy, customer list with consent, access to the WhatsApp number.
**7 days:** instant replies with product matches for sarees, and appointment booking.
**30 days:** full catalogue, follow-ups, past-buyer messages, monthly report on enquiries and sales.

## 6. Cost of building it
| Item | Working | Amount |
|---|---|---|
| Build effort | founder's own time, estimate; plus about 2 hours a month of support | 45-60 hours |
| One-off cash | no domain needed; printing and test costs ₹1,500 (assumption) | ₹1,500 |
| Hosting, monthly | small VPS at the ₹999 renewal rate + 18% GST | ₹1,179 |
| AI replies, monthly | 800 replies x (3,000 input + 200 output tokens) on Claude Sonnet 5.6 = $0.008 each, at ₹100 per dollar + 18% tax | ₹755 |
| WhatsApp, monthly | 800 service (inside the 1,000 free), 200 utility at ₹0.115, 1,000 marketing at ₹0.8631, + 18% GST | ₹1,046 |
| Monthly running total | | ₹2,980 |
| 12-month running total | running only | ₹35,755 |
| Total cash cost, 12 months | running + one-off | ₹37,255 |
| Price to the client | Bridal Sales Annual: WhatsApp stylist + video appointments + follow-up | ₹60,000 |
| **Cash margin over 12 months** | before the founder's time, travel and income tax | **₹22,745** |

The price covers the running cost. Volumes are planning assumptions, not the client's data. Sharing one server across five clients would cut the 12-month cash cost to about ₹25,939. The ₹100 per dollar rate is a buffer over the last close found (₹95.89, 18 September 2026). One WhatsApp reseller quotes higher rates (₹1.09 marketing, ₹0.145 utility), so check the rate card when you sign up.

## 7. How it helps and grows the business
**Mechanism:** a quick, specific answer while the customer is still choosing.

**Conservative 12-month figure (assumptions):** 1 extra sale a month at ₹10,000 = **₹1,20,000 in sales**. At an assumed 35% gross margin, about ₹42,000.

**Payback:** 6 months on sales, but about 17 months on margin. At ₹60,000 the boutique needs about **18 extra sales of ₹10,000 in the year** to break even. One and a half a month is reasonable to aim for, but not proven. If the partners hesitate, offer ₹40,000, which needs 12, but only on a shared server: with its own server the cash cost is about ₹37,000.

**Measure in month 1:** enquiries, first-reply time, appointments booked, sales from those chats.

## 8. How to pitch it
"Madam, bride WhatsApp-il oru colour-um budget-um chodichaal, 24 hours alla, udane thanne ningalude stock-il ninnu matching sarees ayakkaam. Ishtappettaal appo thanne video call allenkil store visit book cheyyum."

**Ask first:** "Oru divasam ethra WhatsApp enquiry varum, athil ethrayennam sale aakum?"

**Likely objection:** "Our customers want a personal touch, not a robot." **Answer:** "Agreed. It only collects colour, budget and date, and shows stock. Your stylist takes over with all of that ready."

Do not say their replies are slow; you have not tested it.

## Sources
- https://vedhika.in/ : products and prices
- https://vedhika.in/pages/vedhika-store : address, store hours, phone
- https://vedhika.in/pages/contact-us : WhatsApp number, 24-hour reply statement, office hours
- https://vedhika.in/pages/about-us : founders
- https://maithrisrikantanand.blogspot.com/ : founder and creative head (seen in search results)
- https://www.indiamart.com/vedhika/ : partnership status, GST date (seen in search results)
- https://www.justdial.com/Thiruvananthapuram/Vedhika-Opposite-Axis-Bank-Sasthamangalam/0471PX471-X471-140505152023-C8A9_BZDET : established 2012 (seen in search results; the page itself refused a direct fetch)
- https://www.justdial.com/Thiruvananthapuram/Silk-Saree-Retailers-in-Vellayambalam/nct-10437105 : one of the Justdial and WorldOrgs (https://in.worldorgs.com/catalog/thiruvananthapuram/bridal-shop) pages behind the Vedhika and competitor ratings; the search summary did not match each rating to a page
- https://findintrivandrum.com/leading-womens-designer-boutique-sasthamangalam-vedhika : range, different opening hours
- https://wanderlog.com/place/details/5030557 : Jayalakshmi Silks rating
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md : WhatsApp charging rules; 1,000 free service messages per number per month; service and in-window utility messages charged since 1 October 2026; INR billing deadline 31 December 2026
- https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026 : India rates, ₹0.8631 marketing and ₹0.115 utility, plus 18% GST (reseller page, not Meta's own rate card)
- https://www.ibtimes.co.in/whatsapp-business-messages-become-paid-october-1-india-prices-rules-what-changes-906727 : ₹0.115 for utility and service messages
- http://m.aisensy.com/blog/whatsapp-per-message-pricing-update-effective-january-1-2026/ : the higher reseller rates
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 at $2 input and $10 output per million tokens
- https://zoutons.com/news/hostinger-vps-price-india-2026 : VPS renewal ₹999 a month before tax
- https://www.deccanherald.com/business/rupee-closes-unchanged-at-9589-against-us-dollar-4150798 : rupee at 95.89 (seen in search results)
