# Segment D notes

## Route
OSRM driving route, checked 24 Dec 2026. Total 8.97 km from Sasthamangalam to PMG, of which 7.74 km is after Vellayambalam, where the rows start.

| Waypoint | Lat | Lon | Source |
|---|---|---|---|
| Sasthamangalam | 8.5128328 | 76.9720602 | Nominatim, node 10573168290 |
| Vellayambalam | 8.5114720 | 76.9622965 | node 247402479 |
| Museum Junction | 8.5091050 | 76.9567070 | node 247400404 |
| Palayam | 8.5046435 | 76.9511375 | node 7130354657 |
| Statue Junction | 8.4976626 | 76.9484510 | node 3957113021 |
| Overbridge (MG Road) | 8.4894135 | 76.9473799 | node 3864963999 |
| Thampanoor | 8.4878106 | 76.9518813 | node 11040180631 |
| PMG Junction | 8.5083418 | 76.9500896 | node 10536603092 |

The return leg follows Thampanoor, Manorama Road, Aristo Junction, Panavila, Bakery Junction flyover, Palayam, PMG. "Left" and "right" are relative to this direction of travel.

## Suggested order
Museum Road is mostly parks and government land, with very few prospects. The dense stretches are Spencer Junction to Overbridge (MG Road) and Aristo Junction to Bakery Junction. Aristo is the best cluster: eight priority 4-5 prospects on a stretch of about 250 m.

## Top 10
1. **Ariya Nivaas, Aristo (row 86).** Vegetarian restaurant with rooms. Its own website still says "Website Coming Soon", although Spinach quotes about 7,558 ratings at 4.6. Pitch: finish the site, take room bookings and parcels on WhatsApp. https://www.ariyanivaas.com, https://www.district.in/dining/trivandrum/ariya-nivaas-palayam, https://spinach.guide/venues/ariya-nivaas-238877/
2. **Sanchi Bags, Panavila (row 104).** Local bag maker with a factory, two showrooms and corporate gifting. Shopify site; no WhatsApp link found on the pages checked. Pitch: bulk-quote bot. Call first, holiday opening unknown. https://www.sanchibags.com/pages/contact
3. **Hotel Pankaj, Statue (row 33).** 50 rooms, 3 restaurants, 2 banquet halls. The website address on the map only redirects to a "lander" page. Pitch: website rescue and banquet leads. Ask first whether a new site exists. https://www.keralatourism.org/hotels/hotel-pankaj/2439, http://www.pankajhotel.com/
4. **Quilon Mobiles, Spencer Junction (row 7).** Specialist in glass-only phone repair, listed as open seven days. Pitch: photo quote on WhatsApp. https://yappe.in/kerala/thiruvananthapuram/quilon-mobiles-trivandrum/1704339, https://wanderlog.com/place/details/1762161
5. **Ajwa, Panavila (row 108).** Biryani restaurant, District 4.4 from 111 ratings, online menu four years old, landline ordering. Confirm this branch still trades. https://www.district.in/dining/trivandrum/ajwa-restaurant-thycaud
6. **Shahi Durbar, Aristo (row 90).** Busy family restaurant, 3.8 from 1,716 ratings. Pitch: review lift and party orders. https://wanderlog.com/place/details/3055414
7. **Goodland Residency, Manorama Road (row 100).** Rooms at Rs 2,500-3,500. One reviewer never received a booking confirmation. The site already has a WhatsApp button, so sell automatic confirmation. Ask about the Treebo tie-up. http://goodlandresidency.com/, https://ae.trip.com/hotels/thiruvananthapuram-hotel-detail-23695613/treebo-goodland-residency
8. **Prabhus Books, Ayurveda College Junction (row 58).** Two-floor bookshop, 4.3 from 693 ratings; its website did not load. Pitch: title finder and stock alerts. https://wanderlog.com/place/details/10047212/prabhus-books
9. **Sharma's Punjabi Dhaba, Aristo (row 89).** Reviews mention slow service and a wrong dish, though listings mix branches. Pitch: QR table ordering. https://www.district.in/dining/trivandrum/sharmas-punjabi-dhaba-palayam
10. **Ambrosia, Bakery Junction (row 112).** 3 outlets and a central kitchen, 4.0 from 5,254 ratings, some phone-order complaints. Christmas is probably a peak day, so aim for a short slot. https://theambrosia.com, https://wanderlog.com/place/details/1515752/ambrosia

## Data gaps
- **Christmas opening:** no source confirmed 25 December hours for any business. The open_dec25 column is a category guess.
- **Owners:** no owner was identified, and owner presence is a guess everywhere.
- **OSM-only rows:** existence and location come from the map; needs and offers are category-level. Some shops may have closed.
- **Rows with no coordinates:** web-only rows have an address but no pin. Their order is estimated and side is "unknown" (or inferred from "opposite Secretariat").
- **Old sources:** Karim's IAS and Seshan's Academy come from a 2018 page.
- **Review counts:** taken from pages or search results on 24 Dec 2026; third-party sites differ.
- **Yappe:** six Yappe pages were fetched before I read its robots.txt, which bars AI agents. I stopped and deleted those copies. Yappe-sourced rows rely on search-result text, so check phone numbers by calling.
- **QuickErala** blocked access; its rows also rely on search-result text.
- **Clinics and salons:** searches found no dental or skin clinic with an address on this stretch, so these are under-represented.
- **Sasthamangalam to Vellayambalam (1.16 km):** no rows here, as instructed to start after Vellayambalam. Make sure another segment covers it.
- **Excluded:** government, banks, worship, fuel, co-operatives, national chains (KFC, Domino's, Max, Zudio, Puma, Bata, Titan, Pothys, Kalyan and similar) and TechBound Innovations, a digital agency and likely competitor.
