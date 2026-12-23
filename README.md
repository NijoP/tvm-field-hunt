# Trivandrum field hunt: 25 December 2026

A door-to-door sales route for Tusk Innovation Global Pvt Ltd, starting and ending at PMG Junction, Thiruvananthapuram. It holds a dataset of 450 businesses on both sides of the road, an individual evaluation of each, a map, and the pitch material to close prepaid service deals on the day.

## Open these on your phone

- **Map:** https://nijop.github.io/tvm-field-hunt/map/ (filter by priority, segment and "likely open")
- **Route sheet:** [ROUTE.md](ROUTE.md) (every stop in riding order, with a Google Maps link per segment and per business)
- **Read first:** [FINDINGS.md](FINDINGS.md) (what the deep research corrected: closures, wrong claims, prices that lose money)
- **Business folders:** [businesses/](businesses/README.md) (one folder per business; the 72 best prospects have deep profiles covering business, market, finances, bottlenecks, the AI system, build cost, payback and pitch)
- **Prospect cards:** [prospects/](prospects/README.md) (short first-pass cards; where they disagree with a business folder, the folder is right)
- **Pitch:** [playbook/pitch.md](playbook/pitch.md), [objections](playbook/objections.md), [packages](playbook/packages.md), [agreements](playbook/agreement-template.md)

## The loop (about 21 km)

| Segment | Stretch | Km | Businesses | Priority 4-5 |
|---|---|---|---|---|
| A | PMG Junction, Plamoodu, Pattom, Kesavadasapuram | 2.8 | 76 | 12 |
| B | Kesavadasapuram, Ulloor, Medical College, Kumarapuram | 3.1 | 93 | 11 |
| link | Kumarapuram to Pattom (ride through) | 1.9 | | |
| C | Kuravankonam, Kowdiar, Vellayambalam, Sasthamangalam | 4.6 | 164 | 14 |
| D | Vellayambalam, Museum, Palayam, Statue, MG Road, Thampanoor, back to PMG | 9.0 | 117 | 35 |

## Day plan

It is Christmas Day. Offices, coaching centres and many clinics are shut; restaurants, bakeries, salons, hotels, pharmacies, labs and retail are mostly open. The data marks each business as likely, unlikely or unknown, but nobody was phoned, so confirm by calling.

| Time | Do |
|---|---|
| 7:00-8:30 | Message every past client and contact with the one-day offer. Ask each for one referral. |
| 8:30-9:30 | Phone the eleven priority-5 businesses. Confirm they are open and when the owner is in. Reorder the day around the answers. |
| 9:30-11:00 | Segment A. Salons, clinics, shops. Restaurants and cafes: note them, come back after 3. |
| 11:00-12:15 | Segment B. Labs, scan centres, home-care, lodging around Medical College. |
| 12:30-2:15 | Segment C. Salons, boutiques, pet store, gyms around Kowdiar and Sasthamangalam. |
| 2:30-5:00 | Segment D. Hotels, restaurants (owners are free between lunch and dinner), mobile and electronics shops, bag and textile shops. |
| 5:00-6:00 | Call back every "maybe". Send agreements and invoices for anything closed. |

Target: three closed deals. Ten minutes per walk-in; if the owner is not in, take the number and move on.

## The eleven priority-5 stops

| Stop | Business | Category | Offer price (Rs) |
|---|---|---|---|
| A068 | Cofi Club | cafe | 30,000 |
| A073 | Meduza Hair Salon | salon | 30,000 |
| B066 | Guardian Health Care | home nursing and equipment rental | 50,000 |
| B085 | Vidhara Rooms | lodging | 40,000 |
| C024 | Bark'ode Pet Hypermarket and Grooming Studio | pet store | 60,000 |
| C081 | Estheva Salon and Spa | salon | 45,000 |
| C150 | Vedhika Fashion Studio | boutique | 60,000 |
| D007 | Quilon Mobiles | mobile and repair | 35,000 |
| D033 | Hotel Pankaj | hotel | 90,000 |
| D086 | Ariya Nivaas | restaurant | 60,000 |
| D104 | Sanchi Bags | bags and corporate gifting | 60,000 |

## How far to trust the data

- Every row has a source: an OpenStreetMap element or a web page. No business was invented.
- **5** rows are verified, **110** partly verified and **335** are hypotheses built from the category and an OpenStreetMap entry, some of which are years old. A shop may have closed or changed name.
- Blockers, expected outcomes, Christmas opening and owner presence are estimates on every row. Each outcome states the assumption behind it. Ask the owner for their real number and use that instead.
- Google Maps listings were not read directly. Tap the map link on a card before claiming a business has no website or a weak listing.
- 42 businesses have no coordinates, so they are in the CSV and route sheet but not on the map.

## Repository layout

```
ROUTE.md              riding-order stop list with Google Maps links
map/index.html        interactive map (GitHub Pages)
businesses/           one folder per business (72 deep profiles, 378 baseline)
FINDINGS.md           corrections from the deep research
prospects/            short first-pass cards for priority 4-5 businesses
playbook/             pitch, objections, packages, agreement templates
data/                 all_businesses.csv, top_prospects.csv, per-segment CSVs, stats.json
notes/                research notes and data gaps per segment
scripts/build.py      regenerates ROUTE.md, cards, map and merged CSVs from data/segment_*.csv
```

After editing a segment CSV, run `python scripts/build.py`.

## Data credit

Business locations come from OpenStreetMap contributors, under the Open Database License.
