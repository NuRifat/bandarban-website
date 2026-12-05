export interface Product {
  id: string;
  category: 'grains' | 'lentils' | 'oil' | 'produce' | 'organic';
  categoryLabel: { bn: string; en: string };
  name: { bn: string; en: string };
  unit: { bn: string; en: string };
  price: number;
  oldPrice?: number;
  badge?: { bn: string; en: string };
  emoji: string;
  bgClass: string;
  inStock: boolean;
  description: { bn: string; en: string };
}

export interface NewsItem {
  id: string;
  type: 'bandarban' | 'national';
  category: { bn: string; en: string };
  title: { bn: string; en: string };
  summary: { bn: string; en: string };
  content: { bn: string; en: string };
  date: { bn: string; en: string };
  source: { bn: string; en: string };
  image: string;
  featured?: boolean;
}

export interface Hotel {
  id: string;
  name: { bn: string; en: string };
  locationId: string;
  location: { bn: string; en: string };
  address: { bn: string; en: string };
  rating: number;
  reviews: number;
  pricePerNight: number;
  availableRooms: number;
  image: string;
  amenities: { bn: string[]; en: string[] };
  description: { bn: string; en: string };
}

export const PRODUCT_CATEGORIES = [
  { id: 'all', bn: 'সব পণ্য', en: 'All Items' },
  { id: 'grains', bn: 'চাল ও আটা', en: 'Rice & Flour' },
  { id: 'lentils', bn: 'ডাল ও মসলা', en: 'Dal & Spices' },
  { id: 'oil', bn: 'তেল ও নিত্যপণ্য', en: 'Oil & Essentials' },
  { id: 'produce', bn: 'পেঁয়াজ ও সবজি', en: 'Onion & Produce' },
  { id: 'organic', bn: 'পাহাড়ি খাঁটি পণ্য', en: 'Hill Organic' },
] as const;

export const PRODUCTS: Product[] = [
  {
    id: 'prod-rice-miniket',
    category: 'grains',
    categoryLabel: { bn: 'চাল ও আটা', en: 'Rice & Flour' },
    name: { bn: 'প্রিমিয়াম মিনিকেট চাল', en: 'Premium Miniket Rice' },
    unit: { bn: '৫ কেজি প্যাক', en: '5 kg Pack' },
    price: 385,
    oldPrice: 410,
    badge: { bn: 'জনপ্রিয়', en: 'Popular' },
    emoji: '🌾',
    bgClass: 'from-amber-50 to-yellow-100',
    inStock: true,
    description: {
      bn: 'বাছাইকৃত উন্নতমানের সাদা মিনিকেট চাল, প্রতিদিনের ভাতের জন্য সেরা।',
      en: 'Selected fine-grain Miniket rice, clean and ideal for everyday meals.',
    },
  },
  {
    id: 'prod-rice-nazir',
    category: 'grains',
    categoryLabel: { bn: 'চাল ও আটা', en: 'Rice & Flour' },
    name: { bn: 'নাজিরশাইল চাল', en: 'Nazirshail Rice' },
    unit: { bn: '৫ কেজি প্যাক', en: '5 kg Pack' },
    price: 420,
    emoji: '🍚',
    bgClass: 'from-stone-50 to-amber-50',
    inStock: true,
    description: {
      bn: 'সুগন্ধি ও ঝরঝরে ভাতের জন্য খাঁটি নাজিরশাইল চাল।',
      en: 'Pure Nazirshail rice known for its light aroma and fluffy texture.',
    },
  },
  {
    id: 'prod-dal-masoor',
    category: 'lentils',
    categoryLabel: { bn: 'ডাল ও মসলা', en: 'Dal & Spices' },
    name: { bn: 'দেশি মসুর ডাল', en: 'Deshi Masoor Dal' },
    unit: { bn: '১ কেজি প্যাক', en: '1 kg Pack' },
    price: 145,
    oldPrice: 160,
    badge: { bn: 'সাশ্রয়ী', en: 'Best Value' },
    emoji: '🥣',
    bgClass: 'from-orange-50 to-rose-100',
    inStock: true,
    description: {
      bn: 'দ্রুত সেদ্ধ হয় এবং প্রোটিন সমৃদ্ধ খাঁটি দেশি ছোট দানার মসুর ডাল।',
      en: 'Quick-cooking, protein-rich small-grain local red lentils.',
    },
  },
  {
    id: 'prod-atta-fresh',
    category: 'grains',
    categoryLabel: { bn: 'চাল ও আটা', en: 'Rice & Flour' },
    name: { bn: 'সাদা আটা (ফ্রেশ)', en: 'Whole Wheat Atta' },
    unit: { bn: '২ কেজি প্যাক', en: '2 kg Pack' },
    price: 118,
    emoji: '🥖',
    bgClass: 'from-yellow-50 to-orange-50',
    inStock: true,
    description: {
      bn: 'নরম রুটি ও পরোটার জন্য ১০০% খাঁটি গমের আটা।',
      en: '100% pure wheat flour for soft rotis and parathas.',
    },
  },
  {
    id: 'prod-onion-deshi',
    category: 'produce',
    categoryLabel: { bn: 'পেঁয়াজ ও সবজি', en: 'Onion & Produce' },
    name: { bn: 'দেশি পেঁয়াজ', en: 'Fresh Deshi Onion' },
    unit: { bn: '১ কেজি', en: '1 kg' },
    price: 85,
    oldPrice: 95,
    badge: { bn: 'তাজা', en: 'Fresh' },
    emoji: '🧅',
    bgClass: 'from-purple-50 to-pink-100',
    inStock: true,
    description: {
      bn: 'বাছাইকৃত শুকনো ও ঝাঁঝালো দেশি পেঁয়াজ।',
      en: 'Hand-picked dry and flavorful local onions.',
    },
  },
  {
    id: 'prod-oil-soybean',
    category: 'oil',
    categoryLabel: { bn: 'তেল ও নিত্যপণ্য', en: 'Oil & Essentials' },
    name: { bn: 'ফর্টিফায়েড সয়াবিন তেল', en: 'Fortified Soybean Oil' },
    unit: { bn: '৫ লিটার জার', en: '5 Litre Jar' },
    price: 860,
    emoji: '🫙',
    bgClass: 'from-amber-50 to-yellow-100',
    inStock: true,
    description: {
      bn: 'ভিটামিন এ ও ডি সমৃদ্ধ বিশুদ্ধ রান্নার সয়াবিন তেল।',
      en: 'Vitamin A & D fortified pure cooking soybean oil.',
    },
  },
  {
    id: 'prod-potato',
    category: 'produce',
    categoryLabel: { bn: 'পেঁয়াজ ও সবজি', en: 'Onion & Produce' },
    name: { bn: 'ডায়মন্ড আলু', en: 'Fresh Diamond Potato' },
    unit: { bn: '২ কেজি', en: '2 kg' },
    price: 90,
    emoji: '🥔',
    bgClass: 'from-amber-50 to-stone-100',
    inStock: true,
    description: {
      bn: 'প্রতিদিনের রান্নার জন্য তাজা ও বাছাইকৃত আলু।',
      en: 'Fresh, clean farm potatoes for daily cooking.',
    },
  },
  {
    id: 'prod-sugar',
    category: 'oil',
    categoryLabel: { bn: 'তেল ও নিত্যপণ্য', en: 'Oil & Essentials' },
    name: { bn: 'সাদা চিনি', en: 'Refined White Sugar' },
    unit: { bn: '১ কেজি প্যাক', en: '1 kg Pack' },
    price: 135,
    emoji: '🍬',
    bgClass: 'from-sky-50 to-slate-100',
    inStock: true,
    description: {
      bn: 'পরিষ্কার ও মিষ্টি পরিশোধিত সাদা চিনি।',
      en: 'Clean, fine-crystal refined white sugar.',
    },
  },
  {
    id: 'prod-salt',
    category: 'oil',
    categoryLabel: { bn: 'তেল ও নিত্যপণ্য', en: 'Oil & Essentials' },
    name: { bn: 'আয়োডিনযুক্ত লবণ', en: 'Iodized Vacuum Salt' },
    unit: { bn: '১ কেজি প্যাক', en: '1 kg Pack' },
    price: 42,
    emoji: '🧂',
    bgClass: 'from-cyan-50 to-blue-50',
    inStock: true,
    description: {
      bn: 'স্বাস্থ্যসম্মত আয়োডিনযুক্ত ঝরঝরে সাদা লবণ।',
      en: 'Free-flowing iodized vacuum-evaporated table salt.',
    },
  },
  {
    id: 'prod-eggs',
    category: 'oil',
    categoryLabel: { bn: 'তেল ও নিত্যপণ্য', en: 'Oil & Essentials' },
    name: { bn: 'ফার্মের তাজা ডিম', en: 'Fresh Farm Eggs' },
    unit: { bn: '১২ পিস (১ ডজন)', en: '12 pcs (1 Dozen)' },
    price: 150,
    emoji: '🥚',
    bgClass: 'from-orange-50 to-amber-50',
    inStock: true,
    description: {
      bn: 'প্রতিদিন সংগৃহীত তাজা ও পুষ্টিকর ডিম।',
      en: 'Daily farm-collected fresh nutritious eggs.',
    },
  },
  {
    id: 'prod-honey',
    category: 'organic',
    categoryLabel: { bn: 'পাহাড়ি খাঁটি পণ্য', en: 'Hill Organic' },
    name: { bn: 'বান্দরবানের পাহাড়ি মধু', en: 'Bandarban Wild Hill Honey' },
    unit: { bn: '৫০০ গ্রাম জার', en: '500g Jar' },
    price: 550,
    oldPrice: 620,
    badge: { bn: 'পাহাড়ি খাঁটি', en: '100% Pure' },
    emoji: '🍯',
    bgClass: 'from-yellow-100 to-amber-200',
    inStock: true,
    description: {
      bn: 'বান্দরবানের গভীর অরণ্য থেকে সংগৃহীত শতভাগ প্রাকৃতিক ও খাঁটি মধু।',
      en: '100% raw, unprocessed wild forest honey harvested from Bandarban hills.',
    },
  },
  {
    id: 'prod-turmeric',
    category: 'organic',
    categoryLabel: { bn: 'পাহাড়ি খাঁটি পণ্য', en: 'Hill Organic' },
    name: { bn: 'পাহাড়ি বিন্নি হলুদ গুঁড়া', en: 'Bandarban Hill Turmeric Powder' },
    unit: { bn: '২৫০ গ্রাম প্যাক', en: '250g Pack' },
    price: 130,
    emoji: '🌿',
    bgClass: 'from-lime-50 to-emerald-100',
    inStock: true,
    description: {
      bn: 'বান্দরবানের জুম চাষের খাঁটি হলুদ থেকে তৈরি বিশুদ্ধ গুঁড়া।',
      en: 'Pure aromatic turmeric powder sourced from Bandarban hill farms.',
    },
  },
];

export const DELIVERY_AREAS = [
  { id: 'sadar', bn: 'বান্দরবান সদর', en: 'Bandarban Sadar' },
  { id: 'meghla', bn: 'মেঘলা / বালাঘাটা', en: 'Meghla / Balaghata' },
  { id: 'lama', bn: 'লামা উপজেলা', en: 'Lama Upazila' },
  { id: 'ruma', bn: 'রুমা উপজেলা', en: 'Ruma Upazila' },
  { id: 'thanchi', bn: 'থানচি উপজেলা', en: 'Thanchi Upazila' },
  { id: 'alikadam', bn: 'আলীকদম উপজেলা', en: 'Alikadam Upazila' },
  { id: 'rowangchhari', bn: 'রোয়াংছড়ি উপজেলা', en: 'Rowangchhari Upazila' },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'news-1',
    type: 'bandarban',
    category: { bn: 'বান্দরবান পর্যটন', en: 'Bandarban Tourism' },
    title: {
      bn: 'বান্দরবানে নতুন পর্যটন স্পটের সম্ভাবনা, বাড়ছে ইকো-রিসোর্ট বিনিয়োগ',
      en: 'New Eco-Tourism Spots Emerging in Bandarban as Hill Resort Investments Grow',
    },
    summary: {
      bn: 'রুমা ও থানচির পাহাড়ি অঞ্চলে পরিবেশবান্ধব পর্যটন অবকাঠামো উন্নয়নে নতুন উদ্যোগ নেওয়া হয়েছে।',
      en: 'New eco-friendly tourism initiatives are opening up scenic trails and community homestays across Ruma and Thanchi.',
    },
    content: {
      bn: 'বান্দরবান পার্বত্য জেলার রুমা, থানচি ও আলীকদম এলাকায় পরিবেশবান্ধব পর্যটন বিকাশে স্থানীয় উদ্যোক্তা ও প্রশাসনের যৌথ উদ্যোগে নতুন ইকো-ট্যুরিজম জোন গড়ে তোলা হচ্ছে। এতে পাহাড়ি জনগোষ্ঠীর কর্মসংস্থান বাড়বে এবং পর্যটকদের জন্য নিরাপদ আবাসন ও গাইড সেবা নিশ্চিত হবে।',
      en: 'Local entrepreneurs and district authorities in Bandarban are collaborating to develop sustainable eco-tourism zones across Ruma, Thanchi, and Alikadam. The initiative focuses on community-run homestays, trained local guides, and clean trail infrastructure to boost local livelihoods while preserving hill ecology.',
    },
    date: { bn: '১০ মে, ২০২৬', en: 'May 10, 2026' },
    source: { bn: 'বান্দরবান ওয়ান ডেস্ক', en: 'Bandarban One Desk' },
    image: '/images/hero-bandarban.jpg',
    featured: true,
  },
  {
    id: 'news-2',
    type: 'bandarban',
    category: { bn: 'স্থানীয় উন্নয়ন', en: 'Local Development' },
    title: {
      bn: 'সাঙ্গু নদীর তীরে আধুনিক কৃষি বাজার ও শীতাতপ নিয়ন্ত্রিত গুদাম চালু',
      en: 'Modern Hill Agro-Market & Cold Storage Opens Near Sangu River',
    },
    summary: {
      bn: 'পাহাড়ি কৃষকদের উৎপাদিত আম, আনারস ও আদা-হলুদ ন্যায্য মূল্যে সংরক্ষণের নতুন সুবিধা।',
      en: 'Hill farmers can now store mangoes, pineapples, and organic spices at fair market rates.',
    },
    content: {
      bn: 'বান্দরবানের সাঙ্গু নদীর তীরবর্তী নতুন কৃষি বাজার চালু হওয়ায় দুর্গম পাহাড়ি অঞ্চলের কৃষকরা সরাসরি ন্যায্য দামে তাদের পণ্য বিক্রি করতে পারছেন। শীতাতপ নিয়ন্ত্রিত গুদামের ফলে মৌসুমি ফল নষ্ট হওয়ার হার ৪০ শতাংশ কমবে বলে আশা করা হচ্ছে।',
      en: 'With the launch of the new agro-market beside the Sangu River, farmers from remote hill unions can sell produce directly to buyers without middlemen. The cold storage facility is expected to cut post-harvest fruit spoilage by 40%.',
    },
    date: { bn: '০৮ মে, ২০২৬', en: 'May 08, 2026' },
    source: { bn: 'পাহাড় বার্তা', en: 'Pahar Barta' },
    image: '/images/local-market.jpg',
  },
  {
    id: 'news-3',
    type: 'national',
    category: { bn: 'জাতীয় শীর্ষ সংবাদ', en: 'National Top News' },
    title: {
      bn: 'চট্টগ্রাম-কক্সবাজার ও পার্বত্য পর্যটন করিডোরে ডিজিটাল বুকিং সেবা সম্প্রসারণ',
      en: 'Digital Tourism Booking Expands Across Chattogram & Hill Tracts Corridor',
    },
    summary: {
      bn: 'দেশি-বিদেশি পর্যটকদের সুবিধার্থে একক ডিজিটাল প্ল্যাটফর্মে যুক্ত হচ্ছে হোটেল ও পরিবহন সেবা।',
      en: 'Hotels and transport operators are integrating into unified digital booking platforms for seamless travel.',
    },
    content: {
      bn: 'বাংলাদেশ পর্যটন বোর্ডের নতুন নীতিমালার আওতায় চট্টগ্রাম, কক্সবাজার এবং তিন পার্বত্য জেলার নিবন্ধিত হোটেল ও রিসোর্টগুলোকে ডিজিটাল বুকিং নেটওয়ার্কের আওতায় আনা হচ্ছে। এর ফলে পর্যটকরা ঘরে বসেই যাচাইকৃত হোটেল বুকিং ও লোকেশন তথ্য পাবেন।',
      en: 'Under the updated national tourism roadmap, registered hotels and resorts across Chattogram, Cox’s Bazar, and the Chittagong Hill Tracts are joining unified digital booking platforms, giving travelers verified pricing and location transparency.',
    },
    date: { bn: '০৯ মে, ২০২৬', en: 'May 09, 2026' },
    source: { bn: 'জাতীয় সংবাদ', en: 'National Desk' },
    image: '/images/hotel-resort.jpg',
  },
  {
    id: 'news-4',
    type: 'national',
    category: { bn: 'অর্থনীতি ও বাণিজ্য', en: 'National Economy' },
    title: {
      bn: 'দেশে নিত্যপণ্যের সরবরাহ স্বাভাবিক, জেলা পর্যায়ে অনলাইন গ্রোসারি ডেলিভারি বৃদ্ধি',
      en: 'Essential Commodity Supply Stable as District-Level Online Grocery Grows 32%',
    },
    summary: {
      bn: 'চাল, ডাল, তেল ও পেঁয়াজের বাজার স্থিতিশীল রাখতে সরবরাহ চেইন আরও জোরদার করা হয়েছে।',
      en: 'Supply chains for rice, lentils, oil, and onions strengthened across district towns.',
    },
    content: {
      bn: 'বাণিজ্য মন্ত্রণালয়ের সর্বশেষ প্রতিবেদনে জানানো হয়েছে, দেশের প্রধান ভোগ্যপণ্য চাল, ডাল, ভোজ্যতেল ও পেঁয়াজের পর্যাপ্ত মজুত রয়েছে। পাশাপাশি জেলা ও উপজেলা পর্যায়ে কমিউনিটি ই-কমার্স প্ল্যাটফর্মের মাধ্যমে নিত্যপণ্য সরবরাহ ৩২ শতাংশ বেড়েছে।',
      en: 'According to the latest commerce ministry bulletin, national reserves of rice, lentils, edible oil, and onions remain healthy. Meanwhile, community e-commerce platforms delivering daily essentials in district towns grew by 32% this quarter.',
    },
    date: { bn: '০৭ মে, ২০২৬', en: 'May 07, 2026' },
    source: { bn: 'বিজনেস ডেস্ক', en: 'National Business' },
    image: '/images/local-market.jpg',
  },
  {
    id: 'news-5',
    type: 'bandarban',
    category: { bn: 'আবহাওয়া ও ভ্রমণ', en: 'Weather & Travel' },
    title: {
      bn: 'নীলগিরি ও নীলাচলে মেঘের লুকোচুরি দেখতে সপ্তাহান্তে পর্যটকদের ভিড়',
      en: 'Weekend Visitors Flock to Nilgiri & Nilachal to Witness Cloud-Capped Peaks',
    },
    summary: {
      bn: 'বর্ষা-পূর্ব স্নিগ্ধ আবহাওয়ায় বান্দরবানের প্রধান পর্যটন কেন্দ্রগুলোতে হোটেল বুকিং ৮৫% পূর্ণ।',
      en: 'Hotel occupancy hits 85% across Bandarban hilltops amid crisp pre-monsoon cloud views.',
    },
    content: {
      bn: 'সকাল থেকেই মেঘের ভেলায় ভাসছে নীলগিরি ও নীলাচল। মনোরম আবহাওয়ার কারণে সপ্তাহান্তে হাজারো পর্যটক বান্দরবানে আসছেন। আগেভাগে অনলাইনে হোটেল বুকিং করে আসার পরামর্শ দিয়েছে স্থানীয় পর্যটন সমিতি।',
      en: 'Floating morning clouds over Nilgiri and Nilachal have drawn thousands of weekend travelers to Bandarban. Local hospitality associations advise visitors to book accommodations online in advance.',
    },
    date: { bn: '০৬ মে, ২০২৬', en: 'May 06, 2026' },
    source: { bn: 'বান্দরবান ওয়ান', en: 'Bandarban One' },
    image: '/images/attraction-waterfall.jpg',
  },
  {
    id: 'news-6',
    type: 'national',
    category: { bn: 'প্রযুক্তি ও শিক্ষা', en: 'National Tech' },
    title: {
      bn: 'পার্বত্য অঞ্চলের শিক্ষার্থীদের জন্য হাই-স্পিড কমিউনিটি ওয়াইফাই ও ডিজিটাল ল্যাব',
      en: 'High-Speed Community Wi-Fi & Digital Labs Rolling Out for Hill District Schools',
    },
    summary: {
      bn: 'তিন পার্বত্য জেলার ৫০টি শিক্ষাপ্রতিষ্ঠানে নতুন কম্পিউটার ল্যাব ও ইন্টারনেট সংযোগ দেওয়া হচ্ছে।',
      en: 'Fifty schools across the hill districts are receiving modern computer labs and broadband.',
    },
    content: {
      bn: 'তথ্য ও যোগাযোগ প্রযুক্তি বিভাগের উদ্যোগে বান্দরবান, রাঙামাটি ও খাগড়াছড়ির ৫০টি মাধ্যমিক বিদ্যালয়ে আধুনিক ডিজিটাল ল্যাব স্থাপন করা হচ্ছে। এর ফলে শিক্ষার্থীরা প্রোগ্রামিং ও অনলাইন শিক্ষায় আরও এগিয়ে যেতে পারবে।',
      en: 'Under an ICT division initiative, 50 secondary schools across Bandarban, Rangamati, and Khagrachhari are receiving high-speed broadband and modern computer labs to boost digital literacy.',
    },
    date: { bn: '০৫ মে, ২০২৬', en: 'May 05, 2026' },
    source: { bn: 'টেক বাংলাদেশ', en: 'Tech Bangladesh' },
    image: '/images/hero-bandarban.jpg',
  },
];

export const HOTEL_LOCATIONS = [
  { id: 'all', bn: 'সকল লোকেশন', en: 'All Locations' },
  { id: 'nilgiri', bn: 'নীলগিরি', en: 'Nilgiri' },
  { id: 'nilachal', bn: 'নীলাচল', en: 'Nilachal' },
  { id: 'meghla', bn: 'মেঘলা', en: 'Meghla' },
  { id: 'sadar', bn: 'বান্দরবান সদর', en: 'Bandarban Sadar' },
  { id: 'chimbuk', bn: 'চিম্বুক / সাইরু', en: 'Chimbuk / Y-Junction' },
  { id: 'ruma', bn: 'রুমা / বগালেক', en: 'Ruma / Boga Lake' },
  { id: 'thanchi', bn: 'থানচি', en: 'Thanchi' },
];

export const HOTELS: Hotel[] = [
  {
    id: 'hotel-sairu',
    name: { bn: 'সাইরু হিল রিসোর্ট', en: 'Sairu Hill Resort' },
    locationId: 'chimbuk',
    location: { bn: 'চিম্বুক / সাইরু', en: 'Chimbuk / Y-Junction' },
    address: { bn: 'চিম্বুক রোড, ওয়াই-জংশন, বান্দরবান', en: 'Chimbuk Road, Y-Junction, Bandarban' },
    rating: 4.9,
    reviews: 312,
    pricePerNight: 8500,
    availableRooms: 4,
    image: '/images/hotel-resort.jpg',
    amenities: {
      bn: ['ইনফিনিটি পুল', 'পাহাড়ি ভিউ', 'ফ্রি ব্রেকফাস্ট', 'ওয়াইফাই', 'রেস্তোরাঁ'],
      en: ['Infinity Pool', 'Hill View', 'Free Breakfast', 'WiFi', 'Restaurant'],
    },
    description: {
      bn: 'মেঘ ও সাঙ্গু নদীর অপরূপ দৃশ্যসহ বান্দরবানের অন্যতম প্রিমিয়াম হিল রিসোর্ট।',
      en: 'Premier luxury hill resort offering panoramic views of floating clouds and Sangu valley.',
    },
  },
  {
    id: 'hotel-nilgiri',
    name: { bn: 'নীলগিরি মেঘদূত রিসোর্ট', en: 'Nilgiri Meghdut Hill Resort' },
    locationId: 'nilgiri',
    location: { bn: 'নীলগিরি', en: 'Nilgiri' },
    address: { bn: 'নীলগিরি পাহাড় চূড়া, থানচি রোড', en: 'Nilgiri Peak, Thanchi Road, Bandarban' },
    rating: 4.8,
    reviews: 245,
    pricePerNight: 6200,
    availableRooms: 3,
    image: '/images/hero-bandarban.jpg',
    amenities: {
      bn: ['ক্লাউড ডেক', 'হিল ভিউ', '২৪/৭ সিকিউরিটি', 'পার্কিং'],
      en: ['Cloud Deck', 'Hill View', '24/7 Security', 'Parking'],
    },
    description: {
      bn: 'সমুদ্রপৃষ্ঠ থেকে ২,২০০ ফুট উচ্চতায় মেঘ ছুঁয়ে থাকার অনন্য অভিজ্ঞতা।',
      en: 'Stay 2,200 feet above sea level with clouds drifting right past your balcony.',
    },
  },
  {
    id: 'hotel-nilachal',
    name: { bn: 'নীলাচল ক্লাউড ভিউ কটেজ', en: 'Nilachal Cloud View Cottage' },
    locationId: 'nilachal',
    location: { bn: 'নীলাচল', en: 'Nilachal' },
    address: { bn: 'টাইগারপাড়া, নীলাচল রোড, বান্দরবান', en: 'Tigerpara, Nilachal Road, Bandarban' },
    rating: 4.7,
    reviews: 189,
    pricePerNight: 4500,
    availableRooms: 6,
    image: '/images/hotel-resort.jpg',
    amenities: {
      bn: ['সানসেট পয়েন্ট', 'প্রাইভেট বারান্দা', 'ওয়াইফাই', 'রুম সার্ভিস'],
      en: ['Sunset Point', 'Private Balcony', 'WiFi', 'Room Service'],
    },
    description: {
      bn: 'নীলাচলের সূর্যাস্ত এবং বান্দরবান শহরের রাতের আলো দেখার সেরা কটেজ।',
      en: 'Cozy hilltop wooden cottages steps away from Nilachal Sunset Point.',
    },
  },
  {
    id: 'hotel-meghla',
    name: { bn: 'মেঘলা পর্যটন মোটেল ও রিসোর্ট', en: 'Meghla Parjatan Motel & Resort' },
    locationId: 'meghla',
    location: { bn: 'মেঘলা', en: 'Meghla' },
    address: { bn: 'মেঘলা পর্যটন কমপ্লেক্স, বান্দরবান', en: 'Meghla Tourist Complex, Bandarban' },
    rating: 4.5,
    reviews: 410,
    pricePerNight: 3200,
    availableRooms: 9,
    image: '/images/attraction-waterfall.jpg',
    amenities: {
      bn: ['লেক ভিউ', 'এসি রুম', 'পার্কিং', 'ফ্যামিলি ফ্রেন্ডলি'],
      en: ['Lake View', 'AC Rooms', 'Parking', 'Family Friendly'],
    },
    description: {
      bn: 'ঝুলন্ত সেতু ও কেবল কারের একদম কাছে পরিবারের সাথে থাকার আদর্শ স্থান।',
      en: 'Ideal family stay right beside Meghla Lake, hanging bridge, and cable car.',
    },
  },
  {
    id: 'hotel-hillview',
    name: { bn: 'হোটেল হিল ভিউ ইন্টারন্যাশনাল', en: 'Hotel Hill View International' },
    locationId: 'sadar',
    location: { bn: 'বান্দরবান সদর', en: 'Bandarban Sadar' },
    address: { bn: 'বান্দরবান বাস স্ট্যান্ড রোড, সদর', en: 'Main Bus Stand Road, Bandarban Sadar' },
    rating: 4.6,
    reviews: 520,
    pricePerNight: 2800,
    availableRooms: 12,
    image: '/images/hotel-resort.jpg',
    amenities: {
      bn: ['সেন্ট্রাল লোকেশন', 'এসি রুম', 'ওয়াইফাই', 'রেস্তোরাঁ', 'লিফট'],
      en: ['Central Location', 'AC Rooms', 'WiFi', 'Restaurant', 'Elevator'],
    },
    description: {
      bn: 'বান্দরবান শহরের প্রাণকেন্দ্রে আধুনিক সুযোগ-সুবিধাসম্পন্ন পরিবারবান্ধব হোটেল।',
      en: 'Modern, comfortable city-center hotel with easy access to transport & markets.',
    },
  },
  {
    id: 'hotel-bogalake',
    name: { bn: 'বগালেক ইকো উডেন কটেজ', en: 'Boga Lake Eco Wooden Cottage' },
    locationId: 'ruma',
    location: { bn: 'রুমা / বগালেক', en: 'Ruma / Boga Lake' },
    address: { bn: 'বগালেক পাড়া, রুমা, বান্দরবান', en: 'Boga Lake Para, Ruma, Bandarban' },
    rating: 4.7,
    reviews: 134,
    pricePerNight: 2200,
    availableRooms: 5,
    image: '/images/attraction-waterfall.jpg',
    amenities: {
      bn: ['লেকসাইড ভিউ', 'পাহাড়ি খাবার', 'ক্যাম্পফায়ার', 'গাইড সেবা'],
      en: ['Lakeside View', 'Hill Cuisine', 'Campfire', 'Guide Service'],
    },
    description: {
      bn: 'বগালেকের নীল জলের পাড়ে ট্রেকার ও ভ্রমণপ্রেমীদের জন্য ঐতিহ্যবাহী মাচাং কটেজ।',
      en: 'Authentic bamboo & timber lakeside cottages tailored for trekkers at Boga Lake.',
    },
  },
  {
    id: 'hotel-thanchi',
    name: { bn: 'থানচি সাঙ্গু রিভার লজ', en: 'Thanchi Sangu River Lodge' },
    locationId: 'thanchi',
    location: { bn: 'থানচি', en: 'Thanchi' },
    address: { bn: 'সাঙ্গু ব্রিজ সংলগ্ন, থানচি বাজার', en: 'Near Sangu Bridge, Thanchi Bazar' },
    rating: 4.5,
    reviews: 98,
    pricePerNight: 2400,
    availableRooms: 7,
    image: '/images/hero-bandarban.jpg',
    amenities: {
      bn: ['নদীর দৃশ্য', 'বোট ট্রিপ হেল্প', 'জেনারেটর', 'খাবার'],
      en: ['River View', 'Boat Trip Desk', 'Backup Power', 'Meals'],
    },
    description: {
      bn: 'নাফাখুম ও রেমাক্রি ভ্রমণের আগে সাঙ্গু নদীর তীরে আরামদায়ক রাত্রিযাপন।',
      en: 'Comfortable riverside lodge serving as your basecamp for Nafakhum & Remakri.',
    },
  },
];
