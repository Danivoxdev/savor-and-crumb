(function () {
const business = {
  name: 'Savor & Crumb',
  whatsapp: '2347052087418',
  phone: '+2347052087418',
  address: 'Wuse 2, Abuja, Nigeria',
  hours: 'Mon–Sat 9am–8pm · Sun 12pm–6pm',
};

/*
  PHOTOS PER DISH
  Every dish shows the photos listed in its "images" array.
  To add your own extra photos for a dish, save them in an "images/dishes" folder
  named after the dish id, then raise that dish's "extraPhotos" number:
    images/dishes/jollof-1.jpg, images/dishes/jollof-2.jpg ...
  Example: extraPhotos: 2  ->  the site also loads jollof-1.jpg and jollof-2.jpg.
*/
const photos = {
  jollofPlatter: 'images/jollof-platter.jpg',
  jollofHero: 'images/jollof-hero.jpg',
  grillPlatter: 'images/grill-platter.jpg',
  suya: 'images/suya.jpg',
  chopsSpread: 'images/chops-spread.jpg',
  smallChops: 'images/small-chops.jpg',
  cake: 'images/cake.jpg',
  cakesPastries: 'images/cakes-pastries.jpg',
};

const products = [
  { id: 'jollof', name: 'Smoky Jollof & Chicken', description: 'Party-style jollof, grilled chicken and sweet golden plantain.', category: 'Meals', price: 5500, serves: 'Serves 1', includes: ['Smoky party jollof rice', 'Grilled chicken', 'Golden fried plantain'], available: true, popular: true, featured: true, tags: ['Customer favorite'], images: [photos.jollofPlatter, photos.jollofHero], extraPhotos: 0 },
  { id: 'jollof-tray', name: 'Party Jollof Tray', description: 'A generous tray of smoky jollof with chicken and plantain, made for sharing.', category: 'Meals', price: 22000, serves: 'Serves 4–5', includes: ['Large tray of party jollof', 'Grilled chicken pieces', 'Plantain to share'], available: true, popular: true, featured: false, tags: ['Great for groups'], images: [photos.jollofHero, photos.jollofPlatter], extraPhotos: 0 },
  { id: 'suya', name: 'Signature Beef Suya', description: 'Flame-grilled beef, our signature spice and fresh crunchy sides.', category: 'Grills', price: 6000, serves: 'Serves 1–2', includes: ['Flame-grilled spiced beef', 'Fresh onions and tomatoes', 'Cool cucumber slices'], available: true, popular: true, featured: true, tags: ['Fresh off the grill'], images: [photos.grillPlatter, photos.suya], extraPhotos: 0 },
  { id: 'suya-skewers', name: 'Suya Skewer Pack', description: 'Spiced beef skewers grilled over the flame and packed to share.', category: 'Grills', price: 9500, serves: 'Serves 2–3', includes: ['Spiced beef suya skewers', 'Extra suya spice on the side'], available: true, popular: false, featured: false, tags: ['Spicy & smoky'], images: [photos.suya, photos.grillPlatter], extraPhotos: 0 },
  { id: 'chops', name: 'The Small Chops Box', description: 'Crispy samosas, spring rolls, puff-puff and peppered chicken.', category: 'Small Chops', price: 4500, serves: 'Serves 1–2', includes: ['Samosas and spring rolls', 'Puff-puff', 'Peppered chicken'], available: true, popular: true, featured: true, tags: ['Perfect for sharing'], images: [photos.chopsSpread, photos.smallChops], extraPhotos: 0 },
  { id: 'chops-platter', name: 'Party Small Chops Platter', description: 'A golden sharing platter for gatherings, with a little of everything.', category: 'Small Chops', price: 18000, serves: 'Serves 8–10', includes: ['Golden small chops assortment', 'Dips and sides', 'Sharing platter'], available: true, popular: false, featured: false, tags: ['Party favourite'], images: [photos.smallChops, photos.chopsSpread], extraPhotos: 0 },
  { id: 'cake', name: 'Strawberry Celebration Cake', description: 'Soft vanilla layers, silky buttercream and fresh strawberries.', category: 'Cakes & Desserts', price: 28000, serves: 'Made to order', includes: ['Soft vanilla layers', 'Silky buttercream', 'Fresh strawberries'], available: true, popular: false, featured: true, custom: true, tags: ['Made to order'], images: [photos.cake, photos.cakesPastries], extraPhotos: 0 },
  { id: 'bakes-box', name: 'Cake & Pastry Treat Box', description: 'Caramel and chocolate cupcakes with rich chocolate cake slices in one box.', category: 'Cakes & Desserts', price: 12000, serves: 'Serves 3–4', includes: ['Caramel and chocolate cupcakes', 'Rich chocolate cake slices', 'Sweet treats to share'], available: true, popular: true, featured: false, tags: ['Sweet treats'], images: [photos.cakesPastries, photos.cake], extraPhotos: 1 },
];

// Add the optional extra photos each dish owns (see note above).
products.forEach(p => {
  for (let n = 1; n <= (p.extraPhotos || 0); n++) p.images.push(`images/dishes/${p.id}-${n}.jpg`);
});

const money = value => '₦' + Number(value).toLocaleString('en-NG');
function orderTotal(cart) {
  return products.reduce((sum, product) => sum + product.price * (cart[product.id] || 0), 0);
}
function orderMessage(cart, fields) {
  const rows = products.filter(p => cart[p.id]).map(p => `${cart[p.id]} × ${p.name} — ${money(p.price * cart[p.id])}`);
  return `Hello Savor & Crumb, I would like to place an order:\n\n${rows.join('\n')}\n\nEstimated food total: ${money(orderTotal(cart))}\nName: ${fields.name}\nPhone: ${fields.phone}\n${fields.fulfilment}: ${fields.location || 'Pickup location to be confirmed'}\nNotes: ${fields.notes || 'None'}\n\nPlease confirm availability, final prices and any delivery fee.`;
}
window.SavorData = { business, products, money, orderTotal, orderMessage };
})();
