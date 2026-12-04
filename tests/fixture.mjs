// Writes two sample hotels in place of the Airtable content (data/fetch-content.mjs).
// CI builds with this, so Dependabot pull requests need no Airtable secrets.
import fs from 'fs';
import sharp from 'sharp';

const base = {
    country: 'Germany', description: 'A sample entry for the CI build.', visited: true,
    amenities: ['Breakfast'], imageCopyright: 'CI', links: { bookingCom: 'https://example.com', hotel: 'https://example.com' },
};
const hotels = [
    { ...base, id: 'ci-hotel', name: 'CI Hotel', city: 'Hamburg', housingType: 'Hotel', vacationType: 'City', rooms: 24,
        coordinates: { lat: 53.55, long: 9.99 }, images: [{ url: 'ci-hotel-0.jpg', width: 1200, height: 800 }] },
    { ...base, id: 'ci-apartment', name: 'CI Apartment', city: 'Lübeck', housingType: 'Apartment', vacationType: 'Beach', rooms: 3,
        coordinates: { lat: 53.87, long: 10.69 }, images: [{ url: 'ci-apartment-0.jpg', width: 1200, height: 800 }] },
];
const preview = h => ({ id: h.id, name: h.name, city: h.city, country: h.country, housingType: h.housingType,
    vacationType: h.vacationType, visited: h.visited, coordinates: h.coordinates, image: h.images[0] });

fs.mkdirSync('public/images/hotels', { recursive: true });
for (const h of hotels) {
    await sharp({ create: { width: 1200, height: 800, channels: 3, background: '#c8a27a' } }).jpeg().toFile(`public/images/hotels/${h.images[0].url}`);
}
fs.writeFileSync('data/hotels.json', JSON.stringify(hotels.map(h => ({
    ...h,
    nearby: hotels.filter(o => o.id !== h.id).map(o => ({ ...preview(o), coordinates: undefined, distance: 60 })),
})), null, 2));
fs.writeFileSync('data/hotels-preview.json', JSON.stringify(hotels.map(preview), null, 2));
fs.writeFileSync('data/countries.json', JSON.stringify(['Germany']));
fs.writeFileSync('data/room-distribution.json', JSON.stringify({ minimum: 24, maximum: 24, distribution: [0, 0, 1] }));
console.log('Wrote fixture content for ' + hotels.length + ' hotels');
