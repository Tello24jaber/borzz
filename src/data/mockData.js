// Jordanian Streetwear Products for Young Adults
export const mockProducts = [
  // Men's Streetwear
  {
    id: 1,
    name: "Barcelona Street Joggers",
    category: "Men",
    price: 45,
    originalPrice: 65,
    sale: true,
    description: "Premium Barcelona-inspired streetwear joggers with comfortable fit. Perfect for daily wear with a modern street vibe that's popular in Amman's youth scene.",
    images: [
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=800&q=80",
      "https://images.unsplash.com/photo-1506629905607-d84d86bb2268?w=800&q=80",
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Black", "Grey", "Navy", "Olive"],
    inStock: true,
    featured: true,
    rating: 4.8,
    reviews: 127,
    createdAt: "2024-01-15",
    badge: "Hot"
  },
  {
    id: 2,
    name: "Urban Cargo Pants",
    category: "Men",
    price: 55,
    description: "Multi-pocket cargo pants inspired by street fashion. Durable material with a modern cut that's perfect for Jordan's urban lifestyle.",
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80",
      "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&q=80"
    ],
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: ["Khaki", "Black", "Dark Green", "Grey"],
    inStock: true,
    featured: true,
    rating: 4.6,
    reviews: 89,
    createdAt: "2024-01-20",
    badge: "New"
  },
  {
    id: 3,
    name: "Barcelona Vintage Tee",
    category: "Men",
    price: 28,
    description: "Vintage-style Barcelona city tee with premium cotton. Features unique graphics inspired by Barcelona's street art culture.",
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
      "https://images.unsplash.com/photo-1583743814966-8936f37f2e3e?w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["White", "Black", "Mustard", "Navy"],
    inStock: true,
    featured: false,
    rating: 4.7,
    reviews: 203,
    createdAt: "2024-01-10",
    badge: "Limited"
  },

  // Women's Streetwear
  {
    id: 4,
    name: "High-Waist Street Jeans",
    category: "Women",
    price: 65,
    originalPrice: 85,
    sale: true,
    description: "Trendy high-waist jeans perfect for Jordan's fashion-forward youth. Comfortable fit with a stylish cut that pairs with any top.",
    images: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=800&q=80",
      "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&q=80",
      "https://images.unsplash.com/photo-1566479179817-c0a73fc6e5d6?w=800&q=80"
    ],
    sizes: ["24", "26", "28", "30", "32", "34"],
    colors: ["Dark Blue", "Black", "Light Blue", "Grey"],
    inStock: true,
    featured: true,
    rating: 4.7,
    reviews: 156,
    createdAt: "2024-01-18",
    badge: "Trending"
  },
  {
    id: 5,
    name: "Barcelona Crop Hoodie",
    category: "Women",
    price: 42,
    description: "Stylish crop hoodie with Barcelona-inspired design. Perfect for layering and expressing your street style in Amman.",
    images: [
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80",
      "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&q=80"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "White", "Yellow", "Grey"],
    inStock: true,
    featured: true,
    rating: 4.5,
    reviews: 92,
    createdAt: "2024-01-22",
    badge: "New"
  },
  {
    id: 6,
    name: "Utility Wide-Leg Pants",
    category: "Women",
    price: 48,
    description: "Trendy wide-leg pants with utility pockets. A modern take on streetwear that's both comfortable and fashionable.",
    images: [
      "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=800&q=80",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&q=80"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Olive", "Black", "Beige", "Navy"],
    inStock: true,
    featured: false,
    rating: 4.8,
    reviews: 234,
    createdAt: "2024-01-12",
    badge: "Hot"
  },

  // Unisex Items
  {
    id: 7,
    name: "Street Bucket Hat",
    category: "Accessories",
    price: 22,
    description: "Classic bucket hat perfect for Jordan's sunny weather. Features embroidered details and premium cotton material.",
    images: [
      "https://images.unsplash.com/photo-1571513722275-4b41940f54b8?w=800&q=80",
      "https://images.unsplash.com/photo-1609205027526-7d89630b8bfe?w=800&q=80"
    ],
    sizes: ["One Size"],
    colors: ["Black", "Khaki", "White", "Navy"],
    inStock: true,
    featured: false,
    rating: 4.6,
    reviews: 67,
    createdAt: "2024-01-25",
    badge: "Essential"
  },
  {
    id: 8,
    name: "Barcelona Street Backpack",
    category: "Accessories",
    price: 75,
    description: "Premium streetwear backpack with Barcelona-inspired design. Multiple compartments for daily essentials and laptop storage.",
    images: [
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
      "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80"
    ],
    sizes: ["One Size"],
    colors: ["Black", "Grey", "Olive", "Navy"],
    inStock: true,
    featured: true,
    rating: 4.9,
    reviews: 145,
    createdAt: "2024-01-08",
    badge: "Premium"
  },
  {
    id: 9,
    name: "Urban Chain Necklace",
    category: "Accessories",
    price: 35,
    description: "Trendy chain necklace that's popular among Jordan's youth. High-quality stainless steel with modern street aesthetic.",
    images: [
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=80"
    ],
    sizes: ["One Size"],
    colors: ["Silver", "Gold", "Black"],
    inStock: true,
    featured: false,
    rating: 4.7,
    reviews: 198,
    createdAt: "2024-01-28",
    badge: "Trending"
  },

  // More Popular Items
  {
    id: 10,
    name: "Retro Sports Jacket",
    category: "Men",
    price: 68,
    originalPrice: 95,
    sale: true,
    description: "Vintage-inspired sports jacket with modern streetwear twist. Perfect for Jordan's cooler evenings and stylish enough for any occasion.",
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Navy", "Black", "Forest Green", "Burgundy"],
    inStock: true,
    featured: true,
    rating: 4.8,
    reviews: 312,
    createdAt: "2024-01-30",
    badge: "Sale"
  },
  {
    id: 11,
    name: "Oversized Graphic Tee",
    category: "Women",
    price: 32,
    description: "Trendy oversized graphic tee with unique Barcelona street art design. Comfortable cotton blend perfect for casual days.",
    images: [
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80",
      "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?w=800&q=80"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["White", "Black", "Yellow", "Pink"],
    inStock: true,
    featured: false,
    rating: 4.5,
    reviews: 78,
    createdAt: "2024-02-01",
    badge: "New"
  },
  {
    id: 12,
    name: "Relaxed Fit Chinos",
    category: "Men",
    price: 52,
    description: "Modern chino pants with relaxed fit. Perfect for Jordan's casual yet stylish dress code. Pairs well with any streetwear top.",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&q=80",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=800&q=80"
    ],
    sizes: ["28", "30", "32", "34", "36", "38"],
    colors: ["Khaki", "Navy", "Black", "Olive"],
    inStock: true,
    featured: false,
    rating: 4.4,
    reviews: 245,
    createdAt: "2024-02-03",
    badge: "Essential"
  }
]

export const heroSlides = [
  {
    id: 1,
    title: "STREET VIBES",
    subtitle: "Jordan's Hottest Streetwear",
    description: "Fresh fits for the streets of Amman. Barcelona-inspired designs meet Middle Eastern style.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
    buttonText: "Shop Now",
    buttonLink: "/shop"
  },
  {
    id: 2,
    title: "BARCELONA MEETS JORDAN",
    subtitle: "Limited Collection",
    description: "Exclusive Barcelona-inspired streetwear designed for Jordan's fashion-forward youth.",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1200&q=80",
    buttonText: "Explore Collection",
    buttonLink: "/shop"
  },
  {
    id: 3,
    title: "FRESH FITS",
    subtitle: "New Arrivals Weekly",
    description: "Stay ahead of the trends with our constantly updated streetwear collection.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&q=80",
    buttonText: "See New Drops",
    buttonLink: "/shop"
  }
]

export const testimonials = [
  {
    id: 1,
    name: "أحمد الخالدي",
    name_en: "Ahmad Al-Khalidi",
    role: "University Student - Amman",
    content: "بورز عندهم أحلى قطع! الجودة ممتازة والتصاميم عصرية جداً. كل أصحابي بسألوني وين بشتري ملابسي.",
    content_en: "Borzz has the coolest pieces! Great quality and very modern designs. All my friends ask me where I buy my clothes.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    rating: 5
  },
  {
    id: 2,
    name: "سارة المحمود",
    name_en: "Sara Al-Mahmoud",
    role: "Fashion Blogger - Jordan",
    content: "أسلوب برشلونة مع لمسة أردنية! بورز فهموا إيش بدنا كشباب. الأسعار معقولة والخامات حلوة كتير.",
    content_en: "Barcelona style with a Jordanian touch! Borzz understood what we want as youth. Fair prices and really nice materials.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616c27c2f62?w=200&q=80",
    rating: 5
  },
  {
    id: 3,
    name: "خالد العبدالله",
    name_en: "Khaled Abdullah",
    role: "Graphic Designer - Amman",
    content: "التصاميم إبداع! مش بس موضة، هاي هوية. بورز خلاني أعبر عن شخصيتي من خلال ملابسي.",
    content_en: "The designs are creative! Not just fashion, it's identity. Borzz let me express my personality through my clothes.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    rating: 5
  }
]