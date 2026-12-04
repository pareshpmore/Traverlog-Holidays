import {
  RUMTEK_MONASTERY_2,
  TOY_TRAIN,
  TASHI_VIEW_POINT,
  HANUMAN_TOK,
  TSOMGO_LAKE,
  RUMTEK_MONASTERY_1,
  TEESTA_RIVER,
  ZOOLOGICAL_PARK,
  DARJEELING_ROPEWAY,
  MIRIK_LAKE_1,
  MIRIK_LAKE_2,
  KALIMPONG_DURPIN_DARA,
  KALIMPONG_DEOLO_HILL,
  MIRIK_LAKE_3,
  PELLING_SKYWALK_1,
  PELLING_SKYWALK_2,
  YUMTHANG_VALLEY,
  ZERO_POINT,
  MT_KATAO_1,
  MT_KATAO_2,
} from "./sikkimImages";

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
    id: "magical-sikkim-holiday",
    title: "Magical Sikkim Holiday",
    region: "Gangtok \u2022 Pelling \u2022 Darjeeling",
    duration: "7N / 8D",
    tagline: "Glacial lakes, glass skywalks and the Himalayan Toy Train.",
    images: [
      shot(TSOMGO_LAKE, "Tsomgo Lake, Gangtok"),
      shot(PELLING_SKYWALK_2, "Pelling Skywalk"),
      shot(TASHI_VIEW_POINT, "Tashi View Point, Gangtok"),
      shot(DARJEELING_ROPEWAY, "Darjeeling Ropeway"),
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra \u2192 Gangtok",
        body: "Meet and greet on arrival at NJP Railway Station / IXB Airport and transfer to Gangtok (approx. 130 km / 4 hours). Gangtok is the capital of the mountainous northern Indian state of Sikkim, established as a Buddhist pilgrimage site in the 1840s before becoming the capital of an independent monarchy after British rule ended.",
        highlights: ["Overnight stay in Gangtok."],
      },
      {
        day: 2,
        title: "Gangtok Local Sightseeing",
        body: "A full-day city tour covering Tashi View Point, Ganesh Tok, Hanuman Tok, the Flower Show, and the Cottage Industry & Handicraft Centre.",
        highlights: [
          { text: "Tashi View Point: a famous scenic spot 8 km from Gangtok offering panoramic views of the Kanchenjunga snow peaks, stunning sunrises and distant monasteries.", img: [TASHI_VIEW_POINT, HANUMAN_TOK] },
          "Also visit the Institute of Tibetology, Dro-dul Chorten, Enchey Monastery and Banjakhri Falls.",
          "Overnight stay in Gangtok.",
        ],
      },
      {
        day: 3,
        title: "Gangtok \u2013 Excursion to Tsomgo Lake & Baba Mandir",
        body: "An excursion to Tsomgo Lake (12,400 ft.) and Baba Mandir (13,200 ft.), 55 km one way from Gangtok city.",
        highlights: [
          { text: "Tsomgo Lake (Changu Lake): a sacred high-altitude glacial lake famous for its changing water colours, yak rides and snowy mountain views, at 3,753 m elevation.", img: TSOMGO_LAKE },
          "Baba Mandir: located 52 km from Gangtok at 13,123 feet, dedicated to Captain Harbhajan Singh, an Indian Army soldier whose spirit is said to continue protecting soldiers on the border.",
          { text: "Rumtek Monastery (Dharma Chakra Centre): a large Tibetan Buddhist monastery 24 km from Gangtok, serving as the notable seat-in-exile of the Karmapa.", img: [RUMTEK_MONASTERY_1, RUMTEK_MONASTERY_2] },
          "Overnight stay in Gangtok.",
        ],
      },
      {
        day: 4,
        title: "Gangtok \u2192 Pelling",
        body: "Drive to Pelling, approximately 3 to 4 hours from Gangtok. Pelling is famous for its close-up views of Mount Kanchenjunga, ancient Buddhist monasteries and India's first glass skywalk, sitting at an altitude of 2,150 m in West Sikkim.",
        highlights: [
          { text: "Pelling Skywalk: India's first glass skywalk, featuring a massive 137-foot statue of Chenrezig and open valley views.", img: [PELLING_SKYWALK_1, PELLING_SKYWALK_2] },
          "Singshore Suspension Bridge: one of the highest gorge bridges in Asia, suspended high above green forests and rivers.",
          "Overnight stay in Pelling.",
        ],
      },
      {
        day: 5,
        title: "Pelling \u2013 Historical Sights",
        body: "A day exploring Pelling's monasteries, ruins and waterfalls.",
        highlights: [
          "Pemayangtse Monastery: a historic 17th-century Buddhist monastery filled with ancient sculptures, paintings and spiritual calm.",
          "Sanghak Choeling Monastery: the oldest monastery in the area, located atop a steep hill with great panoramic views.",
          "Rabdentse Ruins: the old second capital of Sikkim, featuring stone remnants inside a dense forest trail with mountain vistas.",
          "Kanchenjunga Falls: a large, roaring 100-foot waterfall fed directly by melting mountain glaciers.",
          "Rimbi Waterfalls: a lovely cascading waterfall on the way to Khecheopalri, popular for local relaxation.",
          "Overnight stay in Pelling.",
        ],
      },
      {
        day: 6,
        title: "Pelling \u2192 Darjeeling",
        body: "Drive to Darjeeling, approximately 70 km / 2 hours from Pelling. Darjeeling is a famous hill station in West Bengal, known for its world-class tea, the historic Toy Train, and stunning views of Kanchenjunga.",
        highlights: [
          "On arrival, relax at your hotel. Walk the local market street, browse local products and try local food.",
          "Overnight stay in Darjeeling.",
        ],
      },
      {
        day: 7,
        title: "Darjeeling Sightseeing",
        body: "Early morning (4:00 AM) visit to Tiger Hill (subject to permit / token availability), then back to the hotel. After breakfast, start at 8:30 AM to visit the Himalayan Mountaineering Institute, P.N. Zoological Park (closed Thursdays), Tenzing Rock and the Ropeway.",
        highlights: [
          { text: "P.N. Zoological Park and the Darjeeling Ropeway \u2013 two of the city's signature attractions.", img: [ZOOLOGICAL_PARK, DARJEELING_ROPEWAY] },
          { text: "Continue to the Tibetan Refugee Self-Help Centre (closed Sundays), a Tea Garden, the Japanese Temple, Ghoom Monastery and Batasia Loop. Later, enjoy the famous Toy Train to explore Darjeeling's beautiful views.", img: TOY_TRAIN },
          "Evening free for shopping or leisure. Overnight stay in Darjeeling.",
        ],
      },
      {
        day: 8,
        title: "Departure",
        body: "After breakfast, check out from the hotel and take the departure transfer to NJP Railway Station / IXB Airport (75 km / 3 hours) for your onward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "wonderful-sikkim-holiday-lachung",
    title: "Wonderful Sikkim Holiday (With Lachung)",
    region: "Gangtok \u2022 Lachung \u2022 Pelling \u2022 Darjeeling",
    duration: "9N / 10D",
    tagline: "North Sikkim's snow valleys, plus the classic Gangtok-Pelling-Darjeeling circuit.",
    images: [
      shot(YUMTHANG_VALLEY, "Yumthang Valley"),
      shot(ZERO_POINT, "Zero Point (Yumesamdong)"),
      shot(TSOMGO_LAKE, "Tsomgo Lake, Gangtok"),
      shot(PELLING_SKYWALK_2, "Pelling Skywalk"),
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra \u2192 Gangtok",
        body: "Meet and greet on arrival at NJP Railway Station / Bagdogra Airport and transfer to Gangtok, approximately 130 km / 4 hours. Gangtok is the capital of the mountainous northern Indian state of Sikkim, established as a Buddhist pilgrimage site in the 1840s.",
        highlights: ["Overnight stay in Gangtok."],
      },
      {
        day: 2,
        title: "Gangtok \u2013 Excursion to Tsomgo Lake & Baba Mandir",
        body: "An excursion to Tsomgo Lake (12,400 ft.) and Baba Mandir (13,200 ft.), 55 km one way from Gangtok city.",
        highlights: [
          { text: "Tsomgo Lake (Changu Lake): a sacred high-altitude glacial lake famous for its changing water colours, yak rides and snowy mountain views, at 3,753 m elevation.", img: TSOMGO_LAKE },
          "Baba Mandir: located 52 km from Gangtok at 13,123 feet, dedicated to Captain Harbhajan Singh, an Indian Army soldier whose spirit is said to continue protecting soldiers on the border.",
          { text: "Rumtek Monastery (Dharma Chakra Centre): a large Tibetan Buddhist monastery 24 km from Gangtok, serving as the notable seat-in-exile of the Karmapa.", img: [RUMTEK_MONASTERY_1, RUMTEK_MONASTERY_2] },
          "Overnight stay in Gangtok.",
        ],
      },
      {
        day: 3,
        title: "Gangtok \u2192 Lachung",
        body: "Drive to Lachung, approximately 120 km / 4 hours from Gangtok. Lachung is the scenic gateway to Yumthang Valley and Zero Point, located in North Sikkim at 8,610 feet, celebrated for its striking natural beauty and apple orchards.",
        highlights: [
          { text: "Yumthang Valley: the \u201cValley of Flowers,\u201d 25 km from Lachung at 11,800 feet, with vibrant rhododendron blooms in spring and a scenic river with natural hot springs.", img: YUMTHANG_VALLEY },
          { text: "Zero Point (Yumesamdong): further ahead at 15,300 feet, one of the highest motorable areas near the Chinese border, with snow visible most of the year.", img: ZERO_POINT },
          "Overnight stay in Lachung.",
        ],
      },
      {
        day: 4,
        title: "Lachung Sightseeing",
        body: "A day exploring more of the sights around Lachung.",
        highlights: [
          "Lachung Monastery: a 19th-century Nyingma Buddhist monastery above the town, surrounded by apple orchards and colourful prayer flags.",
          "Shingba Rhododendron Sanctuary: home to over 40 species of rhododendron shrubs with sweeping Himalayan views.",
          { text: "Mt. Katao: a quiet, snow-covered destination about 26 km from Lachung, great for panoramic valley views and light snow play.", img: [MT_KATAO_1, MT_KATAO_2] },
          "Lachen: the gateway to Gurudongmar Lake and Chopta Valley, with its unique traditional self-governing local system known as Dzumsa.",
          "Overnight stay in Lachung.",
        ],
      },
      {
        day: 5,
        title: "Lachung \u2192 Gangtok",
        body: "Travel back to Gangtok to connect with the rest of Sikkim's tourist destinations. On arrival, explore the local market and visit some local temples.",
        highlights: ["Overnight stay in Gangtok."],
      },
      {
        day: 6,
        title: "Gangtok \u2192 Pelling",
        body: "Drive to Pelling, approximately 3 to 4 hours from Gangtok. Pelling is famous for its close-up views of Mount Kanchenjunga, ancient Buddhist monasteries and India's first glass skywalk.",
        highlights: [
          { text: "Pelling Skywalk: India's first glass skywalk, featuring a massive 137-foot statue of Chenrezig and open valley views.", img: [PELLING_SKYWALK_1, PELLING_SKYWALK_2] },
          "Singshore Suspension Bridge: one of the highest gorge bridges in Asia, suspended high above green forests and rivers.",
          "Overnight stay in Pelling.",
        ],
      },
      {
        day: 7,
        title: "Pelling \u2013 Historical Sights",
        body: "A day exploring Pelling's monasteries, ruins and waterfalls.",
        highlights: [
          "Pemayangtse Monastery: a historic 17th-century Buddhist monastery filled with ancient sculptures, paintings and spiritual calm.",
          "Sanghak Choeling Monastery: the oldest monastery in the area, located atop a steep hill with great panoramic views.",
          "Rabdentse Ruins: the old second capital of Sikkim, featuring stone remnants inside a dense forest trail.",
          "Kanchenjunga Falls: a large, roaring 100-foot waterfall fed directly by melting mountain glaciers.",
          "Rimbi Waterfalls: a lovely cascading waterfall on the way to Khecheopalri.",
          "Overnight stay in Pelling.",
        ],
      },
      {
        day: 8,
        title: "Pelling \u2192 Darjeeling",
        body: "Drive to Darjeeling, approximately 70 km / 2 hours from Pelling. Darjeeling is a famous hill station in West Bengal, known for its world-class tea, the historic Toy Train, and stunning views of Kanchenjunga.",
        highlights: [
          "On arrival, relax at your hotel. Walk the local market street, browse local products and try local food.",
          "Overnight stay in Darjeeling.",
        ],
      },
      {
        day: 9,
        title: "Darjeeling Sightseeing",
        body: "Early morning (4:00 AM) visit to Tiger Hill (subject to permit / token availability), then back to the hotel. After breakfast, start at 8:30 AM to visit the Himalayan Mountaineering Institute, P.N. Zoological Park (closed Thursdays), Tenzing Rock and the Ropeway.",
        highlights: [
          { text: "P.N. Zoological Park and the Darjeeling Ropeway \u2013 two of the city's signature attractions.", img: [ZOOLOGICAL_PARK, DARJEELING_ROPEWAY] },
          { text: "Continue to the Tibetan Refugee Self-Help Centre (closed Sundays), a Tea Garden, the Japanese Temple, Ghoom Monastery and Batasia Loop. Later, enjoy the famous Toy Train to explore Darjeeling's beautiful views.", img: TOY_TRAIN },
          "Evening free for shopping or leisure. Overnight stay in Darjeeling.",
        ],
      },
      {
        day: 10,
        title: "Departure",
        body: "After breakfast, check out from the hotel and take the departure transfer to New Jalpaiguri Railway Station / Bagdogra Airport (75 km / 3 hours) for your onward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "darjeeling-kalimpong-delights",
    title: "Darjeeling - Kalimpong Delights",
    region: "Darjeeling \u2022 Kalimpong",
    duration: "4N / 5D",
    tagline: "Tea gardens, the Toy Train and Kalimpong's orchid nurseries.",
    images: [
      shot(DARJEELING_ROPEWAY, "Darjeeling Ropeway"),
      shot(KALIMPONG_DEOLO_HILL, "Deolo Hill, Kalimpong"),
      shot(MIRIK_LAKE_1, "Mirik Lake"),
      shot(ZOOLOGICAL_PARK, "Padmaja Naidu Himalayan Zoological Park"),
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / IXB \u2192 Darjeeling",
        body: "Meet and greet on arrival at NJP Railway Station / IXB Airport and transfer to Darjeeling (75 km / 3 hours). On arrival, check into your hotel; rest of the day at leisure.",
        highlights: ["Overnight stay in Darjeeling."],
      },
      {
        day: 2,
        title: "Darjeeling Sightseeing",
        body: "Early morning (4:00 AM) visit to Tiger Hill (subject to permit / token availability), then back to the hotel. After breakfast, start at 8:30 AM to visit the Himalayan Mountaineering Institute, P.N. Zoological Park (closed Thursdays), Tenzing Rock and the Ropeway.",
        highlights: [
          { text: "P.N. Zoological Park and the Darjeeling Ropeway \u2013 two of the city's signature attractions.", img: [ZOOLOGICAL_PARK, DARJEELING_ROPEWAY] },
          { text: "Explore the Tibetan Refugee Self-Help Centre (closed Sundays), a Tea Garden, the Japanese Temple, Ghoom Monastery and Batasia Loop. Later, enjoy the famous Toy Train to explore Darjeeling's beautiful views.", img: TOY_TRAIN },
        ],
      },
      {
        day: 3,
        title: "Kalimpong Excursion (57 km / 1.5 hrs one way)",
        body: "A full-day excursion to Kalimpong. This hill station in West Bengal is famous for its scenic flower nurseries, Tibetan monasteries and panoramic Himalayan views, well-known for growing orchids and traditional handicrafts.",
        highlights: [
          { text: "Kalimpong's Deolo Hill and Durpin Dara Hills \u2013 lookout points with sweeping mountain views.", img: [KALIMPONG_DEOLO_HILL, KALIMPONG_DURPIN_DARA] },
          "Also visit Mangal Dham, Golf Garden and the Pine View Nursery (closed Sundays).",
        ],
      },
      {
        day: 4,
        title: "Mirik Excursion (49 km / 1 hr one way)",
        body: "A full-day excursion to Mirik Lake (4,902 ft.) via the Indo-Nepal border (extra vehicle charges apply for Nepal Border to Pasupati Market). Mirik is famous for its man-made Sumendu Lake, cardamom plantations and tea estates. Boating available on direct payment.",
        highlights: [
          { text: "Mirik's Sumendu Lake, framed by tea estates and cardamom plantations \u2013 a peaceful spot with optional boating.", img: [MIRIK_LAKE_1, MIRIK_LAKE_3] },
          "By evening, return to Darjeeling for overnight stay.",
        ],
      },
      {
        day: 5,
        title: "Departure",
        body: "After breakfast, check out from the hotel and take the departure transfer to NJP Railway Station / IXB Airport (75 km / 3 hours) for your onward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "best-of-gangtok-darjeeling",
    title: "Best Of Gangtok - Darjeeling",
    region: "Gangtok \u2022 Darjeeling",
    duration: "6N / 7D",
    tagline: "Sikkim's capital and its glacial lakes, followed by Darjeeling's tea trails.",
    images: [
      shot(TSOMGO_LAKE, "Tsomgo Lake, Gangtok"),
      shot(TASHI_VIEW_POINT, "Tashi View Point, Gangtok"),
      shot(TEESTA_RIVER, "Teesta River en route to Darjeeling"),
      shot(MIRIK_LAKE_2, "Mirik Lake"),
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra \u2192 Gangtok",
        body: "Meet and greet on arrival at NJP Railway Station / IXB Airport and transfer to Gangtok, approximately 100 km / 4 hours. Gangtok is the capital of the mountainous northern Indian state of Sikkim, established as a Buddhist pilgrimage site in the 1840s.",
        highlights: ["Overnight stay in Gangtok."],
      },
      {
        day: 2,
        title: "Gangtok Local Sightseeing",
        body: "A full-day city tour covering Tashi View Point, Ganesh Tok, Hanuman Tok, the Flower Show, and the Cottage Industry & Handicraft Centre.",
        highlights: [
          { text: "Tashi View Point: a famous scenic spot 8 km from Gangtok offering panoramic views of the Kanchenjunga snow peaks, stunning sunrises and distant monasteries.", img: [TASHI_VIEW_POINT, HANUMAN_TOK] },
          "Also visit the Institute of Tibetology, Dro-dul Chorten, Enchey Monastery and Banjakhri Falls.",
          "Overnight stay in Gangtok.",
        ],
      },
      {
        day: 3,
        title: "Gangtok \u2013 Excursion to Tsomgo Lake & Baba Mandir",
        body: "An excursion to Tsomgo Lake (12,400 ft.) and Baba Mandir (13,200 ft.), 55 km one way from Gangtok city.",
        highlights: [
          { text: "Tsomgo Lake (Changu Lake): a sacred high-altitude glacial lake famous for its changing water colours, yak rides and snowy mountain views, at 3,753 m elevation.", img: TSOMGO_LAKE },
          "Baba Mandir: located 52 km from Gangtok at 13,123 feet, dedicated to Captain Harbhajan Singh, an Indian Army soldier whose spirit is said to continue protecting soldiers on the border.",
          { text: "Rumtek Monastery (Dharma Chakra Centre): a large Tibetan Buddhist monastery 24 km from Gangtok, serving as the notable seat-in-exile of the Karmapa.", img: [RUMTEK_MONASTERY_1, RUMTEK_MONASTERY_2] },
          "Overnight stay in Gangtok.",
        ],
      },
      {
        day: 4,
        title: "Gangtok \u2192 Darjeeling",
        body: "Drive to Darjeeling, approximately 121 km / 4 hours from Gangtok. Darjeeling is a famous hill station in West Bengal, known for its world-class tea, the historic Toy Train, and stunning views of Kanchenjunga.",
        highlights: [
          { text: "Enjoy the scenic drive along the Teesta River and Rangpo River en route.", img: TEESTA_RIVER },
          "On arrival, relax at your hotel. Walk the local market street, browse local products and try local food.",
          "Overnight stay in Darjeeling.",
        ],
      },
      {
        day: 5,
        title: "Darjeeling Sightseeing",
        body: "Early morning (4:00 AM) visit to Tiger Hill (subject to permit / token availability), then back to the hotel. After breakfast, start at 8:30 AM to visit the Himalayan Mountaineering Institute, P.N. Zoological Park (closed Thursdays), Tenzing Rock and the Ropeway.",
        highlights: [
          { text: "P.N. Zoological Park and the Darjeeling Ropeway \u2013 two of the city's signature attractions.", img: [ZOOLOGICAL_PARK, DARJEELING_ROPEWAY] },
          { text: "Continue to the Tibetan Refugee Self-Help Centre (closed Sundays), a Tea Garden, the Japanese Temple, Ghoom Monastery and Batasia Loop. Later, enjoy the famous Toy Train to explore Darjeeling's beautiful views.", img: TOY_TRAIN },
          "Evening free for shopping or leisure. Overnight stay in Darjeeling.",
        ],
      },
      {
        day: 6,
        title: "Darjeeling \u2013 Mirik Excursion (approx. 49 km / 1 hr one way)",
        body: "A full-day excursion to Mirik Lake (4,902 ft.) via the Indo-Nepal border (extra vehicle charges apply for Nepal Border to Pasupati Market). Mirik is famous for its man-made Sumendu Lake, cardamom plantations and tea estates. Boating available on direct payment.",
        highlights: [
          { text: "Mirik's Sumendu Lake, framed by tea estates and cardamom plantations \u2013 a peaceful spot with optional boating.", img: [MIRIK_LAKE_1, MIRIK_LAKE_2] },
          "By evening, return to Darjeeling for overnight stay.",
        ],
      },
      {
        day: 7,
        title: "Departure",
        body: "After breakfast, check out from the hotel and take the departure transfer to NJP Railway Station / IXB Airport (75 km / 3 hours) for your onward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "darjeeling-delights",
    title: "Darjeeling Delights",
    region: "Darjeeling",
    duration: "3N / 4D",
    tagline: "A quick escape to tea country and the Toy Train.",
    images: [
      shot(DARJEELING_ROPEWAY, "Darjeeling Ropeway"),
      shot(ZOOLOGICAL_PARK, "Padmaja Naidu Himalayan Zoological Park"),
      shot(TOY_TRAIN, "Darjeeling Toy Train"),
      shot(MIRIK_LAKE_2, "Mirik Lake"),
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra \u2192 Darjeeling",
        body: "Meet and greet on arrival at New Jalpaiguri Railway Station / Bagdogra Airport and transfer to Darjeeling, approximately 75 km / 3 hours.",
        highlights: ["Overnight stay in Darjeeling."],
      },
      {
        day: 2,
        title: "Darjeeling Sightseeing",
        body: "Early morning (4:00 AM) visit to Tiger Hill (subject to permit / token availability), then back to the hotel. After breakfast, start at 8:30 AM to visit the Himalayan Mountaineering Institute, P.N. Zoological Park (closed Thursdays), Tenzing Rock and the Ropeway.",
        highlights: [
          { text: "P.N. Zoological Park and the Darjeeling Ropeway \u2013 two of the city's signature attractions.", img: [ZOOLOGICAL_PARK, DARJEELING_ROPEWAY] },
          { text: "Continue to the Tibetan Refugee Self-Help Centre (closed Sundays), a Tea Garden, the Japanese Temple, Ghoom Monastery and Batasia Loop. Later, enjoy the famous Toy Train to explore Darjeeling's beautiful views.", img: TOY_TRAIN },
          "Evening free for shopping or leisure. Overnight stay in Darjeeling.",
        ],
      },
      {
        day: 3,
        title: "Darjeeling \u2013 Mirik Excursion (approx. 49 km / 1 hr one way)",
        body: "A full-day excursion to Mirik Lake (4,902 ft.) via the Indo-Nepal border (extra vehicle charges apply for Nepal Border to Pasupati Market). Mirik is famous for its man-made Sumendu Lake, cardamom plantations and tea estates. Boating available on direct payment.",
        highlights: [
          { text: "Mirik's Sumendu Lake, framed by tea estates and cardamom plantations \u2013 a peaceful spot with optional boating.", img: [MIRIK_LAKE_1, MIRIK_LAKE_2] },
          "By evening, return to Darjeeling for overnight stay.",
        ],
      },
      {
        day: 4,
        title: "Departure",
        body: "After breakfast, check out from the hotel and take the departure transfer to NJP Railway Station / Bagdogra Airport (75 km / 3 hours) for your onward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "delightful-sikkim-holiday",
    title: "Delightful Sikkim Holiday",
    region: "Gangtok \u2022 Pelling \u2022 Kalimpong \u2022 Darjeeling",
    duration: "8N / 9D",
    tagline: "Sikkim's high passes and monasteries, plus Kalimpong's nurseries and Darjeeling's tea gardens.",
    images: [
      shot(TSOMGO_LAKE, "Tsomgo Lake, Gangtok"),
      shot(PELLING_SKYWALK_2, "Pelling Skywalk"),
      shot(KALIMPONG_DEOLO_HILL, "Deolo Hill, Kalimpong"),
      shot(DARJEELING_ROPEWAY, "Darjeeling Ropeway"),
    ],
    itinerary: [
      {
        day: 1,
        title: "NJP / Bagdogra \u2192 Gangtok",
        body: "Meet and greet on arrival at NJP Railway Station / Bagdogra Airport and transfer to Gangtok, approximately 130 km / 4 hours. Gangtok is the capital of the mountainous northern Indian state of Sikkim, established as a Buddhist pilgrimage site in the 1840s.",
        highlights: ["Overnight stay in Gangtok."],
      },
      {
        day: 2,
        title: "Gangtok Local Sightseeing",
        body: "A full-day city tour covering Tashi View Point, Ganesh Tok, Hanuman Tok, the Flower Show, and the Cottage Industry & Handicraft Centre.",
        highlights: [
          { text: "Tashi View Point: a famous scenic spot 8 km from Gangtok offering panoramic views of the Kanchenjunga snow peaks, stunning sunrises and distant monasteries.", img: [TASHI_VIEW_POINT, HANUMAN_TOK] },
          "Also visit the Institute of Tibetology, Dro-dul Chorten, Enchey Monastery and Banjakhri Falls.",
          "Overnight stay in Gangtok.",
        ],
      },
      {
        day: 3,
        title: "Gangtok \u2013 Excursion to Tsomgo Lake & Baba Mandir",
        body: "An excursion to Tsomgo Lake (12,400 ft.) and Baba Mandir (13,200 ft.), 55 km one way from Gangtok city.",
        highlights: [
          { text: "Tsomgo Lake (Changu Lake): a sacred high-altitude glacial lake famous for its changing water colours, yak rides and snowy mountain views, at 3,753 m elevation.", img: TSOMGO_LAKE },
          "Baba Mandir: located 52 km from Gangtok at 13,123 feet, dedicated to Captain Harbhajan Singh, an Indian Army soldier whose spirit is said to continue protecting soldiers on the border.",
          { text: "Rumtek Monastery (Dharma Chakra Centre): a large Tibetan Buddhist monastery 24 km from Gangtok, serving as the notable seat-in-exile of the Karmapa.", img: [RUMTEK_MONASTERY_1, RUMTEK_MONASTERY_2] },
          "Overnight stay in Gangtok.",
        ],
      },
      {
        day: 4,
        title: "Gangtok \u2192 Pelling",
        body: "Drive to Pelling, approximately 3 to 4 hours from Gangtok. Pelling is famous for its close-up views of Mount Kanchenjunga, ancient Buddhist monasteries and India's first glass skywalk.",
        highlights: [
          { text: "Pelling Skywalk: India's first glass skywalk, featuring a massive 137-foot statue of Chenrezig and open valley views.", img: [PELLING_SKYWALK_1, PELLING_SKYWALK_2] },
          "Singshore Suspension Bridge: one of the highest gorge bridges in Asia, suspended high above green forests and rivers.",
          "Overnight stay in Pelling.",
        ],
      },
      {
        day: 5,
        title: "Pelling \u2013 Historical Sights",
        body: "A day exploring Pelling's monasteries, ruins and waterfalls.",
        highlights: [
          "Pemayangtse Monastery: a historic 17th-century Buddhist monastery filled with ancient sculptures, paintings and spiritual calm.",
          "Sanghak Choeling Monastery: the oldest monastery in the area, located atop a steep hill with great panoramic views.",
          "Rabdentse Ruins: the old second capital of Sikkim, featuring stone remnants inside a dense forest trail.",
          "Kanchenjunga Falls: a large, roaring 100-foot waterfall fed directly by melting mountain glaciers.",
          "Rimbi Waterfalls: a lovely cascading waterfall on the way to Khecheopalri.",
          "Overnight stay in Pelling.",
        ],
      },
      {
        day: 6,
        title: "Pelling \u2192 Kalimpong",
        body: "Drive to Kalimpong, approximately 90 km / 3 hours from Pelling. Kalimpong is famous for its scenic flower nurseries, Tibetan monasteries and panoramic Himalayan views, well known for growing orchids and traditional handicrafts.",
        highlights: [
          { text: "Kalimpong's Deolo Hill and Durpin Dara Hills \u2013 lookout points with sweeping mountain views.", img: [KALIMPONG_DEOLO_HILL, KALIMPONG_DURPIN_DARA] },
          "Also visit Mangal Dham, Golf Garden and the Pine View Nursery (closed Sundays).",
          "Overnight stay in Kalimpong.",
        ],
      },
      {
        day: 7,
        title: "Kalimpong \u2192 Darjeeling",
        body: "Drive to Darjeeling, approximately 70 km / 2 hours. Darjeeling is a famous hill station in West Bengal, known for its world-class tea, the historic Toy Train, and stunning views of Kanchenjunga.",
        highlights: [
          "On arrival, relax at your hotel. Walk the local market street, browse local products and try local food.",
          "Overnight stay in Darjeeling.",
        ],
      },
      {
        day: 8,
        title: "Darjeeling Sightseeing",
        body: "Early morning (4:00 AM) visit to Tiger Hill (subject to permit / token availability), then back to the hotel. After breakfast, start at 8:30 AM to visit the Himalayan Mountaineering Institute, P.N. Zoological Park (closed Thursdays), Tenzing Rock and the Ropeway.",
        highlights: [
          { text: "P.N. Zoological Park and the Darjeeling Ropeway \u2013 two of the city's signature attractions.", img: [ZOOLOGICAL_PARK, DARJEELING_ROPEWAY] },
          { text: "Continue to the Tibetan Refugee Self-Help Centre (closed Sundays), a Tea Garden, the Japanese Temple, Ghoom Monastery and Batasia Loop. Later, enjoy the famous Toy Train to explore Darjeeling's beautiful views.", img: TOY_TRAIN },
          "Evening free for shopping or leisure. Overnight stay in Darjeeling.",
        ],
      },
      {
        day: 9,
        title: "Departure",
        body: "After breakfast, check out from the hotel and take the departure transfer to NJP Railway Station / IXB Airport (75 km / 3 hours) for your onward journey. Tour ends.",
        highlights: [],
      },
    ],
  },
];
