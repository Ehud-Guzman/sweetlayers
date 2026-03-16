export const CAKES = [
  {
    id: "chocolate-fudge",
    name: "Chocolate Fudge Cake",
    image: "/images/Chocolate_Fudge_Cake.jpg",
    category: "birthday",
    priceFrom: 1800,
    description:
      "A rich, indulgent chocolate fudge cake layered with silky ganache and topped with chocolate shavings. Perfect for birthdays and celebrations.",
    sizes: [
      { label: "1kg", price: 1800, serves: "8–10" },
      { label: "2kg", price: 3200, serves: "16–20" },
      { label: "3kg", price: 4500, serves: "24–30" },
    ],
    flavours: ["Chocolate", "Dark Chocolate", "Mocha"],
    bgColor: "#3D2218",
    featured: true,
  },
  {
    id: "red-velvet",
    name: "Red Velvet Cake",
    image: "/images/Red-Velvet-Cake.jpg",
    category: "birthday",
    priceFrom: 2000,
    description:
      "Velvety smooth red cake with a cream cheese frosting that melts in your mouth. A showstopper for any occasion.",
    sizes: [
      { label: "1kg", price: 2000, serves: "8–10" },
      { label: "2kg", price: 3600, serves: "16–20" },
      { label: "3kg", price: 5000, serves: "24–30" },
    ],
    flavours: ["Classic", "Vanilla Cream", "Strawberry"],
    bgColor: "#8B1A1A",
    featured: true,
  },
  {
    id: "vanilla-berry",
    name: "Vanilla Berry Cake",
    image: "/images/berry-vanilla-cake.jpg",
    category: "custom",
    priceFrom: 1600,
    description:
      "Light and airy vanilla sponge layered with fresh berries and whipped cream. A crowd favourite for all ages.",
    sizes: [
      { label: "1kg", price: 1600, serves: "8–10" },
      { label: "2kg", price: 2800, serves: "16–20" },
      { label: "3kg", price: 4000, serves: "24–30" },
    ],
    flavours: ["Vanilla", "Strawberry", "Mixed Berry"],
    bgColor: "#6B2D5A",
    featured: true,
  },
  {
    id: "wedding-tier",
    name: "Wedding Tier Cake",
    image: "/images/Wedding-tiered-cake.webp",
    category: "wedding",
    priceFrom: 8500,
    description:
      "Elegant tiered wedding cakes crafted to your exact specifications. Customised design, flavour and size. Minimum 72 hours notice required.",
    sizes: [
      { label: "2-tier", price: 8500, serves: "30–40" },
      { label: "3-tier", price: 14000, serves: "60–80" },
      { label: "4-tier", price: 20000, serves: "100–120" },
    ],
    flavours: ["Vanilla", "Chocolate", "Lemon", "Red Velvet"],
    bgColor: "#4A3728",
    featured: true,
  },
];

export const CATEGORIES = [
  {
    id: "birthday",
    label: "Birthday Cakes",
    emoji: "🎂",
    desc: "Make their day unforgettable",
    bg: "#FDE8F0",
    img: "/images/hero-cake.jpg", 
  },
  {
    id: "wedding",
    label: "Wedding Cakes",
    emoji: "💍",
    desc: "Elegant tiers for your big day",
    bg: "#F0EAF8",
    img: "/images/Wedding-tiered-cake.webp", 
  },
  {
    id: "custom",
    label: "Custom Cakes",
    emoji: "✨",
    desc: "Your design, our craft",
    bg: "#FFF0DC",
    img: "/images/Chocolate_Fudge_Cake.jpg", 
  },
  {
    id: "anniversary",
    label: "Anniversary Cakes",
    emoji: "💖",
    desc: "Celebrate love with style",
    bg: "#FFE3E0",
    img: "/images/anniversary-cake.jpeg",
  },
  {
    id: "kids",
    label: "Kids' Cakes",
    emoji: "🦄",
    desc: "Fun, colorful, and magical",
    bg: "#FFF5D9",
    img: "/images/kids-cake.jpg",
  },
  {
    id: "specialty",
    label: "Specialty Cakes",
    emoji: "🍫",
    desc: "Decadent flavours for true foodies",
    bg: "#E9F4FF",
    img: "/images/speciality-cake.jpg",
  },
   {
    id: "graduation",
    label: "Graduation Cakes",
    emoji: "�",
    desc: "Celebrate achievements with style",
    bg: "#E9F4FF",
    img: "/images/graduation-cake.jpeg",
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    text: "Best birthday cake we have ever ordered! The chocolate fudge was absolutely divine. Our guests kept asking where it was from!",
    author: "Mary W.",
    location: "Nairobi",
    stars: 5,
  },
  {
    id: 2,
    text: "They made our wedding cake exactly as we imagined. Beautiful, delicious and delivered on time. Will never go anywhere else!",
    author: "James & Amina K.",
    location: "Karen",
    stars: 5,
  },
  {
    id: 3,
    text: "Ordered a custom cake for my daughter's graduation. The detail was incredible and the red velvet flavour was perfect. Thank you!",
    author: "Patricia N.",
    location: "Westlands",
    stars: 5,
  },
];

export const WHATSAPP_NUMBER = "254746527253";
export const SHOP_PHONE = "+254 700 000 000";
export const SHOP_LOCATION = "Westlands";
export const SHOP_INSTAGRAM = "@sweetlayers.ke";
export const SHOP_NAME = "SweetLayers";