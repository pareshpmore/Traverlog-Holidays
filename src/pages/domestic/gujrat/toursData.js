import {
  DIU_FORT,
  INS_KHUKRI_MEMORIAL_1,
  INS_KHUKRI_MEMORIAL_2,
  INS_KHUKRI_MEMORIAL_3,
  SOMNATH_TEMPLE,
  MAHABAT_MAQBARA_PALACE,
  GIRNAR_HILL_STEPS,
  GIRNAR_JAIN_TEMPLES,
  GIRNAR_ROPEWAY,
  GIR_NATIONAL_PARK_SAFARI,
  ST_PAULS_CHURCH_DIU,
  ROAD_TO_HEAVEN,
  VANDE_MATARAM_MEMORIAL,
  SWAMI_NARAYAN_TEMPLE,
  WHITE_RANN_1,
  WHITE_RANN_2,
  AINA_MAHAL_1,
  MANDVI_BEACH,
  AINA_MAHAL_2,
} from "./gujaratImages";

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
    id: "diu-holiday",
    title: "Diu Holiday",
    region: "Diu",
    duration: "2N / 3D",
    tagline: "Portuguese forts, quiet beaches and a naval memorial by the sea.",
    images: [
      shot(DIU_FORT, "Diu Fort"),
      shot(ST_PAULS_CHURCH_DIU, "St. Paul's Church, Diu"),
      shot(INS_KHUKRI_MEMORIAL_1, "INS Khukri Memorial"),
      shot(SOMNATH_TEMPLE, "Somnath Temple"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival at Diu",
        body: "On arrival at Diu Airport, transfer by road to your hotel. Later, start exploring the beautiful places of Diu.",
        highlights: [
          { text: "Diu Fort: built in 1535 and expanded through 1546, this massive Portuguese fortification on the coast of Diu was erected after a treaty between Sultan Bahadur Shah of Gujarat and the Portuguese to fend off the Mughal Empire.", img: DIU_FORT },
          "Naida Caves: located on the periphery of Diu Fort, with a big network of tunnels and square hewn steps.",
          "Gangeshwar Mahadev Temple: features five sacred Shiva lingas carved into rocks on the Arabian Sea shore, said to have been established by the five Pandava brothers during their exile.",
          { text: "St. Paul's Church (Church of Immaculate Conception): a 400-year-old architectural marvel with intricate wood carvings and distinct baroque style, representative of the town's Portuguese heritage.", img: ST_PAULS_CHURCH_DIU },
          "Nagoa Beach: a famous horseshoe-shaped stretch of white sand 8 km from Diu town, known for gentle waves and unique Hoka trees \u2013 a top hub for swimming and water sports.",
          "Overnight stay in Diu.",
        ],
      },
      {
        day: 2,
        title: "Diu Sightseeing",
        body: "Explore more of Diu's naval history and coastline.",
        highlights: [
          { text: "INS Khukri Memorial: the Indian Naval Ship Khukri was a frigate that fell prey to three torpedoes fired by a Pakistani submarine during the 1971 Indo-Pak War, sinking 40 nautical miles off Diu's coast with 18 officers and 176 sailors aboard. Captain Mahendra Nath Mulla, awarded the Mahavir Chakra (Posthumous), chose to go down with the warship.", img: [INS_KHUKRI_MEMORIAL_1, INS_KHUKRI_MEMORIAL_2] },
          { text: "Pani Kotha: a sea fort offering a unique historical experience with Portuguese architecture and island jail remains, plus scenic views and boat service.", img: INS_KHUKRI_MEMORIAL_3 },
          "Ghoghla Beach: a relaxed strip of sand known for gentle waves and nearby restaurants.",
          "Chakratirth Beach: a compact, calm sandy beach with a small Shiva temple and picturesque sunset views.",
          "Overnight stay in Diu.",
        ],
      },
      {
        day: 3,
        title: "Departure",
        body: "Transfer to Diu Airport to board your flight for the homeward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "junagadh-girnar-gir-somnath",
    title: "Junagadh - Girnar Hills - Gir National Park With Somnath Temple",
    region: "Junagadh \u2022 Girnar Hills \u2022 Gir National Park \u2022 Somnath",
    duration: "5N / 6D",
    tagline: "10,000 sacred steps, Asiatic lions and the first jyotirlinga shrine.",
    images: [
      shot(GIRNAR_HILL_STEPS, "Girnar Hills"),
      shot(GIR_NATIONAL_PARK_SAFARI, "Gir National Park"),
      shot(SOMNATH_TEMPLE, "Somnath Temple"),
      shot(MAHABAT_MAQBARA_PALACE, "Mahabat Maqbara Palace, Junagadh"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Rajkot \u2192 Junagadh",
        body: "On arrival at Rajkot Airport / Rail Station, transfer by road to Junagadh, approximately 102 km / 2 hours away. Junagadh is a historic city in Gujarat famous for the ancient Uparkot Fort, the sacred Girnar hills, and its close proximity to Gir National Park, the sole wild home of the majestic Asiatic lion.",
        highlights: [
          { text: "Mahabat Maqbara Palace: a breathtaking 19th-century mausoleum known for its distinct blend of Gothic, French and Islamic architectural styles, featuring striking spiral staircases and silver doorways.", img: MAHABAT_MAQBARA_PALACE },
          "Uparkot Fort: originally established in 319 BC by the Mauryan emperor Chandragupta Maurya.",
          "Sakkarbaug Zoological Park: provides purebred Asiatic lions for Indian and international endangered-species captive breeding programs.",
          "Overnight stay in Junagadh.",
        ],
      },
      {
        day: 2,
        title: "Junagadh \u2013 Girnar Hill",
        body: "An adventure day exploring Girnar Hill \u2013 an ancient, sacred mountain range older than the Himalayas, rising to about 1,117 metres, with roughly 10,000 stone steps leading to revered Hindu and Jain temples.",
        highlights: [
          { text: "The Climb: 10,000 steps up to the Jain Temples \u2013 a cluster of 16 ancient marble temples about 3,800 steps up, most notably the majestic Neminath Temple dedicated to the 22nd Jain Tirthankara.", img: [GIRNAR_HILL_STEPS, GIRNAR_JAIN_TEMPLES] },
          "Amba Mata Temple: a popular stop lower on the ridge, frequently visited by newlyweds seeking marital bliss.",
          "Guru Dattatreya Shrine: at the highest pinnacle, marking the sacred spot where Lord Dattatreya is believed to have meditated.",
          "Ashoka's Rock Edicts: at the foothills, featuring 14 edicts of Emperor Ashoka carved around 250 BCE.",
          { text: "Girnar Ropeway: an aerial ropeway system providing an alternative to climbing, for visitors who prefer not to walk the steps.", img: GIRNAR_ROPEWAY },
          "Damodar Kund: a sacred lake at the foothills of Girnar. Later, explore the local market. Overnight stay in Junagadh.",
        ],
      },
      {
        day: 3,
        title: "Junagadh \u2192 Gir National Park",
        body: "Depart for Gir National Park, approximately 106 km / 2 hours from Junagadh. Gir Forest National Park is a wildlife sanctuary established to protect Asiatic lions, along with leopards and antelopes, holding a rich diversity of over 600 species of wild flora and fauna including 41 mammal species, 47 reptile species and over 300 bird species.",
        highlights: [
          { text: "Explore the national park by jeep safari, in the forest ecosystem credited with saving the Asiatic lion from extinction in the early 19th century.", img: GIR_NATIONAL_PARK_SAFARI },
          "Overnight stay in Gir National Park.",
        ],
      },
      {
        day: 4,
        title: "Gir National Park",
        body: "A whole day at your own pace exploring Gir National Park \u2013 the forest area typically needs a minimum of two days to explore properly.",
        highlights: ["Overnight stay in Gir National Park."],
      },
      {
        day: 5,
        title: "Gir National Park \u2192 Somnath Temple",
        body: "Depart for the Somnath Temple, just around an hour's drive from Gir National Park. Located in Prabhas Patan near Veraval on Saurashtra's western coast, Somnath is believed to be the first among the twelve jyotirlinga shrines of Shiva.",
        highlights: [
          { text: "Somnath Temple: an important pilgrimage site. Nearby, visit sacred spots like Triveni Sangam, Bhalka Tirth and Panch Pandav Gufa, plus Somnath Beach, Chorwad Beach, the Prabhas Patan Museum, and temples including Gita Mandir, Surya Mandir and Laxminarayan Temple.", img: SOMNATH_TEMPLE },
          "Bhalka Tirth: the sacred spot marked by a peepal tree where Lord Krishna was hit by an arrow.",
          "Triveni Sangam: the holy meeting point of the Hiran, Kapila and Saraswati rivers.",
          "Dehotsarg Tirth: the site of Lord Krishna's departure to Neejdham.",
          "Gita Mandir: a temple featuring 18 pillars inscribed with the teachings of the Bhagavad Gita.",
          "Somnath Beach: a calm coastal area for walks and sunset views.",
          "Overnight stay in Somnath.",
        ],
      },
      {
        day: 6,
        title: "Departure",
        body: "Travel back to Rajkot Airport / Rail Station, around 170 km / 4 hours' drive from Gir National Park. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "somnath-diu-holiday",
    title: "Somnath Temple Visit with Diu Holiday",
    region: "Somnath \u2022 Diu",
    duration: "3N / 4D",
    tagline: "The first jyotirlinga shrine, then Portuguese forts by the sea.",
    images: [
      shot(SOMNATH_TEMPLE, "Somnath Temple"),
      shot(DIU_FORT, "Diu Fort"),
      shot(ST_PAULS_CHURCH_DIU, "St. Paul's Church, Diu"),
      shot(INS_KHUKRI_MEMORIAL_1, "INS Khukri Memorial"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival at Diu \u2192 Somnath Temple",
        body: "On arrival at Diu Airport, travel to visit the Somnath Temple, around 84 km / 2 hours from Diu city. Located in Prabhas Patan near Veraval on Saurashtra's western coast, Somnath is believed to be the first among the twelve jyotirlinga shrines of Shiva.",
        highlights: [
          { text: "Somnath Temple: an important pilgrimage site. Nearby, visit sacred spots like Triveni Sangam, Bhalka Tirth and Panch Pandav Gufa, plus Somnath Beach, Chorwad Beach, the Prabhas Patan Museum, and temples including Gita Mandir, Surya Mandir and Laxminarayan Temple.", img: SOMNATH_TEMPLE },
          "Bhalka Tirth: the sacred spot marked by a peepal tree where Lord Krishna was hit by an arrow.",
          "Triveni Sangam: the holy meeting point of the Hiran, Kapila and Saraswati rivers.",
          "Dehotsarg Tirth: the site of Lord Krishna's departure to Neejdham.",
          "Gita Mandir: a temple featuring 18 pillars inscribed with the teachings of the Bhagavad Gita.",
          "Somnath Beach: a calm coastal area for walks and sunset views.",
          "Overnight stay in Somnath.",
        ],
      },
      {
        day: 2,
        title: "Somnath Temple \u2192 Diu",
        body: "Travel to Diu and start exploring its beautiful places.",
        highlights: [
          { text: "Diu Fort: built in 1535 and expanded through 1546, this massive Portuguese fortification was erected after a treaty between Sultan Bahadur Shah of Gujarat and the Portuguese to fend off the Mughal Empire.", img: DIU_FORT },
          "Naida Caves: located on the periphery of Diu Fort, with a big network of tunnels and square hewn steps.",
          "Gangeshwar Mahadev Temple: features five sacred Shiva lingas carved into rocks on the Arabian Sea shore, said to have been established by the five Pandava brothers during their exile.",
          { text: "St. Paul's Church (Church of Immaculate Conception): a 400-year-old architectural marvel with intricate wood carvings and distinct baroque style, representative of the town's Portuguese heritage.", img: ST_PAULS_CHURCH_DIU },
          "Nagoa Beach: a famous horseshoe-shaped stretch of white sand known for gentle waves and unique Hoka trees.",
          "Overnight stay in Diu.",
        ],
      },
      {
        day: 3,
        title: "Diu Sightseeing",
        body: "Explore more of Diu's naval history and coastline.",
        highlights: [
          { text: "INS Khukri Memorial: the Indian Naval Ship Khukri was a frigate that fell prey to three torpedoes fired by a Pakistani submarine during the 1971 Indo-Pak War, sinking 40 nautical miles off Diu's coast with 18 officers and 176 sailors aboard. Captain Mahendra Nath Mulla, awarded the Mahavir Chakra (Posthumous), chose to go down with the warship.", img: [INS_KHUKRI_MEMORIAL_1, INS_KHUKRI_MEMORIAL_2] },
          { text: "Pani Kotha: a sea fort offering a unique historical experience with Portuguese architecture and island jail remains, plus scenic views and boat service.", img: INS_KHUKRI_MEMORIAL_3 },
          "Ghoghla Beach: a relaxed strip of sand known for gentle waves and nearby restaurants.",
          "Chakratirth Beach: a compact, calm sandy beach with a small Shiva temple and picturesque sunset views.",
          "Overnight stay in Diu.",
        ],
      },
      {
        day: 4,
        title: "Departure",
        body: "Transfer back to Diu Airport to board your flight for the homeward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "junagadh-girnar-gir",
    title: "Junagadh - Girnar Hills With Gir National Park",
    region: "Junagadh \u2022 Girnar Hills \u2022 Gir National Park",
    duration: "4N / 5D",
    tagline: "Sacred hilltop temples and a jeep safari for Asiatic lions.",
    images: [
      shot(GIRNAR_HILL_STEPS, "Girnar Hills"),
      shot(GIR_NATIONAL_PARK_SAFARI, "Gir National Park"),
      shot(MAHABAT_MAQBARA_PALACE, "Mahabat Maqbara Palace, Junagadh"),
      shot(GIRNAR_ROPEWAY, "Girnar Ropeway"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Rajkot \u2192 Junagadh",
        body: "On arrival at Rajkot Airport / Rail Station, transfer by road to Junagadh, approximately 102 km / 2 hours away. Junagadh is a historic city in Gujarat famous for the ancient Uparkot Fort, the sacred Girnar hills, and its close proximity to Gir National Park, the sole wild home of the majestic Asiatic lion.",
        highlights: [
          { text: "Mahabat Maqbara Palace: a breathtaking 19th-century mausoleum known for its distinct blend of Gothic, French and Islamic architectural styles, featuring striking spiral staircases and silver doorways.", img: MAHABAT_MAQBARA_PALACE },
          "Uparkot Fort: originally established in 319 BC by the Mauryan emperor Chandragupta Maurya.",
          "Sakkarbaug Zoological Park: provides purebred Asiatic lions for Indian and international endangered-species captive breeding programs.",
          "Overnight stay in Junagadh.",
        ],
      },
      {
        day: 2,
        title: "Junagadh \u2013 Girnar Hill",
        body: "An adventure day exploring Girnar Hill \u2013 an ancient, sacred mountain range older than the Himalayas, rising to about 1,117 metres, with roughly 10,000 stone steps leading to revered Hindu and Jain temples.",
        highlights: [
          { text: "The Climb: 10,000 steps up to the Jain Temples \u2013 a cluster of 16 ancient marble temples about 3,800 steps up, most notably the majestic Neminath Temple dedicated to the 22nd Jain Tirthankara.", img: [GIRNAR_HILL_STEPS, GIRNAR_JAIN_TEMPLES] },
          "Amba Mata Temple: a popular stop lower on the ridge, frequently visited by newlyweds seeking marital bliss.",
          "Guru Dattatreya Shrine: at the highest pinnacle, marking the sacred spot where Lord Dattatreya is believed to have meditated.",
          "Ashoka's Rock Edicts: at the foothills, featuring 14 edicts of Emperor Ashoka carved around 250 BCE.",
          { text: "Girnar Ropeway: an aerial ropeway system providing an alternative to climbing, for visitors who prefer not to walk the steps.", img: GIRNAR_ROPEWAY },
          "Damodar Kund: a sacred lake at the foothills of Girnar. Later, explore the local market. Overnight stay in Junagadh.",
        ],
      },
      {
        day: 3,
        title: "Junagadh \u2192 Gir National Park",
        body: "Depart for Gir National Park, approximately 106 km / 2 hours from Junagadh. Gir Forest National Park is a wildlife sanctuary established to protect Asiatic lions, along with leopards and antelopes, holding a rich diversity of over 600 species of wild flora and fauna including 41 mammal species, 47 reptile species and over 300 bird species.",
        highlights: [
          { text: "Explore the national park by jeep safari, in the forest ecosystem credited with saving the Asiatic lion from extinction in the early 19th century.", img: GIR_NATIONAL_PARK_SAFARI },
          "Overnight stay in Gir National Park.",
        ],
      },
      {
        day: 4,
        title: "Gir National Park",
        body: "A whole day at your own pace exploring Gir National Park \u2013 the forest area typically needs a minimum of two days to explore properly.",
        highlights: ["Overnight stay in Gir National Park."],
      },
      {
        day: 5,
        title: "Departure",
        body: "Travel back to Rajkot Airport / Rail Station, around 170 km / 4 hours' drive from Gir National Park. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "kutch-with-mandvi-beach",
    title: "Kutch With Mandvi Beach Holiday",
    region: "Bhuj \u2022 Kutch \u2022 Mandvi Beach",
    duration: "3N / 4D",
    tagline: "The world's largest salt desert, mirrored palaces and a golden-sand beach.",
    images: [
      shot(WHITE_RANN_1, "White Rann of Kutch"),
      shot(AINA_MAHAL_1, "Aina Mahal, Kutch"),
      shot(MANDVI_BEACH, "Mandvi Beach"),
      shot(ROAD_TO_HEAVEN, "Road to Heaven, Kutch"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Bhuj \u2192 Kutch",
        body: "On arrival at Bhuj Airport / Rail Station, transfer by road to Kutch, approximately 73 km / 1 to 2 hours. Kutch is famous for the Great Rann of Kutch, the world's largest salt desert, along with the vibrant Rann Utsav cultural festival, ancient Harappan ruins at Dholavira, intricate folk handicrafts and unique wildlife like the Asiatic wild ass. On arrival, freshen up at your hotel / desert camp, then explore the local beauty.",
        highlights: [
          { text: "White Rann of Kutch: vast, shining white salt flats that look magical during moonlit nights and sunset.", img: [WHITE_RANN_1, WHITE_RANN_2] },
          "Kalo Dungar (Black Hill): the highest point in Kutch, offering panoramic views of the desert and the border area.",
          "Overnight stay in Kutch.",
        ],
      },
      {
        day: 2,
        title: "Kutch Sightseeing",
        body: "A day exploring more of Kutch's palaces and memorials.",
        highlights: [
          { text: "Aina Mahal: the famous 18th-century \u201cPalace of Mirrors,\u201d adorned with Venetian glass and unique tiles.", img: [AINA_MAHAL_1, AINA_MAHAL_2] },
          "Prag Mahal: a grand 19th-century palace featuring dramatic Italian Gothic architecture and a high clock tower.",
          "Smritivan Earthquake Memorial: a moving museum and memorial spread across a rugged hill slope, honouring the victims of the 2001 earthquake.",
          "Overnight stay in Kutch.",
        ],
      },
      {
        day: 3,
        title: "Kutch \u2013 Mandvi Beach \u2013 Kutch",
        body: "Mandvi Beach is a scenic coastal destination about 60 km southwest of Bhuj, featuring wide golden-brown sands, calm shallow waters and famous shoreline windmills \u2013 popular for relaxation, sunset views and local street food.",
        highlights: [
          { text: "Mandvi Beach: golden sands, gentle waters and windmills along the shore \u2013 a favourite for sunset and local street food.", img: MANDVI_BEACH },
          { text: "Road to Heaven: a stunning, straight-as-an-arrow 30-km highway cutting directly through the marshlands and white salt flats of the Great Rann of Kutch, connecting Khavda to the ancient UNESCO site of Dholavira on Khadir Bet island.", img: ROAD_TO_HEAVEN },
        ],
      },
      {
        day: 4,
        title: "Departure",
        body: "After collecting sweet memories of this stunning holiday, travel back to Bhuj to board your flight / train for the homeward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "kutch-with-bhuj-holiday",
    title: "Kutch With Bhuj Holiday",
    region: "Ahmedabad \u2022 Bhuj \u2022 Kutch \u2022 Mandvi Beach",
    duration: "4N / 5D",
    tagline: "Bhuj's memorials and temples, then the salt desert and the coast.",
    images: [
      shot(VANDE_MATARAM_MEMORIAL, "Vande Mataram Memorial, Bhuj"),
      shot(WHITE_RANN_1, "White Rann of Kutch"),
      shot(AINA_MAHAL_1, "Aina Mahal, Kutch"),
      shot(MANDVI_BEACH, "Mandvi Beach"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Ahmedabad \u2192 Bhuj",
        body: "On arrival at Ahmedabad Airport / Rail Station, transfer to Bhuj \u2013 around a 6-hour road journey. Bhuj is a historic city in the Kutch district, the cultural heart of the region, known for its royal palaces, handicraft traditions and as the main gateway to the white salt desert of the Rann of Kutch.",
        highlights: [
          { text: "Vande Mataram Memorial: a unique museum and monument dedicated to the history of India's freedom struggle, featuring life-size dioramas depicting significant events and figures from the independence movement.", img: VANDE_MATARAM_MEMORIAL },
          { text: "Shree Swami Narayan Temple: a beautiful and historic temple dedicated to Lord Swaminarayan, known for its exquisite architecture, intricate carvings and spiritual atmosphere.", img: SWAMI_NARAYAN_TEMPLE },
          "Kutch Fossil Park: near the village of Nirona, displaying fossils dating back millions of years \u2013 marine animals, plants and even dinosaur remains, established by a local geologist.",
          "Overnight stay in Bhuj.",
        ],
      },
      {
        day: 2,
        title: "Bhuj \u2192 Rann of Kutch",
        body: "Transfer to the Rann of Kutch, approximately 73 km / 1 to 2 hours. Kutch is famous for the Great Rann of Kutch, the world's largest salt desert, along with the vibrant Rann Utsav cultural festival, ancient Harappan ruins at Dholavira, intricate folk handicrafts and unique wildlife like the Asiatic wild ass. On arrival, freshen up at your hotel / desert camp, then explore the local beauty.",
        highlights: [
          { text: "White Rann of Kutch: vast, shining white salt flats that look magical during moonlit nights and sunset.", img: [WHITE_RANN_1, WHITE_RANN_2] },
          "Kalo Dungar (Black Hill): the highest point in Kutch, offering panoramic views of the desert and the border area.",
          "Overnight stay in Kutch.",
        ],
      },
      {
        day: 3,
        title: "Rann of Kutch Sightseeing",
        body: "A day exploring more of Kutch's palaces and memorials.",
        highlights: [
          { text: "Aina Mahal: the famous 18th-century \u201cPalace of Mirrors,\u201d adorned with Venetian glass and unique tiles.", img: AINA_MAHAL_1 },
          "Prag Mahal: a grand 19th-century palace featuring dramatic Italian Gothic architecture and a high clock tower.",
          "Smritivan Earthquake Memorial: a moving museum and memorial spread across a rugged hill slope, honouring the victims of the 2001 earthquake.",
          "Overnight stay in Kutch.",
        ],
      },
      {
        day: 4,
        title: "Kutch \u2013 Mandvi Beach \u2013 Kutch",
        body: "Mandvi Beach is a scenic coastal destination about 60 km southwest of Bhuj, featuring wide golden-brown sands, calm shallow waters and famous shoreline windmills \u2013 popular for relaxation, sunset views and local street food.",
        highlights: [
          { text: "Mandvi Beach: golden sands, gentle waters and windmills along the shore \u2013 a favourite for sunset and local street food.", img: MANDVI_BEACH },
          { text: "Road to Heaven: a stunning, straight-as-an-arrow 30-km highway cutting directly through the marshlands and white salt flats of the Great Rann of Kutch, connecting Khavda to the ancient UNESCO site of Dholavira on Khadir Bet island.", img: ROAD_TO_HEAVEN },
        ],
      },
      {
        day: 5,
        title: "Departure",
        body: "Early in the morning, after collecting sweet memories of this stunning holiday, travel back to Ahmedabad to board your flight / train for the homeward journey \u2013 approximately an 8-hour road journey, so plan bookings accordingly. Tour ends.",
        highlights: [],
      },
    ],
  },
];
