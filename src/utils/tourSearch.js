import { TOURS as maharashtraTours } from '../pages/domestic/maharashtra/Toursdata.js';
import { TOURS as rajasthanTours } from '../pages/domestic/rajasthan/toursData.js';
import { TOURS as keralaTours } from '../pages/domestic/kerala/toursData.js';
import { TOURS as coorgOotyTours } from '../pages/domestic/coorgooty/toursData.js';
import { TOURS as tamilNaduTours } from '../pages/domestic/tamilnadu/toursData.js';
import { TOURS as karnatakaTours } from '../pages/domestic/karnataka/toursData.js';
import { TOURS as odishaTours } from '../pages/domestic/odisa/toursData.js';
import { TOURS as sikkimTours } from '../pages/domestic/sikkim/toursData.js';
import { TOURS as gujaratTours } from '../pages/domestic/gujrat/toursData.js';

const TOUR_GROUPS = [
  { tours: maharashtraTours, path: '/domestic/maharashtra' },
  { tours: rajasthanTours, path: '/domestic/rajasthan' },
  { tours: keralaTours, path: '/domestic/kerala' },
  { tours: coorgOotyTours, path: '/domestic/coorg-ooty' },
  { tours: tamilNaduTours, path: '/domestic/tamilnadu' },
  { tours: karnatakaTours, path: '/domestic/karnataka' },
  { tours: odishaTours, path: '/domestic/odisha' },
  { tours: sikkimTours, path: '/domestic/sikkim' },
  { tours: gujaratTours, path: '/domestic/gujarat' },
];

const normalize = (value = '') => String(value).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const words = (value) => normalize(value).split(' ').filter(Boolean);

const distance = (first, second) => {
  const previous = Array.from({ length: second.length + 1 }, (_, index) => index);
  for (let row = 1; row <= first.length; row += 1) {
    let diagonal = previous[0];
    previous[0] = row;
    for (let column = 1; column <= second.length; column += 1) {
      const saved = previous[column];
      previous[column] = Math.min(
        previous[column] + 1,
        previous[column - 1] + 1,
        diagonal + (first[row - 1] === second[column - 1] ? 0 : 1),
      );
      diagonal = saved;
    }
  }
  return previous[second.length];
};

const isCloseWord = (queryWord, candidateWord) => {
  if (candidateWord.startsWith(queryWord) && queryWord.length >= 2) return true;
  if (queryWord.startsWith(candidateWord) && candidateWord.length >= 3) return true;
  const allowedDistance = queryWord.length <= 4 ? 1 : Math.max(1, Math.floor(queryWord.length * 0.25));
  return distance(queryWord, candidateWord) <= allowedDistance;
};

export const getDurationDays = (pkg) => {
  if (typeof pkg?.duration?.days === 'number') return pkg.duration.days;
  if (typeof pkg?.duration?.days === 'string') return Number.parseInt(pkg.duration.days, 10) || 9999;
  if (typeof pkg?.duration?.nights === 'number') return pkg.duration.nights + 1;
  const match = String(pkg?.duration || '').match(/(\d+)\s*(?:n|days?)/i);
  return match ? Number(match[1]) : 9999;
};

export const getSearchableValues = (pkg) => {
  const itinerary = Array.isArray(pkg?.itinerary)
    ? pkg.itinerary.flatMap((day) => [day?.title, day?.description, day?.body, day?.hotel, ...(day?.highlights || []).map((item) => item?.text || item)])
    : [];
  return [pkg?.name, pkg?.title, pkg?.description, pkg?.tagline, pkg?.category, pkg?.type, pkg?.destination, pkg?.location, pkg?.place, pkg?.region, pkg?.slug, ...itinerary].filter(Boolean);
};

export const fallbackPackages = TOUR_GROUPS.flatMap(({ tours, path }) => tours.map((tour) => ({
  id: tour.id,
  name: tour.title,
  description: tour.tagline,
  category: 'domestic',
  type: 'tour',
  destination: tour.region,
  location: tour.region,
  place: tour.region,
  slug: tour.id,
  duration: tour.duration,
  itinerary: tour.itinerary,
  images: Array.isArray(tour.images) ? tour.images.map((image) => image?.src || image) : [],
  path,
})));

export const matchesTourSearch = (pkg, query) => {
  const normalizedQuery = normalize(query);
  if (!normalizedQuery) return false;
  const searchable = getSearchableValues(pkg);
  if (searchable.some((value) => normalize(value).includes(normalizedQuery))) return true;

  const candidateWords = searchable.flatMap(words);
  return words(normalizedQuery).every((queryWord) => candidateWords.some((candidate) => isCloseWord(queryWord, candidate)));
};

export const getSearchCorrection = (query, packages = fallbackPackages) => {
  const queryWords = words(query);
  if (queryWords.length !== 1 || queryWords[0].length < 2) return '';
  const queryWord = queryWords[0];
  const candidates = [...new Set(packages.flatMap(getSearchableValues).flatMap(words))];
  const correction = candidates.find((candidate) => candidate !== queryWord && isCloseWord(queryWord, candidate));
  return correction ? correction.replace(/\b\w/g, (letter) => letter.toUpperCase()) : '';
};
