import { Product } from '../types';
import { LOCAL_IMAGES } from './productImageMap';

export const SNACKS_PRODUCTS: Product[] = [
  // ==========================================
  // CHIPS & WAFERS (5 Items)
  // ==========================================
  {
    id: 'conf-chips-salted',
    name: 'Classic Salted Potato Chips',
    hindiName: 'क्लासिक साल्टेड पोटैटो चिप्स',
    category: 'confectionery',
    subCategory: 'chips',
    description: 'Thinly sliced golden potatoes fried to crisp perfection and seasoned with iodized Himalayan rock salt.',
    price: 40,
    weight: '120g Pack',
    image: LOCAL_IMAGES.potatoChips,
    badge: 'Crunchy Classic',
    rating: 4.7,
    reviewsCount: 180,
    isVeg: true,
    ingredients: ['Selected Potatoes', 'Edible Vegetable Oil', 'Iodized Salt', 'Rock Salt']
  },
  {
    id: 'conf-banana-chips',
    name: 'Kerala Banana Chips (Salted/Masala)',
    hindiName: 'केरल बनाना चिप्स (खस्ता)',
    category: 'confectionery',
    subCategory: 'chips',
    description: 'Crisp raw Nendran bananas deep fried in pure cold-pressed coconut oil, lightly sprinkled with turmeric and salt.',
    price: 120,
    weight: '200g Pouch',
    image: LOCAL_IMAGES.bananaChips,
    badge: 'Pure Coconut Oil',
    rating: 4.9,
    reviewsCount: 230,
    isVeg: true,
    ingredients: ['Raw Nendran Bananas', 'Cold-Pressed Coconut Oil', 'Turmeric', 'Rock Salt']
  },

  // ==========================================
  // PACKAGED NAMKEEN & SAVORIES (12 Items)
  // ==========================================
  {
    id: 'conf-mini-samosa',
    name: 'Fresh Punjabi Mini Samosa',
    hindiName: 'पंजाबी खस्ता मिनी समोसा',
    category: 'confectionery',
    subCategory: 'namkeen',
    description: 'Samosa image only. Golden triangular crisp samosas stuffed with spiced potatoes, peas, cashew bits, and sweet-sour festive masala.',
    price: 120,
    weight: '250g Pack',
    image: LOCAL_IMAGES.samosa,
    badge: 'Samosa Special',
    rating: 4.9,
    reviewsCount: 260,
    isVeg: true,
    ingredients: ['Flaky Wheat Crust', 'Spiced Potatoes & Peas', 'Cashew Crumbles', 'Cumin', 'Fennel', 'Mint & Tamarind Chutney']
  },
  {
    id: 'conf-mini-kachori',
    name: 'Khasta Moong Dal Kachori',
    hindiName: 'खस्ता मूँग दाल कचौरी',
    category: 'confectionery',
    subCategory: 'namkeen',
    description: 'Kachori image only. Bite-sized crisp flaky pastry spheres stuffed with a rich filling of spiced moong dal, crushed cashews, and aromatic spices.',
    price: 130,
    weight: '250g Pack',
    image: LOCAL_IMAGES.kachori,
    badge: 'Kachori Special',
    rating: 4.9,
    reviewsCount: 245,
    isVeg: true,
    ingredients: ['Refined Flour (Maida)', 'Desi Ghee Crust', 'Yellow Moong Dal', 'Fennel Seeds', 'Dry Mango Spices', 'Raisins']
  },
  {
    id: 'conf-bikaneri-bhujia',
    name: 'Bikaneri Bhujia',
    hindiName: 'शाही बीकानेरी भुजिया',
    category: 'confectionery',
    subCategory: 'namkeen',
    description: 'Namkeen image only. Iconic thin crispy savory noodles made from dew bean (moth dal) and besan with black pepper and cardamom punch.',
    price: 110,
    weight: '400g Pack',
    image: LOCAL_IMAGES.bikaneriNamkeen,
    badge: 'Namkeen Special',
    rating: 4.9,
    reviewsCount: 420,
    isVeg: true,
    ingredients: ['Moth Dal Flour', 'Gram Flour', 'Ground Black Pepper', 'Cardamom', 'Clove Powder', 'Salt']
  },
  {
    id: 'conf-shahi-navratan',
    name: 'Shahi Navratan Mixture',
    hindiName: 'शाही नवरतन मिक्सचर',
    category: 'confectionery',
    subCategory: 'namkeen',
    description: 'Royal savory blend of crunchy cashews, roasted peanuts, cornflakes, fried peas, and spiced sev.',
    price: 125,
    weight: '350g Pack',
    image: LOCAL_IMAGES.navratanMixture,
    badge: '9 Royal Ingredients',
    rating: 4.8,
    reviewsCount: 290,
    isVeg: true,
    ingredients: ['Cashews', 'Peanuts', 'Cornflakes', 'Gram Flour Sev', 'Green Peas', 'Raisins', 'Chaat Masala']
  },

  // ==========================================
  // CHOCOLATES & CONFECTIONERY (10 Items)
  // ==========================================
  {
    id: 'conf-dairy-milk-silk',
    name: 'Cadbury Dairy Milk Silk',
    hindiName: 'कैडबरी डेयरी मिल्क सिल्क',
    category: 'confectionery',
    subCategory: 'chocolate',
    description: 'Dairy Milk chocolate image only. Silky smooth, rich milk chocolate that melts like velvet on the tongue. The gold standard of cocoa goodness.',
    price: 175,
    weight: '150g Bar',
    image: LOCAL_IMAGES.dairyMilk,
    badge: 'Dairy Milk Special',
    rating: 4.9,
    reviewsCount: 340,
    isVeg: true,
    ingredients: ['Sugar', 'Milk Solids', 'Cocoa Butter', 'Cocoa Solids', 'Emulsifiers']
  },
  {
    id: 'conf-kitkat-4finger',
    name: 'Nestle KitKat (4-Finger)',
    hindiName: 'नेस्ले किटकैट (4 फिंगर)',
    category: 'confectionery',
    subCategory: 'chocolate',
    description: 'KitKat image only. Crispy wafer fingers layered with rich melted milk chocolate for the ultimate break-time crunch.',
    price: 50,
    weight: '38.5g Bar',
    image: LOCAL_IMAGES.kitkat,
    badge: 'KitKat Special',
    rating: 4.8,
    reviewsCount: 190,
    isVeg: true,
    ingredients: ['Crisp Wafer', 'Milk Chocolate', 'Wheat Flour', 'Cocoa Butter', 'Vanilla Extract']
  },
  {
    id: 'conf-cadbury-perk',
    name: 'Cadbury Perk Chocolate Wafer Bar',
    hindiName: 'कैडबरी पर्क चॉकलेट वेफर बार',
    category: 'confectionery',
    subCategory: 'chocolate',
    description: 'Perk image only. Crisp light wafer bar covered in smooth milk chocolate for an airy, crunchy chocolate snack.',
    price: 40,
    weight: '40g Bar',
    image: LOCAL_IMAGES.perk,
    badge: 'Perk Special',
    rating: 4.8,
    reviewsCount: 215,
    isVeg: true,
    ingredients: ['Crispy Light Wafer', 'Cadbury Milk Chocolate', 'Cocoa Solids', 'Sugar', 'Vanilla']
  },
  {
    id: 'conf-assorted-candy',
    name: 'Tangy Fruit Candies & Toffees Pack',
    hindiName: 'रंगीन फ्रूट कैंडीज व टॉफी पैक',
    category: 'confectionery',
    subCategory: 'chocolate',
    description: 'Candy image only. Assorted colorful fruit candies and tangy toffees in mouthwatering mango, orange, strawberry, and lemon flavors.',
    price: 60,
    weight: '150g Pack',
    image: LOCAL_IMAGES.candy,
    badge: 'Candy Special',
    rating: 4.7,
    reviewsCount: 190,
    isVeg: true,
    ingredients: ['Fruit Flavors (Mango, Orange, Strawberry)', 'Liquid Glucose', 'Citric Acid', 'Permitted Food Colors']
  },

  // ==========================================
  // TRADITIONAL BAKERY COOKIES (6 Items)
  // ==========================================
  {
    id: 'conf-classic-nankhatai',
    name: 'Classic Nankhatai',
    hindiName: 'शाही नानखटाई (देसी घी)',
    category: 'confectionery',
    subCategory: 'bakery',
    description: 'Royal shortbread cookies made with pure desi ghee, aromatic cardamom, and garnished with chopped pistachios.',
    price: 140,
    weight: '300g Box',
    image: LOCAL_IMAGES.nankhatai,
    badge: 'Pure Desi Ghee',
    rating: 4.9,
    reviewsCount: 310,
    isVeg: true,
    ingredients: ['Refined Wheat Flour', 'Pure Desi Ghee', 'Cardamom Powder', 'Pistachio Slivers', 'Sugar']
  },

  // ==========================================
  // CHIKKI, SWEETS & MUKHWAS (8 Items)
  // ==========================================
  {
    id: 'conf-peanut-chikki',
    name: 'Peanut Jaggery Chikki',
    hindiName: 'मूंगफली गुड़ चिक्की (खस्ता)',
    category: 'confectionery',
    subCategory: 'chikki',
    description: 'Classic brittle made with roasted crunch peanuts and organic sugarcane jaggery (gur) with zero added white sugar.',
    price: 90,
    weight: '250g Pack',
    image: LOCAL_IMAGES.peanutChikki,
    badge: 'Organic Jaggery',
    rating: 4.9,
    reviewsCount: 270,
    isVeg: true,
    ingredients: ['Roasted Peanuts', 'Pure Sugarcane Jaggery (Gur)', 'Ghee Touch', 'Cardamom']
  },
  {
    id: 'conf-soan-papdi',
    name: 'Soan Papdi Box (Desi Ghee)',
    hindiName: 'सोहन पापड़ी (देसी घी बॉक्स)',
    category: 'confectionery',
    subCategory: 'chikki',
    description: 'Flaky cube-shaped soan papdi only. Spun cottony layers of gram flour and wheat simmered in desi ghee, topped with sliced pistachios and almonds.',
    price: 195,
    weight: '500g Box',
    image: LOCAL_IMAGES.soanPapdi,
    badge: 'Flaky Layers',
    rating: 4.9,
    reviewsCount: 260,
    isVeg: true,
    ingredients: ['Gram Flour & Wheat Flour', 'Pure Cow Desi Ghee', 'Cardamom', 'Almond Slivers', 'Pistachios']
  },

  // ==========================================
  // ROASTED DRY FRUITS (1 Item)
  // ==========================================
];
