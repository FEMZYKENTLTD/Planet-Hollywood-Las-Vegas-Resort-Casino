export const business = {
  name: 'Planet Hollywood Las Vegas Resort & Casino',
  category: '4-star hotel',
  address: '3667 Las Vegas Blvd S, Las Vegas, NV 89109',
  phoneDisplay: '(866) 919-7472',
  phoneHref: 'tel:+18669197472',
  mapsListing: 'https://maps.app.goo.gl/9HFfdGG4ahaVFjTg6',
  mapsDirections: 'https://www.google.com/maps/dir/?api=1&destination=Planet+Hollywood+Las+Vegas+Resort+%26+Casino%2C+3667+Las+Vegas+Blvd+S%2C+Las+Vegas%2C+NV+89109',
  officialWebsite: 'https://www.caesars.com/planet-hollywood',
  checkIn: '4:00 PM',
  checkOut: '11:00 AM',
  mapCoordinates: { latitude: 36.1099696, longitude: -115.1700646 },
  sourceChecked: '13 December 2026',
  description:
    'Overlooking the Las Vegas Strip, this sprawling high-rise casino resort is a 5-minute walk from the Bellagio fountains and 1.2 miles from Madame Tussauds Las Vegas.',
} as const;

export type Amenity = {
  label: string;
  group: 'Wellness & leisure' | 'Dining & service' | 'Room & essentials';
  icon: string;
  paid?: boolean;
};

export const amenities: Amenity[] = [
  { label: 'Outdoor pool', group: 'Wellness & leisure', icon: 'pool' },
  { label: 'Hot tub', group: 'Wellness & leisure', icon: 'hot-tub' },
  { label: 'Spa', group: 'Wellness & leisure', icon: 'spa' },
  { label: 'Fitness center', group: 'Wellness & leisure', icon: 'fitness' },
  { label: 'Restaurant', group: 'Dining & service', icon: 'restaurant' },
  { label: 'Bar', group: 'Dining & service', icon: 'bar' },
  { label: 'Room service', group: 'Dining & service', icon: 'room-service' },
  { label: 'Paid breakfast', group: 'Dining & service', icon: 'breakfast', paid: true },
  { label: 'Laundry service', group: 'Dining & service', icon: 'laundry' },
  { label: 'Business center', group: 'Dining & service', icon: 'business' },
  { label: 'Airport shuttle', group: 'Dining & service', icon: 'shuttle' },
  { label: 'Paid Wi-Fi', group: 'Room & essentials', icon: 'wifi', paid: true },
  { label: 'Paid parking', group: 'Room & essentials', icon: 'parking', paid: true },
  { label: 'Accessible', group: 'Room & essentials', icon: 'accessible' },
  { label: 'Air-conditioned', group: 'Room & essentials', icon: 'air' },
  { label: 'Pet-friendly', group: 'Room & essentials', icon: 'pet' },
  { label: 'Kid-friendly', group: 'Room & essentials', icon: 'kids' },
  { label: 'Kitchens in some rooms', group: 'Room & essentials', icon: 'kitchen' },
  { label: 'Smoke-free', group: 'Room & essentials', icon: 'smoke-free' },
];

const imageBase = 'https://lh3.googleusercontent.com/grass-cs/';

type ListingPhotoSource = {
  id: string;
  token: string;
  aspectRatio: number;
  crop?: string;
  fallbackSuffix: string;
  alt: string;
};

function listingPhoto(source: ListingPhotoSource) {
  const urlForWidth = (width: number) => {
    const height = Math.round(width / source.aspectRatio);
    return `${imageBase}${source.token}=w${width}-h${height}-k-no${source.crop ?? ''}`;
  };
  const sizes = [480, 960, 1440];

  return {
    id: source.id,
    src: urlForWidth(1440),
    srcSet: sizes.map((width) => `${urlForWidth(width)} ${width}w`).join(', '),
    fallbackSrc: `${imageBase}${source.token}${source.fallbackSuffix}`,
    alt: source.alt,
  } as const;
}

export const listingPhotos = [
  listingPhoto({
    id: 'listing-cover',
    token: 'AABkmLfjmzOQAKeTSzD7P2Q3gB6pTPIDkzZZdcL031WSVqwLgozBRTqO4rvXwW9rmv9MnEnXs9UbkjSQnQdoGiSZyFmHGfEUSfgQRqfsfmh7pb4lrV76B2jRzZrZSOrQhY996RXkGPBsFjNY11Hh',
    aspectRatio: 408 / 275,
    fallbackSuffix: '=w408-h275-k-no',
    alt: 'Photo preview displayed with the Google Maps listing for Planet Hollywood Las Vegas Resort & Casino',
  }),
  listingPhoto({
    id: 'listing-photo-one',
    token: 'AABkmLeLPiWCDIsZm87izcENF4KrpFdgNNGa7Fzh463gBQQiS_jfYmudyMXMRCPofayf59eEvM0obouFOhe5mLd-A6vUeil9ratahYVqln1JhHBgrPEW7J943NBP8_NASQXiL7diVuEk',
    aspectRatio: 114 / 120,
    crop: '-pi-0.11254019-ya0-ro0-fo100',
    fallbackSuffix: '=w114-h120-k-no-pi-0.11254019-ya0-ro0-fo100',
    alt: 'Photo from the Google Maps photo gallery for Planet Hollywood Las Vegas Resort & Casino',
  }),
  listingPhoto({
    id: 'listing-photo-two',
    token: 'AABkmLfnNz9LifpMrJAGYDDPDVdyMgpvp-iQe28ZARJuMoO9nN8ZiY9RvqbdzKmv3bvue15oefBBESIeeeLDARfa0fKg-3MtqG7b5Msa3h2IFxB6khtUN6ohP7h3saFIzW-vKnqg2B68',
    aspectRatio: 114 / 120,
    crop: '-pi-21.726076-ya272-ro-0-fo100',
    fallbackSuffix: '=w114-h120-k-no-pi-21.726076-ya272-ro-0-fo100',
    alt: 'Photo from the Google Maps photo gallery for Planet Hollywood Las Vegas Resort & Casino',
  }),
  listingPhoto({
    id: 'listing-photo-three',
    token: 'AABkmLd0GMHgaeMS9r8dVT9EBfbq3NiyDBrqk1oZnSVpvb_wSRWXcwUfSwH9ghozfliTYLEBbMcpCO1G_fiHnqL9s1-bDfvMO1YJoBYj2ZTol9jXZuudaS4koXIVJNRK6O956E4reau2Tg',
    aspectRatio: 160 / 120,
    fallbackSuffix: '=w160-h120-k-no',
    alt: 'Photo from the Google Maps photo gallery for Planet Hollywood Las Vegas Resort & Casino',
  }),
] as const;
