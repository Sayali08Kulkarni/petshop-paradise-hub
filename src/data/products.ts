export type ProductCategory = 'pets' | 'aquarium' | 'food' | 'accessories';
export type PetType = 'dog' | 'cat' | 'bird' | 'reptile' | 'fish' | 'small-pet';
export type AquariumType = 'freshwater-fish' | 'saltwater-fish' | 'tank' | 'filter' | 'plant' | 'decoration';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  subCategory: PetType | AquariumType | string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  shortDescription: string;
  stock: number;
  rating: number;
  reviews: number;
  featured?: boolean;
  isLivePet?: boolean;
  petDetails?: {
    breed?: string;
    age?: string;
    gender?: string;
    size?: string;
    vaccinated?: boolean;
    careLevel?: 'Easy' | 'Moderate' | 'Advanced';
  };
  aquariumDetails?: {
    tankSize?: string;
    waterType?: 'Freshwater' | 'Saltwater' | 'Brackish';
    temperament?: string;
    compatibility?: string[];
  };
}

export const products: Product[] = [
  // DOGS
  {
    id: 'dog-1',
    name: 'Golden Retriever Puppy',
    category: 'pets',
    subCategory: 'dog',
    price: 1500,
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=600',
    description: 'Adorable Golden Retriever puppy with a friendly temperament. Perfect family companion, great with kids and other pets. Comes with initial vaccinations and health certificate.',
    shortDescription: 'Friendly & playful golden puppy',
    stock: 3,
    rating: 5,
    reviews: 24,
    featured: true,
    isLivePet: true,
    petDetails: {
      breed: 'Golden Retriever',
      age: '3 months',
      gender: 'Male',
      size: 'Medium (will grow large)',
      vaccinated: true,
      careLevel: 'Moderate',
    },
  },
  {
    id: 'dog-2',
    name: 'French Bulldog',
    category: 'pets',
    subCategory: 'dog',
    price: 2800,
    originalPrice: 3200,
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600',
    description: 'Charming French Bulldog with a playful personality. Low maintenance, perfect for apartments. Excellent companion dog.',
    shortDescription: 'Playful & compact companion',
    stock: 2,
    rating: 5,
    reviews: 18,
    featured: true,
    isLivePet: true,
    petDetails: {
      breed: 'French Bulldog',
      age: '4 months',
      gender: 'Female',
      size: 'Small',
      vaccinated: true,
      careLevel: 'Easy',
    },
  },
  {
    id: 'dog-3',
    name: 'Siberian Husky',
    category: 'pets',
    subCategory: 'dog',
    price: 1800,
    image: 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=600',
    description: 'Beautiful Siberian Husky with striking blue eyes. Active and energetic, perfect for outdoor enthusiasts.',
    shortDescription: 'Energetic & beautiful husky',
    stock: 2,
    rating: 4.8,
    reviews: 15,
    isLivePet: true,
    petDetails: {
      breed: 'Siberian Husky',
      age: '5 months',
      gender: 'Male',
      size: 'Large',
      vaccinated: true,
      careLevel: 'Advanced',
    },
  },
  // CATS
  {
    id: 'cat-1',
    name: 'Persian Kitten',
    category: 'pets',
    subCategory: 'cat',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600',
    description: 'Fluffy Persian kitten with a calm and gentle demeanor. Perfect lap cat, loves to be pampered.',
    shortDescription: 'Fluffy & gentle Persian',
    stock: 4,
    rating: 4.9,
    reviews: 32,
    featured: true,
    isLivePet: true,
    petDetails: {
      breed: 'Persian',
      age: '2 months',
      gender: 'Female',
      size: 'Medium',
      vaccinated: true,
      careLevel: 'Moderate',
    },
  },
  {
    id: 'cat-2',
    name: 'Maine Coon',
    category: 'pets',
    subCategory: 'cat',
    price: 1600,
    image: 'https://images.unsplash.com/photo-1615497001839-b0a0eac3274c?w=600',
    description: 'Majestic Maine Coon kitten, known as the gentle giant. Very social and dog-like personality.',
    shortDescription: 'Majestic gentle giant',
    stock: 2,
    rating: 5,
    reviews: 21,
    isLivePet: true,
    petDetails: {
      breed: 'Maine Coon',
      age: '3 months',
      gender: 'Male',
      size: 'Large',
      vaccinated: true,
      careLevel: 'Moderate',
    },
  },
  // BIRDS
  {
    id: 'bird-1',
    name: 'Cockatiel',
    category: 'pets',
    subCategory: 'bird',
    price: 250,
    image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600',
    description: 'Friendly Cockatiel, hand-tamed and loves to whistle. Great first bird for families.',
    shortDescription: 'Friendly & musical companion',
    stock: 6,
    rating: 4.7,
    reviews: 28,
    featured: true,
    isLivePet: true,
    petDetails: {
      breed: 'Cockatiel',
      age: '6 months',
      gender: 'Male',
      size: 'Small',
      vaccinated: true,
      careLevel: 'Easy',
    },
  },
  {
    id: 'bird-2',
    name: 'African Grey Parrot',
    category: 'pets',
    subCategory: 'bird',
    price: 2500,
    image: 'https://images.unsplash.com/photo-1544923408-75c5cef46f14?w=600',
    description: 'Highly intelligent African Grey Parrot. Known for exceptional talking ability and problem-solving skills.',
    shortDescription: 'Intelligent talking parrot',
    stock: 1,
    rating: 5,
    reviews: 12,
    isLivePet: true,
    petDetails: {
      breed: 'African Grey',
      age: '1 year',
      gender: 'Unknown',
      size: 'Medium',
      vaccinated: true,
      careLevel: 'Advanced',
    },
  },
  // REPTILES
  {
    id: 'reptile-1',
    name: 'Leopard Gecko',
    category: 'pets',
    subCategory: 'reptile',
    price: 150,
    image: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600',
    description: 'Docile Leopard Gecko, perfect beginner reptile. Easy to handle and low maintenance.',
    shortDescription: 'Docile & easy to care for',
    stock: 8,
    rating: 4.6,
    reviews: 19,
    isLivePet: true,
    petDetails: {
      breed: 'Leopard Gecko',
      age: '8 months',
      gender: 'Female',
      size: 'Small',
      careLevel: 'Easy',
    },
  },
  {
    id: 'reptile-2',
    name: 'Ball Python',
    category: 'pets',
    subCategory: 'reptile',
    price: 350,
    image: 'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=600',
    description: 'Beautiful Ball Python with docile temperament. Great starter snake, curls into a ball when stressed.',
    shortDescription: 'Docile & beautiful snake',
    stock: 4,
    rating: 4.8,
    reviews: 14,
    isLivePet: true,
    petDetails: {
      breed: 'Ball Python',
      age: '1 year',
      gender: 'Male',
      size: 'Medium',
      careLevel: 'Moderate',
    },
  },
  // AQUARIUM - FISH
  {
    id: 'fish-1',
    name: 'Betta Fish (Male)',
    category: 'aquarium',
    subCategory: 'freshwater-fish',
    price: 25,
    image: 'https://images.unsplash.com/photo-1520302519878-3836c6ef2977?w=600',
    description: 'Stunning male Betta fish with vibrant colors. Perfect centerpiece for small aquariums.',
    shortDescription: 'Vibrant & majestic Betta',
    stock: 15,
    rating: 4.9,
    reviews: 45,
    featured: true,
    isLivePet: true,
    aquariumDetails: {
      tankSize: '5+ gallons',
      waterType: 'Freshwater',
      temperament: 'Semi-aggressive (males)',
      compatibility: ['Snails', 'Shrimp', 'Corydoras'],
    },
  },
  {
    id: 'fish-2',
    name: 'Neon Tetra (6-pack)',
    category: 'aquarium',
    subCategory: 'freshwater-fish',
    price: 18,
    image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?w=600',
    description: 'School of 6 beautiful Neon Tetras. Perfect for community tanks, creates stunning visual display.',
    shortDescription: 'Colorful schooling fish',
    stock: 20,
    rating: 4.8,
    reviews: 38,
    isLivePet: true,
    aquariumDetails: {
      tankSize: '10+ gallons',
      waterType: 'Freshwater',
      temperament: 'Peaceful',
      compatibility: ['Other Tetras', 'Guppies', 'Corydoras', 'Shrimp'],
    },
  },
  {
    id: 'fish-3',
    name: 'Clownfish Pair',
    category: 'aquarium',
    subCategory: 'saltwater-fish',
    price: 75,
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600',
    description: 'Beautiful pair of Clownfish, captive-bred and healthy. Will host in anemones.',
    shortDescription: 'Classic reef fish pair',
    stock: 6,
    rating: 4.9,
    reviews: 22,
    featured: true,
    isLivePet: true,
    aquariumDetails: {
      tankSize: '20+ gallons',
      waterType: 'Saltwater',
      temperament: 'Semi-aggressive',
      compatibility: ['Tangs', 'Gobies', 'Anemones'],
    },
  },
  {
    id: 'fish-4',
    name: 'Goldfish Fancy',
    category: 'aquarium',
    subCategory: 'freshwater-fish',
    price: 15,
    image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?w=600',
    description: 'Beautiful fancy goldfish with flowing fins. Hardy and long-lived when properly cared for.',
    shortDescription: 'Classic elegant goldfish',
    stock: 25,
    rating: 4.5,
    reviews: 56,
    isLivePet: true,
    aquariumDetails: {
      tankSize: '20+ gallons',
      waterType: 'Freshwater',
      temperament: 'Peaceful',
      compatibility: ['Other Goldfish', 'Snails'],
    },
  },
  // AQUARIUM - TANKS & EQUIPMENT
  {
    id: 'tank-1',
    name: 'Premium 50 Gallon Tank Kit',
    category: 'aquarium',
    subCategory: 'tank',
    price: 399,
    originalPrice: 499,
    image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600',
    description: 'Complete 50-gallon aquarium kit with LED lighting, filtration system, and heater. Everything you need to start.',
    shortDescription: 'Complete starter kit',
    stock: 8,
    rating: 4.8,
    reviews: 34,
    featured: true,
  },
  {
    id: 'tank-2',
    name: 'Nano Cube 10 Gallon',
    category: 'aquarium',
    subCategory: 'tank',
    price: 149,
    image: 'https://images.unsplash.com/photo-1584267759777-8a74a4f72a91?w=600',
    description: 'Sleek nano cube perfect for Betta fish or small planted tanks. Built-in filtration.',
    shortDescription: 'Compact & modern design',
    stock: 12,
    rating: 4.7,
    reviews: 28,
  },
  {
    id: 'filter-1',
    name: 'Canister Filter Pro',
    category: 'aquarium',
    subCategory: 'filter',
    price: 189,
    image: 'https://images.unsplash.com/photo-1584267385494-9fdd9a71ad75?w=600',
    description: 'Professional-grade canister filter for tanks up to 100 gallons. Quiet operation, superior filtration.',
    shortDescription: 'Professional-grade filter',
    stock: 15,
    rating: 4.9,
    reviews: 42,
  },
  // PET FOOD
  {
    id: 'food-1',
    name: 'Premium Dog Food (30lb)',
    category: 'food',
    subCategory: 'dog-food',
    price: 65,
    image: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=600',
    description: 'Premium grain-free dog food with real chicken. Supports healthy digestion and shiny coat.',
    shortDescription: 'Grain-free with real chicken',
    stock: 50,
    rating: 4.8,
    reviews: 124,
    featured: true,
  },
  {
    id: 'food-2',
    name: 'Gourmet Cat Food Variety',
    category: 'food',
    subCategory: 'cat-food',
    price: 42,
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600',
    description: '24-pack variety of gourmet wet cat food. Multiple flavors cats love.',
    shortDescription: '24-pack wet food variety',
    stock: 40,
    rating: 4.7,
    reviews: 89,
  },
  {
    id: 'food-3',
    name: 'Tropical Fish Flakes',
    category: 'food',
    subCategory: 'fish-food',
    price: 12,
    image: 'https://images.unsplash.com/photo-1583212292454-1fe6229603b7?w=600',
    description: 'Nutrient-rich tropical fish flakes. Enhances color and vitality.',
    shortDescription: 'Color-enhancing formula',
    stock: 100,
    rating: 4.6,
    reviews: 67,
  },
  {
    id: 'food-4',
    name: 'Bird Seed Premium Mix',
    category: 'food',
    subCategory: 'bird-food',
    price: 18,
    image: 'https://images.unsplash.com/photo-1606567595334-d39972c85dfd?w=600',
    description: 'Premium seed mix for parakeets and cockatiels. Fortified with vitamins.',
    shortDescription: 'Vitamin-fortified seed mix',
    stock: 60,
    rating: 4.5,
    reviews: 45,
  },
  // ACCESSORIES
  {
    id: 'acc-1',
    name: 'Luxury Dog Bed',
    category: 'accessories',
    subCategory: 'dog-accessories',
    price: 89,
    originalPrice: 120,
    image: 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?w=600',
    description: 'Orthopedic luxury dog bed with memory foam. Machine washable cover.',
    shortDescription: 'Memory foam comfort',
    stock: 25,
    rating: 4.9,
    reviews: 78,
    featured: true,
  },
  {
    id: 'acc-2',
    name: 'Cat Tower Deluxe',
    category: 'accessories',
    subCategory: 'cat-accessories',
    price: 159,
    image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?w=600',
    description: 'Multi-level cat tower with scratching posts, hideaways, and perches. 6 feet tall.',
    shortDescription: '6ft multi-level paradise',
    stock: 15,
    rating: 4.8,
    reviews: 56,
  },
  {
    id: 'acc-3',
    name: 'Aquarium Decoration Set',
    category: 'accessories',
    subCategory: 'aquarium-decoration',
    price: 35,
    image: 'https://images.unsplash.com/photo-1571752726703-5e7d1f6a986d?w=600',
    description: 'Beautiful aquarium decoration set with plants, rocks, and driftwood replica.',
    shortDescription: 'Complete decoration kit',
    stock: 30,
    rating: 4.6,
    reviews: 34,
  },
  {
    id: 'acc-4',
    name: 'Bird Cage Victorian',
    category: 'accessories',
    subCategory: 'bird-accessories',
    price: 199,
    image: 'https://images.unsplash.com/photo-1520808663317-647b476a81b9?w=600',
    description: 'Elegant Victorian-style bird cage. Spacious with multiple perches.',
    shortDescription: 'Elegant Victorian design',
    stock: 10,
    rating: 4.7,
    reviews: 23,
  },
  {
    id: 'acc-5',
    name: 'Reptile Terrarium Kit',
    category: 'accessories',
    subCategory: 'reptile-accessories',
    price: 249,
    image: 'https://images.unsplash.com/photo-1585095595205-e68428a9e205?w=600',
    description: 'Complete terrarium kit with heat lamp, substrate, and decorations. Perfect for geckos.',
    shortDescription: 'Complete gecko setup',
    stock: 8,
    rating: 4.8,
    reviews: 19,
  },
];

export const categories = [
  { id: 'pets', name: 'Pets', icon: '🐾', description: 'Dogs, Cats, Birds & More' },
  { id: 'aquarium', name: 'Aquarium', icon: '🐠', description: 'Fish, Tanks & Supplies' },
  { id: 'food', name: 'Pet Food', icon: '🍖', description: 'Premium Pet Nutrition' },
  { id: 'accessories', name: 'Accessories', icon: '🎾', description: 'Beds, Toys & More' },
];

export const petTypes = [
  { id: 'dog', name: 'Dogs', emoji: '🐕' },
  { id: 'cat', name: 'Cats', emoji: '🐱' },
  { id: 'bird', name: 'Birds', emoji: '🦜' },
  { id: 'reptile', name: 'Reptiles', emoji: '🦎' },
  { id: 'small-pet', name: 'Small Pets', emoji: '🐹' },
];

export const aquariumTypes = [
  { id: 'freshwater-fish', name: 'Freshwater Fish', emoji: '🐟' },
  { id: 'saltwater-fish', name: 'Saltwater Fish', emoji: '🐠' },
  { id: 'tank', name: 'Tanks', emoji: '🏠' },
  { id: 'filter', name: 'Filters', emoji: '🔧' },
  { id: 'plant', name: 'Plants', emoji: '🌿' },
  { id: 'decoration', name: 'Decorations', emoji: '🪸' },
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return products.filter(p => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return products.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.subCategory.toLowerCase().includes(lowerQuery)
  );
}
