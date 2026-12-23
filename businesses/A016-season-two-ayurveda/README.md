# Season Two Ayurveda
<!-- deep-research -->
> **Research depth: deep.** Researched individually on 24 Dec 2026 from public web sources. Nobody at the business was contacted. Items marked estimate or hypothesis must be confirmed with the owner.

| | |
|---|---|
| Stop | A016, unknown side of the road |
| Category | ayurveda |
| Where | 1st Floor, Koluthara Towers, near Marappalam, Pattom |
| Phone | +91 82811 10357 (centre); +91 79091 64164 (group) |
| Website | https://ayurveda.seasontwo.com/ |
| Open 25 Dec | not confirmed; call first |
| Owner on site | unlikely: part of a group with its office on the 6th floor of the same building |
| Priority | 4/5 |
| Confidence | verified |
| Map | [Google Maps](https://www.google.com/maps/search/?api=1&query=Season%20Two%20Ayurveda%2C%20Thiruvananthapuram) |

## 1. The business
An Ayurveda wellness centre on the 1st floor of Koluthara Towers. The site lists treatments (60-minute abhyanga, udwarthanam, 30-minute head and neck massage), a wellness menu, an Ayurveda-based beauty salon for women and men, yoga, post-natal care and stay-in packages of 7, 14 and 21 days. It says packages include airport pick-up, non-AC room and food.

**It is not a stand-alone shop.** Season Two is a senior-living and home-nursing group with communities at Pattom, Pettah, Peroorkada and Kakkanad (Kochi); Ayurveda is one of its service lines. Group office: 6th floor, same building.

- Prices: none shown on the Ayurveda pages checked.
- How customers reach it: phone, email and a contact form. Every "Need more info?" button on the packages page leads to that form.
- Reviews: about 4.9 from 80, and daily hours of 6 am to 9 pm, appear only in a search summary of a directory. Confirm both.

## 2. Its market
- **Customers:** local wellness clients, new mothers, people with back and joint pain, and stay-in guests. Residents and families of the group's senior homes are a ready internal audience (hypothesis).
- **Competitors:** Srishti Ayurveda Therapy, Kumarapuram: does better on openness, with prices published (abhyangam ₹999, with steam bath ₹1,199, massage with shirodhara ₹2,499). Thejaswini Ayurveda Clinic & Panchakarma Center, Kesavadasapuram: listed open daily 8 am to 6 pm. Distances were not measured.
- **Demand and season:** Karkidakam (roughly mid-July to mid-August) is the traditional treatment season; post-natal demand runs all year.

## 3. Finances
**Public:** the group site's footer names A.S. Carehomes Private Limited. Tofler shows it active, incorporated 22 Nov 2016, authorised capital ₹10 crore, paid-up capital ₹8.4 crore. Revenue sits behind a paywall, so it was not seen. These figures are for the group, not this centre.

**ESTIMATE for the centre (not a fact):** 6 to 12 sessions a day x ₹1,000 to ₹1,500 x 26 days = **₹1.56 lakh to ₹4.68 lakh a month**. The session count is assumed; the lower price is anchored on Srishti's ₹999. Stay-in packages are excluded.

- Main costs: therapists, doctor, oils and medicines, rent, laundry.
- Likely leaks: idle therapist hours, unfinished courses.
- Question that replaces this: "Oru divasam average ethra therapy session nadakkunnu?"

## 4. Current bottlenecks
**Observed**
- The home page advertises special rates for a post-natal package, but the post-natal page carries no details at all.
- Package pages show no price and send people to a form.
- No WhatsApp link was found in the Ayurveda home page code, and no working "Book Now" button is visible (an earlier note said there was one).
- The footer still says 2022-2023.

**Hypothesis**
- Form enquiries get slow replies.
- Clients who finish one session are not invited back systematically.

## 5. The fix: an autonomous AI system
**Name: Season Two Care Desk**

1. A visitor taps WhatsApp on the site or scans a QR code.
2. The assistant asks what they need, preferred day and therapist gender, in Malayalam or English.
3. It offers free slots from the centre's calendar and confirms the booking.
4. It sends a reminder the day before and the approved after-care note later.
5. It follows up unfinished courses and unanswered package enquiries, then reports weekly.

**Stays with staff:** all medical advice, diagnosis, contraindications, final package price. Any symptom question goes to the doctor.

**Needs:** service list with prices and durations, therapist roster, a WhatsApp number, site access, and client consent for health-related messages.

**7 days:** WhatsApp button, enquiry bot and post-natal answers live. **30 days:** calendar booking, reminders, course follow-up, weekly report.

## 6. Cost of building it
| Item | Amount |
|---|---|
| Build effort | 35-45 founder hours (estimate, not cash) |
| One-off: SIM, QR cards, travel | ₹1,000 (assumed) |
| Monthly: 1,200 WhatsApp service replies (1,000 free, then ₹0.115) | ₹23 |
| Monthly: 300 utility messages x ₹0.115 | ₹34 |
| Monthly: 200 marketing messages x ₹0.8631 | ₹173 |
| Monthly: Claude Haiku 5.5, 1,200 replies (3,000 in + 800 out tokens each) | ₹78 |
| Monthly: Server, $6 | ₹557 |
| Monthly: 18% GST (assumed on all) | ₹156 |
| **Monthly running total** | **₹1,021** |
| **12-month cash cost (one-off + running)** | **₹13,249** |
| Price to the client | ₹45,000 for 12 months (Wellness Bookings: WhatsApp assistant + package follow-up, 1 year) |
| **Cash margin over 12 months** | **₹31,751** before own time and tax |

Volumes are assumed; $1 = ₹92.82. The price covers the running cost. Payment-gateway fees and ad spend are extra, paid by the client.

## 7. How it helps and grows the business
The gain comes from answering package enquiries at once and filling idle slots.

- **Conservative case:** 4 extra sessions a month x ₹1,000 = ₹48,000 a year in revenue. At an assumed 60% contribution that is ₹28,800, which does **not** repay ₹45,000 in 12 months.
- **Break-even:** about 6.2 sessions, so 7 a month. One stay-in package could change this, but its price is not public.
- **Month 1 proof:** enquiries received, reply time, bookings made, sessions completed. Compare with the previous month's register.

## 8. How to pitch it
> "Post-natal package-nu special rate undennu website-il kandu, pakshe aa page-il details onnum illa. Aa enquiry WhatsApp-il vannaal appol thanne reply koduthu, slot book cheyyunna oru system njangal set cheythu tharaam. Therapist-inte free time fill aakum."

**Ask first:** "Oru maasam ethra package enquiry varunnundu, athil ethra per book cheyyunnu?"

**Likely objection:** "Head office aanu decide cheyyunnath." **Answer:** "Sheri, 6th floor-il aare kaananam? 7 divasathe demo aadyam ivide kaanikkaam."

Do not quote the ₹72,000 figure from the earlier notes; it assumed ₹1,500 a session.

## Sources
- https://ayurveda.seasontwo.com/: services, address, phone, post-natal offer, footer date, no WhatsApp link
- https://www.ayurveda.seasontwo.com/packages: package lengths, inclusions, no prices
- https://www.ayurveda.seasontwo.com/treatments: treatments and durations
- https://www.ayurveda.seasontwo.com/postnatalcare: page without details
- https://seasontwo.com/: group, communities, 6th-floor office, legal name
- https://www.tofler.in/a-s-carehomes-private-limited/company/U85100KL2016PTC047333: company registration and capital
- https://threebestrated.in/massage-therapy-in-thiruvananthapuram-kl: Srishti Ayurveda address and prices
- https://www.hitvm.in/thejaswiniayurveda.html: Thejaswini clinic and hours
- https://yappe.in/kerala/thiruvananthapuram/season-two-ayurveda/587472: directory listing; rating and hours seen in a web-search summary only, page not opened because the site bars AI agents
- https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing: Meta pricing page and its linked INR rate card, effective 1 Oct 2026: India marketing ₹0.8631, utility ₹0.115, service ₹0.115 after 1,000 free a month per number; no change to INR rates for India on 1 Jan 2027
- https://platform.claude.com/docs/en/models/haiku-5-5/overview: Claude Haiku 5.5 price: $0.10 input / $0.50 output per million tokens, prompts up to 100,000 tokens
- https://www.digitalocean.com/pricing/droplets: 1 GiB server at $6 a month
- https://open.er-api.com/v6/latest/USD: USD to INR rate, 23 Dec 2026
