/**
 * Sri Krishna Sweets - Product & System Dataset
 */

const CATEGORIES = [
  { id: 'all', name: 'All Delicacies', icon: '✨' },
  { id: 'traditional', name: 'Traditional Sweets', icon: '🍯' },
  { id: 'milk', name: 'Milk Sweets', icon: '🥛' },
  { id: 'dryfruit', name: 'Dry Fruit Sweets', icon: '🥜' },
  { id: 'bengali', name: 'Bengali Sweets', icon: '🌸' },
  { id: 'savouries', name: 'Savouries & Snacks', icon: '🌶️' },
  { id: 'giftboxes', name: 'Gift Boxes & Combos', icon: '🎁' },
  { id: 'cakes', name: 'Fusion Sweets & Cakes', icon: '🎂' }
];

const PRODUCTS = [
  {
    id: 'sks-001',
    name: 'Royal Ghee Mysore Pak',
    category: 'traditional',
    tag: 'Signature Bestseller',
    badge: '100% Pure Desi Ghee',
    rating: 4.9,
    reviewsCount: 1420,
    shortDesc: 'Iconic melt-in-the-mouth delicacy crafted with premium gram flour, pure aromatic cow ghee, and cardamom.',
    description: 'Our pride and hallmark creation! Sri Krishna Sweets Ghee Mysore Pak is legendary for its heavenly texture that gently dissolves on your tongue. Prepared using traditional copper vats, hand-churned fresh dairy ghee, and farm-fresh besan flour according to an authentic century-old family recipe.',
    ingredients: ['Pure Cow Ghee', 'Gram Flour (Besan)', 'Refined Sugar', 'Elaichi (Green Cardamom)', 'A pinch of Saffron'],
    shelfLife: '21 Days (Store in a cool dry place)',
    dietary: ['Pure Ghee', 'Vegetarian', 'Gluten-Free Friendly'],
    pricing: {
      '250g': 210,
      '500g': 400,
      '1kg': 780
    },
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '480 kcal / 100g', protein: '6.2g', fat: '28.5g', carbs: '51.0g' },
    isBestseller: true,
    isFeatured: true
  },
  {
    id: 'sks-002',
    name: 'Silver Leaf Kaju Katli',
    category: 'dryfruit',
    tag: 'Festive Classic',
    badge: 'Premium Goan Cashews',
    rating: 4.9,
    reviewsCount: 1850,
    shortDesc: 'Diamond-cut royal sweet made from finest stone-ground cashews and topped with pure edible silver vark.',
    description: 'Pure indulgence in every diamond bite. Handcrafted using high-grade whole cashew nuts, subtly sweetened and rolled to perfection without added artificial essences or starch. A quintessential celebration essential for Diwali, weddings, and special milestones.',
    ingredients: ['Premium Whole Cashew Nuts (Kaju)', 'Sugar', 'Pure Cardamom', 'Edible Grade Pure Silver Leaf (Vark)'],
    shelfLife: '30 Days',
    dietary: ['Vegetarian', 'Gluten-Free', 'Preservative-Free'],
    pricing: {
      '250g': 280,
      '500g': 540,
      '1kg': 1050
    },
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '440 kcal / 100g', protein: '9.8g', fat: '21.0g', carbs: '54.0g' },
    isBestseller: true,
    isFeatured: true
  },
  {
    id: 'sks-003',
    name: 'Saffron Angoori Gulab Jamun',
    category: 'traditional',
    tag: 'Warm & Juicy',
    badge: 'Fresh Mawa',
    rating: 4.8,
    reviewsCount: 980,
    shortDesc: 'Soft, golden-fried khoya dumplings soaked in fragrant saffron, rose water, and cardamom infused sugar syrup.',
    description: 'Freshly prepared daily with slow-simmered rich whole milk mawa. Lightly fried in pure ghee until radiant golden brown, then steeped in warm saffron-rose syrup so every morsel oozes sweet, aromatic perfection.',
    ingredients: ['Fresh Cow Milk Khoya / Mawa', 'Paneer', 'Wheat Flour', 'Green Cardamom', 'Kashmiri Kesar', 'Organic Rose Water', 'Ghee for frying'],
    shelfLife: '7 Days (Refrigerate after opening)',
    dietary: ['Pure Ghee', 'Vegetarian'],
    pricing: {
      '250g': 160,
      '500g': 300,
      '1kg': 580
    },
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '320 kcal / 100g', protein: '4.5g', fat: '14.0g', carbs: '45.0g' },
    isBestseller: true,
    isFeatured: true
  },
  {
    id: 'sks-004',
    name: 'Desi Ghee Motichoor Laddu',
    category: 'traditional',
    tag: 'Temple Tradition',
    badge: 'Kashmiri Kesar',
    rating: 4.8,
    reviewsCount: 1210,
    shortDesc: 'Micro-pearl besan pearls fried in cow ghee, drenched in kesar syrup, studded with melon seeds and pistachios.',
    description: 'The golden jewel of celebratory pujas and festivities! Tiny fine gram flour droplets (boondi) fried in golden ghee, delicately bound together with fragrant saffron syrup, crunchy magaj (melon seeds), and Iranian pistachio slivers.',
    ingredients: ['Fine Gram Flour', 'Pure Desi Ghee', 'Sugar Syrup', 'Kashmiri Saffron', 'Melon Seeds', 'Pistachios', 'Nutmeg & Cardamom'],
    shelfLife: '14 Days',
    dietary: ['Pure Ghee', 'Vegetarian'],
    pricing: {
      '250g': 180,
      '500g': 340,
      '1kg': 660
    },
    image: 'https://images.unsplash.com/photo-1627993078496-e8ea31fb84a0?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '390 kcal / 100g', protein: '5.4g', fat: '18.2g', carbs: '52.0g' },
    isBestseller: true,
    isFeatured: false
  },
  {
    id: 'sks-005',
    name: 'Spongy Kolkata Rasgulla',
    category: 'bengali',
    tag: 'Light & Heavenly',
    badge: 'Fresh Cow Milk Chhena',
    rating: 4.9,
    reviewsCount: 890,
    shortDesc: 'Snow-white, fluffy cottage cheese spheres simmered in delicate, clear sugar syrup.',
    description: 'Direct from authentic Bengali artisanal masters. Made strictly from pure cow milk curdled fresh every morning to produce ultra-soft chhena, hand-kneaded and cooked to achieve signature airy cloud-like sponge texture.',
    ingredients: ['Fresh Cow Milk Chhena', 'Organic Cane Sugar', 'Purified Water', 'Cardamom Extract'],
    shelfLife: '5 Days (Keep Chilled)',
    dietary: ['Low Fat', 'Vegetarian', 'Gluten-Free'],
    pricing: {
      '250g': 140,
      '500g': 260,
      '1kg': 500
    },
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '186 kcal / 100g', protein: '4.0g', fat: '1.2g', carbs: '40.0g' },
    isBestseller: false,
    isFeatured: true
  },
  {
    id: 'sks-006',
    name: 'Crispy Saffron Ghee Jalebi',
    category: 'traditional',
    tag: 'Fresh & Crunchy',
    badge: 'Made-To-Order Crisp',
    rating: 4.7,
    reviewsCount: 760,
    shortDesc: 'Golden, spiral-shaped crispy swirls dripping with warm saffron and rose nectar.',
    description: 'Crisp on the outside, burst of rich aromatic syrup on the inside! Prepared with fermented batter swirled expertly into sizzling pure ghee and steeped in saffron-cardamom nectar.',
    ingredients: ['Fermented Wheat Flour', 'Desi Ghee', 'Sugar Syrup', 'Kashmiri Kesar', 'Cardamom Powder'],
    shelfLife: '4 Days',
    dietary: ['Pure Ghee', 'Vegetarian'],
    pricing: {
      '250g': 150,
      '500g': 280,
      '1kg': 540
    },
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '380 kcal / 100g', protein: '2.8g', fat: '15.0g', carbs: '58.0g' },
    isBestseller: false,
    isFeatured: false
  },
  {
    id: 'sks-007',
    name: 'Royal Badam Halwa',
    category: 'dryfruit',
    tag: 'Pure Luxury',
    badge: 'California Almonds & Kesar',
    rating: 5.0,
    reviewsCount: 1105,
    shortDesc: 'Sumptuous, slow-cooked paste of blanched California almonds, pure golden ghee, and saffron threads.',
    description: 'A decadent royal treat fit for monarchs. Blanched Californian almonds are finely stone-ground, braised slowly for hours in generous ladles of pure dairy cow ghee, and infused with saffron and green cardamom.',
    ingredients: ['Blanched California Almonds', 'Pure Desi Ghee', 'Sugar', 'Saffron (Kesar)', 'Cardamom'],
    shelfLife: '15 Days',
    dietary: ['Pure Ghee', 'Gluten-Free', 'Vegetarian'],
    pricing: {
      '250g': 320,
      '500g': 620,
      '1kg': 1200
    },
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '510 kcal / 100g', protein: '11.2g', fat: '32.0g', carbs: '44.0g' },
    isBestseller: true,
    isFeatured: true
  },
  {
    id: 'sks-008',
    name: 'Traditional Mathura Milk Peda',
    category: 'milk',
    tag: 'Daily Fresh',
    badge: 'Caramelized Milk Khoya',
    rating: 4.8,
    reviewsCount: 840,
    shortDesc: 'Slow-caramelized rich milk fudge infused with crushed cardamom and garnished with pistachio.',
    description: 'Crafted using the ancient Brijwasi method: whole milk is reduced over a gentle flame for 6 hours until dense, golden brown, and rich in natural milk sugars. Seasoned with fragrant cardamom and stamped with traditional emblems.',
    ingredients: ['Simmered Cow Milk Khoya', 'Sugar', 'Green Cardamom', 'Pistachio Flakes'],
    shelfLife: '12 Days',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pricing: {
      '250g': 170,
      '500g': 320,
      '1kg': 620
    },
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '375 kcal / 100g', protein: '8.0g', fat: '16.0g', carbs: '50.0g' },
    isBestseller: false,
    isFeatured: false
  },
  {
    id: 'sks-009',
    name: 'Flaky Royal Soan Papdi',
    category: 'traditional',
    tag: 'Crisp & Airy',
    badge: 'Pistachio & Almond Crunch',
    rating: 4.6,
    reviewsCount: 650,
    shortDesc: 'Ultra-thin, crispy, cottony layers of gram flour and ghee infused with cardamom, topped with sliced nuts.',
    description: 'Masterfully pulled and folded into hundreds of gossamer-fine golden threads that shatter delicately upon biting. Infused with cardamom and generously adorned with roasted pistachios and almond flakes.',
    ingredients: ['Gram Flour & Fine Wheat Flour', 'Desi Ghee', 'Sugar', 'Almonds', 'Pistachios', 'Cardamom'],
    shelfLife: '45 Days',
    dietary: ['Vegetarian', 'Pure Ghee'],
    pricing: {
      '250g': 140,
      '500g': 260,
      '1kg': 500
    },
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '460 kcal / 100g', protein: '5.0g', fat: '22.0g', carbs: '61.0g' },
    isBestseller: false,
    isFeatured: false
  },
  {
    id: 'sks-010',
    name: 'Royal Kesaria Rasmalai (Pack of 4)',
    category: 'bengali',
    tag: 'Chilled Delicacy',
    badge: 'Creamy Malai & Saffron Rabri',
    rating: 4.9,
    reviewsCount: 1340,
    shortDesc: 'Tender cottage cheese dumplings floating in chilled, thickened saffron-pistachio cardamom milk.',
    description: 'Silky, velvety sweet heaven! Flattened chhena patties cooked in syrup, then steeped in chilled, slow-simmered rabri richly infused with saffron strands, rose essence, and crunchy crushed pistachios.',
    ingredients: ['Fresh Cow Milk Paneer', 'Condensed Milk Rabri', 'Kashmiri Kesar', 'Iranian Pistachios', 'Cardamom'],
    shelfLife: '3 Days (Must be kept refrigerated)',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pricing: {
      '250g': 190,
      '500g': 360,
      '1kg': 700
    },
    image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '240 kcal / 100g', protein: '7.5g', fat: '9.0g', carbs: '32.0g' },
    isBestseller: true,
    isFeatured: true
  },
  {
    id: 'sks-011',
    name: 'Kaju Pista Roll',
    category: 'dryfruit',
    tag: 'Nutty Symphony',
    badge: 'Pure Nut Pastes',
    rating: 4.9,
    reviewsCount: 780,
    shortDesc: 'Smooth cashew cylinder encasing a vibrant emerald core of stone-ground pistachio and cardamom.',
    description: 'An elegant dual-layered masterpiece. The outer wrap is made from velvety cashew paste, rolled around an aromatic core of pure ground pistachios, seasoned with cardamom and finished with edible silver leaf.',
    ingredients: ['Cashews (Kaju)', 'Pistachios (Pista)', 'Sugar', 'Green Cardamom', 'Edible Silver Leaf'],
    shelfLife: '25 Days',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pricing: {
      '250g': 295,
      '500g': 570,
      '1kg': 1100
    },
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '455 kcal / 100g', protein: '10.5g', fat: '23.0g', carbs: '52.0g' },
    isBestseller: false,
    isFeatured: false
  },
  {
    id: 'sks-012',
    name: 'Special Royal Madras Mixture',
    category: 'savouries',
    tag: 'Spicy & Crispy',
    badge: 'Fried in Pure Groundnut Oil',
    rating: 4.8,
    reviewsCount: 920,
    shortDesc: 'Crunchy sev, boondi, roasted peanuts, fried cashews, and curry leaves spiced with special South Indian masala.',
    description: 'The supreme companion to your evening filter coffee! An exhilarating medley of crispy gram flour sev, ribbon pakoda, crunchy kara boondi, roasted peanuts, golden cashew splits, and fresh curry leaves tossed in roasted spices.',
    ingredients: ['Gram Flour (Besan)', 'Rice Flour', 'Cashew Nuts', 'Peanuts', 'Curry Leaves', 'Red Chilli Powder', 'Asafoetida (Hing)', 'Rock Salt'],
    shelfLife: '60 Days',
    dietary: ['Vegan', 'Vegetarian', 'Crunchy Snack'],
    pricing: {
      '250g': 120,
      '500g': 230,
      '1kg': 440
    },
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '520 kcal / 100g', protein: '13.0g', fat: '31.0g', carbs: '47.0g' },
    isBestseller: true,
    isFeatured: true
  },
  {
    id: 'sks-013',
    name: 'Crispy Butter Murukku (Chakli)',
    category: 'savouries',
    tag: 'Traditional Crunch',
    badge: 'Fresh Butter & Sesame',
    rating: 4.8,
    reviewsCount: 710,
    shortDesc: 'Crisp, spiral savory snack crafted with rice flour, fresh white butter, cumin, and white sesame seeds.',
    description: 'Golden, spiral-shaped crunchy savoury crafted to traditional South Indian perfection. Seasoned with crushed cumin, fragrant ajwain, and freshly churned country butter that yields an irresistible crispness.',
    ingredients: ['Raw Rice Flour', 'Roasted Urad Dal Flour', 'White Butter', 'Sesame Seeds', 'Cumin Seeds', 'Asafoetida', 'Salt'],
    shelfLife: '60 Days',
    dietary: ['Vegetarian', 'Gluten-Free'],
    pricing: {
      '250g': 110,
      '500g': 210,
      '1kg': 400
    },
    image: 'https://images.unsplash.com/photo-1627993078496-e8ea31fb84a0?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '490 kcal / 100g', protein: '7.2g', fat: '25.0g', carbs: '59.0g' },
    isBestseller: false,
    isFeatured: false
  },
  {
    id: 'sks-014',
    name: 'Spicy Kara Boondi & Cashew',
    category: 'savouries',
    tag: 'Zesty Nibbles',
    badge: 'Whole Golden Cashews',
    rating: 4.7,
    reviewsCount: 540,
    shortDesc: 'Crisp, seasoned chickpea pearls tossed with roasted curry leaves, whole cashews, and spicy masala.',
    description: 'Irresistible tiny round crunchy boondis blended with crispy fried cashews, fresh garden curry leaves, and seasoned with our proprietary Kashmiri chilli & rock salt blend.',
    ingredients: ['Gram Flour', 'Cashew Nuts', 'Curry Leaves', 'Groundnut Oil', 'Red Chilli Powder', 'Salt'],
    shelfLife: '60 Days',
    dietary: ['Vegetarian', 'Vegan Friendly'],
    pricing: {
      '250g': 115,
      '500g': 220,
      '1kg': 420
    },
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '505 kcal / 100g', protein: '11.0g', fat: '29.0g', carbs: '50.0g' },
    isBestseller: false,
    isFeatured: false
  },
  {
    id: 'sks-015',
    name: 'Royal Heritage Assorted Gift Box',
    category: 'giftboxes',
    tag: 'Luxury Hamper',
    badge: '4 Signature Sweets',
    rating: 5.0,
    reviewsCount: 1680,
    shortDesc: 'Opulent gold-embossed gift box featuring Kaju Katli, Royal Mysore Pak, Motichoor Laddu, and Badam Halwa.',
    description: 'The ultimate royal gift for your loved ones, corporate partners, and wedding celebrations. Packed in a majestic satin-finish keepsake box with handcrafted partitioned delicacies, personalized message card, and decorative festive ribbon.',
    ingredients: ['Assortment of Kaju Katli, Ghee Mysore Pak, Motichoor Laddu, and Badam Halwa'],
    shelfLife: '20 Days',
    dietary: ['Pure Ghee', 'Vegetarian', 'Luxury Gift'],
    pricing: {
      '500g': 599,
      '1kg': 1149
    },
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '470 kcal / 100g', protein: '8.1g', fat: '26.0g', carbs: '52.0g' },
    isBestseller: true,
    isFeatured: true
  },
  {
    id: 'sks-016',
    name: 'Grand Celebration Festival Combo',
    category: 'giftboxes',
    tag: 'Sweet & Savoury',
    badge: 'Sweet & Savoury Medley',
    rating: 4.9,
    reviewsCount: 890,
    shortDesc: 'A lavish combo featuring 500g Ghee Mysore Pak, 500g Kaju Katli, 250g Madras Mixture, and 250g Butter Murukku.',
    description: 'The complete festival treat in one grand collection! Perfectly balanced with our signature melt-in-mouth sweets and savoury crunchy snacks. Comes with complimentary festive greeting card and gift packaging.',
    ingredients: ['Ghee Mysore Pak (500g)', 'Kaju Katli (500g)', 'Madras Mixture (250g)', 'Butter Murukku (250g)'],
    shelfLife: '30 Days',
    dietary: ['Pure Ghee', 'Vegetarian'],
    pricing: {
      '1kg': 999,
      '1.5kg': 1499
    },
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '485 kcal / 100g', protein: '9.0g', fat: '27.0g', carbs: '51.0g' },
    isBestseller: true,
    isFeatured: true
  },
  {
    id: 'sks-017',
    name: 'Saffron Rasmalai Fusion Gateau Cake',
    category: 'cakes',
    tag: 'Chef Signature',
    badge: 'Freshly Baked Fusion',
    rating: 4.9,
    reviewsCount: 420,
    shortDesc: 'Eggless vanilla sponge infused with saffron rabri, layered with soft rasmalai chunks, crushed pistachios, and rose petals.',
    description: 'An enchanting fusion of modern patisserie and traditional Indian sweetness! Eggless sponge soaked generously in cardamom-infused saffron milk, layered with soft rasmalai gems and whipped saffron mousse cream.',
    ingredients: ['Eggless Sponge', 'Fresh Rasmalai Chunks', 'Kashmiri Kesar Mousse', 'Iranian Pistachios', 'Edible Dried Rose Petals'],
    shelfLife: '3 Days (Keep Chilled)',
    dietary: ['100% Eggless', 'Vegetarian'],
    pricing: {
      '500g': 550,
      '1kg': 990
    },
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '310 kcal / 100g', protein: '5.2g', fat: '12.0g', carbs: '45.0g' },
    isBestseller: false,
    isFeatured: true
  },
  {
    id: 'sks-018',
    name: 'Gulab Jamun Baked Cheesecake',
    category: 'cakes',
    tag: 'Fusion Delight',
    badge: 'Creamy & Decadent',
    rating: 4.8,
    reviewsCount: 380,
    shortDesc: 'Silky baked cream cheese cake with biscuit crust, embedded with miniature gulab jamuns and pistachio crumble.',
    description: 'A match made in culinary heaven. Rich, velvety New York style cream cheese subtly sweetened with cardamom on a buttery biscuit base, embedded with soft sweet mini gulab jamuns throughout.',
    ingredients: ['Cream Cheese', 'Mini Gulab Jamuns', 'Graham Crust', 'Cardamom', 'Pistachio Crumb'],
    shelfLife: '4 Days (Keep Chilled)',
    dietary: ['100% Eggless', 'Vegetarian'],
    pricing: {
      '500g': 590,
      '1kg': 1050
    },
    image: 'https://images.unsplash.com/photo-1535141192574-5d4897c13136?q=80&w=800&auto=format&fit=crop',
    nutrition: { calories: '360 kcal / 100g', protein: '6.4g', fat: '19.0g', carbs: '41.0g' },
    isBestseller: false,
    isFeatured: false
  }
];

const REVIEWS = [
  {
    id: 1,
    name: 'Dr. Radhika Sundaram',
    location: 'Chennai, Tamil Nadu',
    rating: 5,
    date: '2 days ago',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop',
    title: 'Unmatched Ghee Mysore Pak!',
    comment: 'The Royal Ghee Mysore Pak is just out of this world! It literally melts in the mouth like heaven. Ordered 5 boxes for my daughter’s wedding anniversary and every guest was asking where it came from. Superb packaging too!'
  },
  {
    id: 2,
    name: 'Vikramaditya Sharma',
    location: 'Bangalore, Karnataka',
    rating: 5,
    date: '1 week ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop',
    title: 'Authentic taste & prompt delivery',
    comment: 'I ordered the Diwali Grand Hamper with Kaju Katli and Madras Mixture. The freshness and aroma of pure desi ghee were evident the moment we opened the seal. Delivered securely in 24 hours in Bangalore!'
  },
  {
    id: 3,
    name: 'Ananya Deshmukh',
    location: 'Mumbai, Maharashtra',
    rating: 5,
    date: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop',
    title: 'Best Rasmalai & Badam Halwa in India',
    comment: 'The Badam Halwa has that rich, grainy texture and royal saffron fragrance you only find in royal kitchens. The Rasmalai was perfectly chilled and not overly sweet. Sri Krishna Sweets never disappoints.'
  },
  {
    id: 4,
    name: 'Rajesh Venkataraman',
    location: 'Coimbatore, Tamil Nadu',
    rating: 5,
    date: '3 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop',
    title: 'Pure nostalgia and 100% quality',
    comment: 'I have been eating sweets from Sri Krishna Sweets since my childhood in Coimbatore. Now ordering online feels just as fresh and authentic. Pure cow ghee makes all the difference.'
  }
];

const PROMO_COUPONS = {
  'KRISHNA20': { discountPercent: 20, minOrder: 499, description: '20% OFF on orders above ₹499' },
  'SWEET10': { discountPercent: 10, minOrder: 299, description: '10% OFF on all delicacies' },
  'FESTIVE50': { discountFlat: 150, minOrder: 999, description: 'Flat ₹150 OFF on orders above ₹999' },
  'FREESHIP': { freeShipping: true, minOrder: 0, description: 'Free Express Delivery across India' }
};

const WHY_CHOOSE_US = [
  {
    icon: '✨',
    title: '100% Pure Cow Ghee',
    desc: 'Crafted using fresh, fragrant artisanal desi cow ghee for genuine royal taste and wellness.'
  },
  {
    icon: '🌱',
    title: 'Daily Fresh Preparation',
    desc: 'Handmade in small batches every single morning with no artificial preservatives or essences.'
  },
  {
    icon: '🛡️',
    title: 'ISO Certified Hygiene',
    desc: 'Prepared in state-of-the-art sterile kitchens adhering to highest global food safety standards.'
  },
  {
    icon: '🚀',
    title: 'Express Temperature Pack',
    desc: 'Aroma-sealed food grade packaging delivered fresh to your doorstep in 24-48 hours across India.'
  }
];

const STORE_LOCATIONS = [
  { city: 'Coimbatore (HQ)', address: '1379, Mettupalayam Road, RS Puram', phone: '+91 422 245 6789' },
  { city: 'Chennai', address: 'Plot 42, Usman Road, T. Nagar', phone: '+91 44 2815 4321' },
  { city: 'Bangalore', address: '88, 100ft Road, Indiranagar', phone: '+91 80 4123 7890' },
  { city: 'Hyderabad', address: 'Road No. 36, Jubilee Hills', phone: '+91 40 6789 1234' }
];
