import { Product } from "@/contexts/CartContext";

export const products: Product[] = [
  // For Deep Sleep - Beds
  {
    id: "haven-bed",
    name: "The Haven",
    tagline: "Built for nights that matter",
    description: "A sanctuary of comfort, meticulously crafted for those who understand that great sleep transforms everything. The Haven features our signature deep-set construction and premium natural materials.",
    category: "beds",
    price: 1295,
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&q=80",
    ],
    sizes: [
      { name: "Double", price: 1295 },
      { name: "King", price: 1495 },
      { name: "Super King", price: 1695 },
    ],
    fabrics: [
      { name: "Natural Linen", color: "#E8E4DE" },
      { name: "Stone Grey", color: "#9B9B9B" },
      { name: "Forest Green", color: "#4A5D4A" },
      { name: "Midnight", color: "#2C3E50" },
    ],
    features: [
      "Solid oak frame with reinforced joints",
      "Premium pocket sprung slat system",
      "Breathable natural linen upholstery",
      "Handcrafted in our UK workshop",
      "60-night comfort trial included",
      "5-year structural warranty",
    ],
  },
  {
    id: "serene-bed",
    name: "The Serene",
    tagline: "Where simplicity meets sanctuary",
    description: "Clean lines and considered details create a sense of calm. The Serene is designed for those who find peace in thoughtful minimalism.",
    category: "beds",
    price: 1095,
    images: [
      "https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?w=1200&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80",
    ],
    sizes: [
      { name: "Double", price: 1095 },
      { name: "King", price: 1295 },
      { name: "Super King", price: 1495 },
    ],
    fabrics: [
      { name: "Cloud White", color: "#F5F5F0" },
      { name: "Warm Sand", color: "#C4B7A6" },
      { name: "Charcoal", color: "#3D3D3D" },
    ],
    features: [
      "Slim profile solid ash frame",
      "Japanese-inspired joinery",
      "Organic cotton upholstery",
      "Minimal footprint design",
      "60-night comfort trial",
      "5-year warranty",
    ],
  },
  // For Elegant Bedrooms - Ottoman Storage
  {
    id: "vault-ottoman",
    name: "The Vault",
    tagline: "Hidden depth, effortless elegance",
    description: "Generous storage meets refined design. The Vault's gas-lift mechanism reveals a beautifully lined interior, keeping your space serene and clutter-free.",
    category: "beds",
    price: 1495,
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80",
    ],
    sizes: [
      { name: "Double", price: 1495 },
      { name: "King", price: 1695 },
      { name: "Super King", price: 1895 },
    ],
    fabrics: [
      { name: "Oatmeal", color: "#D4C9BB" },
      { name: "Slate", color: "#708090" },
      { name: "Blush", color: "#D4A5A5" },
      { name: "Navy", color: "#1E3A5F" },
    ],
    features: [
      "German-engineered gas-lift system",
      "Fabric-lined storage cavity",
      "Reinforced base construction",
      "Soft-close mechanism",
      "60-night trial period",
      "5-year warranty",
    ],
  },
  // Mattresses
  {
    id: "cloud-mattress",
    name: "The Cloud",
    tagline: "Weightless comfort, grounded support",
    description: "Our signature mattress combines 3,000 pocket springs with layers of natural materials for a sleep experience that adapts perfectly to you.",
    category: "mattresses",
    price: 895,
    images: [
      "https://images.unsplash.com/photo-1631049552240-59c37f38802b?w=1200&q=80",
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=1200&q=80",
    ],
    sizes: [
      { name: "Single", price: 695 },
      { name: "Double", price: 895 },
      { name: "King", price: 1095 },
      { name: "Super King", price: 1295 },
    ],
    firmness: ["Medium", "Medium-Firm", "Firm"],
    features: [
      "3,000 individually wrapped pocket springs",
      "Natural wool and cotton layers",
      "Breathable tencel cover",
      "Hypoallergenic certified",
      "100-night sleep trial",
      "10-year warranty",
    ],
  },
  {
    id: "restore-mattress",
    name: "The Restore",
    tagline: "Wake renewed, night after night",
    description: "Engineered for recovery. The Restore features our advanced pressure-relief system and temperature-regulating technology.",
    category: "mattresses",
    price: 1195,
    images: [
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=1200&q=80",
    ],
    sizes: [
      { name: "Double", price: 1195 },
      { name: "King", price: 1395 },
      { name: "Super King", price: 1595 },
    ],
    firmness: ["Medium", "Medium-Firm"],
    features: [
      "Zoned support system",
      "Graphite-infused memory foam",
      "Phase-change cooling technology",
      "Certified organic materials",
      "100-night trial",
      "10-year warranty",
    ],
  },
  // Headboards
  {
    id: "arc-headboard",
    name: "The Arc",
    tagline: "A gentle statement",
    description: "Softly curved and generously padded, The Arc brings warmth and character to any bedroom with its sculptural silhouette.",
    category: "headboards",
    price: 495,
    images: [
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80",
    ],
    sizes: [
      { name: "Double", price: 495 },
      { name: "King", price: 595 },
      { name: "Super King", price: 695 },
    ],
    fabrics: [
      { name: "Cream Bouclé", color: "#F0EBE3" },
      { name: "Terracotta", color: "#C67B5C" },
      { name: "Sage", color: "#9CAF88" },
      { name: "Chocolate", color: "#5C4033" },
    ],
    features: [
      "Curved sculptural profile",
      "Deep button-free upholstery",
      "Solid hardwood frame",
      "Wall-mount or floor-standing",
      "5-year warranty",
    ],
  },
  {
    id: "linear-headboard",
    name: "The Linear",
    tagline: "Refined simplicity",
    description: "Clean horizontal lines create a sense of calm and order. The Linear is designed for those who appreciate understated elegance.",
    category: "headboards",
    price: 395,
    images: [
      "https://images.unsplash.com/photo-1588046130717-0eb0c9a3ba15?w=1200&q=80",
    ],
    sizes: [
      { name: "Double", price: 395 },
      { name: "King", price: 475 },
      { name: "Super King", price: 575 },
    ],
    fabrics: [
      { name: "Natural Linen", color: "#E8E4DE" },
      { name: "Graphite", color: "#4A4A4A" },
      { name: "Olive", color: "#6B7B4A" },
    ],
    features: [
      "Horizontal channel stitching",
      "Slim contemporary profile",
      "Easy wall mounting",
      "5-year warranty",
    ],
  },
];

export const getProductsByCategory = (category: Product["category"]) =>
  products.filter((p) => p.category === category);

export const getProductById = (id: string) =>
  products.find((p) => p.id === id);
