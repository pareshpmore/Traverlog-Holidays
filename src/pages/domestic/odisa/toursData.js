import {
  JAGANNATH_TEMPLE,
  MANGROVE_BOATING_1,
  CHILIKA_LAKE,
  SATAPADA_1,
  SATAPADA_2,
  CHILIKA_ISLANDS,
  MUKTESHWAR_TEMPLE,
  UDAYAGIRI_KHANDAGIRI_CAVES,
  DANGMAL_SANCTUARY,
  BHITARKARNIKA_CROCODILE,
  BIRD_ISLAND,
  MANGROVE_BOATING_2,
  KONARK_SUN_TEMPLE,
} from "./odishaImages";

/* Helper: wrap a plain photo path or label into the {src,label} shape the
   card cover / slider expect. Used for tour.images (the top slider). */
const shot = (src, label) => ({ src, label });

/* ============================================================================
   TOURS DATA
   ----------------------------------------------------------------------------
   Each highlight can be:
     - a plain string                -> bullet point, no photo
     - { text }                      -> bullet point, no photo
     - { text, img: "url" }          -> one full-width photo above the text
     - { text, img: ["url","url"] }  -> TWO photos side-by-side above the text
   ============================================================================ */

export const TOURS = [
  {
    id: "odissa-wild-holiday",
    title: "Odissa Wild Holiday",
    region: "Chilika Lake \u2022 Bhitarkarnika",
    duration: "5N / 6D",
    tagline: "Asia's largest lagoon, then a mangrove sanctuary of giant crocodiles.",
    images: [
      shot(CHILIKA_LAKE, "Chilika Lake"),
      shot(BIRD_ISLAND, "Bird Island, Bhitarkanika"),
      shot(SATAPADA_1, "Satapada, Chilika Lake"),
      shot(JAGANNATH_TEMPLE, "Shree Jagannath Temple, Puri"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Bhubaneshwar \u2192 Puri \u2192 Chilika Lake",
        body: "On arrival at Bhubaneshwar Airport / Rail Station, transfer by road to Puri (approx. 90 minutes). Puri is famous for the Jagannath Temple, the annual Ratha Yatra chariot festival and its long sandy beach \u2013 one of the four sacred Char Dham Hindu pilgrimage sites in India.",
        highlights: [
          { text: "Shree Jagannath Temple: a majestic 12th-century shrine built in the Kalinga architectural style, dedicated to Lord Jagannath, Lord Balabhadra and Goddess Subhadra. The main deities are carved from neem wood and ceremonially replaced every 12 years in the Nabakalebara ritual.", img: JAGANNATH_TEMPLE },
          "Visit the local market and spend the evening on the beach. Overnight stay in Puri.",
          { text: "Later, drive to Chilika Lake \u2013 Asia's largest brackish water lagoon, a major winter home for migratory birds and a safe habitat for rare Irrawaddy dolphins, with over 225 species of fish.", img: CHILIKA_LAKE },
          "Overnight stay at Chilika Lake.",
        ],
      },
      {
        day: 2,
        title: "Chilika Lake",
        body: "A day exploring the lagoon's islands and wetlands.",
        highlights: [
          { text: "Satapada: the famous hub for spotting playful Irrawaddy dolphins, with boat rides to the sea mouth where the lagoon meets the Bay of Bengal.", img: [SATAPADA_1, SATAPADA_2] },
          "Mangalajodi: a quiet wetland paradise packed with thousands of colourful migratory and resident birds, ideal for eco-boat tours.",
          "Nalabana Bird Sanctuary: a lush island refuge hosting flamingos, pelicans and rare sandpipers during winter.",
          { text: "Rajhans Island, Honeymoon Island (Barkuda), Beacon Island and Breakfast Island: scenic sandbars, eco-cottages and historic rocky outcrops scattered around the lagoon.", img: CHILIKA_ISLANDS },
          "Overnight stay at Chilika Lake.",
        ],
      },
      {
        day: 3,
        title: "Chilika Lake \u2192 Bhubaneshwar",
        body: "Travel to Bhubaneshwar, known as the Temple City of India, renowned for its ancient Kalingan architecture, magnificent holy shrines and rich heritage.",
        highlights: [
          "Lingaraj Temple: an 11th-century architectural masterpiece dedicated to Lord Shiva, with a massive 55-metre-high central tower.",
          { text: "Mukteshwar Temple: celebrated as the \u201cgem of Odisha architecture,\u201d famous for its iconic arched stone gateway and delicate carvings.", img: MUKTESHWAR_TEMPLE },
          { text: "Udayagiri and Khandagiri Caves: partial natural and artificial rock-cut caves from the 1st century BCE that served as living quarters for Jain monks.", img: UDAYAGIRI_KHANDAGIRI_CAVES },
          "Dhauli Shanti Stupa: a peaceful peace pagoda built on the historic hill where the Kalinga War was fought.",
          "Evening exploring the local market, famous for handlooms and crafts \u2013 traditional Odia ikat weaving, stone craft and Pattachitra. Overnight stay in Bhubaneshwar.",
        ],
      },
      {
        day: 4,
        title: "Bhubaneshwar \u2192 Bhitarkarnika National Park",
        body: "An early departure for Bhitarkarnika, approximately 170 km / 4 to 5 hours' drive from Bhubaneshwar. Bhitarkanika is famous for being India's second-largest mangrove ecosystem, a massive population of giant saltwater crocodiles, and its diverse bird sanctuary.",
        highlights: [
          { text: "Dangmal Sanctuary: features a crocodile breeding centre, wild monitor lizards and spot-billed pelicans.", img: DANGMAL_SANCTUARY },
          "Gahirmatha Beach: a famous nesting site for mass numbers of Olive Ridley sea turtles.",
          { text: "Saltwater Crocodiles: home to a huge number of large estuarine crocodiles, including giant reptiles over 20 feet long and rare white crocodiles.", img: BHITARKARNIKA_CROCODILE },
          "Habalikhati & Ekakula: secluded coastal sand beaches with undisturbed natural beauty and forest rest houses.",
          "Overnight stay in Bhitarkarnika.",
        ],
      },
      {
        day: 5,
        title: "Bhitarkarnika National Park",
        body: "A full day dedicated to the wilder side of the park \u2013 Bird Island and mangrove boating.",
        highlights: [
          { text: "Bird Island (Bagagahan Heronry): a globally renowned avian nesting site hosting over 215 species of birds, including Asian Openbill Storks, Black Ibises, Egrets, Cormorants, Darters and Purple Herons.", img: BIRD_ISLAND },
          "Kingfisher Paradise: the surrounding mangrove ecosystem is home to eight distinct species of kingfishers, including the rare Brown-winged and Black-capped Kingfishers.",
          { text: "The boating experience features winding mangrove creeks, giant saltwater crocodiles basking on mudflats and rich birdwatching \u2013 choose between standard motorboat safaris or ultra-luxury multi-day catamarans.", img: [MANGROVE_BOATING_1, MANGROVE_BOATING_2] },
          "Overnight stay in Bhitarkarnika.",
        ],
      },
      {
        day: 6,
        title: "Departure",
        body: "After a memorable wildlife experience, travel back to Bhubaneshwar to board your flight / train for the homeward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "odissa-wildlife-with-temples",
    title: "Odissa Wildlife Holiday With Temples Visit",
    region: "Puri \u2022 Konark \u2022 Chilika Lake \u2022 Bhitarkarnika",
    duration: "6N / 7D",
    tagline: "Sun temple, sacred lagoon and mangrove wilderness in one efficient loop.",
    images: [
      shot(KONARK_SUN_TEMPLE, "Konark Sun Temple"),
      shot(JAGANNATH_TEMPLE, "Shree Jagannath Temple, Puri"),
      shot(CHILIKA_LAKE, "Chilika Lake"),
      shot(BIRD_ISLAND, "Bird Island, Bhitarkanika"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Bhubaneshwar \u2192 Puri",
        body: "On arrival at Bhubaneshwar Airport / Rail Station, transfer by road to Puri (approx. 90 minutes). Puri is famous for the Jagannath Temple, the annual Ratha Yatra chariot festival and its long sandy beach \u2013 one of the four sacred Char Dham Hindu pilgrimage sites in India.",
        highlights: [
          { text: "Shree Jagannath Temple: a majestic 12th-century shrine built in the Kalinga architectural style, dedicated to Lord Jagannath, Lord Balabhadra and Goddess Subhadra. The main deities are carved from neem wood and ceremonially replaced every 12 years in the Nabakalebara ritual.", img: JAGANNATH_TEMPLE },
          "Visit the local market and spend the evening on the beach. Overnight stay in Puri.",
        ],
      },
      {
        day: 2,
        title: "Puri \u2013 Konark Sun Temple \u2013 Chilika Lake",
        body: "Return to Shree Jagannath Temple for blessings before visiting the Konark Sun Temple, about an hour's drive from Puri.",
        highlights: [
          { text: "Konark Sun Temple: a 13th-century UNESCO World Heritage Site built by King Narasimhadeva I as a colossal stone chariot for the sun god Surya, drawn by seven horses and fitted with 24 elaborately carved stone wheels that double as sundials. Historically nicknamed the \u201cBlack Pagoda\u201d by European sailors, who used its dark stone structure as a navigational landmark.", img: KONARK_SUN_TEMPLE },
          { text: "Drive on to Chilika Lake \u2013 Asia's largest brackish water lagoon, a major winter home for migratory birds and a safe habitat for rare Irrawaddy dolphins, with over 225 species of fish.", img: CHILIKA_LAKE },
          "Overnight stay at Chilika Lake.",
        ],
      },
      {
        day: 3,
        title: "Chilika Lake",
        body: "A day exploring the lagoon's islands and wetlands.",
        highlights: [
          { text: "Satapada: the famous hub for spotting playful Irrawaddy dolphins, with boat rides to the sea mouth where the lagoon meets the Bay of Bengal.", img: [SATAPADA_1, SATAPADA_2] },
          "Mangalajodi: a quiet wetland paradise packed with thousands of colourful migratory and resident birds, ideal for eco-boat tours.",
          "Nalabana Bird Sanctuary: a lush island refuge hosting flamingos, pelicans and rare sandpipers during winter.",
          { text: "Rajhans Island, Honeymoon Island (Barkuda), Beacon Island and Breakfast Island: scenic sandbars, eco-cottages and historic rocky outcrops scattered around the lagoon.", img: CHILIKA_ISLANDS },
          "Overnight stay at Chilika Lake.",
        ],
      },
      {
        day: 4,
        title: "Chilika Lake \u2192 Cuttack \u2192 Bhubaneshwar",
        body: "Travel to Cuttack, known as the \u201cSilver City\u201d and \u201cMillennium City\u201d for its intricate silver filigree work (tarakasi), the grand annual Bali Yatra fair, and vibrant Durga Puja celebrations.",
        highlights: [
          "Barabati Fort: an ancient 14th-century fort ruin built by the Ganga dynasty next to the Mahanadi River.",
          "Netaji Birth Place Museum: the ancestral home and museum of freedom fighter Netaji Subhas Chandra Bose in Oriya Bazar.",
          "Cuttack Chandi Temple: a major revered shrine dedicated to the presiding deity of the city, Goddess Chandi.",
          "Nandankanan Zoological Park: diverse wildlife including white and melanistic tigers, lions and various reptiles, with spacious enclosures and safaris.",
          { text: "Continue to Bhubaneshwar, the Temple City of India, and visit Mukteshwar Temple and the Udayagiri and Khandagiri Caves.", img: [MUKTESHWAR_TEMPLE, UDAYAGIRI_KHANDAGIRI_CAVES] },
          "Also see Lingaraj Temple and the Dhauli Shanti Stupa. Evening exploring the local market for handlooms and crafts. Overnight stay in Bhubaneshwar.",
        ],
      },
      {
        day: 5,
        title: "Bhubaneshwar \u2192 Bhitarkarnika National Park",
        body: "An early departure for Bhitarkarnika, approximately 170 km / 4 to 5 hours' drive from Bhubaneshwar. Bhitarkanika is famous for being India's second-largest mangrove ecosystem, a massive population of giant saltwater crocodiles, and its diverse bird sanctuary.",
        highlights: [
          { text: "Dangmal Sanctuary: features a crocodile breeding centre, wild monitor lizards and spot-billed pelicans.", img: DANGMAL_SANCTUARY },
          "Gahirmatha Beach: a famous nesting site for mass numbers of Olive Ridley sea turtles.",
          { text: "Saltwater Crocodiles: home to a huge number of large estuarine crocodiles, including giant reptiles over 20 feet long and rare white crocodiles.", img: BHITARKARNIKA_CROCODILE },
          "Habalikhati & Ekakula: secluded coastal sand beaches with undisturbed natural beauty and forest rest houses.",
          "Overnight stay in Bhitarkarnika.",
        ],
      },
      {
        day: 6,
        title: "Bhitarkarnika National Park",
        body: "A full day dedicated to the wilder side of the park \u2013 Bird Island and mangrove boating.",
        highlights: [
          { text: "Bird Island (Bagagahan Heronry): a globally renowned avian nesting site hosting over 215 species of birds, including Asian Openbill Storks, Black Ibises, Egrets, Cormorants, Darters and Purple Herons.", img: BIRD_ISLAND },
          "Kingfisher Paradise: the surrounding mangrove ecosystem is home to eight distinct species of kingfishers, including the rare Brown-winged and Black-capped Kingfishers.",
          { text: "The boating experience features winding mangrove creeks, giant saltwater crocodiles basking on mudflats and rich birdwatching \u2013 choose between standard motorboat safaris or ultra-luxury multi-day catamarans.", img: [MANGROVE_BOATING_1, MANGROVE_BOATING_2] },
          "Overnight stay in Bhitarkarnika.",
        ],
      },
      {
        day: 7,
        title: "Departure",
        body: "After a memorable wildlife experience, travel back to Bhubaneshwar to board your flight / train for the homeward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "puri-cuttack-bhubaneshwar",
    title: "Puri - Cuttack - Bhubaneshwar Holiday",
    region: "Puri \u2022 Cuttack \u2022 Bhubaneshwar",
    duration: "4N / 5D",
    tagline: "The classic temple circuit \u2013 Jagannath, Konark and the Temple City.",
    images: [
      shot(JAGANNATH_TEMPLE, "Shree Jagannath Temple, Puri"),
      shot(KONARK_SUN_TEMPLE, "Konark Sun Temple"),
      shot(MUKTESHWAR_TEMPLE, "Mukteshwar Temple, Bhubaneshwar"),
      shot(UDAYAGIRI_KHANDAGIRI_CAVES, "Udayagiri and Khandagiri Caves"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Bhubaneshwar \u2192 Puri",
        body: "On arrival at Bhubaneshwar Airport / Rail Station, transfer by road to Puri (approx. 90 minutes). Puri is famous for the Jagannath Temple, the annual Ratha Yatra chariot festival and its long sandy beach \u2013 one of the four sacred Char Dham Hindu pilgrimage sites in India.",
        highlights: [
          { text: "Shree Jagannath Temple: a majestic 12th-century shrine built in the Kalinga architectural style, dedicated to Lord Jagannath, Lord Balabhadra and Goddess Subhadra. The main deities are carved from neem wood and ceremonially replaced every 12 years in the Nabakalebara ritual.", img: JAGANNATH_TEMPLE },
          "Visit the local market and spend the evening on the beach. Overnight stay in Puri.",
        ],
      },
      {
        day: 2,
        title: "Puri",
        body: "Return to Shree Jagannath Temple for blessings before visiting the Konark Sun Temple, about an hour's drive from Puri.",
        highlights: [
          { text: "Konark Sun Temple: a 13th-century UNESCO World Heritage Site built by King Narasimhadeva I as a colossal stone chariot for the sun god Surya, drawn by seven horses and fitted with 24 elaborately carved stone wheels that double as sundials. Historically nicknamed the \u201cBlack Pagoda\u201d by European sailors, who used its dark stone structure as a navigational landmark.", img: KONARK_SUN_TEMPLE },
          "Back to Puri for overnight stay.",
        ],
      },
      {
        day: 3,
        title: "Puri \u2192 Cuttack \u2192 Bhubaneshwar",
        body: "Travel to Cuttack, known as the \u201cSilver City\u201d and \u201cMillennium City\u201d for its intricate silver filigree work (tarakasi), the grand annual Bali Yatra fair, and vibrant Durga Puja celebrations.",
        highlights: [
          "Barabati Fort: an ancient 14th-century fort ruin built by the Ganga dynasty next to the Mahanadi River.",
          "Netaji Birth Place Museum: the ancestral home and museum of freedom fighter Netaji Subhas Chandra Bose in Oriya Bazar.",
          "Cuttack Chandi Temple: a major revered shrine dedicated to the presiding deity of the city, Goddess Chandi.",
          "Nandankanan Zoological Park: diverse wildlife including white and melanistic tigers, lions and various reptiles, with spacious enclosures and safaris.",
          "Back to Bhubaneshwar for overnight stay.",
        ],
      },
      {
        day: 4,
        title: "Bhubaneshwar",
        body: "Bhubaneswar is most famous as the Temple City of India, renowned for its ancient Kalingan architecture, magnificent holy shrines and rich heritage.",
        highlights: [
          "Lingaraj Temple: an 11th-century architectural masterpiece dedicated to Lord Shiva, with a massive 55-metre-high central tower.",
          { text: "Mukteshwar Temple: celebrated as the \u201cgem of Odisha architecture,\u201d famous for its iconic arched stone gateway and delicate carvings.", img: MUKTESHWAR_TEMPLE },
          { text: "Udayagiri and Khandagiri Caves: partial natural and artificial rock-cut caves from the 1st century BCE that served as living quarters for Jain monks.", img: UDAYAGIRI_KHANDAGIRI_CAVES },
          "Dhauli Shanti Stupa: a peaceful peace pagoda built on the historic hill where the Kalinga War was fought.",
          "Evening exploring the local market, famous for handlooms and crafts \u2013 traditional Odia ikat weaving, stone craft and Pattachitra. Overnight stay in Bhubaneshwar.",
        ],
      },
      {
        day: 5,
        title: "Departure",
        body: "Transfer to Bhubaneshwar Airport / Rail Station for your onward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "odissa-wildlife-holiday",
    title: "Odissa Wildlife Holiday",
    region: "Puri \u2022 Konark \u2022 Chilika Lake \u2022 Bhubaneshwar",
    duration: "7N / 8D",
    tagline: "The unhurried version \u2013 more time by the lagoon and in the mangroves.",
    images: [
      shot(CHILIKA_LAKE, "Chilika Lake"),
      shot(KONARK_SUN_TEMPLE, "Konark Sun Temple"),
      shot(SATAPADA_1, "Satapada, Chilika Lake"),
      shot(BIRD_ISLAND, "Bird Island, Bhitarkanika"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Bhubaneshwar \u2192 Puri",
        body: "On arrival at Bhubaneshwar Airport / Rail Station, transfer by road to Puri (approx. 90 minutes). Puri is famous for the Jagannath Temple, the annual Ratha Yatra chariot festival and its long sandy beach \u2013 one of the four sacred Char Dham Hindu pilgrimage sites in India.",
        highlights: [
          { text: "Shree Jagannath Temple: a majestic 12th-century shrine built in the Kalinga architectural style, dedicated to Lord Jagannath, Lord Balabhadra and Goddess Subhadra. The main deities are carved from neem wood and ceremonially replaced every 12 years in the Nabakalebara ritual.", img: JAGANNATH_TEMPLE },
          "Visit the local market and spend the evening on the beach. Overnight stay in Puri.",
        ],
      },
      {
        day: 2,
        title: "Puri \u2013 Konark Sun Temple \u2013 Puri",
        body: "Return to Shree Jagannath Temple for blessings before visiting the Konark Sun Temple, about an hour's drive from Puri.",
        highlights: [
          { text: "Konark Sun Temple: a 13th-century UNESCO World Heritage Site built by King Narasimhadeva I as a colossal stone chariot for the sun god Surya, drawn by seven horses and fitted with 24 elaborately carved stone wheels that double as sundials. Historically nicknamed the \u201cBlack Pagoda\u201d by European sailors.", img: KONARK_SUN_TEMPLE },
          "Back to Puri for overnight stay.",
        ],
      },
      {
        day: 3,
        title: "Puri \u2192 Chilika Lake",
        body: "Travel to explore the beauty of Chilika Lake \u2013 Asia's largest brackish water lagoon, a major winter home for migratory birds and a safe habitat for rare Irrawaddy dolphins, with over 225 species of fish.",
        highlights: [
          { text: "Chilika Lake's changing waters and bird life, serving as the largest wintering ground for migratory waterfowl on the Indian subcontinent, with birds arriving from as far as Siberia.", img: CHILIKA_LAKE },
          "Overnight stay at Chilika Lake.",
        ],
      },
      {
        day: 4,
        title: "Chilika Lake",
        body: "A day exploring the lagoon's islands and wetlands.",
        highlights: [
          { text: "Satapada: the famous hub for spotting playful Irrawaddy dolphins, with boat rides to the sea mouth where the lagoon meets the Bay of Bengal.", img: [SATAPADA_1, SATAPADA_2] },
          "Mangalajodi: a quiet wetland paradise packed with thousands of colourful migratory and resident birds, ideal for eco-boat tours.",
          "Nalabana Bird Sanctuary: a lush island refuge hosting flamingos, pelicans and rare sandpipers during winter.",
          { text: "Rajhans Island, Honeymoon Island (Barkuda), Beacon Island and Breakfast Island: scenic sandbars, eco-cottages and historic rocky outcrops scattered around the lagoon.", img: CHILIKA_ISLANDS },
          "Overnight stay at Chilika Lake.",
        ],
      },
      {
        day: 5,
        title: "Chilika Lake \u2192 Cuttack \u2192 Bhubaneshwar",
        body: "Travel to Cuttack, known as the \u201cSilver City\u201d and \u201cMillennium City\u201d for its intricate silver filigree work (tarakasi), the grand annual Bali Yatra fair, and vibrant Durga Puja celebrations.",
        highlights: [
          "Barabati Fort, Netaji Birth Place Museum, Cuttack Chandi Temple and Nandankanan Zoological Park.",
          { text: "Continue to Bhubaneshwar, the Temple City of India, and visit Mukteshwar Temple and the Udayagiri and Khandagiri Caves.", img: [MUKTESHWAR_TEMPLE, UDAYAGIRI_KHANDAGIRI_CAVES] },
          "Also see Lingaraj Temple and the Dhauli Shanti Stupa. Overnight stay in Bhubaneshwar.",
        ],
      },
      {
        day: 6,
        title: "Bhubaneshwar \u2192 Bhitarkarnika National Park",
        body: "An early departure for Bhitarkarnika, approximately 170 km / 4 to 5 hours' drive from Bhubaneshwar. Bhitarkanika is famous for being India's second-largest mangrove ecosystem and a massive population of giant saltwater crocodiles.",
        highlights: [
          { text: "Dangmal Sanctuary: features a crocodile breeding centre, wild monitor lizards and spot-billed pelicans.", img: DANGMAL_SANCTUARY },
          "Gahirmatha Beach: a famous nesting site for mass numbers of Olive Ridley sea turtles.",
          { text: "Saltwater Crocodiles: home to a huge number of large estuarine crocodiles, including giant reptiles over 20 feet long and rare white crocodiles.", img: BHITARKARNIKA_CROCODILE },
          "Overnight stay in Bhitarkarnika.",
        ],
      },
      {
        day: 7,
        title: "Bhitarkarnika National Park",
        body: "A full day dedicated to the wilder side of the park \u2013 Bird Island and mangrove exploration.",
        highlights: [
          { text: "Bird Island (Bagagahan Heronry): a globally renowned avian nesting site hosting over 215 species of birds, including Asian Openbill Storks, Black Ibises, Egrets, Cormorants, Darters and Purple Herons.", img: BIRD_ISLAND },
          "Kingfisher Paradise: the surrounding mangrove ecosystem is home to eight distinct species of kingfishers, including the rare Brown-winged and Black-capped Kingfishers.",
          "Overnight stay in Bhitarkarnika.",
        ],
      },
      {
        day: 8,
        title: "Departure",
        body: "After a memorable wildlife experience, travel back to Bhubaneshwar to board your flight / train for the homeward journey. Tour ends.",
        highlights: [],
      },
    ],
  },
];
