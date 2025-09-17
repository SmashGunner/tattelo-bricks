import { FaCubes, FaDraftingCompass, FaPuzzlePiece, FaLayerGroup } from "react-icons/fa";

export const bricks = [
  { 
    id: 1, 
    title: "Brick One", 
    desc: "Strong and durable.", 
    moreDesc: "Perfect for foundations and large projects.",
    category: "Construction",
    icon: FaCubes, 
    price: 120,
    image: "/brick_1.jpg" 
  },
  { 
    id: 2, 
    title: "Brick Two", 
    desc: "Lightweight and eco-friendly.", 
    moreDesc: "Ideal for interiors and decorative walls.",
    category: "Decorative",
    icon: FaDraftingCompass, 
    price: 90,
    image: "/brick_2.jpg" 
  },
  { 
    id: 3, 
    title: "Brick Three", 
    desc: "Heat-resistant and strong.", 
    moreDesc: "Great for outdoor constructions and ovens.",
    category: "Outdoor",
    icon: FaPuzzlePiece, 
    price: 150,
    image: "/brick_3.jpg" 
  },
  { 
    id: 4, 
    title: "Brick Four", 
    desc: "Premium quality for luxury builds.", 
    moreDesc: "Smooth finish, ideal for facades.",
    category: "Luxury",
    icon: FaLayerGroup, 
    price: 200,
    image: "/brick_4.jpg" 
  },
];
