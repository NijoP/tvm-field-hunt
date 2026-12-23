# Gastopia (site now mapped as Mandi Manzil, Ulloor)
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | B018, left side of the road |
| Category | Was: bakery and cafe. Now mapped as: Arabic mandi restaurant (chain branch) |
| Where | About 210 m before Ulloor Junction; Medical College-Ulloor Road, P T Chacko Nagar, 695011 |
| Phone | Gastopia: not found. Mandi Manzil Ulloor: +91 85890 22055 |
| Website | Gastopia: none found. Mandi Manzil: https://mandimanzil.com |
| Open 25 Dec | unknown; Mandi Manzil normally opens about 12:30 |
| Owner on site | unlikely (chain branch; expect a manager) |
| Priority | 4/5 in the plan; suggest 2/5, as the target business appears to be gone |
| Confidence | high that the map changed; not confirmed on the ground |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Gastopia%2C%20Thiruvananthapuram) / [pin](https://www.google.com/maps/search/?api=1&query=8.5294934,76.93061535) |

## 1. The business
**Look at the signboard before going in. Gastopia appears to have been replaced.** The map entry this stop was built on was named "Gastopia", a bakery, in December 2021. On 1 November 2026 the same building was changed to "Mandi Manzil, Ulloor", a restaurant. No website, review page or phone was found for Gastopia, and whether it closed or moved is not known.

The rest of this file covers **Mandi Manzil Ulloor**:
- A Kerala chain serving Arabic mandi "since 2016". Its site lists 14 open branches and two coming soon, including Kazhakootam, Mettukada, Pattom, Karyavattom and Killipalam in this city.
- Full (4 people), half and quarter mandi, chicken, mutton, beef and alfaham.
- About ₹200-₹400 a person (Restaurant Guru); ₹400 for two (District).
- Google 4.3 from 1,442 reviews, per Restaurant Guru.
- Hours 12:30-22:30. Dine-in, takeaway, delivery and Zomato.
- Owner and registered company: not found.

## 2. Its market
Likely customers are Medical College students and staff, patients' families, and groups sharing a full mandi (inferred from location and portion sizes). Evenings, weekends, exam endings and Eid should be the peaks (hypothesis).

Competitors:
- **Its own Pattom branch** at Plamoodu, which can absorb the same customers.
- **Al Kaiz** and **Kappithan**, listed as nearby and ranked #26 and #25 of 2,960 city restaurants, against #265 for this branch. Exact distances not checked.
- **Khalifa Mandi, Chalai**, further away; one review there compares the two and prefers Khalifa's rice.

The chain's strength is price and unlimited rice. Its weak point in reviews is order accuracy.

## 3. Finances
No public figures found for either name.

**ESTIMATE, not fact (this branch):** 80-120 seats x 2-3 turns x ₹200 a head x 30 days = **₹9.6 lakh to ₹21.6 lakh a month**. Seats and turns are assumed; ₹200 comes from the ₹400-for-two listing.

- **One question that replaces it:** "Oru divasam ethra full mandi pokum?"
- **Main costs:** meat, basmati rice, wages, rent, gas, delivery commission.
- **Where margin leaks:** remade or refunded wrong parcels, unlimited rice, unsold mandi at closing (the last two are hypotheses).

## 4. Current bottlenecks
**Observed**
- A reviewer waited over 35 minutes for a quarter chicken mandi and was handed someone else's parcel.
- Another ordered a chest piece and received a leg piece.
- The website lists dishes without prices and shows no party-order route.

**Hypothesis**
- Parcel orders by phone and counter are mixed up at rush hour.
- Group bookings go to whichever branch answers.
- The branch manager cannot buy software; head office decides.

## 5. The fix: an autonomous AI system
**Name: Parcel Check**, only if Mandi Manzil is confirmed and a decision-maker can be reached. The cake-order offer planned for Gastopia does not fit.

1. A customer messages the branch number to order a parcel or a party pack.
2. The assistant asks portion, dish, piece preference and pickup time, then reads the order back for confirmation.
3. It sends the kitchen a numbered ticket and the customer the same number.
4. At handover, staff match the number; the customer is told when it is ready.
5. For groups, it collects an advance by UPI link and reminds them on the day.
6. Complaints go straight to the manager with the ticket number.

**Stays with staff:** cooking, packing, refunds, prices.
**Needs:** priced menu, portion rules, branch WhatsApp number, head-office approval.
**First 7 days:** numbered parcel orders at Ulloor only.
**By day 30:** party packs with advance, complaint log, a one-page result for head office.

If Gastopia is in fact still trading, use the cake-order pack from the original plan: booking form, advance link, birthday reminder.

## 6. Cost of building it
Costed for one branch at the planned price.

Volume assumed per month: 1,500 bot replies (service messages), 200 utility templates, 400 marketing templates.

| Item | Amount |
|---|---|
| Build effort | 35-45 hours of the founder's own time |
| One-off cash | WhatsApp number/SIM ₹500; QR counter cards ₹700; local travel ₹500. Total **₹1,700** (allowances, not quotes) |
| WhatsApp, monthly | [(1,500 - 1,000 free) x ₹0.115 + 200 x ₹0.115 + 400 x ₹0.8631] + 18% GST assumed = ₹502 |
| AI model, monthly | 1,500 replies x (4,000 input + 300 output tokens) on Claude Haiku 5.5 at $0.10/$0.50 per million tokens, ₹92.15/$ = ₹76 |
| Server, monthly | ₹599 + 18% GST assumed = ₹707 (rate needs 24 months, ₹14,376, paid upfront; can be shared across clients) |
| Phone number, monthly | ₹200 allowance |
| **Running cost, monthly** | **₹1,485** |
| **12-month total, including one-off** | **₹19,523** |
| Price to the client | **₹30,000** for 12 months |
| **Cash margin over 12 months** | **₹10,477** before your time and taxes |

The price covers the running cost. Test Malayalam quality first: if replies need Claude Sonnet 5.6 ($2/$10, no prompt caching), AI cost rises to ₹1,520 a month and the margin becomes -₹6,856, so **this price would no longer cover running cost**; cap replies, use caching or charge more. The client pays payment-gateway fees (Razorpay: 2% plus GST on the fee).

For a chain, quote one paid branch trial first. Do not price 14 branches from this table.

## 7. How it helps and grows the business
**Mechanism:** fewer wrong parcels, and party packs captured with an advance.

**Conservative 12-month figure:** 6 extra party packs a month for 8 people x ₹200 = ₹1,600 each, so ₹1,15,200 sales a year. At an assumed 30% contribution that is **₹34,560**. All three inputs are assumptions except the ₹200 a head.

**Payback:** ₹30,000 / ₹2,880 a month = about **10.4 months**. This is thin. The stronger argument is avoided wrong orders, which only the branch can count.

**Prove it in month 1:** wrong-parcel count before and after, average wait, party packs booked.

## 8. How to pitch it
> "Sir, parcel maari pokunnathum late aakunnathum review-il kaanunnundu. Oro order-inum WhatsApp-il number confirm cheythaal thettu kurayum, review nannaakum. Ulloor branch-il oru trial cheythu kaanikkatte?"

**Ask first:** "Ivide munpu Gastopia aayirunno? Software kaaryam theerumaanikkunnathu aaraanu, ivideyo head office-o?"

**Likely objection:** "Head office aanu theerumaanikkunnathu." **Answer:** "Sheri, aa number tharaamo? Njan oru page proposal ayakkaam."

If only a manager is present, take the contact and move on within two minutes.

## Sources
- https://www.openstreetmap.org/way/1016479350/history - "Gastopia" (29 Dec 2021) renamed "Mandi Manzil, Ulloor" (1 Nov 2026)
- https://mandimanzil.com/branches/ - Ulloor address, phone and branch list
- https://mandimanzil.com/ - founding year, portion sizes
- https://mandimanzil.com/menu/ - dishes, no prices
- https://restaurant-guru.in/MANDI-MANZIL-Thiruvananthapuram - rating, hours, price range, reviews, competitors
- https://www.district.in/dining/trivandrum/mandi-manzil-ulloor - ₹400 for two, phone
- https://www.eazydiner.com/thiruvananthapuram/khalifa-mandi-chalai-thiruvananthapuram-709140/reviews - comparison review (seen in search results)
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing - Meta's rules and its INR rate card effective 1 Oct 2026: India marketing ₹0.8631, utility ₹0.115, service ₹0.115 after 1,000 free service messages a month; India INR rates unchanged from 1 Jan 2027; eligible Indian accounts must bill in INR by 31 Dec 2026
- https://platform.claude.com/docs/en/about-claude/pricing - AI model prices
- https://www.hostinger.com/in/vps-hosting - server price and prepayment term
- https://www.investingcube.com/cryptocurrency/usd-inr-forecast-rupee-pulls-back-from-96-78-peak-to-92-15/ - exchange rate of ₹92.15 per dollar, 17 Dec 2026
- https://razorpay.com/pricing/ - payment-gateway fee
