/* ==========================================================================
   VECTR FOOTWEAR — PRODUCT CATALOG & DATA HELPERS
   ========================================================================== */

window.VECTR = window.VECTR || {};

VECTR.PRODUCTS = [
  {
    id: 'apex-carbon-01',
    name: 'حذاء جري أبيكس كربون',
    brand: 'VECTR LAB',
    category: 'Running',
    gender: ['Men', 'Women'],
    lifestyle: 'Running',
    price: 220,
    compareAtPrice: null,
    isNew: true,
    isTrending: true,
    isBestSeller: true,
    popularity: 99,
    dateAdded: '2026-12-01',
    colors: [
      { name: 'فولت / أوبسيديان', hex: '#CCFF00' },
      { name: 'أسود داكن', hex: '#0D0D0D' },
      { name: 'أبيض نقي', hex: '#FFFFFF' }
    ],
    sizes: ['7', '8', '8.5', '9', '9.5', '10', '10.5', '11', '12'],
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'مصمم بصفيحة دفع من ألياف الكربون بطول الحذاء ونعل أوسط مزدوج الكثافة محقون بالنيتروجين لاسترجاع طاقة فائق في يوم السباق.',
    specs: {
      'الوزن': '208 جم (مقاس 9 رجالي)',
      'الانحدار': '8 ملم',
      'الجزء العلوي': 'شبك VaporWeave الهندسي',
      'النعل الخارجي': 'مطاط كونتيننتال عالي المتانة'
    }
  },
  {
    id: 'monolith-low-02',
    name: 'سنيكرز مونوليث لو 02',
    brand: 'VECTR STUDIO',
    category: 'Sneakers',
    gender: ['Men', 'Women'],
    lifestyle: 'Streetwear',
    price: 165,
    compareAtPrice: 195,
    isNew: false,
    isTrending: true,
    isBestSeller: true,
    popularity: 95,
    dateAdded: '2026-11-18',
    colors: [
      { name: 'أبيض طباشيري', hex: '#F6F6F4' },
      { name: 'أوبسيديان', hex: '#0D0D0D' }
    ],
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'تصميم معماري أنيق مصنوع من الجلد الإيطالي الطبيعي الكامل مع لمسات من الشامواه ونعل منحوت متين.',
    specs: {
      'الوزن': '340 جم',
      'الجزء العلوي': 'جلد طبيعي وشامواه',
      'البطانة': 'مايكروفايبر مسامي',
      'النعل': 'نعل مطاطي مبركن مخصص'
    }
  },
  {
    id: 'kinetic-pro-03',
    name: 'حذاء تدريب كينيتيك برو',
    brand: 'AEROFORM',
    category: 'Sports',
    gender: ['Men'],
    lifestyle: 'Sports Performance',
    price: 145,
    compareAtPrice: 180,
    isNew: false,
    isTrending: true,
    isBestSeller: false,
    popularity: 88,
    dateAdded: '2026-11-10',
    colors: [
      { name: 'أحمر ناري', hex: '#FF4D00' },
      { name: 'رمادي صخري', hex: '#525250' }
    ],
    sizes: ['8', '8.5', '9', '9.5', '10', '11', '12', '13'],
    images: [
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'مصمم للحركات الجانبية عالية الكثافة ورفع الأثقال وتمارين الرشاقة بفضل قاعدة الكعب العريضة ودعامة منتصف القدم.',
    specs: {
      'الوزن': '295 جم',
      'الانحدار': '4 ملم',
      'الجزء العلوي': 'شبك Ballistic Ripstop المقاوم للتمزق',
      'النعل الخارجي': 'ثبات متعدد الاتجاهات'
    }
  },
  {
    id: 'nimbus-cloud-04',
    name: 'حذاء نيمبوس كلاود 90',
    brand: 'SOLARIS',
    category: 'Lifestyle',
    gender: ['Women'],
    lifestyle: 'Everyday Comfort',
    price: 135,
    compareAtPrice: null,
    isNew: true,
    isTrending: true,
    isBestSeller: true,
    popularity: 92,
    dateAdded: '2026-12-05',
    colors: [
      { name: 'أبيض نقي', hex: '#FFFFFF' },
      { name: 'رملي', hex: '#D6D3CD' },
      { name: 'ليموني كهربائي', hex: '#CCFF00' }
    ],
    sizes: ['5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '10'],
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'توسيد فائق النعومة للاستخدام اليومي مع جزء علوي محبوك بدون درزات لراحة تدوم طوال اليوم في المدينة.',
    specs: {
      'الوزن': '240 جم',
      'الانحدار': '10 ملم',
      'الجزء العلوي': 'نسيج 3D Adaptive Knit',
      'النعل الداخلي': 'فوم OrthoLite ميموري'
    }
  },
  {
    id: 'pulse-tempo-05',
    name: 'حذاء جري بالس تيمبو GTX',
    brand: 'VECTR LAB',
    category: 'Running',
    gender: ['Men', 'Women'],
    lifestyle: 'Running',
    price: 190,
    compareAtPrice: 230,
    isNew: false,
    isTrending: false,
    isBestSeller: true,
    popularity: 90,
    dateAdded: '2026-10-28',
    colors: [
      { name: 'أسود خفي', hex: '#0D0D0D' },
      { name: 'برتقالي إشاري', hex: '#FF4D00' }
    ],
    sizes: ['7', '8', '9', '9.5', '10', '11', '12'],
    images: [
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'غشاء GORE-TEX المقاوم لجميع الأحوال الجوية يلتقي مع فوم Pebax سريع الاستجابة للجري على الطرق المبللة.',
    specs: {
      'الوزن': '255 جم',
      'الانحدار': '6 ملم',
      'الجزء العلوي': 'GORE-TEX مقاوم للماء',
      'النعل الخارجي': 'مطاط بارز للثبات على الأسطح المبللة'
    }
  },
  {
    id: 'vanguard-high-06',
    name: 'سنيكرز فانغارد هاي 84',
    brand: 'VECTR STUDIO',
    category: 'Sneakers',
    gender: ['Men'],
    lifestyle: 'Streetwear',
    price: 185,
    compareAtPrice: null,
    isNew: true,
    isTrending: false,
    isBestSeller: true,
    popularity: 89,
    dateAdded: '2026-12-10',
    colors: [
      { name: 'أحمر وأسود', hex: '#0D0D0D' },
      { name: 'أبيض مطفي', hex: '#F6F6F4' }
    ],
    sizes: ['8', '8.5', '9', '10', '10.5', '11', '12'],
    images: [
      'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'تصميم كرة السلة الكلاسيكي بإعادة صياغة عصرية من الجلد المحبب، وياقة مبطنة، وتفاصيل خياطة بارزة.',
    specs: {
      'الوزن': '410 جم',
      'الجزء العلوي': 'جلد طبيعي محبب بالكامل',
      'النعل الأوسط': 'وحدة هواء مدمجة',
      'النعل الخارجي': 'مطاط طبيعي بنقطة ارتكاز'
    }
  },
  {
    id: 'aero-glide-07',
    name: 'حذاء أيرو غلايد للنساء',
    brand: 'AEROFORM',
    category: 'Running',
    gender: ['Women'],
    lifestyle: 'Running',
    price: 155,
    compareAtPrice: 185,
    isNew: false,
    isTrending: false,
    isBestSeller: false,
    popularity: 84,
    dateAdded: '2026-10-15',
    colors: [
      { name: 'طباشيري / ليموني', hex: '#CCFF00' },
      { name: 'أبيض نقي', hex: '#FFFFFF' }
    ],
    sizes: ['5', '6', '7', '7.5', '8', '9', '10'],
    images: [
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'حذاء تدريب يومي خفيف الوزن مصمم لانتقال سلس من الكعب إلى مقدمة القدم مع تهوية مريحة.',
    specs: {
      'الوزن': '215 جم',
      'الانحدار': '8 ملم',
      'الجزء العلوي': 'شبك أحادي الخيط',
      'النعل الأوسط': 'فوم Bio-EVA الحيوي'
    }
  },
  {
    id: 'terra-court-08',
    name: 'سنيكرز تيرا كورت شامواه',
    brand: 'SOLARIS',
    category: 'Lifestyle',
    gender: ['Men', 'Women'],
    lifestyle: 'Everyday Comfort',
    price: 120,
    compareAtPrice: 150,
    isNew: false,
    isTrending: false,
    isBestSeller: true,
    popularity: 87,
    dateAdded: '2026-09-22',
    colors: [
      { name: 'زيتوني / مطاطي', hex: '#525250' },
      { name: 'أسود / مطاطي', hex: '#0D0D0D' }
    ],
    sizes: ['6', '7', '8', '9', '10', '11', '12'],
    images: [
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'سنيكرز كلاسيكي منخفض الارتفاع من الشامواه المقاوم للماء مع نعل خارجي كلاسيكي من المطاط الطبيعي.',
    specs: {
      'الوزن': '310 جم',
      'الجزء العلوي': 'شامواه فاخر',
      'النعل الخارجي': 'مطاط طبيعي',
      'بلد المنشأ': 'صنع في البرتغال'
    }
  },
  {
    id: 'junior-sprint-09',
    name: 'حذاء جونيور سبرينت X',
    brand: 'VECTR LAB',
    category: 'Kids',
    gender: ['Kids'],
    lifestyle: 'Everyday Comfort',
    price: 85,
    compareAtPrice: null,
    isNew: true,
    isTrending: false,
    isBestSeller: false,
    popularity: 79,
    dateAdded: '2026-11-30',
    colors: [
      { name: 'فولت / أسود', hex: '#CCFF00' },
      { name: 'برتقالي / أبيض', hex: '#FF4D00' }
    ],
    sizes: ['3Y', '4Y', '5Y', '6Y', '7Y'],
    images: [
      'https://images.unsplash.com/photo-1514989940723-e8e51635b782?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'حذاء رياضي متين برباط سريع مصمم للجري في الملاعب والراحة طوال اليوم.',
    specs: {
      'الوزن': '185 جم',
      'الإغلاق': 'رباط مرن سريع السحب',
      'الجزء العلوي': 'شبك مقوّى',
      'النعل الخارجي': 'مطاط لا يترك أثراً'
    }
  },
  {
    id: 'drift-knit-10',
    name: 'حذاء دريفت نيت سهل الارتداء',
    brand: 'SOLARIS',
    category: 'Lifestyle',
    gender: ['Women', 'Men'],
    lifestyle: 'Everyday Comfort',
    price: 110,
    compareAtPrice: 135,
    isNew: false,
    isTrending: false,
    isBestSeller: false,
    popularity: 82,
    dateAdded: '2026-10-05',
    colors: [
      { name: 'أوبسيديان', hex: '#0D0D0D' },
      { name: 'أبيض مطفي', hex: '#F6F6F4' }
    ],
    sizes: ['6', '7', '8', '9', '10', '11'],
    images: [
      'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=900&q=85'
    ],
    description: 'تصميم محبوك يشبه الجورب لراحة فورية بدون الحاجة لفترة تأقلم مع كعب قابل للطي.',
    specs: {
      'الوزن': '198 جم',
      'الجزء العلوي': 'نسيج FlyKnit معاد تدويره',
      'النعل الأوسط': 'EVA مزدوج الكثافة',
      'العناية': 'قابل للغسل في الغسالة'
    }
  }
];

VECTR.getProductById = function (id) {
  return VECTR.PRODUCTS.find((p) => p.id === id) || VECTR.PRODUCTS[0];
};

VECTR.formatPrice = function (amount) {
  return '$' + Number(amount).toFixed(0);
};

VECTR.getBasePath = function () {
  return window.location.pathname.includes('/pages/') ? '..' : '.';
};
