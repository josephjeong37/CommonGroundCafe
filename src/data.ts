import { MenuItem, CaféSeat, QuizQuestion, GuestbookNote } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'espresso',
    name: '시그니처 에스프레소',
    nameEn: 'Signature Espresso',
    description: '깊은 초콜릿의 풍미와 부드러운 산미가 조화를 이루는 라르티장만의 자체 블렌딩 원두로 추출한 시그니처 에스프레소입니다.',
    descriptionEn: 'An artisanal blend featuring notes of intense dark chocolate, subtle toasted hazelnut, and a smooth, velvety orange-zested crema.',
    price: 5500,
    category: 'coffee',
    tag: 'Best Seller',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGlaSzjmr9yQq2v94jIDzrCu9YJXI5iZeT5_MLTae3kj8faX7F0UgIdVAbImqXavnI6q9QKHI-8Eopc3hY45LPW4mqHSYExwPu13o4sNjIW6-H3wLP4ng_5k-66ZrcA1x_LKKhhLggZraaG415cxxQW5ohiqpTTXpDXP63oZ--DHRT4BEj0XYW4_65pIUfMmtoj70De4Fd0pg97-LJvwUQv0ipPA2wIF1QKctTLNRtftTmcekiz2OWE9y5TJuTCoLN-lNbn_6Chfc',
    options: {
      temperatures: ['Hot'],
      sweetnessLevels: ['Sugar-free', 'Less sweet', 'Standard'],
      extras: [{ name: 'Espresso Shot', price: 1000 }, { name: 'Artisan Cream Topping', price: 800 }]
    }
  },
  {
    id: 'hand-drip',
    name: '핸드드립 커피 (에티오피아 예가체프)',
    nameEn: 'Ethiopia Yirgacheffe Hand Drip',
    description: '매주 다른 산지의 스페셜티 원두를 바리스타가 직접 정성껏 내려 꽃향기와 화사한 산미를 선사합니다.',
    descriptionEn: 'Pour-over specialty single-origin with delicate notes of jasmine, bright bergamot, and a clean honey-like finish.',
    price: 7500,
    category: 'coffee',
    tag: 'Barista Choice',
    origin: 'Ethiopia G1 Kochere',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDViYRuG2vw3oJr0Zc3G503T6_VAmYjMbtakLaNbOIKUarBAUFJSnupRjm3gyQZorErtPS21MUSbtG1OM9ZfpsTe5rVlMHBc5wPw-QWLp7x56PthA7tEf8cmW4ALsIZXdUDlZ_8GsX6Ij1iZ9bEc-9ZLLqSNi2HolCtJtqwv5iEKrANMin_jgJGfEZnPpdquBzN44yk3qQkxiBYcrPpqggFag0gaa5IMO58P-qW_Gj3NKwNLBd5RERJmbWu4SFJPD-eBET7mgAGcVQ',
    options: {
      temperatures: ['Hot', 'Iced'],
      extras: []
    }
  },
  {
    id: 'vanilla-latte',
    name: '바닐라 빈 라떼',
    nameEn: 'Madagascan Vanilla Bean Latte',
    description: '마다가스카르산 유기농 바닐라 빈을 직접 끓여 만든 수제 시럽으로 우아하고 깊은 향과 달콤함을 더했습니다.',
    descriptionEn: 'Velvety espresso paired with slow-cooked organic Madagascar vanilla pod syrup and rich micro-foamed milk.',
    price: 6800,
    category: 'coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600',
    options: {
      temperatures: ['Hot', 'Iced'],
      sweetnessLevels: ['Sugar-free', 'Less sweet', 'Standard', 'Extra sweet'],
      milkTypes: ['Whole Milk', 'Oat Milk', 'Almond Milk'],
      extras: [{ name: 'Espresso Shot', price: 1000 }, { name: 'Vanilla Bean Drizzle', price: 500 }]
    }
  },
  {
    id: 'croissant',
    name: '프레시 버터 크루아상',
    nameEn: 'Fresh Butter Croissant',
    description: '프랑스산 AOP 이즈니 버터를 사용하여 겹겹이 살아있는 바삭함과 입안 가득 고소함이 일품인 대표 페이스트리입니다.',
    descriptionEn: 'Flaky French pastry baked daily with certified AOP Isigny butter, boasting golden crispy paper layers and a moist, buttery interior.',
    price: 4800,
    category: 'pastry',
    tag: 'Freshly Baked',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA2d9Tb75YxeldCVEVclRgHqnOQCUf3yqFYkZjX15nESkMhnkgjkygrrOTEQZal82DcmOE3IRa8ua-jqBeWgW6-hCN2JAtCuJOOGEPdcghWJihcaeQ7PDnI0KyIqPgWJuAMwKXS8VT9gcTIyuPJ6SLC-xSHZU24xL9LAJFEZ-UKHRaQrMzaPG_GNWXYqx8IIRmo_iMqxBCvWl0j1XPsyv-9ef8D4VW0FqNfFzfn_jDz6HJkfUBVjcjiREzTYk2kYM271aPiG2y3If4',
    options: {
      temperatures: ['Hot'], // Rendered as "Warm up" in UI for pastries
      extras: [{ name: 'Premium Butter Slice', price: 500 }, { name: 'Artisanal Fig Jam', price: 1000 }]
    }
  },
  {
    id: 'pain-chocolat',
    name: '뺑 오 쇼콜라',
    nameEn: 'Valrhona Pain au Chocolat',
    description: '달콤쌉싸름한 고품격 발로나 초콜릿 스틱 두 줄을 감싸 구워낸 버터의 풍미 가득한 프랑스 전통 초코 빵입니다.',
    descriptionEn: 'Decadent multi-layered French laminated dough rolling up two rich sticks of genuine Valrhona dark chocolate.',
    price: 5400,
    category: 'pastry',
    tag: 'Freshly Baked',
    image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=80&w=600',
    options: {
      temperatures: ['Hot'],
      extras: [{ name: 'Whipped Valrhona ganache', price: 1200 }]
    }
  },
  {
    id: 'peach-oolong',
    name: '피치 블랑 우롱 티',
    nameEn: 'White Peach Blanc Oolong',
    description: '맑고 고운 대만 아리산 하이 마운틴 우롱 찻잎에 향긋한 백도 원액 조각을 블렌딩하여 우아한 차의 선율을 전달합니다.',
    descriptionEn: 'Premium high-mountain Taiwanese Arisan Oolong cold-steeped with delicate white peach nectar and organic dried peach bits.',
    price: 7200,
    category: 'tea',
    tag: 'Seasonal Special',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=600',
    options: {
      temperatures: ['Hot', 'Iced'],
      sweetnessLevels: ['Sugar-free', 'Less sweet', 'Standard'],
      extras: [{ name: 'Aromatic Honey Stirrer', price: 500 }]
    }
  },
  {
    id: 'matcha-einspanner',
    name: '제주 유기농 말차 아인슈페너',
    nameEn: 'Jeju Organic Matcha Einspänner',
    description: '청정 제주에서 차광 재배한 유기농 말차 라떼 위에 갓 내린 더치커피의 풍미와 수제 생크림을 올린 장인의 음료입니다.',
    descriptionEn: 'A luxury trifecta of vibrant hand-whisked organic Jeju Island matcha, slow-drip cold brew, and dynamic sweet salted-cream topper.',
    price: 7300,
    category: 'signature',
    tag: 'Limited Offer',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=600',
    options: {
      temperatures: ['Iced'],
      sweetnessLevels: ['Less sweet', 'Standard'],
      milkTypes: ['Whole Milk', 'Oat Milk'],
      extras: [{ name: 'Extra Matcha Powder Dust', price: 300 }]
    }
  },
  {
    id: 'lemon-madeleine',
    name: '진저 레몬 티 그린 글레이즈 마들렌',
    nameEn: 'Ginger Lemon & Matcha Glazed Madeleine',
    description: '상큼한 국산 레몬 즙과 부드럽게 다듬은 생강 진액을 마들렌 반죽에 더해 깊은 향과 매끄러운 단맛을 표현했습니다.',
    descriptionEn: 'Traditional shell-shaped French sponge with hand-grated fresh ginger zest, zesty lemon juice syrup brush, and organic honey hint.',
    price: 3600,
    category: 'pastry',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600',
    options: {
      temperatures: ['Hot'],
      extras: [{ name: 'Lemon Curd Dip', price: 800 }]
    }
  }
];

export const INITIAL_SEATS: CaféSeat[] = [
  {
    id: 'seat-1',
    name: 'The Bay Window Nook (창가 정원 명당)',
    type: 'Window Nook',
    cozyPoints: '따스한 아침 햇살이 부드럽게 스며드는 정원 배경의 최고 아늑한 구석 명당.',
    status: 'available'
  },
  {
    id: 'seat-2',
    name: 'The Quiet Oak Library (참나무 서재 책방 책상)',
    type: 'Library Alcove',
    cozyPoints: '가벼운 황동 독서등과 세련된 고서 냄새가 마음의 우아한 평화를 가져다주는 서재 공간.',
    status: 'available'
  },
  {
    id: 'seat-3',
    name: 'The Sunlight Terrace Sofa (햇볕 차양 테라스 소파)',
    type: 'Garden Terrace',
    cozyPoints: '허브 향기와 바람 소리를 선사하며, 한가로이 쉴 수 있는 가든 테라스.',
    status: 'reserved',
    reservedBy: '민지은 님'
  },
  {
    id: 'seat-4',
    name: 'The Mezzanine Fireplace Couch (2층 다락방 안락 흔들의자)',
    type: 'Mezzanine Lounge',
    cozyPoints: '나직한 원목 재즈 선율이 귓가를 스치는 2층 독립 다락방 안락 가죽 의자.',
    status: 'available'
  }
];

export const INITIAL_GUESTBOOK: GuestbookNote[] = [
  {
    id: 'note-1',
    author: '안소민',
    content: '주말 아침에 크루아상 한 입 베어 물고 핸드드립 한 잔 마시면 온 세상을 다 품은 듯 고요해요. 서울 시내에서 가을의 완치를 찾는 사람에게 최고의 안식처입니다.',
    date: '2026. 06. 03',
    cozyVibeRating: 5,
    timestamp: 1780512000000
  },
  {
    id: 'note-2',
    author: 'Julian Kim',
    content: 'Love the Madagascar Vanilla Bean Latte with Oat milk! Soft sweetness, gorgeous atmosphere, and very nice gentle music.',
    date: '2026. 05. 28',
    cozyVibeRating: 5,
    timestamp: 1780080000000
  },
  {
    id: 'note-3',
    author: '이영후',
    content: '서재 공간에서 조용히 책 읽기 정말 좋습니다. 커피 향도 일품이고 바리스타분들이 굉장히 차분하게 서브해주셔서 매주 찾게 되네요.',
    date: '2026. 05. 15',
    cozyVibeRating: 4,
    timestamp: 1778956800000
  }
];

export const MATCH_QUIZ: QuizQuestion[] = [
  {
    id: 1,
    question: '지금 당신 마음의 날씨는 어떤가요?',
    questionEn: 'What is the current emotional weather of your mind?',
    options: [
      { text: '차분하게 정돈된 평온함', textEn: 'An elegantly quiet, calm breeze', pointsFor: 'espresso' },
      { text: '가벼운 고단함과 위로 한 조각', textEn: 'Slight exhaust waiting for sweet comfort', pointsFor: 'croissant' },
      { text: '새로운 도전을 향한 설렘', textEn: 'Creative sparks yearning for exploration', pointsFor: 'matcha-einspanner' },
      { text: '나를 비워내고 싶은 사색', textEn: 'Deep philosophical, quiet contemplation', pointsFor: 'hand-drip' }
    ]
  },
  {
    id: 2,
    question: '선호하는 미각의 풍미는 무엇인가요?',
    questionEn: 'Which flavor profile sings to your palette right now?',
    options: [
      { text: '깊고 쌉쌀한 달콤함 (초콜릿)', textEn: 'Intense and bittersweet (dark cacao)', pointsFor: 'espresso' },
      { text: '화사하고 싱그러운 달콤함 (과일)', textEn: 'Bright and refreshingly floral (orchard fruits)', pointsFor: 'peach-oolong' },
      { text: '부드럽고 크리미한 단맛 (바닐라)', textEn: 'Soft, buttery, and velvety sweet (warm vanilla)', pointsFor: 'vanilla-latte' },
      { text: '담백하고 극진한 고소함 (버터)', textEn: 'Pure, rich, and lamination-crisp toastiness', pointsFor: 'croissant' }
    ]
  },
  {
    id: 3,
    question: '카페에서 가장 아끼는 동행은 어떤 형태인가요?',
    questionEn: 'What is your absolute favorite form of café companionship?',
    options: [
      { text: '두터운 장편 소설 한 권과 나홀로', textEn: 'A thick paper novel in absolute solitude', pointsFor: 'hand-drip' },
      { text: '사랑하는 사람과의 조용한 담소', textEn: 'Low whisper conversations with a beloved friend', pointsFor: 'vanilla-latte' },
      { text: '연필과 함께 가을 일기장에 기록하기', textEn: 'Scribbling drafts with a pencil on heavy paper', pointsFor: 'matcha-einspanner' },
      { text: '창밖 풍경을 마주하며 멍때리기', textEn: 'Staring peacefully at leaves dancing in the wind', pointsFor: 'croissant' }
    ]
  }
];
