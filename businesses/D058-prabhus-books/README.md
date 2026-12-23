# Prabhus Books
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | D058, right side of the road |
| Category | Bookshop |
| Where | Big Books outlet: Prabhus Complex, MG Road, near Chettikulangara Temple, 695001. First outlet: Ayurveda College Junction, Old Sreekandeswaram Road |
| Phone | +91 471 247 9586 (Big Books); 0471-2478397 (Ayurveda College Junction); 0471-4060034 |
| Website | http://www.prabhusbooks.com (live shop on http; https shows a security error) |
| Open 25 Dec | unknown (a Friday; Sunday is the regular closing day) |
| Owner on site | likely |
| Priority | 4/5 |
| Confidence | mostly verified from its own site; partners not named |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Prabhus%20Books%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.4908393,76.9468585) |

## 1. The business
A general and academic bookseller with **two outlets** and a working online shop. **Correction: the website is not dead.** It opens on http; the https version fails.

- **Range:** the site shows 98,071 items, across Malayalam, religious, ayurveda, medical, competitive exam, school and general books.
- **Prices seen:** ₹30 songbooks to a ₹20,000 set of Hortus Malabaricus; many recent titles are ₹250-₹950.
- **Rating:** 4.3 from 693 Google reviews. Visitors praise the range, quiet and helpful staff.
- **Hours:** Wanderlog says Monday-Saturday 9:30-19:30, closed Sunday. The website says 9:00-20:00 on weekdays and 10:00-18:00 on Saturday.
- **How customers buy:** walk-in, phone, email, online cart.
- **Legal form:** the site's terms say Prabhus Books is a partnership firm. Partners not found.

## 2. Its market
Customers include ayurveda and medical students, exam candidates, devotional readers and families (inferred from the catalogue and the Ayurveda College location). June school opening, exam notices and Ramayana month should be peaks (hypothesis).

| Competitor | Compared with Prabhus |
|---|---|
| DC Books, Statue (about 800 m) | Open on Sundays, own publications, strong brand |
| Modern Book Centre, Pulimoodu | ThreeBestRated score 4.9, open to 20:30; fiction and management |
| H&C Books, Kunnumpuram | Medical, exam and school books plus stationery; overlaps most |
| Academic Book House (about 520 m) | On the map nearby; range not checked |

Online sellers compete on price. Prabhus has the wider specialist and Malayalam list, and staff who will trace a book.

## 3. Finances
A partnership firm's accounts are not normally published; no public figures found.

**ESTIMATE, not fact (one outlet):** 60-120 bills a day x ₹350-₹500 x 26 days = **₹5.5 lakh to ₹15.6 lakh a month**. Bill count is assumed; the average is set against the prices above.

- **One question that replaces it:** "Oru divasam ethra bill, athil ethra per chodicha book illaathe pokunnu?"
- **Main costs:** book purchases, rent or building upkeep, staff, unsold stock.
- **Where margin may leak (hypothesis):** requests not converted, slow stock, institution quotes not chased.

## 4. Current bottlenecks
**Observed**
- The https certificate is a dummy for "example.com" that expired in 2022, so browsers warn visitors about a shop that takes logins.
- The site footer says 2019 and opening hours disagree between sources.
- Customers are told when a missing title arrives, according to a review. How it is tracked is unknown.
- Parking is hard, per Wanderlog.

**Hypothesis**
- "Is this in stock?" calls take staff time, and the website stock is not trusted.
- Requests sit in a notebook.
- School and library quotes are not followed up.

## 5. The fix: an autonomous AI system
**Name: Book Finder**

1. A customer sends a title, author, ISBN or cover photo on WhatsApp.
2. The assistant searches the shop's own catalogue in Malayalam or English and replies with price and outlet.
3. If stock is uncertain, it asks the counter, who tap yes or no.
4. If available, it holds the book for a period the shop sets, or sends a payment link.
5. If not, it logs the request, tells the buyer daily what to order, and messages the customer when it arrives.
6. For schools and libraries it turns a booklist into a draft quote for approval, then follows up twice.

**Stays with staff:** stock confirmation, discounts, ordering, packing.
**Needs:** catalogue export with stock, one contact at each outlet, website and domain access.
**First 7 days:** valid security certificate, corrected hours, request log on WhatsApp.
**By day 30:** title search, arrival alerts, institution quotes. **No new website is needed**; drop that from the offer.

## 6. Cost of building it
Volume assumed per month: 2,000 bot replies (service messages), 300 utility templates, 300 marketing templates.

| Item | Amount |
|---|---|
| Build effort | 35-45 hours of the founder's own time |
| One-off cash | WhatsApp number/SIM ₹500; QR counter cards ₹700; local travel ₹500. Total **₹1,700** (allowances, not quotes) |
| WhatsApp, monthly | [(2,000 - 1,000 free) x ₹0.115 + 300 x ₹0.115 + 300 x ₹0.8631] + 18% GST assumed = ₹482 |
| AI model, monthly | 2,000 replies x (4,000 input + 300 output tokens) on Claude Haiku 5.5 at $0.10/$0.50 per million tokens, ₹92.15/$ = ₹101 |
| Server, monthly | ₹599 + 18% GST assumed = ₹707 (rate needs 24 months, ₹14,376, paid upfront; can be shared across clients) |
| Phone number, monthly | ₹200 allowance |
| **Running cost, monthly** | **₹1,490** |
| **12-month total, including one-off** | **₹19,582** |
| Price to the client | **₹45,000** for 12 months |
| **Cash margin over 12 months** | **₹25,418** before your time and taxes |

The price covers the running cost. Test Malayalam quality first: if replies need Claude Sonnet 5.6 ($2/$10, no prompt caching), AI cost rises to ₹2,027 a month and the margin becomes ₹2,307. The client pays payment-gateway fees (Razorpay: 2% plus GST on the fee).

**Suggested price: ₹25,000**, not ₹45,000. The website already exists, and section 7 shows the higher price is hard to justify. At ₹25,000 the cash margin is about ₹5,400 on the cheaper AI model and negative on the stronger one, so settle the model before quoting.

## 7. How it helps and grows the business
**Mechanism:** a "not here" becomes a recorded order, and booklists get a quote the same day.

**The original plan's assumption does not pay back.** 10 extra title sales a month x ₹400 = ₹48,000 a year. At an assumed 25% margin that is only ₹12,000, against a ₹45,000 price.

**Workable 12-month figure:** 15 titles x ₹400 x 25% = ₹1,500, plus one ₹15,000 institution order at 15% = ₹2,250. That is ₹3,750 a month, or **₹45,000 a year**. All inputs are assumptions.

**Payback:** 6.7 months at ₹25,000; the full 12 months at ₹45,000.

**Prove it in month 1:** requests logged, share fulfilled, quotes sent and won, calls avoided.

## 8. How to pitch it
> "Sir, ningalude site-il 98,000 book undu, pakshe Chrome 'not secure' ennu kaanikkunnu. Athu aadyam shariyaakkaam. Pinne customer book-inte photo WhatsApp-il ayachaal stock undo ennu udane marupadi, illenkil varumbol system thanne ariyikkum."

**Ask first:** "Chodicha book illaathe varumbol aa request evideyaanu ezhuthi vaykkunnathu?"

**Likely objection:** "Aalukal ippo Amazon-il aanu vaangunnathu." **Answer:** "Ayurveda, Malayalam, pooja books-inu avar ningale thanneyaanu vilikkunnathu. Aa vili nashtappedaruthu."

Never say the website is down; it works. Ask which partner decides on software.

## Sources
- http://www.prabhusbooks.com/ - live catalogue, prices, phones, hours
- http://www.prabhusbooks.com/Categories - 98,071 items
- http://www.prabhusbooks.com/Pages/Contactus - two outlets and phones
- http://www.prabhusbooks.com/Pages/Termsandconditions - partnership firm
- https://www.prabhusbooks.com - certificate for example.com, expired 12 Nov 2022 (checked directly)
- https://wanderlog.com/place/details/10047212/prabhus-books - rating, hours, parking, praise
- https://threebestrated.in/book-stores-in-thiruvananthapuram-kl - competitors
- https://www.openstreetmap.org/way/800939607 - location; map data also gave the distances
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing - Meta's rules and its INR rate card effective 1 Oct 2026: India marketing ₹0.8631, utility ₹0.115, service ₹0.115 after 1,000 free service messages a month; India INR rates unchanged from 1 Jan 2027; eligible Indian accounts must bill in INR by 31 Dec 2026
- https://platform.claude.com/docs/en/about-claude/pricing - AI model prices
- https://www.hostinger.com/in/vps-hosting - server price and prepayment term
- https://www.investingcube.com/cryptocurrency/usd-inr-forecast-rupee-pulls-back-from-96-78-peak-to-92-15/ - exchange rate of ₹92.15 per dollar, 17 Dec 2026
- https://razorpay.com/pricing/ - payment-gateway fee
