import React from 'react';
import { PromoGallery } from './PromotionalPackages';
import { internationalTrips } from './promoTrips';

// International Holidays: the same promo posters as Promotional Packages,
// filtered to trips outside India.
const InternationalHolidays = () => (
  <PromoGallery
    trips={internationalTrips}
    badge="✦ Explore the World"
    title="International Holidays"
    subtitle="Handpicked holiday packages to destinations around the world"
    searchPlaceholder="Search trips — e.g. Bali, Europe, Japan, honeymoon"
  />
);

export default InternationalHolidays;
