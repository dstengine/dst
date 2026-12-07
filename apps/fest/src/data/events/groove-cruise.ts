// Groove Cruise: the event as the scout's sheet has it, and its guide in the
// English of the United States.
//
// Generated once from the card (~/mind/ai/dubai/events/tasks/
// 2026-12-06-groove-cruise-en.md) and edited by hand from here on. The
// sheet is section 1's YAML, values verbatim, with the scout's round 2
// edited into it as the scout wrote it, and two repairs: the about-page
// claim in brand_context.history cites s23, where it is (the
// fact-checker's round-2 note 10), and prices.lowest_amount gives the
// offer a number. The card's working notes (the segment, the SERP, the
// archive's paths) are no page's facts and stay on the card. The copy is
// the writer's round 1 with round 2's 26 replacements. The build's
// placings, not the copy's words:
// - the line on why the guide exists is the main page's last section,
//   "Why this guide", before the questions, with no jump;
// - each "Links: A · B" is a paragraph of its section, each label its
//   /go/ hop, and the page's foot links close its Sources; main FAQ 10
//   links "Captain/Mate Search" to its hop (the SEO lead's gate-2 note 3);
// - each arrow is a link: "the itinerary page" by the page's label, "the
//   pricing page" by the page's anchors;
// - the {{until prices}} spans hold every figure in dollars and the
//   sentences that name it, from 17 January 2027 (expires.prices: the
//   readings of 6 December and 42 days). Three spans move marks, never
//   words (gate 3, the fest director's notes 5 and 6, the SEO lead's
//   note 3): main's pointer keeps "The plans and what the fare covers are
//   on the pricing page", the sharing section's teaser goes with the
//   figure behind it, and the itinerary's "Their fares are on the pricing
//   page" goes with the fares. The pricing page's jump "The grid" sits in
//   a span too, since its section drops with the grid;
// - the 34-row grid is a wide table (Section.scroll): a sideways scroller
//   with its row heads and head row pinned, instead of the narrow stack
//   (theme.css, .table-scroll; the fest director's gate-2 note 3 and
//   gate-3 note 1).
//
// The layout is what tools/record-blocks.mjs reads: each record opens on a
// line that is a brace at two spaces (a guide's pages at six), its slug on
// the next line, and both dates on lines of their own. A sheet edit is the
// event's, and moves every page through `with` in ../../dated.ts.
//
// No @dst/* import and nothing but erasable TypeScript: tools/lastmod.mjs
// loads this file through dated.ts with Node's type stripping.
import type { FestEvent, Guide } from "../types";
export const events: FestEvent[] = [
  {
    slug: "groove-cruise",
    createdAt: "2026-12-07T10:15:00+04:00",
    updatedAt: "2026-12-07T10:15:00+04:00",
    name: "Groove Cruise",
    edition: {
      start: "2028-01-20",
      end: "2028-01-24",
    },
    // The scout's announcement pattern is a top-level line of the sheet with no
    // reading of its own; section 1 of the card dates every reading 6 December
    // 2026.
    readOverrides: {
      announcement_pattern: "2026-12-06",
    },
    // The main page's MusicEvent: the ship sails at 4:30 PM on 20 January and
    // is back at 7 AM on 24 January (editions.0.departs, .returns), in Miami's
    // zone. PortMiami is the sheet's first venue; the organiser gives no street
    // and no terminal, so the address stops at the postcode (venue.0.address).
    // The organiser is Whet Travel, with no url: whettravel.com is no source of
    // the sheet. One Offer at the grid's lowest cell, $849 (prices.lowest_amount),
    // through the organiser's pricing page, from the general on-sale
    // (editions.0.booking_phases.2); no availability and no priceValidUntil (the
    // SEO lead's gate-1 note 7, the X2 and X3 rulings).
    markup: {
      startDate: "2028-01-20T16:30",
      endDate: "2028-01-24T07:00",
      timeZone: "America/New_York",
      venue: "venue.0",
      address: {
        addressLocality: "Miami",
        addressRegion: "FL",
        postalCode: "33132",
        addressCountry: "US",
      },
      organizer: {
        name: "Whet Travel",
      },
      offers: [
        {
          seller: "Groove Cruise / Whet Travel",
          go: "pricing",
          validFrom: "2026-12-15T15:00:00-05:00",
          price: {
            key: "prices.lowest_amount",
            currency: "USD",
          },
        },
      ],
    },
    sheet: {
      event: {
        name: "Groove Cruise",
        slug: "groove-cruise",
        organiser: "Whet Travel (Groove Cruise is produced by Whet Travel; the 2028 terms name Whet Travel GCMIAMI LLC, a Florida corporation, as the party that provides the 2028 Groove Cruise Miami)",
        kind: "electronic music festival at sea (full-ship charter)",
        source: ["s5", "s12"],
        readOn: "2026-12-06",
      },
      editions: [
        {
          year: 2028,
          name: "Groove Cruise Miami 2028",
          start: "2028-01-20",
          end: "2028-01-24",
          timezone: "America/New_York",
          status: "announced; general on-sale 2026-12-15 15:00 America/New_York; Priority Presale deposits sold out; not sold out",
          announcedOn: "2026-11-19",
          ship: "v2",
          departs: "PortMiami, Thursday 20 Jan 2028, departs 4:30 PM ET (terms itinerary table); flight advice: arrive by 11:00 AM ET, boarding by 1:00 PM ET (terms); the travel page says final boarding times and the terminal come to booked guests closer to sailing",
          returns: "PortMiami, Monday 24 Jan 2028, arrives 7:00 AM ET (terms); flights home no earlier than 12 PM ET from MIA or 1 PM ET from FLL (travel page, FAQ)",
          ports_of_call: [
            {
              day: 1,
              date: "2028-01-20",
              weekday: "Thursday",
              port: "Miami, Florida",
              note: "embarkation, Sail Away party; organiser: '96 hours of non-stop music start the second you walk onto the ship'",
            },
            {
              day: 2,
              date: "2028-01-21",
              weekday: "Friday",
              port: "at sea",
            },
            {
              day: 3,
              date: "2028-01-22",
              weekday: "Saturday",
              port: "Taino Bay, Puerto Plata, Dominican Republic",
              arrive: "8:00 AM",
              depart: "4:00 PM",
              timezone: "America/Santo_Domingo",
              note: "times as the terms table prints them, with no zone named; organiser plans a destination party, artist-hosted excursions and a Whet Foundation 'Destination Donation', details 'closer to sailing'; VIP, bottle service and premium experiences there 'still being finalized'",
            },
            {
              day: 4,
              date: "2028-01-23",
              weekday: "Sunday",
              port: "at sea",
            },
            {
              day: 5,
              date: "2028-01-24",
              weekday: "Monday",
              port: "Miami, Florida",
              note: "disembarkation",
            },
          ],
          itinerary_caveat: "terms: 'Itinerary is subject to change at the discretion of Royal Caribbean and Whet Travel.'",
          booking_phases: [
            {
              phase: "Blind Faith Mafia (guests who committed before the ship and destination were announced)",
              opens: "2026-12-04 10:00 ET",
              source: "s3",
            },
            {
              phase: "Priority Presale (guests who placed the $99 deposit; each gets a one-time booking token and an assigned window)",
              opens: "2026-12-07 10:00 ET",
              source: ["s3", "s2"],
            },
            {
              phase: "General on-sale, all remaining staterooms",
              opens: "2026-12-15 15:00 ET",
              source: ["s3", "s1", "s12", "s2"],
            },
          ],
          presale_deposit: "$99 per person, fully refundable through 2026-12-16; non-refundable from 2026-12-17; guarantees early booking access, not a stateroom or category (announcement, FAQ, terms). The organiser's home page now says 'PRIORITY PRESALE DEPOSITS ARE SOLD OUT!' and the deposit link in the announcement (booking.whettravel.com tripID=5173) answers 'Booking is not allowed for this destination.' The day deposits sold out is not published.",
          organiser_on_demand: "FAQ: 'Is Groove Cruise Miami 2028 expected to sell out? Yes!' (the organiser's claim; print as its claim)",
          lineup: "not announced: lineup page reads '2028 LINEUP COMING SOON!'; FAQ: announced 'leading up to' the sailing (2027's came 22 Apr 2026)",
          themes: "not announced: eight themes, a day and a night theme for each of the four days, 'announced closer to the sailing' (s3, s11). The 2027 themes came on 2026-06-24 (s24, 'Groove Cruise Miami 2027 Themes Revealed', dated June 24, 2026 on the post and on the blog index s25). The 2026 themes came on 2025-06-10 (blog index).",
          themes_source: ["s11", "s3", "s24", "s25"],
          themes_readOn: "2026-12-06",
          ordinal: "not stated by the organiser for 2028 (2027 was its 39th sailing)",
          venue: ["v1", "v2", "v3"],
          source: ["s1", "s2", "s3", "s5", "s6", "s10", "s11", "s12"],
          readOn: "2026-12-06",
        },
        {
          year: 2027,
          name: "Groove Cruise Miami 2027",
          start: "2027-01-21",
          end: "2027-01-25",
          status: "sold out (still on 2026-12-06); the 2027 page's structured data says sold out and points to its priority waitlist, but the waitlist portal link (tripID=5110) answered 'Booking is not allowed for this destination.' on 2026-12-06",
          ordinal: "39th sailing (organiser)",
          ship: "Allure of the Seas, Royal Caribbean",
          route: "PortMiami to Royal Beach Club Paradise Island, Nassau, The Bahamas (23 Jan 2027)",
          lineup: "announced 2026-04-22; headliners Adam Beyer, BUNT., Disco Lines, Kettama, Eli Brown",
          lineup_source: "s18",
          lineup_readOn: "2026-12-06",
          soldOut: "organiser: 'before a single artist was even announced…Groove Cruise 2027 sold out', and in the same post's FAQ, 'sold out 11 months in advance'. The 2027 page's FAQ: 'already sold out'. Its structured data: SoldOut, with a pointer to the priority waitlist. Every row of its price grid reads SOLD OUT.",
          soldOut_source: ["s18", "s16"],
          soldOut_readOn: "2026-12-06",
          note: "46 days away on 2026-12-06; history and context on the 2028 guide, not its subject",
          source: ["s16", "s17", "s18"],
          readOn: "2026-12-06",
        },
        {
          year: 2026,
          start: "2026-01-22",
          end: "2026-01-26",
          status: "past",
          ship: "Wonder of the Seas, Royal Caribbean",
          route: "Miami to Nassau, The Bahamas (port day Saturday 1/24)",
          note: "the blog index says 'sailing January 22–26, 2026 on Royal Caribbean's Wonder of the Seas'. The first-timer's guide has Wonder of the Seas, Nassau on Sat 1/24, and onboard desk hours from Thu 1/22 to Sun 1/25. The 2028 ship page says the cruise 'returns to' Wonder of the Seas.",
          source: ["s19", "s25", "s8"],
          readOn: "2026-12-06",
        },
        {
          year: 2025,
          start: "2025-01-23",
          end: "2025-01-27",
          status: "past",
          ship: "Allure of the Seas, Royal Caribbean",
          route: "Miami to Labadee, Haiti",
          note: "s20: 'Sailing January 23-27, 2025, from Miami to Labadee, Haiti'",
          source: "s20",
          readOn: "2026-12-06",
        },
      ],
      announcement_pattern: "2027 announced 2025-11-20 with a $99 presale; 2028 announced 2026-11-19 with a $99 presale and general on-sale 2026-12-15. Expect the 2029 sailing around 19-20 Nov 2027.",
      brand_context: {
        history: "founded by Jason Beukema in 2004 (about page: 'Founded by Jason Beukema in 2004'; the page title reads 'EDM Festival at Sea Since 2004'). Produced by Whet Travel (about page). Organiser's claims, print them as claims: 'the world's longest-running and most successful electronic dance music cruise festival' (about page, s23). The 2028 announcement claims '13 transformational stages', '96 hours of nonstop music' and 'eight Waves'.",
        source: ["s23", "s2", "s17"],
        readOn: "2026-12-06",
      },
      venue: [
        {
          key: "v1",
          name: "PortMiami",
          address: "PortMiami, Miami, FL 33132 (the 2028 travel page gives no street address and no terminal: 'Your designated cruise terminal, boarding instructions, and additional arrival information will be shared with booked Captains closer to sailing')",
          lat: 25.7786,
          lon: -80.178,
          lat_lon_note: "1015 N America Way, Port of Miami, per OpenStreetMap Nominatim, re-read 2026-12-06: 25.7785670, -80.1779964 (node 6076480753), rounded. This is a point for the port, not for a terminal.",
          lat_lon_source: "s21",
          lat_lon_readOn: "2026-12-06",
          city: "Miami",
          country: "US",
          timezone: "America/New_York",
          source: ["s7", "s21"],
          readOn: "2026-12-06",
        },
        {
          key: "v2",
          name: "Wonder of the Seas (the ship)",
          operator: "Royal Caribbean International",
          class: "Oasis Class",
          organiser_figures: "18 decks, 8 neighborhoods, 2,867 staterooms, 21 dining options, 13 bars and lounges, 5 pools (2028 ship page; print as the organiser's figures, the October ruling on cruise-line fact tables stands). The 2028 home page says 'over 20 dining options', consistent with 21.",
          areas_named_by_organiser: "Central Park, Boardwalk, Royal Promenade, AquaTheater, Royal Theater, Solarium (adults-only), Ultimate Abyss (10-story slide), The Perfect Storm waterslides, FlowRider, zip line; stages are not mapped to these areas",
          source: ["s8", "s1", "s2"],
          readOn: "2026-12-06",
        },
        {
          key: "v3",
          name: "Taino Bay (Port Taino Bay), Puerto Plata",
          address: "Puerto Plata, Dominican Republic (organiser: the ship docks 'in the heart of Puerto Plata at Taino Bay'; the port's own site gives no street address)",
          city: "Puerto Plata",
          country: "DO",
          timezone: "America/Santo_Domingo",
          facilities: "port's site: lazy river, pools and shows, beach playground, swim-up Dom Dom Bar, Mojito Bar, Margarita Bar, Boat Bar, Tiki Tiki, Coffee Factory, Cantina Latina (Dominican food), spa, shops, aviary, splash surfing (extra cost); paid excursions incl. Damajagua waterfalls, Playa Dorada, old town; a 'Taino Bay Port Pass'. Organiser names the lazy river, swim-up bar, Coffee Factory, Mojito Bar, Margarita Bar; beyond the port it names the 27 Waterfalls of Damajagua, Fortaleza San Felipe, Umbrella Street, Paseo de Dona Blanca (organiser spells it 'Doña')",
          source: ["s15", "s6", "s9", "s2"],
          readOn: "2026-12-06",
        },
      ],
      sellers: [
        {
          name: "Whet Travel booking portal (the organiser's own booking system; general on-sale 15 Dec 2026, 3 PM ET)",
          url: "https://booking.whettravel.com/",
          note: "the 2028 general-sale trip link is not published yet; link the organiser's 2028 pricing page (s4) as the booking entry until it is",
          official: true,
          source: ["s4", "s3", "s14"],
          readOn: "2026-12-06",
        },
        {
          name: "Sign up for early access (the organiser's sign-up, hosted on Laylo; the 2028 pages' main call to action)",
          url: "https://laylo.com/groovecruise/d3py2A",
          official: true,
          source: ["s1", "s13"],
          readOn: "2026-12-06",
        },
        {
          name: "Captain Support (organiser's booking desk)",
          contact: "CaptainSupport@WhetTravel.com; call or text (877) GET-WHET (877-438-9438)",
          official: true,
          source: ["s3", "s6"],
          readOn: "2026-12-06",
        },
        {
          name: "Already Booked Waitlist (for booked guests whose preferred category is sold out; by email to Captain Support)",
          official: true,
          source: "s3",
          readOn: "2026-12-06",
        },
        {
          name: "Captain/Mate Search Facebook group (the organiser's official cabinmate search)",
          url: "https://www.facebook.com/groups/gcmia28captainmatesearch",
          official: true,
          source: "s3",
          readOn: "2026-12-06",
        },
      ],
      // Scout round 2: these two lines sat inside the sellers list in round 1,
      // where the YAML did not parse.
      booking_rules: {
        no_tickets: "no standalone festival tickets or day passes: every attendee must be on a stateroom reservation (FAQ: 'Standalone festival tickets and day passes are not available'; the same FAQ calls the booking 'Your ticket to attend all 96-hours')",
        resale: "the terms forbid 'Ghost Rider' tickets (a place sold without a stateroom or bed); roommate changes go through Whet Travel only. No official resale is named.",
        source: ["s3", "s5"],
        readOn: "2026-12-06",
      },
      prices: {
        basis: "per person, US dollars, by stateroom category and occupancy, from the organiser's 2028 pricing grid (s4), read 2026-12-06 before the general on-sale. Not included: government taxes and fees, $349 per person (FAQ; the terms give no figure and say they are shown during booking); Royal Caribbean's mandatory onboard gratuities, $74 per person in standard staterooms ($18.50 a day), $84 in suites ($21 a day) (FAQ, terms). Print with seller (Groove Cruise / Whet Travel) and read date; off after six weeks.",
        grid: [
          {
            category: "Interior 4V",
            p2: 2049,
            p3: 1449,
            p4: 1049,
            monthly: 118,
          },
          {
            category: "Interior 3V",
            p2: 2049,
            p3: 1449,
            p4: 1199,
            monthly: 132,
          },
          {
            category: "Interior with virtual balcony 4U",
            p2: 2099,
            p3: 1499,
            p4: 1249,
            monthly: 136,
          },
          {
            category: "Interior connecting CI",
            p2: 1999,
            monthly: 204,
          },
          {
            category: "Promenade view interior 2T",
            p2: 2049,
            p3: 1499,
            p4: 1249,
            monthly: 136,
          },
          {
            category: "Central Park interior view 2S",
            p2: 2099,
            p3: 1499,
            p4: 1249,
            monthly: 136,
          },
          {
            category: "Spacious interior 1R",
            p2: 2249,
            p3: 1599,
            p4: 1299,
            p5: 999,
            p6: 849,
            monthly: 100,
          },
          {
            category: "Ocean view 4N",
            p2: 2249,
            p3: 1599,
            p4: 1349,
            monthly: 145,
          },
          {
            category: "Ocean view 2N",
            p2: 2249,
            monthly: 227,
          },
          {
            category: "Ocean view 1N",
            p2: 2249,
            p3: 1599,
            p4: 1349,
            monthly: 145,
          },
          {
            category: "Ultra spacious ocean view 1K",
            p2: 2299,
            p3: 1749,
            p4: 1399,
            p5: 1099,
            p6: 899,
            monthly: 104,
          },
          {
            category: "Central Park view balcony 2J",
            p2: 2399,
            monthly: 241,
          },
          {
            category: "Central Park view balcony 1J",
            p2: 2399,
            p3: 1849,
            p4: 1299,
            monthly: 141,
          },
          {
            category: "Boardwalk view balcony 2I",
            p2: 2549,
            monthly: 254,
          },
          {
            category: "Boardwalk view balcony 1I",
            p2: 2549,
            p3: 1899,
            p4: 1399,
            monthly: 150,
          },
          {
            category: "Ocean view balcony 4D",
            p2: 2649,
            monthly: 264,
          },
          {
            category: "Ocean view balcony 3D",
            p2: 2649,
            p3: 1899,
            p4: 1549,
            monthly: 164,
          },
          {
            category: "Ocean view balcony 2D",
            p2: 2649,
            monthly: 264,
          },
          {
            category: "Ocean view balcony 1D",
            p2: 2649,
            p3: 1899,
            p4: 1549,
            monthly: 164,
          },
          {
            category: "Ocean view balcony connecting CB",
            p2: 2749,
            p3: 1999,
            p4: 1699,
            monthly: 177,
          },
          {
            category: "Ocean view with large balcony 2C",
            p2: 2799,
            monthly: 277,
          },
          {
            category: "Ocean view with large balcony 1C",
            p2: 2799,
            p3: 2049,
            p4: 1749,
            monthly: 182,
          },
          {
            category: "Ultra spacious ocean view with balcony 1A",
            p2: 3349,
            p3: 2699,
            p4: 2599,
            p5: 1899,
            p6: 1799,
            monthly: 186,
          },
          {
            category: "Junior suite with balcony J4",
            p2: 3199,
            monthly: 314,
          },
          {
            category: "Junior suite with balcony J3",
            p2: 3199,
            p3: 2799,
            p4: 2699,
            monthly: 268,
          },
          {
            category: "Sky junior suite with balcony JY",
            p2: 3999,
            p3: 3399,
            p4: 3299,
            p5: 3099,
            monthly: 304,
          },
          {
            category: "Grand suite with balcony, 1 bedroom GS",
            p2: 4499,
            p3: 3699,
            p4: 3399,
            monthly: 295,
          },
          {
            category: "Crown loft suite with balcony L1",
            p2: 6999,
            p3: 5999,
            p4: 4999,
            monthly: 441,
          },
          {
            category: "Spacious AquaTheater suite, 1 bedroom A3",
            p2: 8999,
            p3: 6049,
            p4: 5699,
            monthly: 504,
          },
          {
            category: "AquaTheater suite with large balcony, 2 bedrooms A2",
            p2: 19999,
            p3: 12999,
            p4: 9999,
            p5: 7999,
            p6: 6999,
            monthly: 436,
          },
          {
            category: "Spacious AquaTheater suite with large balcony, 2 bedrooms A1",
            p2: 24999,
            p3: 17999,
            p4: 15999,
            p5: 10999,
            p6: 7999,
            monthly: 632,
          },
          {
            category: "Owner's suite with balcony, 1 bedroom OS",
            p2: 29999,
            p3: 19999,
            p4: 16449,
            monthly: 1436,
          },
          {
            category: "Royal loft suite RL",
            p2: 49999,
            p3: 34999,
            p4: 29999,
            p5: 21999,
            p6: 18999,
            monthly: 1668,
          },
          {
            category: "Ultimate suite (holds 9) US",
            p2: 69999,
            p3: 49999,
            p4: 35999,
            p5: 29999,
            p6: 24999,
            monthly: 2213,
          },
        ],
        grid_keys: "p2..p6 = per-person fare at 2..6 guests in the stateroom; monthly = the grid's 'monthly plan*' column (per person per month, as printed; the organiser does not define it further on the grid). Currency USD, seller s4, readOn 2026-12-06 for every row.",
        lowest: "lowest per-person fare on the grid: $849 (Spacious interior 1R, six guests); lowest at two guests: $1,999 (Interior connecting CI); lowest at four: $1,049 (Interior 4V). The page's 'Squad in a Quad' box says inside rates 'start at $999.00 per person' — on the grid $999 is the 1R rate at five guests; print the grid, not the box.",
        // The offer's figure as a number: prices.lowest says it as a sentence. The
        // cell it names is the grid's (prices.grid.6, six guests in 1R); added by the
        // executor, as on Lollapalooza India.
        lowest_amount: {
          amount: 849,
          currency: "USD",
          cell: "prices.grid.6.p6",
          source: "s4",
          readOn: "2026-12-06",
        },
        payment_plans: "pay in full; monthly plan: $99 per person deposit for interior, ocean view and balcony, $198 single occupancy, suites $500 per person or more ($1,000 or more single), deposits 'may increase after initial on sale period', equal monthly payments from the first of the month after the deposit, final balance by 2027-11-01; deposit + 50/50 plan: $200 per person ($400 single; suites as above), 50% of the remaining balance by 2027-06-10, the rest by 2027-10-11; new bookings from 2027-06-10 pay 50% at booking; bookings after 2027-11-01 pay in full; no plans within 30 days of sailing",
        discounts: "5% U.S. military (active and retired) and 5% first responders, by emailed proof, first-responder discount not combinable with paid-in-full; female foursomes save $44 per person, fivesomes $55, sixsomes $66 (email Captain Support); 'Squad in a Quad' worked into quad pricing; a scholarship nomination form; Ambassador Program (referral rewards up to a free cruise)",
        includes: "FAQ: the 96-hour programme, the stateroom, breakfast, lunch and dinner, room service with delivery charges where they apply. Not included: alcohol, specialty drinks, bottle service, the cruise line's service fees (gratuities), spa, laundry, photos, casino, internet, shore excursions, airfare, ground transport to the port, travel insurance, food and drink at off-ship events. Royal Caribbean's Deluxe Beverage Package can be added at booking or later through the Whet Travel account at an advance rate (FAQ; no price printed).",
        refunds: "all deposits and payments are non-refundable, with no exceptions (FAQ, terms). BFM and Priority Presale deposits are refundable through 2026-12-16. If the organiser cancels, guests get an alternative sailing or a credit (the validity conflicts: discrepancy 4). Travel Guard insurance is recommended. FAQ: the insurance options are 'presented … after you've booked your cabin'. Cancel for Any Reason reimburses 50% of non-refundable costs for a non-covered reason, and covered reasons get 100% (FAQ, terms). Its purchase window conflicts (discrepancy 9): the FAQ says 'within 14 days of your initial payment or deposit'; the terms say 'must be purchased at booking' and 'must be purchased with your initial payment or deposit'. Print neither window as fact. Attribute both, or say it must be bought early, with the first payment at the latest by the terms. Travel Guard phone, per the FAQ: 1-866-375-2546.",
        refunds_source: ["s3", "s5"],
        refunds_readOn: "2026-12-06",
        cfar_window: {
          faq: {
            text: "within 14 days of your initial payment or deposit",
            source: "s3",
            readOn: "2026-12-06",
          },
          terms: {
            text: "must be purchased at booking; must be purchased with your initial payment or deposit",
            source: "s5",
            readOn: "2026-12-06",
          },
        },
        changes: "name and stateroom changes, per person per change: $50 through the final payment date, 2027-11-01; $100 from 2027-11-02 to 2027-12-21; $200 'within 30 days of sailing (on or after December 22, 2027)'. Last day for any change: 2028-01-06 ('No changes of any kind (name or stateroom) will be accepted within two weeks of sailing'). At least one original or lead guest name must remain, and the lead guest cannot change their name. The headline of the terms and the FAQ says changes are possible 'up until 30 days prior to sailing (if allowed by the cruise line)'. This contradicts the $200 tier and the Jan 6 cutoff in the same section (discrepancy 8). The dated tiers and the 2028-01-06 cutoff are the operative rules. Do not print '30 days' as the limit.",
        changes_source: ["s5", "s3"],
        changes_readOn: "2026-12-06",
        source: ["s4", "s3", "s5"],
        readOn: "2026-12-06",
      },
      age: {
        min: 21,
        note: "terms: 'The minimum age for 2028 Groove Cruise Miami is 21'; FAQ: must be 21 or older",
        source: ["s5", "s3"],
        readOn: "2026-12-06",
      },
      lineup: {
        announcedOn: null,
        status: "not announced ('2028 LINEUP COMING SOON!'); the line-up page lists past performers (Adam Beyer, Kaskade, Tiesto, deadmau5, Diplo, The Chainsmokers, John Summit and some 300 others) under 'PAST LINEUPS INCLUDED' — past sailings only, never print them as 2028 acts",
        source: ["s10", "s3"],
        readOn: "2026-12-06",
      },
      transport: [
        {
          how: "Airports to PortMiami: Miami International (MIA) about 9 miles, the closest; Fort Lauderdale-Hollywood (FLL) about 25 miles; Palm Beach (PBI) about 70 miles. Allow extra time for traffic and terminal congestion",
          source: "s7",
          readOn: "2026-12-06",
        },
        {
          how: "Public transport from MIA: Metrorail Orange Line to Government Center, Metromover to Freedom Tower Station, then the free Coral Way Trolley serving PortMiami (organiser's route; check current schedules)",
          source: "s7",
          readOn: "2026-12-06",
        },
        {
          how: "Rideshare (Uber, Lyft) priced by the app; taxis at MIA and the cruise terminals, generally metered; airport transfers may be bookable through Royal Caribbean (contact the cruise line); rental cars",
          source: "s7",
          readOn: "2026-12-06",
        },
        {
          how: "Parking: long-term cruise parking at PortMiami near the terminals; the organiser sends readers to PortMiami's site for rates and garages and will share parking advice once the terminal is confirmed (no 2028 rate printed by the organiser)",
          source: "s7",
          readOn: "2026-12-06",
        },
        {
          how: "Timing: arrive in South Florida at least a day early (organiser's strong recommendation); flying in on 20 Jan, land no later than 11 AM ET; flights home on 24 Jan no earlier than 12 PM ET from MIA, 1 PM ET from FLL, more time from PBI",
          source: ["s7", "s5"],
          readOn: "2026-12-06",
        },
        {
          how: "Documents: a closed-loop sailing; a valid passport book strongly recommended (valid six months past travel); U.S. citizens may sail with a passport card, an Enhanced Driver's License, or a birth certificate or naturalization certificate with photo ID; a REAL ID is not an EDL; non-U.S. citizens may need visas or travel authorizations for the Dominican Republic and re-entry to the U.S.; names must match the booking",
          source: ["s7", "s3", "s5"],
          readOn: "2026-12-06",
        },
        {
          how: "Host hotel: not announced for 2028 ('will be shared once confirmed')",
          source: "s7",
          readOn: "2026-12-06",
        },
      ],
      questions: [
        {
          q: "When is Groove Cruise 2028?",
          seen: "autocomplete: groove cruise 2028, groove cruise 2028 dates, groove cruise miami 2028; SERP query 4",
          answer_from: ["s1", "s3", "s5"],
        },
        {
          q: "When do Groove Cruise 2028 cabins go on sale?",
          seen: "SERP: social post 'Groove Cruise Miami 2028 pricing and sale date' on queries 1, 4, 6; organiser FAQ",
          answer_from: ["s3", "s1", "s12", "s2"],
        },
        {
          q: "Can you book Groove Cruise 2028 now?",
          seen: "people also ask: 'Can you book a cruise now for 2028?' (queries 1, 3, 4), 'Is it too early to book a cruise for 2028?' (query 4)",
          answer_from: ["s3", "s12", "s13"],
        },
        {
          q: "How much are Groove Cruise 2028 tickets?",
          seen: "autocomplete: groove cruise 2028 tickets, groove cruise 2028 price; people also ask: 'How much do Groove Cruise 2027 tickets cost?' (queries 3, 6)",
          answer_from: ["s4", "s3"],
          note: "no tickets: staterooms priced per person by occupancy, plus $349 taxes and fees and $74/$84 gratuities",
        },
        {
          q: "How much does a Groove Cruise cost?",
          seen: "people also ask (queries 1, 2, 5); 'How expensive is Groove Cruise?' (queries 3, 6)",
          answer_from: ["s4", "s3", "s5"],
        },
        {
          q: "How much is the Groove Cruise 2028 deposit?",
          seen: "organiser FAQ",
          answer_from: ["s4", "s3"],
        },
        {
          q: "What ship is Groove Cruise 2028 on?",
          seen: "autocomplete: royal caribbean groove cruise 2028, groove cruise wonder of the seas; people also ask: 'What ship is Groove Cruise 2027 on?' (query 1)",
          answer_from: ["s8", "s1", "s2"],
        },
        {
          q: "Where is Groove Cruise 2028 going?",
          seen: "people also ask: 'Where is Groove Cruise 2026 going?' (queries 2, 5); organiser FAQ",
          answer_from: ["s6", "s9", "s15"],
        },
        {
          q: "What is the Groove Cruise 2028 schedule?",
          seen: "autocomplete: groove cruise 2028 schedule",
          answer_from: ["s5", "s6"],
          note: "the day-by-day itinerary with port times; no set times or themes yet",
        },
        {
          q: "Who is in the Groove Cruise 2028 lineup?",
          seen: "autocomplete: groove cruise 2028 lineup; people also ask: 'Who will be performing on the Groove Cruise 2027?' (query 4)",
          answer_from: ["s10", "s3", "s18"],
          note: "not announced; 2027's came 22 Apr 2026",
        },
        {
          q: "Is Groove Cruise 2027 sold out?",
          seen: "people also ask (queries 1, 4); 'Is Groove Cruise 2026 sold out?' (queries 3, 5)",
          answer_from: ["s16", "s3"],
        },
        {
          q: "Will Groove Cruise 2028 sell out?",
          seen: "organiser FAQ",
          answer_from: ["s3"],
        },
        {
          q: "What happens on a Groove Cruise?",
          seen: "people also ask (queries 2, 5)",
          answer_from: ["s2", "s6", "s11"],
        },
        {
          q: "What is included in the Groove Cruise fare?",
          seen: "organiser FAQ",
          answer_from: ["s3"],
        },
        {
          q: "How old do you have to be for Groove Cruise?",
          seen: "organiser FAQ and terms",
          answer_from: ["s5", "s3"],
        },
        {
          q: "Do I need a passport for Groove Cruise 2028?",
          seen: "organiser FAQ and travel page",
          answer_from: ["s7", "s3"],
        },
        {
          q: "Can I go on Groove Cruise alone?",
          seen: "organiser FAQ",
          answer_from: ["s3"],
        },
        {
          q: "Is the Groove Cruise presale deposit refundable?",
          seen: "organiser FAQ",
          answer_from: ["s3", "s5"],
        },
        {
          q: "What time should I fly into and out of Miami?",
          seen: "organiser travel page FAQ",
          answer_from: ["s7", "s5"],
        },
        {
          q: "Can I go on Groove Cruise for free?",
          seen: "organiser FAQ (Ambassador Program)",
          answer_from: ["s3"],
        },
      ],
      sources: {
        s1: {
          label: "Groove Cruise Miami 2028, official page",
          url: "https://www.groovecruise.com/groove-cruise-2028",
          kind: "organiser",
        },
        s2: {
          label: "Groove Cruise blog: 'Groove Cruise Miami 2028: Dates, Ship & New Destination Revealed', 19 Nov 2026",
          url: "https://www.groovecruise.com/blog/groove-cruise-miami-2028-announcement",
          kind: "organiser",
        },
        s3: {
          label: "Groove Cruise 2028 FAQ",
          url: "https://www.groovecruise.com/faqs-2028",
          kind: "organiser",
        },
        s4: {
          label: "Groove Cruise 2028 pricing (staterooms and payment plans)",
          url: "https://www.groovecruise.com/pricing-2028",
          kind: "organiser",
        },
        s5: {
          label: "Groove Cruise Miami 2028 terms and conditions",
          url: "https://www.groovecruise.com/terms-conditions-2028",
          kind: "organiser",
        },
        s6: {
          label: "Groove Cruise 2028 itinerary",
          url: "https://www.groovecruise.com/itinerary-2028",
          kind: "organiser",
        },
        s7: {
          label: "Groove Cruise 2028 getting there (PortMiami, flights, documents)",
          url: "https://www.groovecruise.com/travel-2028",
          kind: "organiser",
        },
        s8: {
          label: "Groove Cruise 2028: the ship (Wonder of the Seas)",
          url: "https://www.groovecruise.com/the-ship-2028",
          kind: "organiser",
        },
        s9: {
          label: "Groove Cruise 2028: destination (Taino Bay)",
          url: "https://www.groovecruise.com/destination-2028",
          kind: "organiser",
        },
        s10: {
          label: "Groove Cruise 2028 line-up page",
          url: "https://www.groovecruise.com/lineup-2028",
          kind: "organiser",
        },
        s11: {
          label: "Groove Cruise 2028 themes page",
          url: "https://www.groovecruise.com/themes-2028",
          kind: "organiser",
        },
        s12: {
          label: "Groove Cruise, official site home (on-sale banner)",
          url: "https://www.groovecruise.com/",
          kind: "organiser",
        },
        s13: {
          label: "Groove Cruise early access sign-up (organiser's, on Laylo)",
          url: "https://laylo.com/groovecruise/d3py2A",
          kind: "organiser",
        },
        s14: {
          label: "Whet Travel booking portal",
          url: "https://booking.whettravel.com/",
          kind: "seller",
        },
        s15: {
          label: "Port Taino Bay, Puerto Plata (official port site)",
          url: "https://www.porttainobay.com/en/home",
          kind: "venue",
        },
        s16: {
          label: "Groove Cruise Miami 2027 page (sold out)",
          url: "https://www.groovecruise.com/groove-cruise",
          kind: "organiser",
        },
        s17: {
          label: "Groove Cruise blog: 'Groove Cruise 2027 Sets Sail: Dates, Ship, and Destination Announced!', 20 Nov 2025",
          url: "https://www.groovecruise.com/blog/groove-cruise-2027-announcement",
          kind: "organiser",
        },
        s18: {
          label: "Groove Cruise blog: 2027 line-up revealed, 22 Apr 2026",
          url: "https://www.groovecruise.com/blog/groove-cruise-2027-lineup-announcement",
          kind: "organiser",
        },
        s19: {
          label: "Groove Cruise blog: 'Groove Cruise 2026: A First-Timer's Guide', 14 Jan 2026",
          url: "https://www.groovecruise.com/blog/first-timers-guide-groove-cruise-2026",
          kind: "organiser",
        },
        s20: {
          label: "Groove Cruise blog: 'Allure of the Seas is Your Home for Groove Cruise Miami 2025', 21 Jul 2024",
          url: "https://www.groovecruise.com/blog/allure-of-the-seas-groove-cruise-2025",
          kind: "organiser",
        },
        s21: {
          label: "OpenStreetMap Nominatim (coordinates only)",
          url: "https://nominatim.openstreetmap.org/",
          kind: "public body",
        },
        s22: {
          label: "Groove Cruise Captain/Mate Search group (official, Facebook)",
          url: "https://www.facebook.com/groups/gcmia28captainmatesearch",
          kind: "organiser",
        },
        s23: {
          label: "About Groove Cruise (organiser's about page)",
          url: "https://www.groovecruise.com/about-2028",
          kind: "organiser",
        },
        s24: {
          label: "Groove Cruise blog: 'Groove Cruise Miami 2027 Themes Revealed', 24 Jun 2026",
          url: "https://www.groovecruise.com/blog/groove-cruise-2027-themes-revealed",
          kind: "organiser",
        },
        s25: {
          label: "Groove Cruise blog index (post dates; 2026 sailing dates)",
          url: "https://www.groovecruise.com/blog",
          kind: "organiser",
        },
      },
      not_found: ["a 2028 line-up (coming soon) and the 2028 themes (closer to sailing)", "the day the 2028 Priority Presale deposits sold out (the home page says sold out; no dated post)", "the 2028 general-sale booking link (trip ID); the presale deposit link tripID=5173 now refuses bookings", "how many staterooms remain for the general on-sale; whether any category is already gone (one pricing card for Interior with Virtual Balcony says SOLD OUT while the grid prices 4U: see discrepancies)", "the 2028 cruise terminal (to booked guests closer to sailing) and the 2028 boarding window beyond the terms' 'boarding by 1:00 PM'", "PortMiami parking rates and garage for 2028 (the organiser defers to PortMiami's site; miamidade.gov served a bot check in the pane, not passed)", "Taino Bay street address and coordinates (port site has none; Nominatim has no Taino Bay point)", "the time zone the terms use for the Taino Bay 8:00 AM / 4:00 PM times (assumed local, America/Santo_Domingo; the sheet says so)", "Deluxe Beverage Package price for 2028", "host hotel for 2028 (not announced)", "the 2028 sailing's ordinal (2027 was the 39th; the organiser does not number 2028)", "reader threads: no reddit or forum thread on 2028 read; the questions come from autocomplete, people also ask and the organiser's FAQ"],
    },
    go: {
      official: {
        url: "https://www.groovecruise.com/groove-cruise-2028",
        source: "s1",
        kind: "organiser",
        title: "Dates, ship and route of the 2028 sailing, from the organizer",
      },
      pricing: {
        url: "https://www.groovecruise.com/pricing-2028",
        source: "s4",
        kind: "organiser",
        title: "Stateroom fares, deposits and plans for 2028, and the way to book",
      },
      "early-access": {
        url: "https://laylo.com/groovecruise/d3py2A",
        source: "s13",
        kind: "organiser",
        title: "The organizer's sign-up for 2028 booking news",
      },
      faq: {
        url: "https://www.groovecruise.com/faqs-2028",
        source: "s3",
        kind: "organiser",
        title: "The organizer's answers on booking, age and what the fare covers",
      },
      terms: {
        url: "https://www.groovecruise.com/terms-conditions-2028",
        source: "s5",
        kind: "organiser",
        title: "Payments, changes, cancellations and the 2028 itinerary table",
      },
      itinerary: {
        url: "https://www.groovecruise.com/itinerary-2028",
        source: "s6",
        kind: "organiser",
        title: "The five days of the 2028 sailing, as the organizer lays them out",
      },
      travel: {
        url: "https://www.groovecruise.com/travel-2028",
        source: "s7",
        kind: "organiser",
        title: "Flights, PortMiami and travel documents for 2028",
      },
      ship: {
        url: "https://www.groovecruise.com/the-ship-2028",
        source: "s8",
        kind: "organiser",
        title: "Decks, neighborhoods and pools on Wonder of the Seas",
      },
      destination: {
        url: "https://www.groovecruise.com/destination-2028",
        source: "s9",
        kind: "organiser",
        title: "What the organizer plans in Puerto Plata",
      },
      "taino-bay": {
        url: "https://www.porttainobay.com/en/home",
        source: "s15",
        kind: "venue",
        title: "Bars, pools and excursions at the cruise port in Puerto Plata",
      },
      lineup: {
        url: "https://www.groovecruise.com/lineup-2028",
        source: "s10",
        kind: "organiser",
        title: "Where the 2028 artists will be announced",
      },
      cabinmates: {
        url: "https://www.facebook.com/groups/gcmia28captainmatesearch",
        source: "s22",
        kind: "organiser",
        title: "The organizer's group for finding cabinmates for 2028",
      },
      maps: {
        url: "https://www.google.com/maps/search/?api=1&query=PortMiami%2C%20Miami%2C%20FL%2033132",
        source: "venue.0",
        kind: "maps",
        title: "PortMiami, Miami, FL 33132",
      },
    },
  },
];

export const guides: Guide[] = [
  {
    slug: "en-US",
    createdAt: "2026-12-07T10:15:00+04:00",
    updatedAt: "2026-12-07T10:15:00+04:00",
    event: "groove-cruise",
    name: "Groove Cruise Miami 2028",
    lang: "en-US",
    dir: "ltr",
    path: "/groove-cruise/",
    hubLabel: "English (United States)",
    hubPlace: "Miami to Puerto Plata",
    hubBlurb: "Groove Cruise Miami 2028 sails January 20–24, 2028, on Wonder of the Seas, from PortMiami to Taino Bay in Puerto Plata, Dominican Republic. The guide covers the booking windows, what a stateroom costs once taxes, fees and gratuities are added, the route day by day and the documents you need. [editions.0.start] [editions.0.end] [editions.0.ship] [editions.0.ports_of_call] [editions.0.booking_phases] [prices.basis] [transport.5]",
    expires: {
      prices: "2027-01-17",
    },
    footerNote: "Written from the pages of Groove Cruise, Whet Travel and Port Taino Bay, each with the date it was read. This guide isn't affiliated with any of them.",
    pages: [
      {
        slug: "groove-cruise",
        createdAt: "2026-12-07T10:15:00+04:00",
        updatedAt: "2026-12-07T10:15:00+04:00",
        kind: "main",
        label: "Guide",
        crumb: "Groove Cruise Miami 2028",
        navTitle: "The 2028 sailing: dates, booking and the route",
        linkTitle: "Dates, booking windows and costs of the 2028 sailing",
        title: "Groove Cruise Miami 2028: dates, prices — festival guide",
        description: "Groove Cruise Miami 2028, the festival at sea: January 20–24, 2028, on Wonder of the Seas from PortMiami to Taino Bay, Puerto Plata. Booking, costs, 21+.",
        h1: "Groove Cruise Miami 2028",
        anchors: [
          {
            target: "/groove-cruise/pricing/",
            text: "the pricing page",
          },
        ],
        glanceHeading: "At a glance",
        glance: [
          {
            label: "Dates",
            value: "Thursday, January\u00a020, through Monday, January\u00a024,\u00a02028 [editions.0.start] [editions.0.end] [editions.0.ports_of_call.0] [editions.0.ports_of_call.4]",
          },
          {
            label: "Ship",
            value: "Wonder of the Seas, Royal Caribbean [editions.0.ship] [venue.1.name] [venue.1.operator]",
          },
          {
            label: "Route",
            value: "PortMiami to Taino Bay, Puerto Plata, Dominican Republic, and back [editions.0.ports_of_call]",
          },
          {
            label: "Booking",
            value: "Whet Travel, the organizer's booking system. General on-sale: Tuesday, December\u00a015,\u00a02026, 3\u00a0PM\u00a0ET [sellers.0] [editions.0.booking_phases.2]",
          },
          {
            label: "Cost",
            value: "Per person, by stateroom and number of guests, plus taxes, fees and gratuities [prices.basis]{{until prices}}. Lowest fare $1,999\u00a0at two guests, $1,049\u00a0at four, $849\u00a0at six [prices.lowest]{{/until}}",
          },
          {
            label: "Age",
            value: "21+ [age.min]",
          },
          {
            label: "Lineup",
            value: "2028 not announced yet [editions.0.lineup]",
          },
        ],
        glanceNote: "Read on the organizer's Groove Cruise 2028 pages on December 6, 2026. [sources.s1] [sources.s3] [sources.s4] [sources.s5] [sources.s12]",
        jumps: [
          {
            id: "booking",
            label: "Booking",
          },
          {
            id: "dates",
            label: "Dates",
          },
          {
            id: "getting-there",
            label: "Getting there",
          },
          {
            id: "lineup",
            label: "Lineup",
          },
          {
            id: "questions",
            label: "Questions",
          },
          {
            id: "sources",
            label: "Sources",
          },
        ],
        lede: "Groove Cruise Miami 2028 sails from PortMiami on Thursday, January 20, 2028, and is back in Miami on Monday, January 24. [editions.0.start] [editions.0.end] [editions.0.ports_of_call.0] [editions.0.ports_of_call.4] The ship is Royal Caribbean's Wonder of the Seas, and the one port of call is Taino Bay in Puerto Plata, Dominican Republic, on Saturday, January 22. [editions.0.ship] [venue.1.operator] [editions.0.ports_of_call.2] There are no standalone festival tickets. Everyone on board books a stateroom (a cabin), and the fare is per person. [booking_rules.no_tickets] [prices.basis] Groove Cruise was founded in 2004, and Whet Travel produces it. [brand_context.history] [event.organiser]",
        sections: [
          {
            id: "booking",
            heading: "Booking: a stateroom, not a ticket",
            body: "Who do you book with? Whet Travel, through its own booking portal. [sellers.0] [event.organiser] Every guest has to be on a stateroom reservation, and there are no day passes. [booking_rules.no_tickets]\n\nThe organizer set three booking windows for 2028, all in Eastern time. [editions.0.booking_phases]\n\n1. **Blind Faith Mafia**, from Friday, December 4, 2026, at 10 AM. For guests who committed before the ship and the destination were announced. [editions.0.booking_phases.0]\n2. **Priority Presale**, from Monday, December 7, 2026, at 10 AM. For guests who placed the presale deposit. Each got a one-time booking token and an assigned window. [editions.0.booking_phases.1]\n3. **General on-sale**, from Tuesday, December 15, 2026, at 3 PM. All remaining staterooms. [editions.0.booking_phases.2]\n\n{{until prices}}The presale deposit was $99 per person. [editions.0.presale_deposit]{{/until}} On December 6, 2026, the organizer's home page said the presale deposits were sold out. [editions.0.presale_deposit] Without one, you book from the general on-sale. [editions.0.booking_phases.2] On the same day, the 2028 sailing itself wasn't sold out, and the organizer's 2028 pages led with an early-access sign-up. [editions.0.status] [sellers.1] Booking questions go to Captain Support, the organizer's booking desk, at CaptainSupport@WhetTravel.com. You can also call or text (877) GET-WHET, which is 877-438-9438. [sellers.2]\n\nWhat does it cost all in? The fare depends on the stateroom and on how many of you share it, from two guests to six. Taxes and fees and Royal Caribbean's onboard gratuities come on top. [prices.basis] [prices.grid_keys] {{until prices}}On the organizer's grid on December 6, 2026, the lowest fare was $1,999 per person at two to a stateroom, $1,049 at four and $849 at six. [prices.lowest] The FAQ puts taxes and fees at $349 per person. Gratuities are $74 per person in a standard stateroom and $84 in a suite. [prices.basis] So four friends in Interior 4V, the cheapest stateroom for four, pay $1,049 + $349 + $74 = $1,472 each, before drinks. [prices.grid.0] [prices.basis] [prices.includes]{{/until}} You can pay in full or spread the cost over a plan that ends on November 1, 2027. [prices.payment_plans] The {{until prices}}full grid, the {{/until}}plans and what the fare covers are on the pricing page. → /groove-cruise/pricing/\n\nLinks: [The organizer's 2028 pricing and booking page](/go/groove-cruise-pricing/) · [The organizer's early-access sign-up](/go/groove-cruise-early-access/)",
          },
          {
            id: "dates",
            heading: "Dates, and what's new for 2028",
            body: "Why late January again? Because that's where Groove Cruise lives. Every sailing from 2025 to 2028 is a Thursday-through-Monday trip in the second half of January. [editions.3.start] [editions.3.end] [editions.2.start] [editions.2.end] [editions.1.start] [editions.1.end] [editions.0.start] [editions.0.end]\n\nThe ship is a familiar one. Wonder of the Seas carried the 2026 sailing, and the organizer's ship page says the cruise \"returns to\" it. [editions.2.ship] [editions.2.note] What's new is the port. Nassau, the Bahamas, was the port for 2026 and is the one for 2027. The 2025 sailing went to Labadee, Haiti. [editions.2.route] [editions.1.route] [editions.3.route] For 2028 the ship docks at Taino Bay in Puerto Plata, which the organizer's announcement calls a new destination. [editions.0.ports_of_call.2] [sources.s2]\n\nThe organizer announced 2028 on Thursday, November 19, 2026. The 2027 sailing was announced on November 20, 2025, so the date has barely moved. [editions.0.announcedOn] [announcement_pattern]\n\nOn boarding day, the terms say to arrive by 11 AM and board by 1 PM. The ship leaves at 4:30 PM ET and is back at PortMiami at 7 AM on Monday, January 24. [editions.0.departs] [editions.0.returns] Hours for each day are on the itinerary page. → /groove-cruise/itinerary/\n\nThe 2027 sailing is the organizer's 39th: Thursday, January 21, through Monday, January 25, 2027, on Allure of the Seas, with a call at Royal Beach Club Paradise Island in Nassau on January 23. [editions.1.ordinal] [editions.1.start] [editions.1.end] [editions.1.ship] [editions.1.route] On December 6, 2026, it was still sold out. [editions.1.status] The organizer says it sold out \"11 months in advance\", before a single artist was announced. [editions.1.soldOut] Its lineup came out on April 22, 2026, headlined by Adam Beyer, BUNT., Disco Lines, Kettama and Eli Brown. [editions.1.lineup] The 2027 page points to a priority waitlist. On December 6, 2026, its booking link wasn't taking sign-ups. [editions.1.status]",
          },
          {
            id: "getting-there",
            heading: "PortMiami, and how to get there",
            body: "Where do you board? At PortMiami, Miami, FL 33132. [venue.0.address] The organizer hasn't named the 2028 terminal. It goes to booked guests closer to sailing, along with boarding instructions. [venue.0.address] [not_found.4]\n\nMiami International (MIA) is the closest airport, about 9 miles from the port. Fort Lauderdale-Hollywood (FLL) is about 25 miles away, and Palm Beach (PBI) about 70. [transport.0] If you don't have a car, the organizer suggests Metrorail, the Metromover and a free trolley from MIA. Uber, Lyft and taxis all reach the port. [transport.1] [transport.2] The organizer strongly recommends flying in at least a day early. It hasn't named a 2028 host hotel. [transport.4] [transport.6]\n\nThe day-by-day route, the ship, the stops on that trolley route and the documents you need are on the itinerary page. → /groove-cruise/itinerary/\n\nLinks: [Open PortMiami in maps](/go/groove-cruise-maps/) · [The organizer's travel page](/go/groove-cruise-travel/)",
          },
          {
            id: "lineup",
            heading: "Lineup and themes: still to come",
            body: "Who's playing in 2028? No artist has been announced. On December 6, 2026, the organizer's lineup page read \"2028 LINEUP COMING SOON!\" [editions.0.lineup] [lineup.status] Its FAQ says the lineup comes out in the lead-up to the sailing. [editions.0.lineup] The 2027 lineup came on April 22, 2026, about five months after that sailing was announced. [editions.1.lineup] [announcement_pattern] That's how last season went, not a promise for this one.\n\nThe themes aren't out either. There are eight, a day theme and a night theme for each of the four days, and the organizer says they're announced closer to the sailing. The 2027 themes came out on June 24, 2026. [editions.0.themes]\n\nLinks: [The organizer's 2028 lineup page](/go/groove-cruise-lineup/)",
          },
          {
            id: "why",
            heading: "Why this guide",
            body: "This guide brings together the 2028 dates, the booking windows, what a stateroom costs once taxes, fees and gratuities are added, and the route day by day. Every fact comes from Groove Cruise, Whet Travel or the port, with the date it was read.",
          },
        ],
        faqHeading: "Questions people ask",
        faq: [
          {
            q: "When is Groove Cruise 2028?",
            a: "Thursday, January 20, through Monday, January 24, 2028. The ship leaves PortMiami at 4:30 PM ET on the 20th and is back at 7 AM on the 24th. [editions.0.start] [editions.0.end] [editions.0.departs] [editions.0.returns] Source: the organizer's 2028 page and its terms and conditions, read December 6, 2026.",
          },
          {
            q: "When do Groove Cruise 2028\u00a0cabins go on sale?",
            a: "The organizer set the general on-sale for all remaining staterooms for Tuesday, December 15, 2026, at 3 PM ET, on Whet Travel's booking portal. Blind Faith Mafia guests could book from December 4, and Priority Presale depositors from December 7. [editions.0.booking_phases] Source: the organizer's 2028 FAQ and home page, read December 6, 2026.",
          },
          {
            q: "Can you book Groove Cruise 2028 now?",
            a: "Booking opens in three windows: Blind Faith Mafia guests from December 4, 2026, Priority Presale depositors from December 7, and everyone else from the general on-sale on December 15 at 3 PM ET. [editions.0.booking_phases] The presale deposits were sold out by December 6, 2026. On that day the sailing itself wasn't. [editions.0.presale_deposit] [editions.0.status] Source: the organizer's 2028 FAQ and home page, read December 6, 2026.",
          },
          {
            q: "How much does Groove Cruise 2028 cost?",
            a: "You pay a per-person fare that depends on the stateroom and on how many guests share it, plus taxes and fees and Royal Caribbean's gratuities. [prices.basis] {{until prices}}On December 6, 2026, the lowest fare was $849 per person at six guests, $1,049 at four and $1,999 at two. Taxes and fees were $349 per person, and gratuities $74, or $84 in a suite. [prices.lowest] [prices.basis]{{/until}} Source: the organizer's 2028 pricing page and FAQ, read December 6, 2026.",
          },
          {
            q: "What ship is Groove Cruise 2028 on?",
            a: "Wonder of the Seas, Royal Caribbean's Oasis Class ship, which also carried the 2026 sailing. [venue.1.name] [venue.1.class] [editions.2.ship] Source: the organizer's 2028 ship page and announcement, read December 6, 2026.",
          },
          {
            q: "Who is in the Groove Cruise 2028 lineup?",
            a: "Nobody yet. On December 6, 2026, the lineup page said it was coming soon. The 2027 lineup came out on April 22, 2026. [editions.0.lineup] [editions.1.lineup] Source: the organizer's 2028 lineup page and its April 22, 2026 lineup post, read December 6, 2026.",
          },
          {
            q: "Is Groove Cruise 2027 sold out?",
            a: "Yes. On December 6, 2026, the 2027 sailing (January 21–25, 2027, on Allure of the Seas) still read sold out. The organizer says it sold out 11 months in advance, before a single artist was announced. [editions.1.status] [editions.1.soldOut] Source: the organizer's 2027 page, read December 6, 2026, and its April 22, 2026 lineup post.",
          },
          {
            q: "Will Groove Cruise 2028 sell out?",
            a: "The organizer expects it to. Its FAQ asks \"Is Groove Cruise Miami 2028 expected to sell out?\" and answers \"Yes!\" [editions.0.organiser_on_demand] On December 6, 2026, it hadn't. [editions.0.status] Source: the organizer's 2028 FAQ, read December 6, 2026.",
          },
          {
            q: "How old do you have to be for Groove Cruise?",
            a: "21. The terms set the minimum age for the 2028 sailing at 21, and the FAQ says the same. [age.min] Source: the organizer's 2028 terms and conditions and FAQ, read December 6, 2026.",
          },
          {
            q: "Can I go on Groove Cruise alone?",
            a: "Yes. A stateroom can be booked for one guest, at a higher deposit. [prices.payment_plans] To share and pay less, look for cabinmates in [Captain/Mate Search](/go/groove-cruise-cabinmates/), the organizer's official Facebook group. [sellers.4] Source: the organizer's 2028 pricing page and FAQ, read December 6, 2026.",
          },
          {
            q: "What happens on a Groove Cruise?",
            a: "Music from the moment you board. The organizer promises \"96 hours of non-stop music\" that \"start the second you walk onto the ship\", and its announcement counts 13 stages. [editions.0.ports_of_call.0] [brand_context.history] Each day has a day theme and a night theme. [editions.0.themes] In Taino Bay the organizer plans a destination party and artist-hosted excursions, with details closer to sailing. [editions.0.ports_of_call.2] Source: the organizer's 2028 announcement, itinerary and themes pages, read December 6, 2026.",
          },
        ],
        sourcesHeading: "Sources",
        sources: "- Groove Cruise, the 2028 pages: the sailing, the home page, FAQ, pricing, terms and conditions, travel, ship, destination, itinerary, lineup and themes, read December 6, 2026. [sources.s1] [sources.s12] [sources.s3] [sources.s4] [sources.s5] [sources.s7] [sources.s8] [sources.s9] [sources.s6] [sources.s10] [sources.s11]\n- Groove Cruise, the announcements of 2028 (November 19, 2026) and 2027 (November 20, 2025), the 2027 lineup post (April 22, 2026) and the 2027 themes post (June 24, 2026), read December 6, 2026. [sources.s2] [sources.s17] [sources.s18] [sources.s24]\n- Groove Cruise, the Miami 2027 page, read December 6, 2026. [sources.s16]\n- Groove Cruise, the about page, the blog index, and the posts on the 2026 sailing (January 14, 2026) and the 2025 ship (July 21, 2024), read December 6, 2026. [sources.s23] [sources.s25] [sources.s19] [sources.s20]\n- The organizer's early-access sign-up on Laylo, and its Captain/Mate Search group on Facebook, read December 6, 2026. [sources.s13] [sources.s22]\n- OpenStreetMap, PortMiami's point on the map, read December 6, 2026. [sources.s21] [venue.0.lat_lon_note]",
        links: "Links: [Groove Cruise Miami 2028, the organizer's page](/go/groove-cruise-official/) · [The organizer's 2028 FAQ](/go/groove-cruise-faq/)",
      },
      {
        slug: "groove-cruise/pricing",
        createdAt: "2026-12-07T10:15:00+04:00",
        updatedAt: "2026-12-07T10:15:00+04:00",
        kind: "pricing",
        label: "Prices",
        crumb: "Prices",
        navTitle: "Fares by stateroom type and number of guests, plus what costs extra",
        linkTitle: "Stateroom fares, deposits and payment plans",
        title: "Groove Cruise 2028: cabin prices and fees — festival guide",
        description: "Groove Cruise Miami 2028 festival at sea: how staterooms are priced per person, the taxes, fees and gratuities on top, deposits, payment plans and refunds.",
        h1: "Groove Cruise Miami 2028 prices",
        cta: {
          href: "/go/groove-cruise-pricing/",
          label: "See the fares at Groove Cruise",
          title: "Stateroom fares, deposits and plans for 2028, and the way to book",
          seller: "Groove Cruise / Whet Travel",
        },
        jumps: [
          {
            id: "all-in",
            label: "All in",
          },
          {
            id: "occupancy",
            label: "Sharing",
          },
          {
            id: "grid",
            label: "{{until prices}}The grid{{/until}}",
          },
          {
            id: "payment",
            label: "Plans",
          },
          {
            id: "included",
            label: "Included",
          },
          {
            id: "changes",
            label: "Changes",
          },
          {
            id: "discounts",
            label: "Discounts",
          },
          {
            id: "questions",
            label: "Questions",
          },
        ],
        lede: "Groove Cruise Miami 2028 is priced per person, by stateroom category and by how many guests share the stateroom, from two to six. [prices.basis] [prices.grid_keys] Whet Travel, the organizer's own booking system, takes the bookings. The organizer set the general on-sale for Tuesday, December 15, 2026, at 3 PM ET. [sellers.0] [editions.0.booking_phases.2] {{until prices}}On the organizer's grid on December 6, 2026, fares ran from $849 to $69,999 per person, in US dollars. [prices.lowest] [prices.grid.33]{{/until}} Taxes, fees and gratuities come on top of the fare. [prices.basis]",
        sections: [
          {
            id: "all-in",
            heading: "What you actually pay",
            body: "The grid price is the fare alone. Two more charges go on every booking. [prices.basis] One is government taxes and fees. The terms say the amount is shown during booking. [prices.basis] The other is Royal Caribbean's onboard gratuities. They're mandatory, and they cost more in a suite than in a standard stateroom. [prices.basis]\n\n{{until prices}}The organizer's FAQ puts taxes and fees at $349 per person. Gratuities are $74 per person in a standard stateroom, which is $18.50 a day, and $84 in a suite, which is $21 a day. [prices.basis]\n\nHere's how it adds up per person, on the grid of December 6, 2026. [prices.grid.0] [prices.grid.3] [prices.grid.26] [prices.basis]\n\n1. Four guests in Interior 4V: $1,049 + $349 + $74 = $1,472 each, or $5,888 for the stateroom.\n2. Two guests in Interior connecting CI: $1,999 + $349 + $74 = $2,422 each.\n3. Two guests in Grand suite GS: $4,499 + $349 + $84 = $4,932 each.{{/until}}\n\nDrinks are extra. Alcohol isn't in the fare. Royal Caribbean's Deluxe Beverage Package can be added when you book, or later through your Whet Travel account, at an advance rate the FAQ doesn't list. [prices.includes]",
          },
          {
            id: "occupancy",
            heading: "More guests, lower fare",
            body: "Why does the fare drop so fast as a stateroom fills up? Because every price is per person, and on the grid each extra guest lowers what everyone pays. [prices.grid_keys] [prices.grid] {{until prices}}On December 6, 2026, the cheapest fare at two guests was $1,999 (Interior connecting CI). At three it was $1,449 (Interior 4V or 3V), at four $1,049 (Interior 4V), at five $999 and at six $849 (both Spacious interior 1R). [prices.lowest] [prices.grid.0] [prices.grid.1] [prices.grid.3] [prices.grid.6]{{/until}}\n\nOnly a few staterooms take five or six. The grid prices six guests in Spacious interior 1R, Ultra spacious ocean view 1K, Ultra spacious ocean view with balcony 1A, the two-bedroom AquaTheater suites A1 and A2, the Royal loft suite and the Ultimate suite. Sky junior suite JY goes up to five. Others are priced for two guests only, among them Interior connecting CI, Ocean view 2N, the 2J and 2I balconies and Junior suite J4. [prices.grid]\n\n{{until prices}}A view can cost less than you'd think. At four guests on December 6, 2026, a Central Park view balcony (1J) was $1,299 per person. That's the same as Spacious interior 1R, and $250 more than the cheapest interior. [prices.grid.12] [prices.grid.6] [prices.grid.0]{{/until}} The category names say what a stateroom looks onto: the Royal Promenade, Central Park, the Boardwalk or the ocean. [prices.grid] Where those areas are on the ship is on the itinerary page. → /groove-cruise/itinerary/",
          },
          {
            id: "grid",
            heading: "The 2028 grid",
            kind: "table",
            body: "{{until prices}}Fares per person in US dollars, by the number of guests in the stateroom, from the organizer's 2028 pricing page, read December 6, 2026. Taxes, fees and gratuities are extra. The last column is the grid's \"monthly plan\" figure, per person per month, as listed. [prices.grid] [prices.grid_keys] [prices.basis]{{/until}}\n\n{{until prices}}| Stateroom | 2 guests | 3 | 4 | 5 | 6 | Monthly plan |\n|---|---|---|---|---|---|---|\n| Interior 4V | $2,049 | $1,449 | $1,049 | — | — | $118 |\n| Interior 3V | $2,049 | $1,449 | $1,199 | — | — | $132 |\n| Interior with virtual balcony 4U | $2,099 | $1,499 | $1,249 | — | — | $136 |\n| Interior connecting CI | $1,999 | — | — | — | — | $204 |\n| Promenade view interior 2T | $2,049 | $1,499 | $1,249 | — | — | $136 |\n| Central Park interior view 2S | $2,099 | $1,499 | $1,249 | — | — | $136 |\n| Spacious interior 1R | $2,249 | $1,599 | $1,299 | $999 | $849 | $100 |\n| Ocean view 4N | $2,249 | $1,599 | $1,349 | — | — | $145 |\n| Ocean view 2N | $2,249 | — | — | — | — | $227 |\n| Ocean view 1N | $2,249 | $1,599 | $1,349 | — | — | $145 |\n| Ultra spacious ocean view 1K | $2,299 | $1,749 | $1,399 | $1,099 | $899 | $104 |\n| Central Park view balcony 2J | $2,399 | — | — | — | — | $241 |\n| Central Park view balcony 1J | $2,399 | $1,849 | $1,299 | — | — | $141 |\n| Boardwalk view balcony 2I | $2,549 | — | — | — | — | $254 |\n| Boardwalk view balcony 1I | $2,549 | $1,899 | $1,399 | — | — | $150 |\n| Ocean view balcony 4D | $2,649 | — | — | — | — | $264 |\n| Ocean view balcony 3D | $2,649 | $1,899 | $1,549 | — | — | $164 |\n| Ocean view balcony 2D | $2,649 | — | — | — | — | $264 |\n| Ocean view balcony 1D | $2,649 | $1,899 | $1,549 | — | — | $164 |\n| Ocean view balcony connecting CB | $2,749 | $1,999 | $1,699 | — | — | $177 |\n| Ocean view with large balcony 2C | $2,799 | — | — | — | — | $277 |\n| Ocean view with large balcony 1C | $2,799 | $2,049 | $1,749 | — | — | $182 |\n| Ultra spacious ocean view with balcony 1A | $3,349 | $2,699 | $2,599 | $1,899 | $1,799 | $186 |\n| Junior suite with balcony J4 | $3,199 | — | — | — | — | $314 |\n| Junior suite with balcony J3 | $3,199 | $2,799 | $2,699 | — | — | $268 |\n| Sky junior suite with balcony JY | $3,999 | $3,399 | $3,299 | $3,099 | — | $304 |\n| Grand suite with balcony, 1 bedroom GS | $4,499 | $3,699 | $3,399 | — | — | $295 |\n| Crown loft suite with balcony L1 | $6,999 | $5,999 | $4,999 | — | — | $441 |\n| Spacious AquaTheater suite, 1 bedroom A3 | $8,999 | $6,049 | $5,699 | — | — | $504 |\n| AquaTheater suite with large balcony, 2 bedrooms A2 | $19,999 | $12,999 | $9,999 | $7,999 | $6,999 | $436 |\n| Spacious AquaTheater suite with large balcony, 2 bedrooms A1 | $24,999 | $17,999 | $15,999 | $10,999 | $7,999 | $632 |\n| Owner's suite with balcony, 1 bedroom OS | $29,999 | $19,999 | $16,449 | — | — | $1,436 |\n| Royal loft suite RL | $49,999 | $34,999 | $29,999 | $21,999 | $18,999 | $1,668 |\n| Ultimate suite (holds 9) US | $69,999 | $49,999 | $35,999 | $29,999 | $24,999 | $2,213 |{{/until}}",
            scroll: true,
          },
          {
            id: "payment",
            heading: "Deposits and payment plans",
            body: "You can pay in full or pick one of two plans. [prices.payment_plans]\n\n**Monthly plan.** A deposit holds the stateroom. Equal monthly payments start on the first of the month after it, and the balance is due by Monday, November 1, 2027. [prices.payment_plans] {{until prices}}The deposit is $99 per person for interior, ocean view and balcony staterooms, or $198 for one guest alone. In a suite it's $500 per person or more, and $1,000 or more alone. [prices.payment_plans]{{/until}} The organizer says deposits may go up after the initial on-sale period. [prices.payment_plans]\n\n**Deposit plus 50/50.** {{until prices}}The deposit is $200 per person, or $400 alone, with suites as above. [prices.payment_plans]{{/until}} Half of the remaining balance is due by Thursday, June 10, 2027, and the rest by Monday, October 11, 2027. [prices.payment_plans]\n\nBook later and you pay sooner. A booking made from June 10, 2027, pays half up front. After November 1, 2027, it pays in full. No plan is offered within 30 days of sailing. [prices.payment_plans]\n\nAlready booked, and the category you wanted is gone? Email Captain Support to join the Already Booked Waitlist. [sellers.3]",
          },
          {
            id: "included",
            heading: "What the fare covers",
            body: "The fare covers the 96 hours of music, your stateroom, breakfast, lunch and dinner, and room service, with delivery charges where they apply, the FAQ says. [prices.includes]\n\nIt doesn't cover alcohol or specialty drinks, bottle service, the cruise line's gratuities, the spa, laundry, photos, the casino or internet. Shore excursions, flights, getting to the port, travel insurance and food and drink at off-ship events are extra too. [prices.includes]",
          },
          {
            id: "changes",
            heading: "Changes, refunds and insurance",
            body: "Can you get your money back? Almost never. The Blind Faith Mafia and Priority Presale deposits are the exception, refundable through Wednesday, December 16, 2026. [prices.refunds] [editions.0.presale_deposit] Every other deposit and payment is non-refundable, with no exceptions, say the FAQ and the terms. [prices.refunds]\n\nName and stateroom changes cost a fee per person per change, and it rises as the sailing gets closer. [prices.changes] {{until prices}}It's $50 through November 1, 2027, $100 from November 2 to December 21, 2027, and $200 from December 22, 2027. [prices.changes]{{/until}} After Thursday, January 6, 2028, nothing can be changed. At least one of the original guests has to stay on the booking. [prices.changes]\n\nCan you sell your spot? There's no official resale. Roommate changes go through Whet Travel only, and the terms ban \"Ghost Rider\" spots, sold without a stateroom or a bed. [booking_rules.resale]\n\nTravel Guard insurance is offered after you book. Its Cancel for Any Reason option pays back 50% of non-refundable costs. [prices.refunds] If you want it, buy it early. The FAQ allows 14 days from your first payment or deposit. The terms say it must be bought with that first payment. [prices.cfar_window.faq] [prices.cfar_window.terms] If the organizer cancels the sailing, it offers another sailing or a credit. [prices.refunds]",
          },
          {
            id: "discounts",
            heading: "Discounts and referrals",
            body: "U.S. military, active and retired, and first responders get 5% off, with proof sent by email. The first-responder discount can't be combined with paying in full. [prices.discounts]\n\nWomen traveling as a group of four, five or six save on a shared stateroom. {{until prices}}A group of four saves $44 per person, a group of five $55 and a group of six $66. [prices.discounts]{{/until}} Ask Captain Support for it. [prices.discounts] [sellers.2]\n\nThe organizer also takes nominations for a scholarship. Its Ambassador Program pays referral rewards that go up to a free cruise. [prices.discounts]",
          },
        ],
        faqHeading: "Questions about prices",
        faq: [
          {
            q: "How much are Groove Cruise 2028 tickets?",
            a: "There are no tickets as such. You book a stateroom, priced per person by category and by the number of guests, plus taxes, fees and gratuities. [booking_rules.no_tickets] [prices.basis] {{until prices}}On December 6, 2026, fares started at $849 per person with six in a Spacious interior 1R, and at $1,999 with two guests. [prices.lowest]{{/until}} Source: the organizer's 2028 FAQ and pricing grid, read December 6, 2026.",
          },
          {
            q: "How much is the Groove Cruise 2028 deposit?",
            a: "It depends on the plan and the stateroom. {{until prices}}On the monthly plan it's $99 per person for interior, ocean view and balcony staterooms, $198 for one guest alone, and $500 or more per person in a suite. The deposit-plus-50/50 plan requires $200 per person. [prices.payment_plans]{{/until}} The organizer says deposits may go up after the initial on-sale period. [prices.payment_plans] Source: the organizer's 2028 pricing page, read December 6, 2026.",
          },
          {
            q: "What is included in the Groove Cruise fare?",
            a: "Your stateroom, the 96 hours of music, breakfast, lunch and dinner, and room service, with delivery charges where they apply. Drinks, gratuities, excursions and flights are not included. [prices.includes] Source: the organizer's 2028 FAQ, read December 6, 2026.",
          },
          {
            q: "Is the Groove Cruise presale deposit refundable?",
            a: "Only through Wednesday, December 16, 2026. From Thursday, December 17, it's non-refundable. The deposit bought early booking access, not a stateroom or a category. [editions.0.presale_deposit] Source: the organizer's 2028 announcement, FAQ and terms and conditions, read December 6, 2026.",
          },
          {
            q: "Can I go on Groove Cruise for free?",
            a: "Possibly, through the organizer's Ambassador Program, whose referral rewards go up to a free cruise. [prices.discounts] Source: the organizer's 2028 FAQ, read December 6, 2026.",
          },
        ],
        sourcesHeading: "Sources",
        sources: "- Groove Cruise, the 2028 pricing page (staterooms and payment plans), read December 6, 2026. [sources.s4]\n- Groove Cruise, the 2028 FAQ and terms and conditions, read December 6, 2026. [sources.s3] [sources.s5]\n- Groove Cruise, the 2028 announcement of November 19, 2026, read December 6, 2026. [sources.s2]",
        links: "Links: [The organizer's 2028 FAQ](/go/groove-cruise-faq/) · [The 2028 terms and conditions](/go/groove-cruise-terms/)",
      },
      {
        slug: "groove-cruise/itinerary",
        createdAt: "2026-12-07T10:15:00+04:00",
        updatedAt: "2026-12-07T10:15:00+04:00",
        kind: "itinerary",
        label: "Itinerary",
        crumb: "Itinerary",
        navTitle: "Day by day from PortMiami to Taino Bay and back",
        linkTitle: "The five days, the ship and the port",
        title: "Groove Cruise 2028: itinerary and ship — festival guide",
        description: "Groove Cruise Miami 2028 day by day: the festival at sea leaves PortMiami January 20, stops at Taino Bay in Puerto Plata and is back in Miami January 24.",
        h1: "Groove Cruise Miami 2028\u00a0itinerary",
        anchors: [
          {
            target: "/groove-cruise/pricing/",
            text: "the pricing page",
          },
        ],
        jumps: [
          {
            id: "days",
            label: "Day by day",
          },
          {
            id: "ship",
            label: "The ship",
          },
          {
            id: "taino-bay",
            label: "Taino Bay",
          },
          {
            id: "getting-there",
            label: "Getting there",
          },
          {
            id: "documents",
            label: "Documents",
          },
          {
            id: "questions",
            label: "Questions",
          },
        ],
        lede: "Groove Cruise Miami 2028 is five days and four nights on Wonder of the Seas. It leaves PortMiami on Thursday, January 20, 2028, spends a day at sea, a day in Taino Bay, Puerto Plata, and another at sea, and is back in Miami on the morning of Monday, January 24. [editions.0.ports_of_call] [editions.0.ship] The terms say Royal Caribbean and Whet Travel can change the itinerary. [editions.0.itinerary_caveat]",
        sections: [
          {
            id: "days",
            heading: "Day by day",
            body: "1. **Thursday, January 20 · Miami.** Boarding day. The terms say to arrive by 11 AM and board by 1 PM. The ship sails at 4:30 PM ET, and there's a Sail Away party. In the organizer's words, the music starts \"the second you walk onto the ship\". [editions.0.ports_of_call.0] [editions.0.departs]\n2. **Friday, January 21 · At sea.** [editions.0.ports_of_call.1]\n3. **Saturday, January 22 · Taino Bay, Puerto Plata, Dominican Republic.** In port from 8 AM to 4 PM, as listed in the terms. The terms don't name a time zone for these hours. [editions.0.ports_of_call.2] [not_found.7]\n4. **Sunday, January 23 · At sea.** [editions.0.ports_of_call.3]\n5. **Monday, January 24 · Miami.** The ship arrives at 7 AM. The organizer says to book flights home no earlier than noon from MIA or 1 PM from FLL. [editions.0.ports_of_call.4] [editions.0.returns]\n\nSet times aren't out, and neither are the themes, a day theme and a night theme for each of the four days. The organizer says the themes come closer to the sailing. [editions.0.themes] [editions.0.lineup]",
          },
          {
            id: "ship",
            heading: "Wonder of the Seas",
            body: "How big is the ship? Wonder of the Seas is one of Royal Caribbean's Oasis Class ships. The organizer counts 18 decks, eight neighborhoods, 2,867 staterooms, 21 dining options, 13 bars and lounges and five pools. [venue.1.operator] [venue.1.class] [venue.1.organiser_figures] Groove Cruise sailed on it in 2026 too. [editions.2.ship]\n\nAmong the places the organizer names on board are Central Park, the Boardwalk, the Royal Promenade, the AquaTheater, the Royal Theater and the adults-only Solarium. There's also the Ultimate Abyss (a 10-story slide), the Perfect Storm waterslides, the FlowRider and a zip line. [venue.1.areas_named_by_organiser] The 2028 announcement promises 13 stages. The organizer hasn't said where on the ship each one is. [brand_context.history] [venue.1.areas_named_by_organiser]\n\nStateroom categories are named for what they look onto, from Promenade view interiors to Boardwalk view balconies. {{until prices}}Their fares are on the pricing page. → /groove-cruise/pricing/ [prices.grid]{{/until}}",
          },
          {
            id: "taino-bay",
            heading: "Taino Bay, Puerto Plata",
            body: "What is there to do in port? The ship docks \"in the heart of Puerto Plata at Taino Bay\", in the organizer's words. [venue.2.address] The port's own site lists a lazy river, pools and shows, a beach playground, a spa, shops and an aviary. Its bars include the swim-up Dom Dom Bar, the Mojito Bar, the Margarita Bar, the Boat Bar and Tiki Tiki. There's also the Coffee Factory, and Cantina Latina for Dominican food. Splash surfing costs extra. [venue.2.facilities]\n\nBeyond the port, the organizer points to the 27 Waterfalls of Damajagua, Fortaleza San Felipe, Umbrella Street and the Paseo de Doña Blanca. The port sells paid excursions too, among them the Damajagua waterfalls, Playa Dorada and the old town. [venue.2.facilities]\n\nThe organizer plans a destination party, artist-hosted excursions and a Whet Foundation \"Destination Donation\" in Taino Bay, with details closer to sailing. VIP, bottle service and premium experiences there are \"still being finalized\". [editions.0.ports_of_call.2]\n\nLinks: [The organizer's Taino Bay page](/go/groove-cruise-destination/) · [Port Taino Bay, the port's own site](/go/groove-cruise-taino-bay/)",
          },
          {
            id: "getting-there",
            heading: "Getting to PortMiami",
            body: "Which airport is closest? Miami International (MIA), about 9 miles from PortMiami. Fort Lauderdale-Hollywood (FLL) is about 25 miles away and Palm Beach (PBI) about 70. Leave extra time for traffic and for the crowds around the cruise terminals. [transport.0]\n\nWhen should you fly? A day early, the organizer strongly recommends. If you fly in on Thursday, January 20, land by 11 AM ET. Flying home on Monday, January 24, book nothing before noon from MIA or 1 PM from FLL, and leave more time from PBI. [transport.4]\n\nOn public transit, the organizer's route from MIA is the Metrorail Orange Line to Government Center, then the Metromover to Freedom Tower Station, then the free Coral Way Trolley, which serves PortMiami. Check the current schedules before you travel. [transport.1]\n\nUber and Lyft charge the fare the app quotes. Taxis wait at MIA and at the cruise terminals, and they're generally metered. Royal Caribbean may sell airport transfers, so ask the cruise line. [transport.2] PortMiami has long-term cruise parking near the terminals. The organizer sends you to PortMiami's own site for garages and rates, and will share parking advice once the terminal is confirmed. [transport.3]\n\nThe 2028 terminal goes to booked guests closer to sailing, with boarding instructions and arrival details. No host hotel has been named for 2028 yet. [venue.0.address] [transport.6]\n\nLinks: [Open PortMiami in maps](/go/groove-cruise-maps/) · [The organizer's travel page](/go/groove-cruise-travel/)",
          },
          {
            id: "documents",
            heading: "Passports, ID and age",
            body: "Do you need a passport? The organizer strongly recommends one. The sailing starts and ends at PortMiami, which makes it what the organizer calls a closed-loop sailing. [transport.5] [editions.0.ports_of_call] The passport book it recommends should be valid for six months past the trip. [transport.5]\n\nU.S. citizens may also sail with a passport card, an Enhanced Driver's License, or a birth certificate or naturalization certificate together with a photo ID. A REAL ID isn't an Enhanced Driver's License. [transport.5]\n\nNot a U.S. citizen? You may need a visa or a travel authorization for the Dominican Republic and for getting back into the U.S. The names on your documents have to match your booking. [transport.5]\n\nEveryone on board has to be 21 or older. That's the minimum age the terms set for the 2028 sailing. [age.min]",
          },
        ],
        faqHeading: "Questions about the trip",
        faq: [
          {
            q: "What is the Groove Cruise 2028 schedule?",
            a: "Boarding at PortMiami on Thursday, January 20, 2028, sailing at 4:30 PM ET. Friday at sea, Saturday in Taino Bay, Puerto Plata, from 8 AM to 4 PM, Sunday at sea, and back in Miami at 7 AM on Monday, January 24. [editions.0.ports_of_call] [editions.0.departs] [editions.0.returns] Source: the organizer's 2028 terms and conditions and itinerary page, read December 6, 2026.",
          },
          {
            q: "Where is Groove Cruise 2028 going?",
            a: "To Taino Bay in Puerto Plata, Dominican Republic, on Saturday, January 22, 2028. It's the only port of call. [editions.0.ports_of_call.2] Source: the organizer's 2028 itinerary and destination pages, read December 6, 2026.",
          },
          {
            q: "Do I need a passport for Groove Cruise 2028?",
            a: "It's strongly recommended, valid for six months past the trip. U.S. citizens can also sail with a passport card, an Enhanced Driver's License, or a birth or naturalization certificate with a photo ID. Other travelers may need a visa or a travel authorization. [transport.5] Source: the organizer's 2028 travel page, FAQ and terms and conditions, read December 6, 2026.",
          },
          {
            q: "What time should I fly into and out of Miami?",
            a: "Ideally, arrive the day before. Flying in on Thursday, January 20, land by 11 AM ET. On Monday, January 24, book flights home no earlier than noon from MIA or 1 PM from FLL. [transport.4] Source: the organizer's 2028 travel page and terms and conditions, read December 6, 2026.",
          },
          {
            q: "Is there a Groove Cruise 2028\u00a0host hotel?",
            a: "Not yet. The organizer says the host hotel will be shared once it's confirmed. [transport.6] Source: the organizer's 2028 travel page, read December 6, 2026.",
          },
        ],
        sourcesHeading: "Sources",
        sources: "- Groove Cruise, the 2028 itinerary, ship, destination and travel pages, read December 6, 2026. [sources.s6] [sources.s8] [sources.s9] [sources.s7]\n- Groove Cruise, the 2028 terms and conditions (itinerary table, boarding and minimum age) and FAQ, read December 6, 2026. [sources.s5] [sources.s3]\n- Groove Cruise, the 2028 announcement of November 19, 2026, and the themes page, read December 6, 2026. [sources.s2] [sources.s11]\n- Port Taino Bay, the port's own site, read December 6, 2026. [sources.s15]",
        links: "Links: [The organizer's 2028 itinerary](/go/groove-cruise-itinerary/) · [The organizer's ship page](/go/groove-cruise-ship/)",
      },
    ],
  },
];
