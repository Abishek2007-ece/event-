const productSeeds = [
  ['Aurelia Silk Evening Gown','Women','Dresses',125000,18], ['Noir Tailored Blazer','Women','Jackets',98000,4], ['Élan Satin Evening Dress','Women','Dresses',112000,11], ['Solenne Silk Blouse','Women','Tops',46500,24],
  ['Milano Wool Overcoat','Men','Outerwear',145000,9], ['Sable Cashmere Knit','Men','Knitwear',68500,28], ['Cavalier Cotton Shirt','Men','Shirts',38500,31], ['Atelier Pleated Trousers','Men','Trousers',52000,14],
  ['Celeste Leather Shoulder Bag','Bags','Shoulder Bags',168000,12], ['Aria Structured Handbag','Bags','Handbags',195000,6], ['Obsidian Leather Weekender','Bags','Travel',215000,3], ['Velvet Evening Clutch','Bags','Clutches',76000,0],
  ['Vanta Leather Sneakers','Shoes','Sneakers',69500,3], ['Veyora Signature Loafers','Shoes','Loafers',84500,17], ['Luna Sculpted Heel','Shoes','Heels',73500,7], ['Terrace Suede Boot','Shoes','Boots',92000,0],
  ['Roma Leather Belt','Accessories','Belts',28500,4], ['Mirage Silk Scarf','Accessories','Scarves',22000,26], ['Aurex Chronograph Watch','Accessories','Watches',118000,8], ['Lumière Chain Bracelet','Jewellery','Bracelets',42500,16],
  ['Éclat Eau de Parfum','Fragrance','Eau de Parfum',18500,35], ['Maison Noir Candle Set','Home','Candles',14500,21], ['Jardin Tableware Set','Home','Tableware',36500,10], ['Mini Atelier Knit Set','Kids','Baby',19500,19],
];

const unsplash = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=80`;

// One source of truth: each Veyora catalogue item owns a stable editorial image.
export const productImages = {
  'product-001': unsplash('photo-1490481651871-ab68de25d43d'),
  'product-002': unsplash('photo-1515886657613-9f3515b0c78f'),
  'product-003': unsplash('photo-1539109136881-3be0616acf4b'),
  'product-004': unsplash('photo-1485968579580-b6d095142e6e'),
  'product-005': unsplash('photo-1507679799987-c73779587ccf'),
  'product-006': unsplash('photo-1516762689617-e1cffcef479d'),
  'product-007': unsplash('photo-1598032895397-b9472444bf93'),
  'product-008': unsplash('photo-1473966968600-fa801b869a1a'),
  'product-009': unsplash('photo-1584917865442-de89df76afd3'),
  'product-010': unsplash('photo-1594223274512-ad4803739b7c'),
  'product-011': unsplash('photo-1553062407-98eeb64c6a62'),
  'product-012': unsplash('photo-1566150905458-1bf1fc113f0d'),
  'product-013': unsplash('photo-1542291026-7eec264c27ff'),
  'product-014': unsplash('photo-1549298916-b41d501d3772'),
  'product-015': unsplash('photo-1543163521-1bf539c55dd2'),
  'product-016': unsplash('photo-1608256246200-53e635b5b65f'),
  'product-017': unsplash('photo-1624222247344-550fb60583dc'),
  'product-018': unsplash('photo-1582142306909-195724d33ffc'),
  'product-019': unsplash('photo-1524805444758-089113d48a6d'),
  'product-020': unsplash('photo-1617038260897-41a1f14a8ca0'),
  'product-021': unsplash('photo-1541643600914-78b084683601'),
  'product-022': unsplash('photo-1603006905003-be475563bc59'),
  'product-023': unsplash('photo-1603199506016-b9a594b593c0'),
  'product-024': unsplash('photo-1519238360530-b7c0c3d807a4'),
};

export const products = productSeeds.map(([name, category, subcategory, price, stock], index) => ({
  id: `product-${String(index + 1).padStart(3, '0')}`, name, sku: `VEY-${category.slice(0, 3).toUpperCase()}-${String(index + 1).padStart(3, '0')}`,
  category, subcategory, collection: index < 16 ? 'Autumn Winter 2026' : 'Signature Edit', description: `${name}, crafted with Veyora’s considered attention to material and silhouette.`, price, compareAtPrice: Math.round(price * 1.12), currency: 'INR', images: [productImages[`product-${String(index + 1).padStart(3, '0')}`]], sizes: ['XS','S','M','L'], colors: ['Noir','Ivory'], material: category === 'Bags' ? 'Italian leather' : 'Premium natural fibre', stock, lowStockThreshold: 5, status: index === 22 ? 'draft' : index === 23 ? 'archived' : 'active', rating: 4.2 + (index % 8) / 10, reviewCount: 9 + index * 3, createdAt: '2026-05-01', updatedAt: '2026-08-21',
}));

const customerSeeds = ['Aarav Mehta','Ananya Kapoor','Rohan Malhotra','Ishita Sharma','Kabir Khanna','Diya Rao','Arjun Menon','Meera Iyer','Vivaan Shah','Sara Kapoor','Aditya Nair','Naina Bedi','Reyansh Gupta','Tara Desai','Kian Patel','Maya Chen','Oliver Grant','Sofia Rossi','Emilia Clarke','Luca Moretti','Zoya Siddiqui','Neil D’Souza','Aisha Khan','Devika Reddy','Ira Banerjee'];
export const customers = customerSeeds.map((name, index) => ({ id: `customer-${String(index + 1).padStart(3, '0')}`, name, email: `${name.toLowerCase().replace(/[^a-z]/g, '.').replace(/\.+/g,'.').replace(/^\.|\.$/g,'')}@example.com`, phone: `+91 98${String(12000000 + index * 34891).slice(-8)}`, city: ['Mumbai','Delhi','Bengaluru','Kolkata','Chennai','Pune','London','Milan'][index % 8], country: index > 15 ? ['United Kingdom','Italy','Singapore'][index % 3] : 'India', avatar: name.split(' ').map(x => x[0]).join(''), joinedDate: `2026-0${(index % 5) + 2}-${String((index * 3) % 25 + 1).padStart(2,'0')}`, status: index === 18 ? 'Inactive' : 'Active' }));

const statusSequence = ['delivered','delivered','shipped','processing','packed','delivered','pending','cancelled','delivered','refunded'];
export const orders = Array.from({ length: 42 }, (_, index) => {
  const itemOne = products[(index * 5 + 2) % products.length]; const itemTwo = products[(index * 7 + 8) % products.length]; const quantityOne = index % 7 === 0 ? 2 : 1; const items = [{ productId: itemOne.id, quantity: quantityOne, price: itemOne.price }, ...(index % 3 === 0 ? [{ productId: itemTwo.id, quantity: 1, price: itemTwo.price }] : [])];
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0); const discount = index % 6 === 0 ? Math.round(subtotal * .1) : 0; const taxable = subtotal - discount; const tax = Math.round(taxable * .18); const shipping = taxable > 25000 ? 0 : 1200;
  const day = String(28 - (index % 26)).padStart(2, '0');
  return { id: `order-${String(index + 1).padStart(3, '0')}`, orderNumber: `VY-${10042 - index}`, customerId: customers[index % customers.length].id, items, subtotal, discount, tax, shipping, total: taxable + tax + shipping, paymentStatus: statusSequence[index % 10] === 'cancelled' ? 'failed' : statusSequence[index % 10] === 'refunded' ? 'refunded' : 'paid', paymentMethod: ['Card','UPI','Net Banking','Wallet'][index % 4], orderStatus: statusSequence[index % 10], shippingAddress: 'Veyora House, 14 Atelier Lane', billingAddress: 'Veyora House, 14 Atelier Lane', createdAt: `2026-08-${day}T${String(9 + index % 10).padStart(2,'0')}:20:00`, updatedAt: `2026-08-${day}T16:00:00` };
});

export const categories = ['Women','Men','Bags','Shoes','Accessories','Jewellery','Fragrance','Home','Kids'].map(name => ({ name, products: products.filter(p => p.category === name).length, subcategories: [...new Set(products.filter(p => p.category === name).map(p => p.subcategory))] }));
export const coupons = [
  ['VEYORA10','A welcome saving on the signature edit','percentage',10,'Active'], ['WELCOME15','First purchase welcome reward','percentage',15,'Active'], ['LUXE20','Private client seasonal reward','percentage',20,'Active'], ['FESTIVE25','Festive gifting promotion','percentage',25,'Scheduled'], ['FIRSTORDER','A fixed saving on first order','fixed',5000,'Active'], ['VIP10','Private client loyalty reward','percentage',10,'Active'], ['SUMMER15','Summer edit promotion','percentage',15,'Expired'], ['ARCHIVE10','Archive collection offer','percentage',10,'Disabled'],
].map(([code, description, type, value, status], i) => ({ id: `coupon-${i+1}`, code, description, type, value, minimumOrderValue: 25000, maximumDiscount: type === 'percentage' ? 20000 : null, usageLimit: 100 + i * 50, usedCount: 8 + i * 11, startDate: '2026-07-01', endDate: status === 'Expired' ? '2026-07-31' : '2026-12-31', status, applicableCategories: ['All'] }));

export const formatCurrency = amount => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
export const statusStyle = status => ({ delivered: 'success', shipped: 'brand', processing: 'warning', packed: 'warning', pending: 'warning', cancelled: 'danger', refunded: 'danger', active: 'success', draft: 'warning', archived: 'neutral', 'In Stock': 'success', 'Low Stock': 'warning', 'Out of Stock': 'danger', Active: 'success', Scheduled: 'warning', Expired: 'neutral', Disabled: 'danger' }[status] || 'neutral');
