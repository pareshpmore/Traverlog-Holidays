import {
  YAMUNOTRI,
  BADRINATH_TEMPLE,
  UTTARKASHI,
  MANDAKINI_RIVER,
  RUDRAPRAYAG,
  CORBETT_JEEP_SAFARI_1,
  HANUMAN_GARHI_TEMPLE,
  CORBETT_JEEP_SAFARI_2,
  NAINITAL_LAKE_1,
  NAINITAL_LAKE_2,
  NAINA_DEVI_TEMPLE_1,
  NAINA_DEVI_TEMPLE_2,
  ALMORA_1,
  ALMORA_2,
  ALMORA_3,
  MUKTESHWAR_1,
  HARIDWAR_GANGA_AARTI,
  LAXMAN_JHULA,
  DEER_PARK_DEHRADUN,
  TAPOVAN_TEMPLE_DEHRADUN,
  KEMPTY_FALLS,
  GUN_HILL_MUSSOORIE,
  NAINITAL_LAKE_3,
  MUKTESHWAR_2,
  MUKTESHWAR_3,
  NARSINGH_TEMPLE_JOSHIMATH,
  AULI_CABLE_CAR,
  ALMORA_4,
  RUDRAPRAYAG_SANGAM,
  KOTESHWAR_MAHADEV_TEMPLE,
  JYOTESHWAR_MAHADEV_MANDIR,
  BADRINATH_1,
  BADRINATH_2,
} from "./uttarakhandImages";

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
    id: "uttaranchal-pilgrimage-tour",
    title: "Uttaranchal Pilgrimage Tour",
    region: "Nainital \u2022 Auli \u2022 Badrinath \u2022 Haridwar \u2022 Rishikesh",
    duration: "7N / 8D",
    tagline: "Lake-district hills, the skiing capital of India, and a Char Dham shrine.",
    images: [
      shot(NAINITAL_LAKE_1, "Naini Lake, Nainital"),
      shot(AULI_CABLE_CAR, "Auli"),
      shot(BADRINATH_TEMPLE, "Badrinath Temple"),
      shot(LAXMAN_JHULA, "Laxman Jhula, Rishikesh"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival at Nainital",
        body: "On arrival at Delhi Airport, transfer by road to Nainital, approximately 311 km / 7 hours. On arrival, check into your hotel, relax, then head to Naini Lake in the evening for boating and sunset views.",
        highlights: ["Overnight stay in Nainital."],
      },
      {
        day: 2,
        title: "Nainital",
        body: "A full day at leisure to explore the hill retreat of Nainital, blessed with scenic natural splendour \u2013 the lakes of Bhim Tal, Sat Tal and Naukuchia Tal, Snow Point, Mall Road, the Boating Club, a Cable Car ride and Thandi Sadak.",
        highlights: [
          { text: "Nainital's lake and hills \u2013 boating, the Mall Road promenade and cable car views over the Kumaon hills.", img: [NAINITAL_LAKE_1, NAINITAL_LAKE_2] },
          "Overnight stay in Nainital.",
        ],
      },
      {
        day: 3,
        title: "Nainital \u2013 Almora \u2013 Mukteshwar \u2013 Nainital",
        body: "Almora is a quaint town on a horseshoe-shaped ridge in the Kumaon Hills, at an average height of 1,651 metres, surrounded by thick forests of fir and pine. It's a town of temples, centred on the temple of Goddess Nanda Devi, with the Koshi and Suyal rivers flowing alongside.",
        highlights: [
          { text: "Almora's temple-dotted ridge and unspoiled hill-station flora and fauna.", img: [ALMORA_1, ALMORA_2] },
          { text: "Mukteshwar: a village in the Kumaon Hills at 2,171 m, 51 km from Nainital, with Chouli Ki Jali, Mukteshwar Dham Temple, Mahadev Temple, Bhalu Ghaad Falls, Sitla Valley and Nanda Devi Valley.", img: MUKTESHWAR_1 },
          "Overnight stay in Nainital.",
        ],
      },
      {
        day: 4,
        title: "Nainital \u2013 Rudraprayag \u2013 Joshimath \u2013 Auli",
        body: "Drive to Joshimath-Auli, approximately 270 km / 8 hours, visiting Rudraprayag en route.",
        highlights: [
          { text: "Rudraprayag Sangam: the sacred, scenic confluence of the Alaknanda and Mandakini rivers, featuring a viewing gallery and the Rudranath Temple.", img: RUDRAPRAYAG_SANGAM },
          { text: "Koteshwar Mahadev Temple: an ancient cave temple dedicated to Lord Shiva, on the banks of the Alaknanda.", img: KOTESHWAR_MAHADEV_TEMPLE },
          "Dhari Devi Temple, Kartik Swami Temple, Kalimath (a significant shakti peeth en route to Kedarnath), Augustmuni and Deoria Tal \u2013 a picturesque lake inside the Kedarnath Wildlife Sanctuary.",
          { text: "Joshimath (Jyotirmath): a vital Hindu pilgrimage centre, one of four mathas established by Adi Shankaracharya and the gateway for treks to Badrinath, the Valley of Flowers and Auli. Visit Narsingh Temple, Vasudeva Temple and Jyoteshwar Mahadev Mandir.", img: [NARSINGH_TEMPLE_JOSHIMATH, JYOTESHWAR_MAHADEV_MANDIR] },
          "Check into your resort in Auli, the \u201cSkiing Capital of India,\u201d famous for pine-lined slopes, panoramic views of Nanda Devi and its long cable car ride.",
          "Overnight stay in Auli.",
        ],
      },
      {
        day: 5,
        title: "Auli",
        body: "Enjoy a full day in this beautiful location. Take the cable car ride to experience the scenic beauty of ice-capped mountains and panoramic views of the Nanda Devi range.",
        highlights: [
          { text: "Auli's cable car and mountain panoramas, plus the Auli Artificial Lake, Chattrakund, Nanda Devi National Park (a UNESCO World Heritage site) and Kwani Bugyal.", img: AULI_CABLE_CAR },
          "Overnight stay in Auli.",
        ],
      },
      {
        day: 6,
        title: "Auli \u2192 Badrinath",
        body: "Drive to Badrinath, approximately 50 km / 2 hours. Badrinath is a major Hindu pilgrimage site, part of India's Char Dham, centred on the Badrinath Temple dedicated to Lord Vishnu, amid Himalayan peaks like Neelkanth, with the sacred Tapt Kund hot springs.",
        highlights: [
          { text: "Badrinath Temple, Bhim Pul and Tapt Kund Hot Spring.", img: [BADRINATH_1, BADRINATH_2] },
          "Overnight stay in Badrinath.",
        ],
      },
      {
        day: 7,
        title: "Badrinath \u2192 Haridwar \u2013 Rishikesh",
        body: "Drive to Rishikesh-Haridwar, approximately 322 km / 7 hours. Haridwar is a city of temples and ashrams at the foothills of the Himalayas, one of Hinduism's seven holiest cities, marking where the Ganges leaves the mountains for the plains. Rishikesh is famous as the Yoga Capital of the World and a hub for white-water rafting and pilgrimage.",
        highlights: [
          { text: "Ganga Aarti: the nightly ritual of lamps and prayers on the banks of the Ganges, especially at Triveni Ghat and Parmarth Niketan.", img: HARIDWAR_GANGA_AARTI },
          { text: "Laxman Jhula: a suspension bridge with spectacular views of Rishikesh.", img: LAXMAN_JHULA },
          "The Beatles Ashram (Chaurasi Kutia): the abandoned ashram made famous when The Beatles stayed there in 1968 to study meditation.",
          "Overnight stay in Rishikesh.",
        ],
      },
      {
        day: 8,
        title: "Departure",
        body: "Check out from your hotel and transfer to Delhi Airport by evening to board your flight / train for the homeward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "jim-corbett-nainital-haridwar-rishikesh",
    title: "Jim Corbett with Nainital & Haridwar-Rishikesh Holiday",
    region: "Jim Corbett \u2022 Nainital \u2022 Haridwar \u2022 Rishikesh",
    duration: "6N / 7D",
    tagline: "Bengal tiger safaris, a lake-district hill town and the Ganga Aarti.",
    images: [
      shot(CORBETT_JEEP_SAFARI_1, "Jim Corbett National Park Safari"),
      shot(NAINITAL_LAKE_2, "Naini Lake, Nainital"),
      shot(LAXMAN_JHULA, "Laxman Jhula, Rishikesh"),
      shot(ALMORA_1, "Almora"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival at Jim Corbett National Park",
        body: "On arrival at Delhi Airport, transfer by road to Jim Corbett National Park, approximately 250 km / 6 hours. On arrival, check into your hotel, relax, then head into the forest area in the evening and explore local villages on foot.",
        highlights: ["Overnight stay in Jim Corbett."],
      },
      {
        day: 2,
        title: "Jim Corbett National Park",
        body: "In the afternoon, start a Jeep Safari to see beautiful animals and jungle \u2013 an exciting wildlife tour through dense Sal forests and open grasslands to spot Bengal tigers and other animals.",
        highlights: [
          { text: "Jeep safari through Corbett's Sal forests and grasslands.", img: [CORBETT_JEEP_SAFARI_1, CORBETT_JEEP_SAFARI_2] },
          "River Rafting on the Ramganga or Kosi rivers, bird watching in the Sitabani Forest and Mohaan belt (600+ species), and camping, trekking or mountain biking near the forest fringes.",
          "Overnight stay in Jim Corbett.",
        ],
      },
      {
        day: 3,
        title: "Morning Jeep Safari \u2192 Nainital",
        body: "A morning jungle safari offers a cool, misty start with peak animal activity \u2013 high chances of spotting Royal Bengal tigers, elephants, deer and numerous bird species. Afterwards, drive to Nainital, a Himalayan resort town at roughly 2,000 m, formerly a British hill station, set around Nainital Lake with the Naina Devi Hindu Temple on its north shore.",
        highlights: [
          "On arrival in Nainital, spend the evening on Naini Lake and explore the local market.",
          "Overnight stay in Nainital.",
        ],
      },
      {
        day: 4,
        title: "Nainital",
        body: "A full day at leisure to explore the hill retreat of Nainital \u2013 the lakes of Bhim Tal, Sat Tal and Naukuchia Tal, Snow Point, Mall Road, the Boating Club, Cable Car Ride and Thandi Sadak.",
        highlights: [
          { text: "Shree Maa Naina Devi Temple: a serene, spiritual complex with multiple temples and breathtaking views of the lake and hills.", img: [NAINA_DEVI_TEMPLE_1, NAINA_DEVI_TEMPLE_2] },
          "G.B. Pant High Altitude Zoo: home to Royal Bengal tigers, Tibetan wolves, sambar, leopard cats, Himalayan bears and high-altitude birds like the kalij and golden pheasant.",
          { text: "Hanuman Garhi Temple: a Hindu temple complex dedicated to Lord Hanuman in the hill station of Nainital.", img: HANUMAN_GARHI_TEMPLE },
          "Overnight stay in Nainital.",
        ],
      },
      {
        day: 5,
        title: "Nainital \u2013 Almora \u2013 Mukteshwar \u2013 Nainital",
        body: "Explore more beautiful nearby destinations. Almora sits on a horseshoe-shaped ridge in the Kumaon Hills at an average height of 1,651 metres, a town of temples centred on the shrine of Goddess Nanda Devi, with the Koshi and Suyal rivers flowing alongside.",
        highlights: [
          { text: "Almora's temple-dotted ridge and thick pine and fir forests.", img: [ALMORA_1, ALMORA_2] },
          { text: "Mukteshwar: a village in the Kumaon Hills at 2,171 m, 51 km from Nainital, with Chouli Ki Jali, Mukteshwar Dham Temple, Mahadev Temple, Bhalu Ghaad Falls, Sitla Valley and Nanda Devi Valley.", img: MUKTESHWAR_1 },
          "Overnight stay in Nainital.",
        ],
      },
      {
        day: 6,
        title: "Jim Corbett \u2192 Haridwar \u2013 Rishikesh",
        body: "Drive to Haridwar \u2013 a city of temples and ashrams at the foothills of the Himalayas, one of Hinduism's seven holiest cities, marking where the Ganges leaves the mountains for the plains. Rishikesh is famous as the Yoga Capital of the World and a hub for white-water rafting and pilgrimage.",
        highlights: [
          { text: "Ganga Aarti: the nightly ritual of lamps and prayers on the banks of the Ganges, especially at Triveni Ghat and Parmarth Niketan.", img: HARIDWAR_GANGA_AARTI },
          { text: "Laxman Jhula: a suspension bridge with spectacular views of Rishikesh.", img: LAXMAN_JHULA },
          "The Beatles Ashram (Chaurasi Kutia): the abandoned ashram made famous when The Beatles stayed there in 1968 to study meditation.",
          "Overnight stay in Rishikesh.",
        ],
      },
      {
        day: 7,
        title: "Departure",
        body: "Check out from your hotel and transfer to Delhi Airport by evening to board your flight / train for the homeward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "jim-corbett-nainital",
    title: "Jim Corbett with Nainital Holiday",
    region: "Jim Corbett \u2022 Nainital",
    duration: "5N / 6D",
    tagline: "Tiger territory, then the lakes and temples of the Kumaon hills.",
    images: [
      shot(CORBETT_JEEP_SAFARI_2, "Jim Corbett National Park Safari"),
      shot(NAINA_DEVI_TEMPLE_1, "Naina Devi Temple, Nainital"),
      shot(MUKTESHWAR_2, "Mukteshwar"),
      shot(ALMORA_3, "Almora"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Arrival at Jim Corbett National Park",
        body: "On arrival at Delhi Airport, transfer by road to Jim Corbett National Park, approximately 250 km / 6 hours. On arrival, check into your hotel, relax, then head into the forest area in the evening and explore local villages on foot.",
        highlights: ["Overnight stay in Jim Corbett."],
      },
      {
        day: 2,
        title: "Jim Corbett National Park",
        body: "In the afternoon, start a Jeep Safari to see beautiful animals and jungle \u2013 an exciting wildlife tour through dense Sal forests and open grasslands to spot Bengal tigers and other animals.",
        highlights: [
          { text: "Jeep safari through Corbett's Sal forests and grasslands.", img: CORBETT_JEEP_SAFARI_2 },
          "River Rafting on the Ramganga or Kosi rivers, bird watching in the Sitabani Forest and Mohaan belt (600+ species), and camping, trekking or mountain biking near the forest fringes.",
          "Overnight stay in Jim Corbett.",
        ],
      },
      {
        day: 3,
        title: "Morning Jeep Safari \u2192 Nainital",
        body: "A morning jungle safari offers a cool, misty start with peak animal activity \u2013 high chances of spotting Royal Bengal tigers, elephants, deer and numerous bird species. Afterwards, drive to Nainital, a Himalayan resort town at roughly 2,000 m, formerly a British hill station, set around Nainital Lake with the Naina Devi Hindu Temple on its north shore.",
        highlights: [
          "On arrival in Nainital, spend the evening on Naini Lake and explore the local market.",
          "Overnight stay in Nainital.",
        ],
      },
      {
        day: 4,
        title: "Nainital",
        body: "A full day at leisure to explore the hill retreat of Nainital \u2013 the lakes of Bhim Tal, Sat Tal and Naukuchia Tal, Snow Point, Mall Road, the Boating Club, Cable Car Ride and Thandi Sadak.",
        highlights: [
          { text: "Shree Maa Naina Devi Temple: a serene, spiritual complex with multiple temples and breathtaking views of the lake and hills.", img: NAINA_DEVI_TEMPLE_1 },
          "G.B. Pant High Altitude Zoo: home to Royal Bengal tigers, Tibetan wolves, sambar, leopard cats, Himalayan bears and high-altitude birds like the kalij and golden pheasant.",
          { text: "Hanuman Garhi Temple: a Hindu temple complex dedicated to Lord Hanuman in the hill station of Nainital.", img: HANUMAN_GARHI_TEMPLE },
          "Overnight stay in Nainital.",
        ],
      },
      {
        day: 5,
        title: "Nainital \u2013 Almora \u2013 Mukteshwar \u2013 Nainital",
        body: "Explore more beautiful nearby destinations. Almora sits on a horseshoe-shaped ridge in the Kumaon Hills at an average height of 1,651 metres, a town of temples centred on the shrine of Goddess Nanda Devi, with the Koshi and Suyal rivers flowing alongside.",
        highlights: [
          { text: "Almora's temple-dotted ridge and thick pine and fir forests.", img: ALMORA_3 },
          { text: "Mukteshwar: a village in the Kumaon Hills at 2,171 m, 51 km from Nainital, with Chouli Ki Jali, Mukteshwar Dham Temple, Mahadev Temple, Bhalu Ghaad Falls, Sitla Valley and Nanda Devi Valley.", img: MUKTESHWAR_2 },
          "Overnight stay in Nainital.",
        ],
      },
      {
        day: 6,
        title: "Departure",
        body: "Check out from your hotel and transfer to Delhi Airport by evening to board your flight / train for the homeward journey. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "mussoorie-dehradun-nainital",
    title: "Mussoorie Beauty With Dehradun - Nainital",
    region: "Mussoorie \u2022 Dehradun \u2022 Nainital",
    duration: "6N / 7D",
    tagline: "The Queen of Hills, Dehradun's springs and Nainital's lakes.",
    images: [
      shot(KEMPTY_FALLS, "Kempty Falls, Mussoorie"),
      shot(GUN_HILL_MUSSOORIE, "Gun Hill, Mussoorie"),
      shot(NAINITAL_LAKE_3, "Naini Lake, Nainital"),
      shot(DEER_PARK_DEHRADUN, "Malsi Deer Park, Dehradun"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Delhi \u2192 Mussoorie",
        body: "On arrival at Delhi Airport, drive by road to Mussoorie, approximately 263 km / 5 hours. On the way, visit Dehradun for sightseeing of Tapovan Temple, Shikhar Fall, Deer Park, the Tibetan Market, Robber's Cave, Clock Tower, Tapkeshwar Temple and the Himalayan Geology Institute. Later, continue to Mussoorie.",
        highlights: [
          { text: "Malsi Deer Park and Tapovan Temple in Dehradun, en route to Mussoorie.", img: [DEER_PARK_DEHRADUN, TAPOVAN_TEMPLE_DEHRADUN] },
          "Overnight stay in Mussoorie.",
        ],
      },
      {
        day: 2,
        title: "Mussoorie",
        body: "In the morning, start sightseeing of Mussoorie, including Kempty Falls, Gun Hill, Dalai Hills, Lal Tibba and Company Garden. Also visit Bhatta Falls, Mussoorie Lake, Mist Lake and the Nag Tibba Trek.",
        highlights: [
          { text: "Kempty Falls and Gun Hill, two of Mussoorie's signature sights.", img: [KEMPTY_FALLS, GUN_HILL_MUSSOORIE] },
          "Overnight stay in Mussoorie.",
        ],
      },
      {
        day: 3,
        title: "Mussoorie \u2192 Dehradun",
        body: "Check out and drive to Dehradun, enjoying sightseeing en route: Sahastradhara (a picturesque area of springs about 11 km from Dehradun), Lachhiwala (a lush picnic spot with sparkling water pools), the Forest Research Institute (Greco-Roman and Mughal-inspired architecture) and Paltan Bazaar near the Clock Tower.",
        highlights: ["Overnight stay in Dehradun."],
      },
      {
        day: 4,
        title: "Dehradun \u2192 Nainital",
        body: "Drive to Nainital, approximately 263 km / 5 hours. On arrival, explore the hill retreat of Nainital \u2013 the lakes of Bhim Tal, Sat Tal and Naukuchia Tal, Snow Point, Mall Road, the Boating Club, Cable Car Ride and Thandi Sadak.",
        highlights: [
          { text: "Naini Lake, at the heart of the hill station.", img: NAINITAL_LAKE_3 },
          "Overnight stay in Nainital.",
        ],
      },
      {
        day: 5,
        title: "Nainital \u2013 Almora \u2013 Nainital",
        body: "After breakfast, drive to Almora \u2013 a scenic hill station on a horseshoe-shaped ridge in the Kumaon Hills at 1,651 metres, a town of temples centred on the shrine of Goddess Nanda Devi, with the Koshi and Suyal rivers flowing alongside.",
        highlights: [
          { text: "Almora's temple-dotted ridge and thick pine and fir forests.", img: [ALMORA_2, ALMORA_4] },
          "Overnight stay in Nainital.",
        ],
      },
      {
        day: 6,
        title: "Nainital \u2013 Mukteshwar \u2013 Nainital",
        body: "Mukteshwar is a village in the Kumaon Hills at 2,171 metres, 51 km from Nainital.",
        highlights: [
          { text: "Chouli Ki Jali, Mukteshwar Dham Temple, Mahadev Temple, Bhalu Ghaad Falls, Sitla Valley and Nanda Devi Valley.", img: [MUKTESHWAR_2, MUKTESHWAR_3] },
          "Overnight stay in Nainital.",
        ],
      },
      {
        day: 7,
        title: "Departure",
        body: "Check out from your hotel and drive to Delhi for the homeward journey \u2013 approximately 7 to 8 hours, so book your flight / train accordingly. Tour ends.",
        highlights: [],
      },
    ],
  },

  {
    id: "char-dham-yatra",
    title: "Char Dham Yatra",
    region: "Yamunotri \u2022 Gangotri \u2022 Kedarnath \u2022 Badrinath",
    duration: "10N / 11D",
    tagline: "The complete pilgrimage to all four sacred Himalayan shrines.",
    images: [
      shot(YAMUNOTRI, "Yamunotri"),
      shot(MANDAKINI_RIVER, "Mandakini River, en route to Kedarnath"),
      shot(BADRINATH_TEMPLE, "Badrinath Temple"),
      shot(UTTARKASHI, "Uttarkashi"),
    ],
    itinerary: [
      {
        day: 1,
        title: "Delhi \u2192 Mussoorie",
        body: "On arrival at Delhi Airport / Rail Station, drive to Mussoorie, approximately 263 km / 5 hours. On the way, visit Dehradun for sightseeing of Tapovan Temple, Shikhar Fall, Deer Park, the Tibetan Market, Robber's Cave, Clock Tower, Tapkeshwar Temple and the Himalayan Geology Institute. Later, continue to Mussoorie.",
        highlights: ["Overnight stay in Mussoorie."],
      },
      {
        day: 2,
        title: "Mussoorie \u2192 Barkot (approx. 95 km / 3 hrs, HT: 1352 m)",
        body: "In the morning, drive to Barkot, visiting Kempty Falls en route, then continue straight to Barkot. Rest of the day is free to relax and store energy for the hill Yatra of Yamunotri the next day.",
        highlights: [
          { text: "Kempty Falls, a popular stop en route to Barkot.", img: KEMPTY_FALLS },
          "Overnight stay in Barkot.",
        ],
      },
      {
        day: 3,
        title: "Barkot \u2192 Yamunotri \u2192 Barkot (approx. 36 km drive + 6 km trek one way, HT: 3291 m)",
        body: "Early morning, drive to Jankichatti / Phoolchatti, then trek to Yamunotri (6 km), on foot, by horse or by doli at your own cost. The trek passes through a lush green valley of conifers, rhododendrons, cacti and Himalayan shrubs.",
        highlights: [
          { text: "At Yamunotri, pilgrims can cook rice wrapped in cloth in the hot kund water as \u201cPrasad,\u201d offer Pooja to the Divya Shila, and bathe in the warm waters of Jamunabai Kund before Darshan of Yamunaji.", img: YAMUNOTRI },
          "Return to Barkot for overnight stay.",
        ],
      },
      {
        day: 4,
        title: "Barkot \u2192 Uttarkashi (approx. 90 km / 4 hrs, HT: 1352 m)",
        body: "After breakfast, drive to Uttarkashi. Visit the Vishwanath Temple and other sights. On arrival, check into your hotel, freshen up and relax.",
        highlights: [
          { text: "Uttarkashi and the Vishwanath Temple.", img: UTTARKASHI },
          "Overnight stay in Uttarkashi.",
        ],
      },
      {
        day: 5,
        title: "Uttarkashi \u2192 Gangotri \u2192 Uttarkashi (approx. 100 km / 3\u20134 hrs each side, HT: 3048 m)",
        body: "Early morning drive to Gangotri, taking a holy dip at Gangnani's Garam Kund en route, then continuing via the beautiful Harsil Valley, famed for Deodar trees and mountain views. At Gangotri, take a holy dip in the sacred Ganges (Bhagirathi at its origin), perform Pooja and Darshan, then relax in the surroundings before returning to Uttarkashi.",
        highlights: ["Overnight stay in Uttarkashi."],
      },
      {
        day: 6,
        title: "Uttarkashi \u2192 Guptkashi (approx. 220 km / 6\u20138 hrs, HT: 1319 m)",
        body: "After breakfast, drive to Guptkashi via Moolgarh and Lambgoan, passing the beautiful Mandakini River at Tilwara. The Mandakini flows from Kedarnath, and the road runs alongside it to Guptkashi. On arrival, check into your hotel and freshen up.",
        highlights: [
          { text: "The Mandakini River, flowing down from Kedarnath.", img: MANDAKINI_RIVER },
          "Overnight stay in Guptkashi.",
        ],
      },
      {
        day: 7,
        title: "Guptkashi \u2192 Kedarnath (approx. 30 km by road + 19 km trek / 8 hrs)",
        body: "After breakfast, the trek starts from Sonprayag to Kedarnath (3,584 m) by pony or doli. Carry personal medicines, heavy woollens, toiletries and clothes for an overnight halt. On arrival, check into your hotel, freshen up and visit Kedarnath Temple.",
        highlights: ["Overnight stay in Kedarnath."],
      },
      {
        day: 8,
        title: "Kedarnath \u2192 Guptkashi (19 km down trek + 30 km / 6\u20138 hrs by road)",
        body: "Early morning, bathe before dawn and be at the temple by 4:45 AM for the Abhishek to Kedarnath Shiva \u2013 devotees may enter the Garbha Griha and touch or prostrate before the idol. After Darshan, trek down to Sonprayag, then drive to Guptkashi.",
        highlights: ["Overnight stay in Guptkashi."],
      },
      {
        day: 9,
        title: "Guptkashi \u2192 Badrinath (approx. 215 km / 7 hrs, HT: 3133 m)",
        body: "After breakfast, drive to Badrinath via Joshimath. On arrival, check into your hotel, freshen up and relax. The top place to visit is the sacred Shri Badarinath Dham temple, a revered high-altitude shrine dedicated to Lord Vishnu.",
        highlights: [
          { text: "Badrinath Temple, Tapt Kund (a hot spring where pilgrims bathe before entering), Bramha Kapal, Mana village (the last village of India near the border), Bheem Pul and Vyas Gufa (where sage Vyasa is said to have composed the Mahabharata).", img: [BADRINATH_1, BADRINATH_2] },
          "Overnight stay in Badrinath.",
        ],
      },
      {
        day: 10,
        title: "Badrinath \u2192 Rudraprayag \u2013 Srinagar (approx. 185 km / 6 hrs)",
        body: "Early morning, after a bath in the Taptkund, have Darshan of Badrivishal. Brahma Kapal is significant for Pinddan Shraddh of ancestors. Other nearby sights within 3 km of Badrinath include Mana, Vyas Gufa, Maatamoorti, Charanpaduka, Bhimkund and the \u201cMukh\u201d of the Saraswati River. Later, drive back to Rudraprayag / Srinagar via Joshimath.",
        highlights: [
          { text: "Rudraprayag, the sacred confluence en route back.", img: RUDRAPRAYAG },
          "Overnight stay in Rudraprayag / Srinagar.",
        ],
      },
      {
        day: 11,
        title: "Departure",
        body: "After breakfast, proceed to Delhi Airport / Railway Station by evening for your homeward journey. Tour ends.",
        highlights: [],
      },
    ],
  },
];
