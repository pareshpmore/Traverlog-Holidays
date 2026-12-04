// Promo posters + the title/keywords the trip search matches against.
import promo1 from '../assets/imgs/promo1.jpeg';
import promo2 from '../assets/imgs/promo2.jpeg';
import promo3 from '../assets/imgs/promo3.jpeg';
import promo4 from '../assets/imgs/promo4.jpeg';
import promo5 from '../assets/imgs/promo5.jpeg';
import promo6 from '../assets/imgs/promo6.jpeg';
import promo7 from '../assets/imgs/promo7.jpeg';
import promo8 from '../assets/imgs/promo8.jpeg';
import promo9 from '../assets/imgs/promo9.jpeg';
import promo10 from '../assets/imgs/promo10.jpg';
import promo11 from '../assets/imgs/promo11.jpg';
import promo12 from '../assets/imgs/promo12.jpg';
import promo13 from '../assets/imgs/promo13.jpeg';
import promo14 from '../assets/imgs/promo14.jpeg';
import promo15 from '../assets/imgs/promo15.jpeg';
import promo16 from '../assets/imgs/promo16.jpeg';
import promo17 from '../assets/imgs/promo17.jpeg';
import promo18 from '../assets/imgs/promo18.jpeg';
import promo19 from '../assets/imgs/promo19.jpeg';
import promo20 from '../assets/imgs/promo20.png';
import promo21 from '../assets/imgs/promo21.png';
import promo22 from '../assets/imgs/promo22.png';
import promo23 from '../assets/imgs/promo23.png';
import promo24 from '../assets/imgs/promo24.png';
import promo25 from '../assets/imgs/promo25.png';
import promo26 from '../assets/imgs/promo26.png';
import promo27 from '../assets/imgs/promo27.png';
import promo28 from '../assets/imgs/promo28.png';
import egypt from '../assets/imgs/egypt.jpeg';
import hongkong from '../assets/imgs/hongkong.jpeg';
import japan from '../assets/imgs/japan.jpeg';

// National = trips within India. International = trips abroad.
// (Classified by looking at each promo poster.)
// `title` + `keywords` are what the search box matches against.
export const nationalTrips = [
  { img: promo1,  title: 'Char Dham Yatra', keywords: 'uttarakhand yamunotri gangotri kedarnath badrinath haridwar rishikesh pilgrimage' },
  { img: promo3,  title: 'Leh-Ladakh', keywords: 'ladakh leh nubra pangong khardung la jammu kashmir mountains' },
  { img: promo4,  title: 'Meghalaya', keywords: 'shillong cherrapunji sohra dawki living root bridge guwahati north east waterfalls' },
  { img: promo5,  title: 'Arunachal Pradesh', keywords: 'tawang dirang bomdila sela pass ziro kaziranga guwahati north east' },
  { img: promo7,  title: 'Arunachal Pradesh', keywords: 'tawang dirang bomdila sela pass ziro kaziranga guwahati north east' },
  { img: promo8,  title: 'Adventure Himachal', keywords: 'himachal shimla kufri kullu manali solang rohtang atal tunnel paragliding rafting' },
  { img: promo14, title: 'Gujarat Darshan', keywords: 'gujarat statue of unity somnath dwarka sabarmati gir lion' },
  { img: promo20, title: 'Kanchipuram & Mahabalipuram', keywords: 'tamil nadu chennai temples south india heritage' },
  { img: promo24, title: 'Andaman Dream Escape', keywords: 'andaman port blair havelock neil island beach' },
  { img: promo28, title: 'Kerala - Kanyakumari', keywords: 'kerala kanyakumari munnar alleppey houseboat kochi kovalam trivandrum' },
];

export const internationalTrips = [
  { img: promo2,   title: 'Thailand - Chiang Mai & Chiang Rai', keywords: 'thailand adventure elephant zipline' },
  { img: promo6,   title: 'Romantic Bali Holiday', keywords: 'bali indonesia honeymoon couple nusa penida' },
  { img: promo9,   title: 'La Tomatina Spain', keywords: 'spain tomatina festival valencia barcelona madrid europe' },
  { img: promo10,  title: 'Explore Taiwan', keywords: 'taiwan taipei kaohsiung kenting asia' },
  { img: promo11,  title: 'Explore China', keywords: 'china beijing shanghai yiwu hangzhou great wall asia' },
  { img: promo12,  title: 'Vietnam Delight', keywords: 'vietnam hanoi sapa da nang halong bay asia' },
  { img: promo13,  title: 'Italy Luxury Escape', keywords: 'italy rome florence pisa venice milan lake como europe' },
  { img: promo15,  title: 'Iceland', keywords: 'iceland northern lights reykjavik europe' },
  { img: promo16,  title: 'Bintan Island Honeymoon', keywords: 'bintan indonesia singapore honeymoon couple' },
  { img: promo17,  title: 'Paris & Switzerland', keywords: 'paris france switzerland europe eiffel titlis jungfraujoch' },
  { img: promo18,  title: 'La Tomatina Bachelor Party', keywords: 'spain tomatina ibiza seville barcelona madrid bachelor europe' },
  { img: promo19,  title: 'Langkawi + Kuala Lumpur Honeymoon', keywords: 'malaysia langkawi kuala lumpur honeymoon couple asia' },
  { img: promo21,  title: 'Diwali in Sapa - Hanoi', keywords: 'vietnam sapa hanoi diwali halong asia' },
  { img: promo22,  title: 'Greece Bachelor Party', keywords: 'greece athens mykonos paros bachelor europe' },
  { img: promo23,  title: 'Mauritius', keywords: 'mauritius island beach africa honeymoon' },
  { img: promo25,  title: 'Croatia Bachelor Party', keywords: 'croatia split hvar europe bachelor yacht' },
  { img: promo26,  title: 'Tanzania + Zanzibar', keywords: 'tanzania zanzibar africa safari wildlife' },
  { img: promo27,  title: 'Kruger Wildlife Safari', keywords: 'south africa kruger cape town johannesburg safari wildlife' },
  { img: egypt,    title: 'Wonders of Egypt', keywords: 'egypt cairo pyramids luxor aswan africa new year christmas' },
  { img: hongkong, title: 'Hong Kong', keywords: 'hong kong macau disneyland asia' },
  { img: japan,    title: 'Japan Group Tour', keywords: 'japan tokyo osaka kyoto mount fuji asia' },
];

// Every promo in its original poster order (promo1 … promo28, egypt, hongkong, japan).
const PROMO_ORDER = [
  promo1, promo2, promo3, promo4, promo5, promo6, promo7, promo8, promo9, promo10,
  promo11, promo12, promo13, promo14, promo15, promo16, promo17, promo18, promo19, promo20,
  promo21, promo22, promo23, promo24, promo25, promo26, promo27, promo28,
  egypt, hongkong, japan,
];
const tripByImg = new Map([...nationalTrips, ...internationalTrips].map(t => [t.img, t]));
export const allTrips = PROMO_ORDER.map(img => tripByImg.get(img));
