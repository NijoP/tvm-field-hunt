# Mobile N More
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D024, right side of the road |
| Category | Mobile / phone repair |
| Where | Capital Tower(s), opposite Secretariat, Statue 695001 |
| Phone | +91 98953 41051 |
| Website | none working; an old Google business page (mobilenmorecellphonestore.business.site) returns "not found" |
| Open 25 Dec | likely |
| Owner on site | likely |
| Priority | 4/5 |
| Confidence | partly verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Mobile%20N%20More%2C%20Thiruvananthapuram) |

## 1. The business
A phone shop in Capital Towers, opposite the Secretariat. Directories list it under phone sales, accessories and repair.

- **Reputation:** 4.8 from 43 ratings on Justdial.
- **Since:** Justdial says 2015.
- **Hours:** conflicting, opening at 9 am or 10 am and closing at 9 pm on one listing. Sunday is unconfirmed.
- **Prices:** not found for this shop. A general guide gives screen replacement ₹800 to ₹10,000, battery ₹500 to ₹5,000 and charging port ₹400 to ₹2,500.
- **Branches:** a directory entry in Palayam may be the same shop. Justdial also has a separate "Mobile And More" entry opposite the Secretariat; it is unclear if that is the same business.
- **How customers reach it:** walk-in and phone. No website or booking page was found.

## 2. Its market
Customers are likely Secretariat and office staff, students and MG Road shoppers who want a phone back the same day (inference from location). School opening and Onam may lift sales (hypothesis).

Competitors:
- **iPhones RepairLab**, Statue Junction: listed on Sulekha, by name an iPhone specialist. No rating found.
- **Techno World The IT Store**, Statue Road: listed, no rating found.
- **The Phone Repairs**, Thakaraparambu Road (distance not measured): the strongest comparison. It gives quotes on WhatsApp before work starts, says common screen and battery jobs take under 30 minutes, states a 90-day limited warranty on most repairs, and offers pickup in some areas.

The Phone Repairs shows what customers can already get elsewhere: a WhatsApp quote and a written warranty.

## 3. Finances
Public figures: not found. No registered company was identified.

**ESTIMATE, not fact:** (5 to 12 repairs a day x ₹800) + (15 to 40 accessory bills x ₹200) x 26 days = about **₹1.8 lakh to ₹4.6 lakh a month**, leaving out new-phone sales. All the counts and the average bills are assumptions.

Main costs: spare parts, technician pay, rent in a prime building, stock that goes out of date. Margin probably leaks through quotes that never come back, uncollected phones and warranty rework (hypothesis).

One question that replaces the estimate: "How many repair jobs did you take yesterday, and what was the average bill?"

## 4. Current bottlenecks
**Observed**
- The shop's old Google business page is dead, and no other website was found.
- Its opening hours differ between directories.
- A city rival already offers WhatsApp quotes and a stated warranty.

**Hypothesis**
- Job cards are on paper.
- "Is it ready?" calls interrupt the technician.
- People who ask a price on the phone do not leave a number, so nobody follows up.

## 5. The fix: an autonomous AI system
**Repair Desk Agent** on WhatsApp.

1. A customer sends the model and the problem. The agent replies with the shop's own price range and asks them to come in.
2. At the counter, staff enter a job in under a minute. The customer gets a job number and promised time.
3. When the technician changes the status (checking, waiting for part, ready), the customer is told automatically.
4. If the price changes, the agent asks for approval before work continues, and keeps the reply as a record.
5. Uncollected phones get reminders after 2 and 7 days. Quotes that did not convert get one follow-up.

**Stays with staff:** diagnosis, final price, data and password handling, warranty disputes.
**Needs:** a price list for the 30 most common repairs, a phone or tablet at the counter, a WhatsApp number.
**7 days:** job tracker with "ready" messages.
**30 days:** price replies, approvals, pickup reminders, weekly report of jobs and lost quotes.

## 6. Cost of building it
| Item | Working | Amount |
|---|---|---|
| Build effort | founder's own time, estimate; plus about 2 hours a month of support | 30-40 hours |
| One-off cash | no domain needed; printing and test costs ₹1,500 (assumption) | ₹1,500 |
| Hosting, monthly | small VPS at the ₹999 renewal rate + 18% GST | ₹1,179 |
| AI replies, monthly | 500 replies x (3,000 input + 200 output tokens) on Claude Sonnet 5.6 = $0.008 each, at ₹100 per dollar + 18% tax | ₹472 |
| WhatsApp, monthly | 500 service (inside the 1,000 free), 500 utility at ₹0.115, 0 marketing at ₹0.8631, + 18% GST | ₹68 |
| Monthly running total | | ₹1,719 |
| 12-month running total | running only | ₹20,624 |
| Total cash cost, 12 months | running + one-off | ₹22,124 |
| Price to the client | Repair Tracker + WhatsApp quotes, 12 months | ₹30,000 |
| **Cash margin over 12 months** | before the founder's time, travel and income tax | **₹7,876** |

The price covers the running cost. Volumes are planning assumptions, not the client's data. Sharing one server across five clients would cut the 12-month cash cost to about ₹10,807. The ₹100 per dollar rate is a buffer over the last close found (₹95.89, 18 September 2026). One WhatsApp reseller quotes higher rates (₹1.09 marketing, ₹0.145 utility), so check the rate card when you sign up.

## 7. How it helps and grows the business
**Mechanism:** faster price answers win a few more jobs, and fewer calls free the technician.

**Conservative 12-month figure (assumptions):** 4 extra repairs a month at ₹800 = **₹38,400 in sales**. At an assumed 50% margin after parts, about ₹19,200.

**Payback:** about 9 months on sales, about 19 months on margin. At ₹30,000 the shop needs about **6 to 7 extra repairs every month** to break even on margin, before counting time saved. That is a stretch on cautious numbers. Sell the time saved, and consider ₹20,000 with a shared server.

**Measure in month 1:** jobs logged, status calls per day before and after, quotes given and quotes won.

## 8. How to pitch it
"Chetta, 'phone ready aayo?' enna call-ukal kaaranam pani mudangaarundo? Status maarumbol customer-inu WhatsApp thaniye pokum, quote chodikkunnavarkku udane reply-um kittum. Ningalkku repair-il maathram sradhikkaam."

**Ask first:** "Oru divasam ethra per vilichu 'ready aayo' ennu chodikkum?"

**Likely objection:** "I am a small shop, I manage with a notebook." **Answer:** "Keep the notebook for a week, and we run ten jobs on this beside it. If the calls do not drop, do not buy."

## Sources
- https://www.justdial.com/Thiruvananthapuram/Mobile-N-More-Opposite-Secretariat-Statue-Junction/0471PX471-X471-191009124834-E1L4_BZDET : 4.8 from 43, repair category, 2015 (seen in search results; the page itself refused a direct fetch)
- https://thiruvananthapuram.idbf.in/502894/mobile-n-more : address and phone (seen in search results; the page itself refused a direct fetch)
- https://yellowpages.webindia123.com/d-t/kerala/thiruvananthapuram/mobile-n-more/23616/ : Capital Tower listing (seen in search results)
- https://www.justdial.com/Thiruvananthapuram/Mobile-And-More-Opposite-Secretariate-Statue-Junction/0471PX471-X471-140321141304-D4L3_BZDET : similar name nearby (seen in search results)
- https://mobilenmorecellphonestore.business.site/ : returns 404
- https://www.thephonerepairs.com/ : rival's WhatsApp quotes, speed, warranty
- https://www.sulekha.com/mobile-phone-repair-services/pettah-trivandrum : iPhones RepairLab, Statue Junction (seen in search results)
- https://www.sulekha.com/mobile-phone-repair-services/thiruvallam-trivandrum : one of the Sulekha pages returned with Techno World, Statue Road (seen in search results)
- https://www.indiaonline.in/thiruvananthapuram/mobile-phone-repair/2911 : general repair price ranges
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing.md : WhatsApp charging rules; 1,000 free service messages per number per month; service and in-window utility messages charged since 1 October 2026; INR billing deadline 31 December 2026
- https://myoperator.com/blog/whatsapp-business-api-pricing-india-2026 : India rates, ₹0.8631 marketing and ₹0.115 utility, plus 18% GST (reseller page, not Meta's own rate card)
- https://www.ibtimes.co.in/whatsapp-business-messages-become-paid-october-1-india-prices-rules-what-changes-906727 : ₹0.115 for utility and service messages
- http://m.aisensy.com/blog/whatsapp-per-message-pricing-update-effective-january-1-2026/ : the higher reseller rates
- https://platform.claude.com/docs/en/about-claude/pricing : Claude Sonnet 5.6 at $2 input and $10 output per million tokens
- https://zoutons.com/news/hostinger-vps-price-india-2026 : VPS renewal ₹999 a month before tax
- https://www.deccanherald.com/business/rupee-closes-unchanged-at-9589-against-us-dollar-4150798 : rupee at 95.89 (seen in search results)
