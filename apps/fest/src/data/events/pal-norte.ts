// Tecate Pa'l Norte: the event as the scout's sheet has it, and its guide in
// the Spanish of Mexico.
//
// Generated once from the card (~/mind/ai/dubai/events/tasks/
// 2026-12-08-pal-norte-es.md) and edited by hand from here on. The sheet is
// section 1's YAML, values verbatim, with the scout's repairs after gate 2
// set in at the paths they name and their comments beside them; the scout's
// added not_found lines are one item keyed "add", since a key cannot index a
// list (copy.ts, resolve). The card's working notes (the segment, the SERP)
// are no page's facts and stay on the card. The copy is the writer's round 1
// with round 2's and round 3's blocks in place of the ones they replace,
// [key] tags as written but one: [price_notes.tiers_include.General Plus]
// takes the selector form, since a tag stops at a space. The build's
// placings, not the copy's words:
// - "Qué encuentras en esta guía" is the main page's first section, as the
//   writer placed it, and takes no chip;
// - each "Enlaces: A · B" is its section's links paragraph, each label its
//   /go/ hop;
// - each "… en la página de boletos / del cartel / la guía principal." is
//   an arrow, anchored on that phrase (anchors);
// - each day's "Lista completa …, como la publica el organizador:" is a
//   paragraph of its own, and the names after it a row (kind "row");
// - the {{until prices}} spans hold every price, phase and "agotado" of 8
//   December 2026 and the sentences that name them, and " y cuánto cuestan"
//   in the main page's tickets heading, from 19 January 2027 (expires.prices;
//   the fest director and the SEO lead at gates 2 and 3);
// - a subpage's crumb is its tab label.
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
    slug: "pal-norte",
    createdAt: "2026-12-08T11:00:00+04:00",
    updatedAt: "2026-12-08T11:00:00+04:00",
    // "Pa'l Norte", as readers type it and as every title says it; the
    // organiser's "Tecate Pa'l Norte" is the h1, the guide's name and the
    // markup's (event.name, event.short_name).
    name: "Pa'l Norte",
    edition: { start: "2027-03-26", end: "2027-03-28" },
    // Keys the copy cites that hold no readOn of their own or above them:
    // the scout's notes on prices and sellers, read with the rest of section
    // 1 on 8 December 2026 (s2, s4).
    readOverrides: {
      "price_notes.fees": "2026-12-08",
      "price_notes.tiers_include": "2026-12-08",
      "price_notes.tiers_include.General": "2026-12-08",
      "price_notes.tiers_include[General Plus]": "2026-12-08",
      "price_notes.tiers_include.Ascendente": "2026-12-08",
      "price_notes.tiers_include.VIP": "2026-12-08",
      "price_notes.tiers_include.Hospitality": "2026-12-08",
      "seller_notes.box_office": "2026-12-08",
      "seller_notes.day_of_sale": "2026-12-08",
      "seller_notes.official_resale": "2026-12-08",
    },
    // The MusicEvent on the guide's main page (rules.ts): the organiser's
    // days, dates only (editions.0, s1), since no hour of 2027 is announced;
    // the one point, the organiser's own of 2026 (venue.organiser_geo_2026,
    // s9); the address of venue.address cut into its parts without a changed
    // character; the organiser as its JSON-LD names it (event.organiser,
    // s1), with no sameAs, since apodaca.com.mx was not opened. Three offers,
    // the three passes on sale on 8 December at Ticketmaster México through
    // their own hops, each at the organiser's price (prices.0, .1, .4, s2),
    // in stock as read, until the prices expire; then each keeps its name,
    // hop and seller (the SEO lead's gate-3 note 1). No validFrom, since the
    // 1 December sale is the press's, and no priceValidUntil, since no
    // source ends a sale. Ascendente and VIP, sold out, have none. The
    // performers are the organiser's three headliners, one a day
    // (lineup.headliners, s3; the SEO lead's gate-3 note 2).
    markup: {
      startDate: "2027-03-26",
      endDate: "2027-03-28",
      geo: "venue.organiser_geo_2026",
      address: { streetAddress: "Av. Fundidora y Adolfo Prieto S/N, Col. Obrera", addressLocality: "Monterrey", addressRegion: "Nuevo León", postalCode: "64010", addressCountry: "MX" },
      organizer: { name: "Apodaca Group" },
      offers: [
        { seller: "Ticketmaster México", go: "ticketmaster-general", name: "Abono General, 3 días", availability: "InStock", price: { key: "prices.0", currency: "MXN" } },
        { seller: "Ticketmaster México", go: "ticketmaster-general-plus", name: "Abono General Plus, 3 días", availability: "InStock", price: { key: "prices.1", currency: "MXN" } },
        { seller: "Ticketmaster México", go: "ticketmaster-hospitality", name: "Abono Hospitality, 3 días", availability: "InStock", price: { key: "prices.4", currency: "MXN" } },
      ],
      performers: [
        { key: "lineup.headliners.viernes", name: "Travis Scott" },
        { key: "lineup.headliners.sábado", name: "Post Malone" },
        { key: "lineup.headliners.domingo", name: "Charli XCX" },
      ],
    },
    sheet: {
      event: {
        name: "Tecate Pa'l Norte",
        // how readers type it: "pal norte"
        short_name: "Pa'l Norte",
        slug: "pal-norte",
        // per the organiser's JSON-LD `organizer` (s1); Tecate is the title brand
        organiser: "Apodaca Group",
        // named in s1's JSON-LD; not opened
        organiser_url: "https://www.apodaca.com.mx/",
        kind: "music festival",
        // the organiser's words (s1, s2); "XV años haciendo historia juntos" (s2)
        edition_label: "XV aniversario",
        source: "s1",
        readOn: "2026-12-08",
      },
      editions: [
        {
          year: 2027,
          start: "2027-03-26",
          end: "2027-03-28",
          days: ["viernes 26 de marzo de 2027", "sábado 27 de marzo de 2027", "domingo 28 de marzo de 2027"],
          status: "announced",
          // organiser's JSON-LD
          eventStatus: "EventScheduled",
          venue: "v1",
          // also s3, s4 ("Tecate Pa'l Norte 2027 se llevará a cabo del 26 al 28 de marzo")
          source: "s1",
          readOn: "2026-12-08",
          // 5. editions.0.dates_first_seen replaces round 1. The 3 Sep snapshot now has a key.
          dates_first_seen: "on s1 by 10 Nov 2026 (s11); not on it on 3 Sep 2026 (s24: title 'Tecate Pa'l Norte', 'Gracias por acompañarnos. ¡Nos vemos en 2027!', a newsletter sign-up, no dates)",
          // s4: set times by stage published "días antes del festival" on social and the official app
          gates_and_hours: "not announced",
          dates_first_seen_source: ["s11", "s24"],
          dates_first_seen_readOn: "2026-12-08",
        },
        {
          year: 2026,
          start: "2026-03-27",
          end: "2026-03-29",
          status: "held",
          // s9's JSON-LD location: Parque Fundidora, Av. Fundidora y Adolfo Prieto S/N, 64010, geo 25.678225,
          // -100.289574 (verified)
          venue: "v1",
          // gates 13:00 local in 2026, per the organiser's JSON-LD (s9)
          startDate_jsonld: "2026-03-27T13:00:00-06:00",
          endDate_jsonld: "2026-03-29T23:59:00-06:00",
          headliners_by_day: {
            "27 de marzo": "Tyler, The Creator",
            "28 de marzo": "Guns N' Roses",
            "29 de marzo": "The Killers",
          },
          sideshows: "Cypress Hill (26 Mar, Escenario GNP Seguros), Royel Otis + Pacifica (26 Mar, Showcenter Complex), 31 Minutos (28 Mar, 16:00 and 20:30, Escenario GNP Seguros)",
          claims: "150+ artistas, 35+ horas de música (organiser's claims)",
          source: "s9",
          readOn: "2026-12-08",
        },
        {
          year: 2025,
          start: "2025-04-04",
          end: "2025-04-06",
          status: "held",
          note: "home page title 'Tecate Pa'l Norte 2025', '4, 5 & 6 de Abril, Monterrey, Nuevo León'",
          source: "s10",
          readOn: "2026-12-08",
        },
      ],
      venue: {
        key: "v1",
        name: "Parque Fundidora",
        address: "Av. Fundidora y Adolfo Prieto S/N, Col. Obrera, Monterrey, Nuevo León, C.P. 64010",
        // the park's, not the festival's
        phone: "+52 81 8126 8500",
        lat: 25.6771028,
        lon: -100.282186,
        // OSM way 30987006, park centroid; the park's own site gives no coordinates
        coords_source: "s20",
        // the organiser's own 2026 JSON-LD point (west side of the park); the 2027 JSON-LD (s1) has no geo.
        // Prefer this for an 'Open in maps' link.
        organiser_geo_2026: {
          lat: 25.678225,
          lon: -100.289574,
          source: "s9",
          readOn: "2026-12-08",
        },
        city: "Monterrey",
        region: "Nuevo León",
        country: "MX",
        timezone: "America/Monterrey",
        // Monterrey kept -06:00 on 27 Mar 2026 in the organiser's JSON-LD (s9); Mexico has no DST since 2022
        utc_offset_on_dates: "-06:00",
        park_gates: "10 accesos distribuidos en su perímetro (the park, everyday use)",
        festival_gates: "accesos 1, 4, 5 y 7 named by the organiser for ride-hail drop-off (s4); full festival map 'unas semanas antes del evento'",
        park_hours_everyday: "todos los días de 6:00 a 22:00, entrada libre (not festival hours)",
        source: "s12",
        readOn: "2026-12-08",
        // 4. venue.parking is new. not_found.11 is withdrawn.
        // Telediario's related link "Cuánto cuesta el estacionamiento en Parque Fundidora para
        // el Pa'l Norte 2026" is media and about 2026. It was not opened and is not on the sheet.
        parking: {
          park: "Sí, el parque cuenta con áreas de estacionamiento en varios accesos. Ubicaciones y tarifas: 'por validar' (not published).",
          park_map: "the park's map lists 'Estacionamiento' among its symbols (Simbología)",
          organiser: "nothing on parking on s1, s2 or s4",
          festival_days: "no festival-day parking information from the organiser or the park",
          source: ["s22", "s23"],
          readOn: "2026-12-08",
        },
      },
      sellers: [
        {
          name: "Ticketmaster México",
          url: "https://www.ticketmaster.com.mx/",
          official: true,
          note: "the organiser's FAQ button 'Ir a Ticketmaster' on s2; customer help 'Centro de ayuda Ticketmaster' s8",
          source: "s2",
          readOn: "2026-12-08",
        },
        {
          name: "Ticketmaster — Abono General 3 días",
          url: "https://www.ticketmaster.com.mx/abono-general-3-dias-tecate-pal-monterrey-26-03-2027/event/140065578A2B3154",
          official: true,
          source: "s2",
          readOn: "2026-12-08",
        },
        {
          name: "Ticketmaster — Abono General Plus 3 días",
          url: "https://www.ticketmaster.com.mx/abono-general-plus-3-dias-tecate-monterrey-26-03-2027/event/140065579300425C",
          official: true,
          source: "s2",
          readOn: "2026-12-08",
        },
        {
          name: "Ticketmaster — Abono Hospitality 3 días",
          url: "https://www.ticketmaster.com.mx/abono-hospitality-3-dias-tecate-pal-monterrey-26-03-2027/event/14006556BCA59C6F",
          official: true,
          source: "s2",
          readOn: "2026-12-08",
        },
      ],
      seller_notes: {
        box_office: "s2/s4: 'La taquilla de venta física solo se activa en ocasiones especiales, previo al festival' — watch the festival's social accounts. (Posta, s15, says the 1 Dec sale also ran at the Auditorio Banamex box office without service fees; media only, not on the organiser's page: not printed.)",
        day_of_sale: "s2: sales during the festival days 'sujeta a disponibilidad'",
        official_resale: "none named by the organiser",
        merch: {
          name: "Tienda oficial",
          url: "https://tienda.tecatepalnorte.com",
          source: "s1",
          readOn: "2026-12-08",
        },
        official_hotel: {
          name: "Hospedaje Oficial (Fiesta Americana Travelty)",
          url: "https://www.fiestamericanatravelty.com/monterrey-conciertos",
          note: "linked from the organiser's menu as 'Hospedaje Oficial'; page not opened",
          source: "s1",
          readOn: "2026-12-08",
        },
        // 7. Ticketmaster can be read in the pane today. The ticket limit is confirmed on all three event
        // pages.
        ticket_limit: {
          value: "8 boletos por compra ('Limite de boletos: 8')",
          source: ["s5", "s6", "s7"],
          readOn: "2026-12-08",
        },
        ticketmaster_info: {
          value: "'Límite de edad: Todas las edades' · 'Pagan boleto a partir de: Todos pagan boleto'; agrees with age (s4)",
          source: ["s5", "s6", "s7"],
          readOn: "2026-12-08",
        },
        // information, NOT for print
        ticketmaster_unit_price: {
          shown: {
            General: "$6,931.50 cada uno",
            "General Plus": "$7,905.00 cada uno",
            Hospitality: "$28,665.00 cada uno",
          },
          note: "The 'Boleto normal' unit price Ticketmaster shows before any click. It is above the organiser's prices by 1,341.50, 1,530 and 2,500 MXN (24%, 24% and 10%). The page shows no breakdown unless you click 'Descripción detallada', and that was not clicked. Whether the gap is the service charge alone is not stated, so it is not printed as a fee.",
          source: ["s5", "s6", "s7"],
          readOn: "2026-12-08",
        },
      },
      // 6. The comment on prices and the price labels' sources are corrected.
      // On s2 (Spanish), only General reads "Abono 3 Días". General Plus, Ascendente, VIP and
      // Hospitality read just "Abono". On s17 (English) all five read "3-day", and the three
      // Ticketmaster URLs s2 links carry "3-dias". The three-day reading rests on s17 and
      // those URLs. The round-1 comment "all 'Abono 3 Días'" and the caveat sentence
      // "every tier is 'Abono 3 Días'" are withdrawn. Amounts, phases and "Agotado" are
      // unchanged on today's re-read: 5,590 Fase Final, 6,375 Fase 2, Ascendente and VIP
      // Agotado, 26,165 Fase 2, "Más cargos por servicio. Sujeto a disponibilidad."
      prices: [
        {
          label: "General, abono 3 días",
          phase: "Fase Final",
          amount: 5590,
          currency: "MXN",
          seller: "Ticketmaster México",
          // s5 is added to prices.0's sources only for the "3 días" in its URL.
          source: ["s2", "s17"],
          readOn: "2026-12-08",
        },
        {
          label: "General Plus, abono 3 días",
          phase: "Fase 2",
          amount: 6375,
          currency: "MXN",
          seller: "Ticketmaster México",
          source: ["s2", "s17", "s6"],
          readOn: "2026-12-08",
        },
        {
          label: "Ascendente, abono 3 días",
          status: "Agotado",
          source: ["s2", "s17"],
          readOn: "2026-12-08",
        },
        {
          label: "VIP, abono 3 días",
          status: "Agotado",
          source: ["s2", "s17"],
          readOn: "2026-12-08",
        },
        {
          label: "Hospitality, abono 3 días",
          phase: "Fase 2",
          amount: 26165,
          currency: "MXN",
          seller: "Ticketmaster México",
          source: ["s2", "s17", "s7"],
          readOn: "2026-12-08",
        },
      ],
      price_notes: {
        fees: "service charges on top, amount not stated by the organiser (Ticketmaster page unreadable)",
        // s2, organiser's lists, abridged
        tiers_include: {
          General: "acceso a 8 escenarios; 'más de 150 bandas', '35 horas de música', 'más de 50 opciones gastronómicas' (organiser's claims); hidratación gratuita; Callejón del Postre; renta de lockers; cajeros; asistencia médica",
          "General Plus": "General + baños exclusivos en zona General",
          Ascendente: "General + baños exclusivos, mesas comunes, barra de bebidas exclusivas, zonas de descanso, circuito cerrado a escenario principal",
          VIP: "Ascendente + acceso a zonas VIP, pit lateral con vista a escenarios principales, guardarropa, conserjería",
          Hospitality: "VIP + baterías para celular, barra libre de bebidas internacionales, gastronomía gourmet de cortesía, lounge, spa",
        },
        // Native reader's question: does Crónica (s14) support "preventa"?
        early_phase: {
          s14_wording: "'La primera fase de boletos inició con la preventa y venta de los abonos tempraneros, popularmente llamada \"Venta sin cartel\"', and, earlier, uncertainty grew 'tras agotarse los boletos de la primera fase'",
          supports: "Yes, with attribution. Crónica calls the first phase a preventa and venta of the abonos tempraneros, which people call 'venta sin cartel'. 'Una preventa, la del abono tempranero, según Crónica' is faithful.",
          does_not_say: "Crónica does not say the phase sold out BEFORE the line-up was announced. It says the first phase had sold out by its article of 24 Nov 2026 (published 18:13 UTC, the day of the reveal), and that the phase was sold 'sin cartel'. 'se vendió sin cartel' is supported. 'se agotó antes de que se anunciaran los artistas / antes de que saliera el cartel' is an inference and is not on the sheet. 'ya estaba agotada el 24 de noviembre, según Crónica' is what the source carries.",
          other_use: "Crónica also uses 'preventa' for a possible bank-card presale ('se desconoce si existirá una preventa para tarjetahabientes'). Nothing on the organiser's pages read today names a preventa.",
          figures: "General $4,820, General Plus $5,975, Ascendente $7,480, VIP $10,105 (s14, media): still NOT for print as figures",
          source: "s14",
          readOn: "2026-12-08",
        },
      },
      age: {
        // "No existe una edad mínima para ingresar al festival"
        min: "none",
        rules: [
          "Todos los menores deben tener su propio boleto, sin importar la edad.",
          "Menores de 15 años: acompañados en todo momento por un adulto responsable con boleto.",
          "Venta y consumo de alcohol prohibidos a menores; se pide identificación oficial en los puntos de venta de alcohol.",
          "Recomendación del organizador: con menores, no quedarse después de las 9:00 p. m.; pulsera con datos del adulto; protección auditiva.",
          "Lactarios y espacios para cambio de pañales.",
        ],
        source: "s4",
        readOn: "2026-12-08",
      },
      lineup: {
        announcedOn: "2026-11-24",
        // media (Crónica: revealed Tue 24 Nov 2026 on the festival's X account); the organiser's own post was
        // not readable
        announcedOn_source: "s14",
        // the organiser claims "más de 150 bandas" on s2; the page lists 107 names
        acts_count_on_page: 107,
        headliners: {
          viernes: "Travis Scott",
          "sábado": "Post Malone",
          domingo: "Charli XCX",
        },
        // s1 "El lineup que nos reúne"
        home_page_top_names: {
          viernes: ["Travis Scott", "The Neighbourhood", "Caifanes"],
          "sábado": ["Post Malone", "Avenged Sevenfold", "Martin Garrix"],
          domingo: ["Charli XCX", "Julión Álvarez", "Empire of the Sun", "Joji"],
        },
        // s3, in page order; [label] as printed after the name
        by_day: {
          viernes_26: [
            "Travis Scott",
            "The Neighbourhood",
            "Caifanes",
            "Latin Mafia",
            "Raye",
            "Milo J",
            "Kasabian",
            "Angine de Poitrine",
            "Deadmau5",
            "Polo & Pan",
            "RIIZE",
            "WOS",
            "Boys Noize",
            "Gera MX",
            "Ke Personajes",
            "Julia Wolf",
            "Benny Ibarra",
            "La Leyenda",
            "Ximena Sariñana",
            "Underscores [DJ set]",
            "Franc Moody [DJ set]",
            "Aterciopelados",
            "Odisseo",
            "BARDERO$: C.R.O + HOMER EL MERO MERO",
            "The Wookies",
            "Jacinto",
            "Los Vaguens",
            "Estrambóticos",
            "Daaz",
            "Chuwi",
            "Paloma Morphy",
            "Resorte",
            "Adrian Cota",
            "Erich",
            "Cardellino",
            "Marilina Bertoldi",
            "Angela Torres",
          ],
          sabado_27: [
            "Post Malone",
            "Avenged Sevenfold",
            "Martin Garrix",
            "Hombres G",
            "Young Miko",
            "Fontaines D.C.",
            "Tomora",
            "Arcade Fire Presents: Santa Pirata",
            "Sofi Tukker",
            "Babasonicos",
            "Kase.O",
            "Spoon",
            "Ed Maverick",
            "Victor Mendivil",
            "Cuarteto de Nos",
            "Kinky",
            "Bandalos Chinos [Set acústico]",
            "Piso 21",
            "Leon Bridges [Set acústico]",
            "Lola Indigo",
            "Kasablanca",
            "Luch",
            "Jesse Baez",
            "Ela Taubert",
            "Odisseo [Set acústico]",
            "Timø",
            "Boombox Cartel",
            "Collect 200",
            "Barry B",
            "Culture Wars",
            "Clubz",
            "Jorsshh",
            "Showing Teeth",
            "La Habitación Roja",
            "Ana Sofi W",
            "Big Javy",
            "Spika",
            "Buffalo Blanco",
          ],
          domingo_28: [
            "Charli XCX",
            "Julión Álvarez",
            "Empire of the Sun",
            "Joji",
            "The War on Drugs",
            "Kenia Os",
            "Hugel",
            "Leon Bridges",
            "Fobia",
            "MK",
            "Auténticos Decadentes",
            "Julieta Venegas",
            "Fonseca",
            "Ed Maverick [Set acústico]",
            "El Malilla",
            "Bandalos Chinos",
            "Ralphie Choo",
            "Cara Delevingne",
            "Cachirula & Loojan",
            "Bruses",
            "Ladrones",
            "Pol Granch",
            "Depresión Sonora",
            "Laszewo",
            "Íñigo Quintero",
            "Nicola Cruz [DJ set]",
            "La Texana",
            "Kaia Lana",
            "Conociendo Rusia",
            "LNG/SHT",
            "Rey Pila",
            "La Ramona",
          ],
        },
        repeats: "Odisseo, Leon Bridges, Ed Maverick and Bandalos Chinos each appear on two days, one of them marked 'Set acústico' (as printed on s3)",
        // s4: "días antes del festival", social + official app
        set_times: "not announced",
        source: "s3",
        readOn: "2026-12-08",
      },
      transport: [
        {
          how: "No hay transporte oficial del festival.",
          source: "s4",
          readOn: "2026-12-08",
        },
        // 2. transport.1 replaces round 1. Each clause carries its own source.
        // Tried for an official station list: metrorrey.gob.mx does not answer (curl 000).
        // nl.gob.mx/es/metrorrey is 403 to curl but opens in the pane. Its "Mapa de red de
        // Metrorrey" (nl.gob.mx/es/publicaciones/mapa-red-metrorrey) is only an image
        // preview with no station text, and was not downloaded. So the Line 1 clause for
        // Parque Fundidora station rests on s16 alone and must be credited to Telediario.
        {
          how: "Metro: las estaciones Parque Fundidora y Y Griega están a un costado del parque (parque, s12; it names no line). Y Griega es estación de la Línea 1, y el tramo Cuauhtémoc–Exposición de la Línea 1 conecta el Parque Fundidora con el centro (gobierno de NL, s21). Telediario (s16, media) pone la estación Parque Fundidora también en la Línea 1 y llama a esa línea la opción más práctica. El organizador dice que la estación más conveniente depende del acceso que uses (s4).",
          source: ["s12", "s21", "s16", "s4"],
          clause_sources: {
            beside_the_park: "s12",
            y_griega_line_1: "s21",
            // media only; no official station list read
            parque_fundidora_station_line_1: "s16",
            station_depends_on_gate: "s4",
          },
          readOn: "2026-12-08",
        },
        {
          how: "Desde el centro también se llega caminando o en lancha por el Paseo Santa Lucía desde la Macroplaza (parque).",
          source: "s12",
          readOn: "2026-12-08",
        },
        {
          how: "Transporte por aplicación — puntos de referencia del organizador: Avenida Fundidora (accesos 1 y 7); Avenida Francisco I. Madero (accesos 4 y 5); Avenida Morones Prieto frente al Parque España (acceso 7 por el Puente Verde). Pueden variar con los operativos viales.",
          source: "s4",
          readOn: "2026-12-08",
        },
        // 3. transport.4 replaces round 1. The direction is now as s13 gives it.
        // s13 describes the route from Y Griega station to the airport ("desde la estación del
        // Metro 'Y Griega' ... hasta el Aeropuerto"). The route's name puts the airport first,
        // but no official page read today describes the airport-to-Y Griega direction. Media
        // (Telediario, "ruta-express-aeropuerto-griega-recorrido-costo") speak of a boarding
        // point at Terminal C, hours and a fare, but that is media only and not on the sheet.
        // historico.nl.gob.mx is an archived 2024 portal. The airport only describes the route
        // and does not run it, so the copy must not make it the operator.
        {
          how: "Aeropuerto Internacional de Monterrey (MTY): el aeropuerto describe una ruta Express 'Aeropuerto – Y Griega' que une la estación de Metro Y Griega, junto al parque, con el aeropuerto por la avenida Miguel Alemán (OMA). Fare, frequency and boarding point not on the page.",
          source: "s13",
          readOn: "2026-12-08",
        },
        {
          how: "Desde el aeropuerto: taxis autorizados en el aeropuerto — Casco, Transporte Ejecutivo, Golden, Suburban, Totsa, TPA, ECOFY, Skyride; 24 horas; 'el costo y tipo de servicio depende de la compañía contratada' (OMA). No fares on the page.",
          source: "s18",
          readOn: "2026-12-08",
        },
        // 1. transport.6 replaces round 1. s16 says "el Metro", the whole system, not one line.
        // s16 gives the reason as main concerts ending around 2:00 a.m. That is media wording, not for print
        // as a fact.
        {
          how: "Historia, no 2027: para la edición 2026, Metrorrey extendió el servicio del Metro hasta las 3:00 a. m. durante los tres días del festival, 27, 28 y 29 de marzo (Telediario, 27 Mar 2026, which says it is citing Metrorrey's official channels). Nothing announced for 2027.",
          source: "s16",
          readOn: "2026-12-08",
        },
      ],
      // s4
      on_site: {
        payment: "Efectivo en pesos mexicanos; tarjetas Visa, Mastercard y American Express; algunos puestos aceptan SPEI. No se aceptan dólares.",
        reentry: "No hay reingreso: un boleto escaneado no vuelve a entrar (also s2).",
        lost_ticket: "No se reimprimen boletos; Centro de Atención a Clientes Ticketmaster.",
        allowed: "celulares, cangureras, lentes de sol, maquillaje, baterías externas, tapones, gorras, selfie stick, gel antibacterial, chicles cerrados; con condiciones: bloqueador en crema o gel, termos vacíos, cámaras no profesionales, cámaras de grabación de máx. 12 cm, bolsas de máx. 30 × 30 cm, bálsamo labial cerrado, medicinas con receta, banderas sin mástil rígido, letreros moderados",
        not_allowed: "mascotas, peluches, masajeadores, luces químicas, comida o bebida externa, sombrillas/paraguas, láseres, cigarros, cigarros electrónicos y vapeadores, cadenas largas o joyería con picos, plumones/plumas/pintura en lata, aerosoles",
        services: "hidratación gratuita; más de 50 opciones de comida, comida vegana en la Zona Verde; lockers por día (reserva en línea 'próximamente'); primeros auxilios; Kiosco de Accesibilidad",
        rain: "sigue con lluvia ligera; con clima severo se activan protocolos y se avisa por staff, altavoces, app y redes",
        app: "habrá app oficial antes del evento (mapa, horarios, avisos); not out yet",
        map: "mapa oficial 'unas semanas antes del evento'",
        contact: "correo general y de accesibilidad en s4 (email shown as Cloudflare-protected on the page; not copied)",
        source: "s4",
        readOn: "2026-12-08",
      },
      // es-MX, as readers type them
      questions: [
        {
          q: "¿Cuándo es el Pal Norte 2027?",
          seen: "people also ask ('¿Cuándo será el Pal Norte en 2027?', q1); autocomplete 'pal norte 2027 fechas'",
          answer_from: ["s1", "s4"],
        },
        {
          q: "¿Qué fechas son en Pal Norte?",
          seen: "people also ask (q4)",
          answer_from: ["s1"],
        },
        {
          q: "¿Cuándo es Pal Norte en Monterrey?",
          seen: "people also ask (q5)",
          answer_from: ["s1"],
        },
        {
          q: "¿Dónde se realiza el Pal Norte?",
          seen: "people also ask (q1)",
          answer_from: ["s1", "s12"],
        },
        {
          q: "¿Cuánto cuesta el Pal Norte 2027?",
          seen: "people also ask (q1, '¿Cuánto cuesta Pal Norte 2027?'); '¿Cuánto costarán los boletos de TecatePalNorte?' (q3, q7); autocomplete 'pal norte 2027 precio'",
          answer_from: ["s2"],
        },
        {
          q: "¿Cuándo salen a la venta los boletos del Pal Norte 2027?",
          seen: "people also ask (q3, q6, q7); autocomplete 'pal norte 2027 preventa'",
          answer_from: ["s2", "s14"],
        },
        {
          q: "¿Dónde comprar boletos para el Pal Norte?",
          seen: "people also ask ('¿Dónde puedo comprar boletos para TecatePalNorte?', q3, q7); autocomplete 'pal norte 2027 boletos'",
          answer_from: ["s2", "s8"],
        },
        {
          q: "¿Quién va a estar en el Pal Norte 2027?",
          seen: "people also ask ('¿Quién estará en el Tecate, Pal Norte en 2027?', q6); autocomplete 'pal norte 2027 artistas / lineup / cartel / cartelera'",
          answer_from: ["s3"],
        },
        {
          q: "¿Qué artistas tocan cada día en el Pal Norte 2027?",
          seen: "media headline in web search (abcnoticias, '¿qué día se presentan?', 24 Nov)",
          answer_from: ["s3"],
        },
        {
          q: "¿Cuándo sale el cartel del Pal Norte?",
          seen: "people also ask (q6)",
          answer_from: ["s14"],
        },
        {
          q: "¿Hay boletos por día o abono de dos días?",
          seen: "inferred from the official Facebook '2-Day Passes' video in the SERP video block (q2–q4, q7)",
          answer_from: ["s2"],
        },
        {
          q: "¿A qué hora empieza el Pal Norte y cuándo salen los horarios?",
          seen: "organiser FAQ topic (s4); 2026 PAA-era interest in 'horarios' (media)",
          answer_from: ["s4", "s9"],
        },
        {
          q: "¿Hay edad mínima para entrar al Pal Norte? ¿Pueden ir niños?",
          seen: "organiser FAQ (s4)",
          answer_from: ["s4"],
        },
        {
          q: "¿Cómo llegar al Pal Norte en Metro?",
          seen: "organiser FAQ '¿Qué estación del Metro queda más cerca del festival?' (s4)",
          answer_from: ["s12", "s21", "s4"],
        },
        {
          q: "¿Hay transporte oficial o camiones al Pal Norte?",
          seen: "organiser FAQ (s4)",
          answer_from: ["s4"],
        },
        {
          q: "¿Cómo llegar del aeropuerto de Monterrey al Parque Fundidora?",
          seen: "reader need for out-of-town visitors (not seen as a query)",
          answer_from: ["s13", "s18"],
        },
        {
          q: "¿Puedo salir y volver a entrar?",
          seen: "organiser FAQ (s2, s4)",
          answer_from: ["s4"],
        },
        {
          q: "¿Qué se puede meter al Pal Norte?",
          seen: "organiser FAQ (s4)",
          answer_from: ["s4"],
        },
        {
          q: "¿Se puede pagar con dólares en el Pal Norte?",
          seen: "organiser FAQ (s4)",
          answer_from: ["s4"],
        },
        {
          q: "¿Cuál fue la cartelera del Pal Norte 2026?",
          seen: "people also ask (q3, q5, q6, q7); autocomplete 'pal norte 2026 lineup'",
          answer_from: ["s9"],
        },
      ],
      sources: {
        s1: {
          label: "Tecate Pa'l Norte, sitio oficial (inicio, incl. JSON-LD Festival)",
          url: "https://www.tecatepalnorte.com/",
          kind: "organiser",
        },
        s2: {
          label: "Tecate Pa'l Norte — Boletos",
          url: "https://www.tecatepalnorte.com/boletos",
          kind: "organiser",
        },
        s3: {
          label: "Tecate Pa'l Norte — Lineup",
          url: "https://www.tecatepalnorte.com/lineup",
          kind: "organiser",
        },
        s4: {
          label: "Tecate Pa'l Norte — Guía TPN27 / Información y preguntas frecuentes",
          url: "https://www.tecatepalnorte.com/informacion",
          kind: "organiser",
        },
        s5: {
          label: "Ticketmaster México — Abono General 3 días (pane, 8 Dec 2026)",
          url: "https://www.ticketmaster.com.mx/abono-general-3-dias-tecate-pal-monterrey-26-03-2027/event/140065578A2B3154",
          kind: "seller",
        },
        s6: {
          label: "Ticketmaster México — Abono General Plus 3 días (pane, 8 Dec 2026)",
          url: "https://www.ticketmaster.com.mx/abono-general-plus-3-dias-tecate-monterrey-26-03-2027/event/140065579300425C",
          kind: "seller",
        },
        s7: {
          label: "Ticketmaster México — Abono Hospitality 3 días (pane, 8 Dec 2026)",
          url: "https://www.ticketmaster.com.mx/abono-hospitality-3-dias-tecate-pal-monterrey-26-03-2027/event/14006556BCA59C6F",
          kind: "seller",
        },
        s8: {
          label: "Ticketmaster México — Centro de ayuda",
          url: "https://help.ticketmaster.com.mx/",
          kind: "seller",
        },
        s9: {
          label: "Tecate Pa'l Norte, sitio oficial, 2 Mar 2026 (Wayback)",
          url: "https://web.archive.org/web/20260302181402/https://www.tecatepalnorte.com/",
          kind: "organiser",
        },
        s10: {
          label: "Tecate Pa'l Norte, sitio oficial, 1 Feb 2025 (Wayback)",
          url: "https://web.archive.org/web/20250201051109/https://www.tecatepalnorte.com/",
          kind: "organiser",
        },
        s11: {
          label: "Tecate Pa'l Norte, sitio oficial, 10 Nov 2026 (Wayback)",
          url: "https://web.archive.org/web/20261110154616/https://www.tecatepalnorte.com/",
          kind: "organiser",
        },
        s12: {
          label: "Parque Fundidora — Contacto (dirección, accesos, Metro)",
          url: "https://www.parquefundidora.org/contacto/",
          kind: "venue",
        },
        s13: {
          label: "Aeropuerto de Monterrey (OMA) — Transporte público, ruta Express Aeropuerto–Y Griega",
          url: "https://aeropuertomonterrey.oma.aero/estacionamiento-y-transporte/transporte/transporte-publico.html",
          kind: "transport operator",
        },
        s14: {
          label: "Crónica — cartel completo del Tecate Pa'l Norte 2027 (24 Nov 2026)",
          url: "https://www.cronica.com.mx/escenario/2026/11/24/cartel-completo-del-tecate-pal-norte-cuando-se-podran-comprar-los-boletos-y-abonos-para-el-festival/",
          kind: "media",
        },
        s15: {
          label: "Posta — venta libre de boletos Pa'l Norte 2027 (30 Nov 2026)",
          url: "https://www.posta.com.mx/nuevo-leon/tecate-pal-norte-2027-esta-es-la-fecha-y-horario-para-la-venta-libre-de-boletos/vl2284970",
          kind: "media",
        },
        s16: {
          label: "Telediario — Metro de Monterrey, horarios Pa'l Norte 2026 (27 Mar 2026)",
          url: "https://www.telediario.mx/comunidad/metro-de-monterrey-horarios-pal-norte-2026",
          kind: "media",
        },
        s17: {
          label: "Tecate Pa'l Norte — Tickets (English twin of s2)",
          url: "https://www.tecatepalnorte.com/en/tickets",
          kind: "organiser",
        },
        s18: {
          label: "Aeropuerto de Monterrey (OMA) — Taxis autorizados",
          url: "https://aeropuertomonterrey.oma.aero/estacionamiento-y-transporte/transporte/taxis.html",
          kind: "transport operator",
        },
        s19: {
          label: "Aeropuerto de Monterrey (OMA) — Autobuses (Noreste a la central de autobuses; Senda)",
          url: "https://aeropuertomonterrey.oma.aero/estacionamiento-y-transporte/transporte/autobuses.html",
          kind: "transport operator",
        },
        s20: {
          label: "OpenStreetMap — Parque Fundidora (way 30987006)",
          url: "https://www.openstreetmap.org/way/30987006",
          kind: "maps",
        },
        s21: {
          label: "Gobierno de Nuevo León — Supervisa Gobernador trabajos de remodelación en Línea 1 (27 Mar 2026)",
          url: "https://nl.gob.mx/es/boletines/supervisa-gobernador-trabajos-de-remodelacion-en-linea-1",
          kind: "public body",
        },
        s22: {
          label: "Parque Fundidora — Preguntas frecuentes (estacionamiento)",
          url: "https://www.parquefundidora.org/preguntas-frecuentes/",
          kind: "venue",
        },
        s23: {
          label: "Parque Fundidora — Mapa (simbología: Estacionamiento)",
          url: "https://www.parquefundidora.org/mapa/",
          kind: "venue",
        },
        s24: {
          label: "Tecate Pa'l Norte, sitio oficial, 3 Sep 2026 (Wayback)",
          url: "https://web.archive.org/web/20260903221025/https://www.tecatepalnorte.com/",
          kind: "organiser",
        },
      },
      not_found: [
        "Gate and closing hours for 2027 (2026 JSON-LD said 13:00 to 23:59; nothing for 2027)",
        "Set times by stage (organiser: days before the festival)",
        "Festival map and gate numbers beyond 1, 4, 5, 7 (organiser: weeks before)",
        "Official app (organiser: before the event)",
        // not_found, superseding entries
        "Ticketmaster service fees as a figure and payment plans. The ticket limit is now found (8, s5–s7). The unit price shown is not broken down (see seller_notes.ticketmaster_unit_price).",
        "Any 2-day or 1-day pass: only an official Facebook video title in the SERP; not on s2 or s17",
        "Dates of the next price phase or when 'Fase Final' General ends",
        "Box office dates and place (organiser: only 'en ocasiones especiales'; Auditorio Banamex mention is media only)",
        "Organiser's own line-up announcement post and its time (X/Instagram not readable); date 24 Nov 2026 from media",
        "Metro extended hours for 2027 (2026 only, media)",
        "Fare and frequency of the Aeropuerto–Y Griega express; airport taxi fares",
        "Parking locations and fees (park: 'por validar'); festival-day parking (neither organiser nor park)",
        "Number of the edition: organiser says 'XV aniversario'; first year not stated on the organiser's pages read",
        "A reddit or forum thread on 2027 (web search 8 Dec found none)",
        {
          "0": "An official Metrorrey station list putting Parque Fundidora station on Line 1 (only s16, media)",
          "1": "An official page describing the airport → Y Griega direction of the Express route, its boarding point, hours and fare",
          "2": "When the early 'abono tempranero' phase sold out relative to the 24 Nov line-up reveal",
          key: "add",
        },
      ],
    },
    go: {
      tickets: {
        url: "https://www.tecatepalnorte.com/boletos",
        source: "s2",
        kind: "organiser",
        title: "La página de boletos del organizador, con sus abonos y el botón de compra en Ticketmaster México",
      },
      "ticketmaster-general": {
        url: "https://www.ticketmaster.com.mx/abono-general-3-dias-tecate-pal-monterrey-26-03-2027/event/140065578A2B3154",
        source: "s5",
        kind: "seller",
        title: "El Abono General de 3 días en Ticketmaster México, la boletera que indica el organizador",
      },
      "ticketmaster-general-plus": {
        url: "https://www.ticketmaster.com.mx/abono-general-plus-3-dias-tecate-monterrey-26-03-2027/event/140065579300425C",
        source: "s6",
        kind: "seller",
        title: "El Abono General Plus de 3 días en Ticketmaster México, la boletera que indica el organizador",
      },
      "ticketmaster-hospitality": {
        url: "https://www.ticketmaster.com.mx/abono-hospitality-3-dias-tecate-pal-monterrey-26-03-2027/event/14006556BCA59C6F",
        source: "s7",
        kind: "seller",
        title: "El Abono Hospitality de 3 días en Ticketmaster México, la boletera que indica el organizador",
      },
      ticketmaster: {
        url: "https://help.ticketmaster.com.mx/",
        source: "s8",
        kind: "seller",
        title: "La ayuda de Ticketmaster México para dudas y problemas con tu compra",
      },
      official: {
        url: "https://www.tecatepalnorte.com/",
        source: "s1",
        kind: "organiser",
        title: "El sitio del organizador: Tecate Pa'l Norte, 26, 27 y 28 de marzo de 2027 en Monterrey",
      },
      lineup: {
        url: "https://www.tecatepalnorte.com/lineup",
        source: "s3",
        kind: "organiser",
        title: "El cartel por día en el sitio del organizador",
      },
      info: {
        url: "https://www.tecatepalnorte.com/informacion",
        source: "s4",
        kind: "organiser",
        title: "La Guía TPN27 del organizador: Metro, accesos, qué se puede meter, menores y pagos",
      },
      venue: {
        url: "https://www.parquefundidora.org/contacto/",
        source: "s12",
        kind: "venue",
        title: "El contacto del Parque Fundidora: dirección, accesos y estaciones de Metro",
      },
      // OMA, a listed private company, runs the airport under a federal concession.
      // The page is its public-transport information, not a sale. It is filed as
      // public-body as the nearest kind (venue would be false), as the house filed
      // GRU Airport, ViaMobilidade and MMRCL; it is no precedent for linking a
      // private company's page (the SEO lead and the fest director, gate 3).
      airport: {
        url: "https://aeropuertomonterrey.oma.aero/estacionamiento-y-transporte/transporte/transporte-publico.html",
        source: "s13",
        kind: "public-body",
        title: "La página de transporte público del Aeropuerto de Monterrey, con la ruta Express Aeropuerto – Y Griega",
      },
      // The organiser's own point of 2026 (venue.organiser_geo_2026, s9): a maps
      // hop is a plain search at the sheet's point. Google shows an unnamed pin
      // there, which the title promises.
      maps: {
        url: "https://www.google.com/maps/search/?api=1&query=25.678225%2C-100.289574",
        source: "venue.organiser_geo_2026",
        kind: "maps",
        title: "Un pin en Google Maps, en el punto del Parque Fundidora que marcaba el organizador en 2026",
      },
    },
  },
];

export const guides: Guide[] = [
  {
    slug: "es-MX",
    createdAt: "2026-12-08T11:00:00+04:00",
    updatedAt: "2026-12-08T11:00:00+04:00",
    event: "pal-norte",
    name: "Tecate Pa'l Norte 2027",
    lang: "es-MX",
    dir: "ltr",
    path: "/pal-norte/",
    hubLabel: "Español (México)",
    hubBlurb: "Del 26 al 28 de marzo de 2027 en el Parque Fundidora, Monterrey. Cartel por día, boletos en Ticketmaster México, Metro y ruta desde el aeropuerto.",
    // The prices, phases and sold-out passes were read on 8 December 2026:
    // 42 days good.
    expires: { prices: "2027-01-19" },
    pages: [
      {
        slug: "pal-norte",
        createdAt: "2026-12-08T11:00:00+04:00",
        updatedAt: "2026-12-08T11:00:00+04:00",
        kind: "main",
        label: "Guía",
        crumb: "Tecate Pa'l Norte 2027",
        title: "Pa'l Norte 2027: fechas, boletos, cartel — guía del festival",
        description: "Tecate Pa'l Norte 2027: 26, 27 y 28 de marzo en el Parque Fundidora, Monterrey. Cartel por día, boletos, Metro y ruta del aeropuerto. Guía del festival.",
        h1: "Tecate Pa'l Norte 2027",
        anchors: [
          { target: "/pal-norte/boletos/", text: "la página de boletos" },
          { target: "/pal-norte/lineup/", text: "la página del cartel" },
        ],
        // Short chips over the six sections after the first, the questions
        // and the sources: the headings run to 54 characters (executor
        // strings, card section 8). The line on what the guide holds is the
        // first section and takes no chip.
        jumps: [
          { id: "boletos", label: "Boletos" },
          { id: "fechas", label: "Fechas" },
          { id: "como-llegar", label: "Cómo llegar" },
          { id: "cartel", label: "Cartel" },
          { id: "edicion-2026", label: "Edición 2026" },
          { id: "en-el-parque", label: "En el parque" },
          { id: "questions", label: "Preguntas" },
          { id: "sources", label: "Fuentes" },
        ],
        lede: "Tecate Pa'l Norte 2027 será del viernes 26 al domingo 28 de marzo de 2027 en el Parque Fundidora de Monterrey, Nuevo León [editions.0.start] [editions.0.end] [editions.0.days] [venue.name] [venue.city] [venue.region]. El organizador lo presenta como su \"XV aniversario\" [event.edition_label]. Travis Scott encabeza el viernes, Post Malone el sábado y Charli XCX el domingo [lineup.headliners]. {{until prices}}Al 8 de diciembre de 2026, a 108 días del festival, dos de los cinco abonos aparecían agotados en la página de boletos del organizador: Ascendente y VIP [prices.2] [prices.3]. Los otros tres son abonos de tres días y se compran en Ticketmaster México [prices.0] [prices.1] [prices.4] [sellers.0].{{/until}}",
        sections: [
          {
            id: "que-encuentras",
            heading: "Qué encuentras en esta guía",
            body: "Esta guía reúne en una sola página, con la fecha en que se consultó cada dato, lo que anuncia el organizador y lo que necesitas para llegar: qué estaciones del Metro quedan junto a Fundidora, cómo moverte desde el aeropuerto, cómo fueron las ediciones de 2025 y 2026 y qué falta por anunciar [transport.1] [transport.4] [editions.1] [editions.2] [not_found.0].",
          },
          {
            id: "boletos",
            heading: "Boletos: quién los vende{{until prices}} y cuánto cuestan{{/until}}",
            body: "Los boletos se venden en Ticketmaster México. El botón de compra de la página de boletos del organizador lleva ahí [sellers.0]. El 8 de diciembre de 2026, cada abono que listaba esa página valía para los tres días [prices.0.label] [sources.s2] [sources.s17]. {{until prices}}Ese día publicaba estos precios de Ticketmaster México, más cargos por servicio. El abono General, en su \"Fase Final\", costaba $5,590 MXN [prices.0]. El General Plus, en \"Fase 2\", $6,375 MXN [prices.1]. El Hospitality, también en \"Fase 2\", $26,165 MXN [prices.4]. Ascendente y VIP estaban agotados ese día [prices.2] [prices.3]. {{/until}}El organizador no dice de cuánto son los cargos por servicio [price_notes.fees]. Según Crónica, la primera fase fue una preventa más barata, la del abono tempranero, que se vendió sin cartel y ya estaba agotada el 24 de noviembre [price_notes.early_phase] [sources.s14]. Qué incluye cada abono, quién atiende si pierdes tu boleto y la pregunta de los abonos de dos días están en la página de boletos. → /pal-norte/boletos/\n\nEnlaces: [Boletos en el sitio oficial](/go/pal-norte-tickets/) · [Abono General en Ticketmaster](/go/pal-norte-ticketmaster-general/) · [Abono General Plus en Ticketmaster](/go/pal-norte-ticketmaster-general-plus/) · [Abono Hospitality en Ticketmaster](/go/pal-norte-ticketmaster-hospitality/).",
          },
          {
            id: "fechas",
            heading: "Fechas: de abril a marzo",
            body: "El Pa'l Norte cambió de mes. En 2025 fue del viernes 4 al domingo 6 de abril [editions.2]. En 2026 pasó a marzo, del viernes 27 al domingo 29 [editions.1]. En 2027 se queda en marzo, del viernes 26 al domingo 28 [editions.0.start] [editions.0.end]. Las tres ediciones van de viernes a domingo [editions.0.days] [editions.1] [editions.2]. Las fechas de 2027 ya estaban en el sitio del organizador el 10 de noviembre de 2026, y el 3 de septiembre todavía no [editions.0.dates_first_seen] [sources.s11] [sources.s24].\n\nLos horarios de 2027 no están anunciados: ni a qué hora abren las puertas ni a qué hora termina cada día [editions.0.gates_and_hours] [not_found.0]. El organizador dice que los horarios por escenario saldrán unos días antes del festival, en sus redes y en su app oficial [lineup.set_times] [on_site.app]. Esa app todavía no sale. Según el organizador, llegará antes del evento con mapa, horarios y avisos [on_site.app]. El mapa oficial lo publicará unas semanas antes [on_site.map]. Como referencia, y solo de 2026: el sitio del organizador marcaba la 1:00 p. m. como hora de inicio del viernes 27 de marzo de 2026 [editions.1.startDate_jsonld].",
          },
          {
            id: "como-llegar",
            heading: "Dónde es y cómo llegar",
            body: "El festival es en el Parque Fundidora, Av. Fundidora y Adolfo Prieto S/N, Col. Obrera, C.P. 64010, Monterrey, Nuevo León [venue.address]. El parque tiene diez accesos en su perímetro [venue.park_gates]. El organizador nombra por ahora los accesos 1, 4, 5 y 7, y el mapa completo del festival saldrá unas semanas antes [venue.festival_gates] [on_site.map]. En días normales el parque abre de 6:00 a. m. a 10:00 p. m., con entrada libre, pero ese es el horario del parque y no el del festival [venue.park_hours_everyday].\n\nNo hay transporte oficial del festival [transport.0]. Las estaciones de Metro Y Griega y Parque Fundidora quedan a un costado del parque, según el propio parque [transport.1.clause_sources.beside_the_park] [sources.s12]. Según el Gobierno de Nuevo León, Y Griega es estación de la Línea 1 de Metrorrey, y el tramo Cuauhtémoc–Exposición de esa línea une el Parque Fundidora con el centro [transport.1.clause_sources.y_griega_line_1] [sources.s21]. Telediario también ubica la estación Parque Fundidora en la Línea 1 [transport.1.clause_sources.parque_fundidora_station_line_1] [sources.s16]. El organizador dice que la estación que te conviene depende del acceso por el que vayas a entrar [transport.1.clause_sources.station_depends_on_gate] [sources.s4]. Para 2026, Metrorrey alargó el servicio del Metro hasta las 3:00 a. m. durante los tres días del festival, del 27 al 29 de marzo, según Telediario, que dijo citar los canales oficiales de Metrorrey [transport.6] [sources.s16]. Para 2027 no se ha anunciado nada parecido [not_found.9].\n\nDesde el centro también puedes llegar caminando o en lancha por el Paseo Santa Lucía, que sale de la Macroplaza [transport.2]. Si vas en transporte por aplicación, el organizador da tres puntos de referencia. Por Avenida Fundidora llegas a los accesos 1 y 7. Por Avenida Francisco I. Madero, a los accesos 4 y 5. Por Avenida Morones Prieto, frente al Parque España, al acceso 7 por el Puente Verde. El organizador avisa que esos puntos pueden cambiar con los operativos viales [transport.3]. El parque dice que tiene áreas de estacionamiento en varios accesos, pero no publica dónde están ni cuánto cuestan [venue.parking.park] [sources.s22]. El organizador no dice nada de estacionamiento, y ninguno de los dos da información para los días del festival [venue.parking.organiser] [venue.parking.festival_days].\n\nSi llegas en avión, la página del Aeropuerto Internacional de Monterrey describe una ruta Express \"Aeropuerto – Y Griega\". Une la estación de Metro Y Griega, junto al parque, con el aeropuerto por la avenida Miguel Alemán [transport.4] [sources.s13]. Esa página no publica tarifa, frecuencia ni dónde se toma en el aeropuerto [transport.4] [not_found.10] [not_found.add.1]. En el aeropuerto también hay taxis autorizados las 24 horas: Casco, Transporte Ejecutivo, Golden, Suburban, Totsa, TPA, ECOFY y Skyride. El aeropuerto dice que el costo depende de la compañía que contrates [transport.5].\n\nEnlaces: [Abrir en mapas](/go/pal-norte-maps/) · [Parque Fundidora](/go/pal-norte-venue/) · [Transporte del Aeropuerto de Monterrey](/go/pal-norte-airport/) · [Guía e información del organizador](/go/pal-norte-info/).",
          },
          {
            id: "cartel",
            heading: "Cartel 2027\u00a0por día",
            body: "El cartel salió el martes 24 de noviembre de 2026 en la cuenta de X del festival, según Crónica [lineup.announcedOn] [lineup.announcedOn_source] [sources.s14]. El organizador lo publica separado por día [lineup.by_day]. En su portada destaca a Travis Scott, The Neighbourhood y Caifanes el viernes, a Post Malone, Avenged Sevenfold y Martin Garrix el sábado, y a Charli XCX, Julión Álvarez, Empire of the Sun y Joji el domingo [lineup.home_page_top_names]. El organizador habla de \"más de 150 bandas\" en ocho escenarios [price_notes.tiers_include.General]. Todavía no se sabe a qué hora ni en qué escenario toca cada quien [lineup.set_times]. El cartel completo, día por día, está en la página del cartel. → /pal-norte/lineup/\n\nEnlace: [Cartel en el sitio oficial](/go/pal-norte-lineup/).",
          },
          {
            id: "edicion-2026",
            heading: "La edición de 2026",
            body: "La edición de 2026 también fue en el Parque Fundidora [editions.1.venue]. Tyler, The Creator encabezó el viernes 27 de marzo, Guns N' Roses el sábado 28 y The Killers el domingo 29 [editions.1.headliners_by_day]. Para esa edición el organizador anunció \"150+ artistas\" y \"35+ horas de música\" [editions.1.claims]. El cartel de 2026 y los shows que se anunciaron junto a él están en la página del cartel. → /pal-norte/lineup/",
          },
          {
            id: "en-el-parque",
            heading: "Dentro del parque: pagos, reingreso, objetos y menores",
            body: "Lleva pesos. Adentro se paga en efectivo en pesos mexicanos o con Visa, Mastercard y American Express, y algunos puestos aceptan SPEI. Dólares no [on_site.payment]. Piensa bien cuándo entras. No hay reingreso: según el organizador, un boleto que ya se escaneó no vuelve a pasar [on_site.reentry].\n\nPuedes entrar con celular, cangurera, lentes de sol, maquillaje, batería externa, tapones, gorra y gel antibacterial [on_site.allowed]. Con condiciones pasan el bloqueador en crema o gel, los termos vacíos, las cámaras no profesionales y las bolsas de hasta 30 × 30 cm [on_site.allowed]. No pasan mascotas, comida ni bebida de fuera, paraguas, láseres, aerosoles, cigarros ni vapeadores [on_site.not_allowed]. Adentro hay hidratación gratuita, primeros auxilios, un Kiosco de Accesibilidad y comida vegana en la Zona Verde [on_site.services]. El organizador habla de más de 50 opciones de comida [on_site.services]. Los lockers se rentan por día, y la reserva en línea, según el organizador, abrirá \"próximamente\" [on_site.services]. Con lluvia ligera el festival sigue. Si el clima se pone severo, el staff, los altavoces, la app y las redes avisan qué hacer [on_site.rain].\n\nNo hay edad mínima para entrar, pero cada menor necesita su propio boleto, tenga la edad que tenga [age.min] [age.rules.0]. Los menores de 15 años van todo el tiempo con un adulto responsable que también tenga boleto [age.rules.1]. A los menores no se les vende alcohol, y en las barras piden identificación oficial [age.rules.2]. Si vas con niños, el organizador recomienda irse antes de las 9:00 p. m., ponerles una pulsera con los datos del adulto y llevar protección para los oídos [age.rules.3]. Hay lactarios y espacios para cambiar pañales [age.rules.4].",
          },
        ],
        faqHeading: "Preguntas frecuentes",
        faq: [
          {
            q: "¿Cuándo es el Pa'l Norte 2027?",
            a: "Del viernes 26 al domingo 28 de marzo de 2027, según el sitio oficial del festival, consultado el 8 de diciembre de 2026 [editions.0.start] [editions.0.end] [sources.s1].",
          },
          {
            q: "¿Dónde se realiza el Pa'l Norte?",
            a: "En el Parque Fundidora de Monterrey, en Av. Fundidora y Adolfo Prieto, colonia Obrera. Lo dicen el organizador y el propio parque [venue.name] [venue.address] [sources.s1] [sources.s12].",
          },
          {
            q: "¿A qué hora empieza el Pa'l Norte 2027?",
            a: "Todavía no hay horario de 2027. El organizador publicará los horarios por escenario unos días antes del festival, en sus redes y en su app [editions.0.gates_and_hours] [lineup.set_times] [sources.s4]. En 2026, su sitio daba la 1:00 p. m. como hora de inicio del primer día [editions.1.startDate_jsonld] [sources.s9].",
          },
          {
            q: "¿Cómo llego al Pa'l Norte en Metro?",
            a: "Las estaciones Y Griega y Parque Fundidora quedan a un costado del parque, según el Parque Fundidora [transport.1.clause_sources.beside_the_park] [sources.s12]. Y Griega es de la Línea 1, según el Gobierno de Nuevo León, y Telediario pone en la misma línea a Parque Fundidora [transport.1.clause_sources.y_griega_line_1] [transport.1.clause_sources.parque_fundidora_station_line_1] [sources.s21] [sources.s16]. El organizador aclara que la mejor depende del acceso que uses [transport.1.clause_sources.station_depends_on_gate] [sources.s4].",
          },
          {
            q: "¿Hay transporte oficial o camiones al festival?",
            a: "No. Las preguntas frecuentes del organizador dicen que no hay transporte oficial [transport.0] [sources.s4].",
          },
          {
            q: "¿Cómo llego del aeropuerto de Monterrey al Parque Fundidora?",
            a: "La página del aeropuerto describe una ruta Express \"Aeropuerto – Y Griega\" que une la estación de Metro Y Griega, junto al parque, con el aeropuerto. También hay taxis autorizados las 24 horas, con un costo que depende de la compañía. Lo dicen las páginas de transporte del aeropuerto, que no publican tarifas [transport.4] [transport.5] [sources.s13] [sources.s18].",
          },
          {
            q: "¿Pueden ir niños al Pa'l Norte?",
            a: "Sí. Según el organizador no hay edad mínima, pero cada niño necesita su boleto y los menores de 15 años van siempre con un adulto que también tenga boleto [age.min] [age.rules.0] [age.rules.1] [sources.s4].",
          },
          {
            q: "¿Puedo salir y volver a entrar?",
            a: "No. El organizador dice que no hay reingreso: un boleto ya escaneado no vuelve a entrar [on_site.reentry] [sources.s4] [sources.s2].",
          },
          {
            q: "¿Qué se puede meter al Pa'l Norte?",
            a: "Celular, cangurera, gorra, lentes de sol y batería externa, entre otras cosas. Las bolsas pasan si miden hasta 30 × 30 cm. Comida y bebida de fuera, vapeadores y paraguas se quedan afuera. Es la lista de la guía del organizador, que tiene más detalle [on_site.allowed] [on_site.not_allowed] [sources.s4].",
          },
          {
            q: "¿Se puede pagar con dólares en el Pa'l Norte?",
            a: "No. Según el organizador, adentro se paga en pesos mexicanos en efectivo o con Visa, Mastercard y American Express, y en algunos puestos con SPEI [on_site.payment] [sources.s4].",
          },
        ],
        sourcesHeading: "Fuentes",
        sources: "Tecate Pa'l Norte, sitio oficial: portada, Boletos y su versión en inglés (Tickets), Lineup y Guía TPN27 (información y preguntas frecuentes), consultados el 8 de diciembre de 2026 [sources.s1] [sources.s2] [sources.s17] [sources.s3] [sources.s4]. Versiones archivadas del sitio oficial en Internet Archive, del 1 de febrero de 2025, el 2 de marzo de 2026, el 3 de septiembre de 2026 y el 10 de noviembre de 2026, para las ediciones anteriores y la fecha en que aparecieron las de 2027 [sources.s10] [sources.s9] [sources.s24] [sources.s11]. Parque Fundidora, páginas de contacto y de preguntas frecuentes, consultadas el 8 de diciembre de 2026 [sources.s12] [sources.s22]. Aeropuerto Internacional de Monterrey (OMA), páginas de transporte público y taxis, consultadas el 8 de diciembre de 2026 [sources.s13] [sources.s18]. Gobierno de Nuevo León, boletín del 27 de marzo de 2026 sobre la Línea 1 [sources.s21]. Crónica, 24 de noviembre de 2026, para la fecha del cartel y la preventa del abono tempranero [sources.s14]. Telediario, 27 de marzo de 2026, para el horario del Metro en 2026 y la línea de la estación Parque Fundidora [sources.s16].",
      },
      {
        slug: "pal-norte/boletos",
        createdAt: "2026-12-08T11:00:00+04:00",
        updatedAt: "2026-12-08T11:00:00+04:00",
        kind: "tickets",
        label: "Boletos",
        crumb: "Boletos",
        title: "Pa'l Norte 2027: boletos y abonos — guía del festival",
        description: "Boletos para Tecate Pa'l Norte 2027, del 26 al 28 de marzo en el Parque Fundidora, Monterrey: qué incluye cada abono y quién los vende. Guía del festival.",
        h1: "Boletos para Tecate Pa'l Norte 2027",
        lede: "Los boletos para Tecate Pa'l Norte 2027, del viernes 26 al domingo 28 de marzo de 2027 en el Parque Fundidora de Monterrey, los vende Ticketmaster México, y la página de boletos del organizador manda ahí [editions.0.start] [editions.0.end] [venue.name] [sellers.0]. El 8 de diciembre de 2026 esa página listaba cinco abonos, todos de tres días: General, General Plus, Ascendente, VIP y Hospitality [prices.0] [prices.1] [prices.2] [prices.3] [prices.4]. Tres seguían a la venta y dos estaban agotados [prices.2] [prices.3].",
        sections: [
          {
            id: "precios",
            heading: "Precios al 8 de diciembre de 2026",
            body: "{{until prices}}Estos son los precios que el organizador publicaba en su página de boletos el martes 8 de diciembre de 2026, para comprar en Ticketmaster México. A todos se suman cargos por servicio, y la venta está sujeta a disponibilidad [prices.0] [price_notes.fees].\n\n- Abono General, 3 días: $5,590 MXN, en \"Fase Final\" [prices.0]\n- Abono General Plus, 3 días: $6,375 MXN, en \"Fase 2\" [prices.1]\n- Abono Ascendente, 3 días: agotado al 8 de diciembre [prices.2]\n- Abono VIP, 3 días: agotado al 8 de diciembre [prices.3]\n- Abono Hospitality, 3 días: $26,165 MXN, en \"Fase 2\" [prices.4]\n\nLos nombres de las fases son los del organizador ese día. El organizador no publica cuándo termina la \"Fase Final\" del General ni cuándo empieza la siguiente fase de los demás [not_found.6]. Tampoco dice de cuánto son los cargos por servicio [price_notes.fees] [not_found.4]. Según Crónica, la primera fase fue una preventa más barata, la del abono tempranero, que se vendió sin cartel y ya estaba agotada el 24 de noviembre [price_notes.early_phase] [sources.s14].{{/until}}",
          },
          {
            id: "que-incluye",
            heading: "Qué incluye cada abono",
            body: "Cada abono suma algo al anterior, según la lista del organizador [price_notes.tiers_include].\n\n- **General**: entrada a los ocho escenarios del festival, hidratación gratuita, el Callejón del Postre, renta de lockers, cajeros y asistencia médica. El organizador lo resume como \"más de 150 bandas\", \"35 horas de música\" y \"más de 50 opciones gastronómicas\" [price_notes.tiers_include.General].\n- **General Plus**: lo del General, más baños exclusivos dentro de la zona General [price_notes.tiers_include[General Plus]].\n- **Ascendente**: lo del General con baños exclusivos, más mesas comunes, una barra exclusiva, zonas de descanso y un circuito cerrado hacia el escenario principal [price_notes.tiers_include.Ascendente].\n- **VIP**: lo del Ascendente, más acceso a las zonas VIP, un pit lateral con vista a los escenarios principales, guardarropa y conserjería [price_notes.tiers_include.VIP].\n- **Hospitality**: lo del VIP, más baterías para el celular, bebidas y comida gourmet de cortesía, un lounge y spa [price_notes.tiers_include.Hospitality].\n\n{{until prices}}Entre el General y el General Plus hay $785 MXN de diferencia en el precio publicado, y en la lista del organizador lo que cambia son los baños [prices.0] [prices.1] [price_notes.tiers_include[General Plus]].{{/until}}",
          },
          {
            id: "por-dia",
            heading: "¿Hay boletos por día o abonos de dos días?",
            body: "Al 8 de diciembre de 2026, la página de boletos del organizador solo listaba abonos de tres días, y su versión en inglés decía lo mismo [prices.0.label] [sources.s2] [sources.s17]. Ninguna de las dos ofrecía un boleto para un solo día ni un abono de dos días [not_found.5]. Durante los días del festival también puede haber venta, sujeta a disponibilidad, según el organizador [seller_notes.day_of_sale].",
          },
          {
            id: "quien-vende",
            heading: "Quién vende y a quién acudir",
            body: "El organizador manda a comprar a Ticketmaster México y no nombra ninguna plataforma oficial de reventa [sellers.0] [seller_notes.official_resale]. Si tienes un problema con tu compra, acude al Centro de ayuda de Ticketmaster [sellers.0.note] [sources.s8]. Los boletos no se reimprimen. Si pierdes el tuyo, el organizador te manda al Centro de Atención a Clientes de Ticketmaster [on_site.lost_ticket]. Solo hay taquilla física en ocasiones especiales antes del festival, y el organizador la anuncia en sus redes [seller_notes.box_office].\n\nAntes de pagar, ten en cuenta dos reglas de la guía del organizador. Cada menor necesita su propio boleto, sin importar la edad, y los menores de 15 años entran con un adulto que también tenga boleto [age.rules.0] [age.rules.1]. Y no hay reingreso: un boleto escaneado no vuelve a entrar [on_site.reentry].\n\nEnlaces: [Boletos en el sitio oficial](/go/pal-norte-tickets/) · [Abono General en Ticketmaster](/go/pal-norte-ticketmaster-general/) · [Abono General Plus en Ticketmaster](/go/pal-norte-ticketmaster-general-plus/) · [Abono Hospitality en Ticketmaster](/go/pal-norte-ticketmaster-hospitality/) · [Centro de ayuda de Ticketmaster](/go/pal-norte-ticketmaster/).",
          },
        ],
        faqHeading: "Preguntas frecuentes",
        faq: [
          {
            q: "¿Cuánto cuesta el Pa'l Norte 2027?",
            a: "{{until prices}}El 8 de diciembre de 2026, la página de boletos del organizador daba estos precios de Ticketmaster México por el abono de tres días, más cargos por servicio: General $5,590 MXN, General Plus $6,375 MXN y Hospitality $26,165 MXN. Ascendente y VIP estaban agotados [prices.0] [prices.1] [prices.4] [prices.2] [prices.3] [sources.s2].{{/until}}",
          },
          {
            q: "¿Cuándo salen a la venta los boletos del Pa'l Norte 2027?",
            a: "{{until prices}}Ya están a la venta. El 8 de diciembre de 2026 la página del organizador mostraba tres abonos disponibles en Ticketmaster México [prices.0] [prices.1] [prices.4] [sources.s2]. Según Crónica, la primera fase fue una preventa, la del abono tempranero, que se vendió sin cartel y ya estaba agotada el 24 de noviembre de 2026 [price_notes.early_phase] [sources.s14].{{/until}}",
          },
          {
            q: "¿Dónde comprar boletos para el Pa'l Norte?",
            a: "En Ticketmaster México, que es a donde manda la página de boletos del organizador. Para dudas de tu compra está el Centro de ayuda de Ticketmaster [sellers.0] [sources.s2] [sources.s8].",
          },
          {
            q: "¿Hay abono de dos días para el Pa'l Norte 2027?",
            a: "Al 8 de diciembre de 2026 no aparecía en la página de boletos del organizador, ni en español ni en inglés. Todos los abonos listados eran de tres días [prices.0.label] [not_found.5] [sources.s2] [sources.s17].",
          },
          {
            q: "¿Qué incluye el abono General Plus?",
            a: "Todo lo del General más baños exclusivos en la zona General, según la página de boletos del organizador [price_notes.tiers_include[General Plus]] [sources.s2].",
          },
        ],
        sourcesHeading: "Fuentes",
        sources: "Tecate Pa'l Norte, Boletos y su versión en inglés (Tickets), Guía TPN27, consultadas el 8 de diciembre de 2026 [sources.s2] [sources.s17] [sources.s4]. Ticketmaster México, Centro de ayuda [sources.s8]. Crónica, 24 de noviembre de 2026, para la preventa del abono tempranero [sources.s14].",
      },
      {
        slug: "pal-norte/lineup",
        createdAt: "2026-12-08T11:00:00+04:00",
        updatedAt: "2026-12-08T11:00:00+04:00",
        kind: "lineup",
        label: "Cartel",
        crumb: "Cartel",
        title: "Pa'l Norte 2027: cartel y lineup por día — guía del festival",
        description: "Cartel de Tecate Pa'l Norte 2027 por día, del 26 al 28 de marzo en el Parque Fundidora, Monterrey: Travis Scott, Post Malone y Charli XCX. Guía del festival.",
        h1: "Cartel de Tecate Pa'l Norte 2027\u00a0por día",
        anchors: [
          { target: "/pal-norte/boletos/", text: "la página de boletos" },
          { target: "/pal-norte/", text: "la guía principal" },
        ],
        jumps: [
          { id: "viernes", label: "Viernes" },
          { id: "sabado", label: "Sábado" },
          { id: "domingo", label: "Domingo" },
          { id: "cartel-2026", label: "Cartel 2026" },
          { id: "questions", label: "Preguntas" },
          { id: "sources", label: "Fuentes" },
        ],
        lede: "El cartel de Tecate Pa'l Norte 2027 está repartido por día: Travis Scott encabeza el viernes 26, Post Malone el sábado 27 y Charli XCX el domingo 28 de marzo de 2027, en el Parque Fundidora de Monterrey [lineup.headliners] [editions.0.days] [venue.name]. Según Crónica, el festival lo dio a conocer el martes 24 de noviembre de 2026 en su cuenta de X [lineup.announcedOn] [lineup.announcedOn_source] [sources.s14]. Abajo está la lista de cada día en el orden en que la publica el organizador [lineup.by_day].",
        sections: [
          {
            id: "que-se-sabe",
            heading: "Qué se sabe del cartel y qué falta",
            body: "El organizador habla de \"más de 150 bandas\" y de ocho escenarios [price_notes.tiers_include.General]. Lo que todavía no dice es quién toca en qué escenario ni a qué hora. Esos horarios saldrán unos días antes del festival, en sus redes y en su app oficial, que aún no está disponible [lineup.set_times] [on_site.app]. Mientras tanto, lo único firme es el día de cada artista.\n\nEn la lista hay etiquetas que vale la pena leer. Cuatro nombres aparecen dos días, y una de las dos veces con la marca \"Set acústico\" [lineup.repeats]. Odisseo toca el viernes y vuelve el sábado en acústico. Leon Bridges y Bandalos Chinos tocan en acústico el sábado y con su set normal el domingo. Ed Maverick hace lo contrario: set normal el sábado y acústico el domingo [lineup.by_day]. Tres nombres llevan la marca \"DJ set\": Underscores y Franc Moody el viernes, y Nicola Cruz el domingo [lineup.by_day]. Y el sábado aparece \"Arcade Fire Presents: Santa Pirata\", escrito así en la lista [lineup.by_day.sabado_27].",
          },
          {
            id: "viernes",
            heading: "Viernes 26 de marzo de 2027",
            // The day's acts as a row, each drawing its own dot (types.ts,
            // Section.kind), under the copy's lead-in: a placing, not words.
            kind: "row",
            body: "El viernes lo encabeza Travis Scott. En la portada del organizador lo acompañan The Neighbourhood y Caifanes [lineup.headliners] [lineup.home_page_top_names]. En la lista del viernes siguen Latin Mafia, Raye, Milo J, Kasabian, Deadmau5, Polo & Pan, RIIZE, WOS, Gera MX, Benny Ibarra, Ximena Sariñana y Aterciopelados [lineup.by_day.viernes_26].\n\nLista completa del viernes, como la publica el organizador:\n\nTravis Scott · The Neighbourhood · Caifanes · Latin Mafia · Raye · Milo J · Kasabian · Angine de Poitrine · Deadmau5 · Polo & Pan · RIIZE · WOS · Boys Noize · Gera MX · Ke Personajes · Julia Wolf · Benny Ibarra · La Leyenda · Ximena Sariñana · Underscores (DJ set) · Franc Moody (DJ set) · Aterciopelados · Odisseo · BARDERO$: C.R.O + HOMER EL MERO MERO · The Wookies · Jacinto · Los Vaguens · Estrambóticos · Daaz · Chuwi · Paloma Morphy · Resorte · Adrian Cota · Erich · Cardellino · Marilina Bertoldi · Angela Torres [lineup.by_day.viernes_26]",
          },
          {
            id: "sabado",
            heading: "Sábado 27 de marzo de 2027",
            // The day's acts as a row, each drawing its own dot (types.ts,
            // Section.kind), under the copy's lead-in: a placing, not words.
            kind: "row",
            body: "El sábado lo encabeza Post Malone, y la portada del organizador pone junto a él a Avenged Sevenfold y Martin Garrix [lineup.headliners] [lineup.home_page_top_names]. En la lista del día también están Hombres G, Young Miko, Fontaines D.C., Sofi Tukker, Babasónicos, Kase.O, Spoon, Ed Maverick, Cuarteto de Nos, Kinky, Piso 21, Lola Indigo y La Habitación Roja [lineup.by_day.sabado_27].\n\nLista completa del sábado, como la publica el organizador:\n\nPost Malone · Avenged Sevenfold · Martin Garrix · Hombres G · Young Miko · Fontaines D.C. · Tomora · Arcade Fire Presents: Santa Pirata · Sofi Tukker · Babasonicos · Kase.O · Spoon · Ed Maverick · Victor Mendivil · Cuarteto de Nos · Kinky · Bandalos Chinos (Set acústico) · Piso 21 · Leon Bridges (Set acústico) · Lola Indigo · Kasablanca · Luch · Jesse Baez · Ela Taubert · Odisseo (Set acústico) · Timø · Boombox Cartel · Collect 200 · Barry B · Culture Wars · Clubz · Jorsshh · Showing Teeth · La Habitación Roja · Ana Sofi W · Big Javy · Spika · Buffalo Blanco [lineup.by_day.sabado_27]",
          },
          {
            id: "domingo",
            heading: "Domingo 28 de marzo de 2027",
            // The day's acts as a row, each drawing its own dot (types.ts,
            // Section.kind), under the copy's lead-in: a placing, not words.
            kind: "row",
            body: "El domingo lo encabeza Charli XCX. La portada del organizador suma a Julión Álvarez, Empire of the Sun y Joji [lineup.headliners] [lineup.home_page_top_names]. Ese día también tocan The War on Drugs, Kenia Os, Hugel, Leon Bridges, Fobia, MK, Auténticos Decadentes, Julieta Venegas, Fonseca, El Malilla, Íñigo Quintero y Rey Pila [lineup.by_day.domingo_28].\n\nLista completa del domingo, como la publica el organizador:\n\nCharli XCX · Julión Álvarez · Empire of the Sun · Joji · The War on Drugs · Kenia Os · Hugel · Leon Bridges · Fobia · MK · Auténticos Decadentes · Julieta Venegas · Fonseca · Ed Maverick (Set acústico) · El Malilla · Bandalos Chinos · Ralphie Choo · Cara Delevingne · Cachirula & Loojan · Bruses · Ladrones · Pol Granch · Depresión Sonora · Laszewo · Íñigo Quintero · Nicola Cruz (DJ set) · La Texana · Kaia Lana · Conociendo Rusia · LNG/SHT · Rey Pila · La Ramona [lineup.by_day.domingo_28]",
          },
          {
            id: "cartel-2026",
            heading: "El cartel de 2026",
            body: "Si buscas la cartelera de 2026, esa edición fue del viernes 27 al domingo 29 de marzo de 2026, también en el Parque Fundidora [editions.1] [editions.1.venue]. La encabezaron Tyler, The Creator el 27, Guns N' Roses el 28 y The Killers el 29 [editions.1.headliners_by_day]. En su sitio de entonces el organizador anunciaba \"150+ artistas\" y \"35+ horas de música\" [editions.1.claims]. En el mismo sitio aparecían otros tres anuncios [editions.1.sideshows]. Cypress Hill tocaba el jueves 26 de marzo en el Escenario GNP Seguros. Ese mismo jueves, Royel Otis + Pacifica iban al Showcenter Complex. Y 31 Minutos daba dos funciones el sábado 28 de marzo, a las 4:00 p. m. y a las 8:30 p. m., en el Escenario GNP Seguros [editions.1.sideshows]. De los headliners de 2026, ninguno vuelve en el cartel de 2027 [editions.1.headliners_by_day] [lineup.by_day].",
          },
          {
            id: "para-ver",
            heading: "Para ver a tus artistas",
            body: "Al 8 de diciembre de 2026, todos los abonos que listaba el organizador eran de tres días. Cualquiera de ellos daba entrada el viernes, el sábado y el domingo [prices.0.label] [sources.s2] [sources.s17]. Qué incluye cada uno{{until prices}} y cuánto costaba el 8 de diciembre{{/until}} está en la página de boletos. → /pal-norte/boletos/ Las estaciones de Metro Y Griega y Parque Fundidora quedan a un costado del parque [transport.1.clause_sources.beside_the_park]. En la guía principal encuentras cómo llegar desde el aeropuerto o en transporte por aplicación y qué puedes meter. → /pal-norte/\n\nEnlaces: [Cartel en el sitio oficial](/go/pal-norte-lineup/) · [Sitio oficial de Tecate Pa'l Norte](/go/pal-norte-official/).",
          },
        ],
        faqHeading: "Preguntas frecuentes",
        faq: [
          {
            q: "¿Quién va a estar en el Pa'l Norte 2027?",
            a: "Travis Scott, Post Malone y Charli XCX encabezan, uno por día. Con ellos destacan The Neighbourhood, Caifanes, Avenged Sevenfold, Martin Garrix, Julión Álvarez, Empire of the Sun y Joji, según la portada y la página de cartel del sitio oficial [lineup.headliners] [lineup.home_page_top_names] [sources.s1] [sources.s3].",
          },
          {
            q: "¿Qué artistas tocan cada día en el Pa'l Norte 2027?",
            a: "El organizador publica el cartel por día: el viernes 26 lo encabeza Travis Scott, el sábado 27 Post Malone y el domingo 28 Charli XCX. Las listas completas de cada día están arriba, tomadas de su página de cartel [lineup.by_day] [sources.s3].",
          },
          {
            q: "¿Cuándo salió el cartel del Pa'l Norte 2027?",
            a: "El martes 24 de noviembre de 2026, en la cuenta de X del festival, según Crónica [lineup.announcedOn] [sources.s14].",
          },
          {
            q: "¿Ya hay horarios por artista?",
            a: "No. Según la guía del organizador, los horarios por escenario se publican unos días antes del festival, en redes y en la app oficial [lineup.set_times] [sources.s4].",
          },
          {
            q: "¿Cuál fue la cartelera del Pa'l Norte 2026?",
            a: "La encabezaron Tyler, The Creator el 27 de marzo, Guns N' Roses el 28 y The Killers el 29, según la versión archivada del sitio oficial del 2 de marzo de 2026 [editions.1.headliners_by_day] [sources.s9].",
          },
        ],
        sourcesHeading: "Fuentes",
        sources: "Tecate Pa'l Norte, Lineup, portada y Guía TPN27, consultadas el 8 de diciembre de 2026 [sources.s3] [sources.s1] [sources.s4]. Sitio oficial archivado en Internet Archive, 2 de marzo de 2026, para la edición de 2026 [sources.s9]. Crónica, 24 de noviembre de 2026, para la fecha en que salió el cartel [sources.s14].",
      },
    ],
  },
];
