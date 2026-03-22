export interface Destination {
  id: string;
  name: string;
  country: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central';
  type: ('Safari' | 'Beaches' | 'Ancient Wonders' | 'Adventure' | 'Nature' | 'City' | 'UNESCO World Heritage sites')[];
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  coordinates: { lat: number; lng: number };
  tips: {
    bestTime: string;
    entryFee: string;
    hiddenGem: string;
  };
  isFeatured?: boolean;
  isUNESCO?: boolean;
}

export const destinations: Destination[] = [
  {
    id: 'pyramids-of-giza',
    name: 'Pyramids of Giza',
    country: 'Egypt',
    region: 'North',
    type: ['Ancient Wonders', 'UNESCO World Heritage sites'],
    description: 'The last of the ancient Seven Wonders of the World.',
    longDescription: 'The Great Pyramid of Giza is the oldest and largest of the three pyramids in the Giza pyramid complex bordering present-day Giza in Greater Cairo, Egypt. It is the oldest of the Seven Wonders of the Ancient World, and the only one to remain largely intact.',
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1568322422627-0234e7c46841?auto=format&fit=crop&q=80&w=800'
    ],
    coordinates: { lat: 29.9792, lng: 31.1342 },
    tips: {
      bestTime: 'October to April',
      entryFee: '240 EGP',
      hiddenGem: 'Visit the Solar Boat Museum nearby.'
    },
    isFeatured: true,
    isUNESCO: true
  },
  {
    id: 'table-mountain',
    name: 'Table Mountain',
    country: 'South Africa',
    region: 'South',
    type: ['Nature', 'Adventure'],
    description: 'A flat-topped mountain forming a prominent landmark overlooking Cape Town.',
    longDescription: 'Table Mountain is a flat-topped mountain forming a prominent landmark overlooking the city of Cape Town in South Africa. It is a significant tourist attraction, with many visitors using the cableway or hiking to the top.',
    image: 'https://images.unsplash.com/photo-1580619305218-8423a7f79b41?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&q=80&w=800'
    ],
    coordinates: { lat: -33.9628, lng: 18.4098 },
    tips: {
      bestTime: 'November to February',
      entryFee: 'R390 (Cableway)',
      hiddenGem: 'Hike the Platteklip Gorge for incredible views.'
    },
    isFeatured: true
  },
  {
    id: 'serengeti',
    name: 'Serengeti National Park',
    country: 'Tanzania',
    region: 'East',
    type: ['Safari', 'Nature', 'UNESCO World Heritage sites'],
    description: 'Famous for its annual migration of over 1.5 million white-bearded wildebeest.',
    longDescription: 'The Serengeti ecosystem is a geographical region in Africa, spanning northern Tanzania. The protected area within the region includes approximately 30,000 km2 of land, including the Serengeti National Park and several game reserves.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1523800378286-dae1f0dae656?auto=format&fit=crop&q=80&w=800'
    ],
    coordinates: { lat: -2.3333, lng: 34.8333 },
    tips: {
      bestTime: 'June to October',
      entryFee: '$70 per adult',
      hiddenGem: 'Visit the Moru Kopjes to see rhinos.'
    },
    isUNESCO: true
  },
  {
    id: 'victoria-falls',
    name: 'Victoria Falls',
    country: 'Zambia/Zimbabwe',
    region: 'South',
    type: ['Nature', 'Adventure', 'UNESCO World Heritage sites'],
    description: 'The largest curtain of falling water in the world.',
    longDescription: 'Victoria Falls is a waterfall on the Zambezi River in southern Africa, which provides habitat for several unique species of plants and animals. It is located on the border between Zambia and Zimbabwe and is one of the world\'s largest waterfalls.',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1549180030-48bf079fb38a?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1623053341492-2f302f439b0b?auto=format&fit=crop&q=80&w=800'
    ],
    coordinates: { lat: -17.9243, lng: 25.8572 },
    tips: {
      bestTime: 'February to May',
      entryFee: '$30',
      hiddenGem: 'Take a dip in the Devil\'s Pool (seasonal).'
    },
    isUNESCO: true
  },
  {
    id: 'marrakech-medina',
    name: 'Marrakech Medina',
    country: 'Morocco',
    region: 'North',
    type: ['City', 'Ancient Wonders', 'UNESCO World Heritage sites'],
    description: 'A vibrant, historic center filled with souks and palaces.',
    longDescription: 'The Medina of Marrakesh is a UNESCO World Heritage site in Marrakesh, Morocco. It is the historic city center and is famous for its narrow streets, bustling souks, and historic landmarks like the Koutoubia Mosque.',
    image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&q=80&w=800'
    ],
    coordinates: { lat: 31.6295, lng: -7.9811 },
    tips: {
      bestTime: 'March to May',
      entryFee: 'Free (Medina access)',
      hiddenGem: 'Find the secret garden, Le Jardin Secret.'
    },
    isUNESCO: true
  },
  {
    id: 'okavango-delta',
    name: 'Okavango Delta',
    country: 'Botswana',
    region: 'South',
    type: ['Safari', 'Nature', 'UNESCO World Heritage sites'],
    description: 'A vast inland river delta in northern Botswana.',
    longDescription: 'The Okavango Delta is a vast inland river delta in northern Botswana. It is known for its sprawling grassy plains, which flood seasonally, becoming a lush animal habitat. The Moremi Game Reserve occupies the east and central areas of the region.',
    image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1523800378286-dae1f0dae656?auto=format&fit=crop&q=80&w=800'
    ],
    coordinates: { lat: -19.25, lng: 22.9 },
    tips: {
      bestTime: 'May to September',
      entryFee: 'Varies by camp',
      hiddenGem: 'Take a traditional Mokoro (dugout canoe) trip.'
    },
    isUNESCO: true
  },
  {
    id: 'mount-kilimanjaro',
    name: 'Mount Kilimanjaro',
    country: 'Tanzania',
    region: 'East',
    type: ['Adventure', 'Nature'],
    description: 'The highest mountain in Africa and the highest single free-standing mountain in the world.',
    longDescription: 'Mount Kilimanjaro is a dormant volcano in Tanzania. It has three volcanic cones: Kibo, Mawenzi, and Shira. It is the highest mountain in Africa and the highest single free-standing mountain in the world: 5,895 metres above sea level.',
    image: 'https://images.unsplash.com/photo-1589553416260-171fb9ae0f51?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1551829142-d9b812052154?auto=format&fit=crop&q=80&w=800'
    ],
    coordinates: { lat: -3.0674, lng: 37.3556 },
    tips: {
      bestTime: 'January to March',
      entryFee: '$70/day (Park fee)',
      hiddenGem: 'The Shira Plateau offers unique high-altitude flora.'
    }
  },
  {
    id: 'djenne-mosque',
    name: 'Great Mosque of Djenné',
    country: 'Mali',
    region: 'West',
    type: ['Ancient Wonders', 'UNESCO World Heritage sites'],
    description: 'The largest mud-brick building in the world.',
    longDescription: 'The Great Mosque of Djenné is a large banco or adobe building that is considered by many architects to be one of the greatest achievements of the Sudano-Sahelian architectural style. The mosque is located in the city of Djenné, Mali, on the flood plain of the Bani River.',
    image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=800'
    ],
    coordinates: { lat: 13.905, lng: -4.555 },
    tips: {
      bestTime: 'November to February',
      entryFee: 'Free (Donation suggested)',
      hiddenGem: 'Visit during the annual replastering festival.'
    },
    isUNESCO: true
  }
];
