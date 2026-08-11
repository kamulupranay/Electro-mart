export type Product = {
  slug: string;
  name: string;
  category: string;
  price: number;
  shortDescription: string;
  description: string;
  image: string;
  featured: boolean;
  rating: number;
  specs: Record<string, string>;
};

export const products: Product[] = [
  {
    slug: "nova-x1-smartphone",
    name: "Nova X1 Smartphone",
    category: "Mobiles",
    price: 699,
    shortDescription: "A 5G smartphone with a vivid AMOLED display and all-day battery.",
    description:
      "Nova X1 brings flagship-level speed, a bright 120Hz display, and a triple-camera system for everyday photos, streaming, and gaming.",
    image: "/products/smartphone.jpg",
    featured: true,
    rating: 4.8,
    specs: {
      Display: "6.5 inch AMOLED",
      Processor: "Octa-core 5G chipset",
      Storage: "256GB",
      Warranty: "2 years",
    },
  },
  {
    slug: "pixelbook-pro-laptop",
    name: "PixelBook Pro Laptop",
    category: "Computers",
    price: 1199,
    shortDescription: "A lightweight laptop for productivity, coding, streaming, and creative work.",
    description:
      "PixelBook Pro combines a crisp display, fast SSD storage, and efficient performance in a slim aluminum chassis.",
    image: "/products/laptop.jpg",
    featured: true,
    rating: 4.7,
    specs: {
      Display: "14 inch 2.8K IPS",
      Memory: "16GB RAM",
      Storage: "512GB SSD",
      Battery: "Up to 14 hours",
    },
  },
  {
    slug: "sonicbeam-headphones",
    name: "SonicBeam Headphones",
    category: "Audio",
    price: 249,
    shortDescription: "Wireless noise-cancelling headphones with immersive spatial audio.",
    description:
      "SonicBeam Headphones deliver deep bass, clear calls, adaptive noise cancellation, and comfortable ear cushions for long listening sessions.",
    image: "/products/headphones.jpg",
    featured: true,
    rating: 4.6,
    specs: {
      Battery: "40 hours",
      Audio: "Spatial sound",
      Connectivity: "Bluetooth 5.3",
      Charging: "USB-C fast charge",
    },
  },
  {
    slug: "pulsefit-smartwatch",
    name: "PulseFit Smartwatch",
    category: "Wearables",
    price: 199,
    shortDescription: "A fitness-focused smartwatch with health tracking and phone notifications.",
    description:
      "PulseFit tracks workouts, heart rate, sleep, and notifications with a bright always-on display and water-resistant build.",
    image: "/products/smartwatch.jpg",
    featured: false,
    rating: 4.5,
    specs: {
      Display: "1.8 inch AMOLED",
      Sensors: "Heart rate and SpO2",
      Battery: "7 days",
      Resistance: "5 ATM",
    },
  },
  {
    slug: "capturepro-4k-camera",
    name: "CapturePro 4K Camera",
    category: "Cameras",
    price: 849,
    shortDescription: "A compact mirrorless camera for 4K video and sharp still photography.",
    description:
      "CapturePro 4K offers fast autofocus, stabilized video, and interchangeable lenses for creators and travel photographers.",
    image: "/products/camera.jpg",
    featured: false,
    rating: 4.4,
    specs: {
      Sensor: "24MP APS-C",
      Video: "4K 60fps",
      Stabilization: "5-axis",
      Connectivity: "Wi-Fi and USB-C",
    },
  },
  {
    slug: "playbox-series-s",
    name: "PlayBox Series S",
    category: "Gaming",
    price: 499,
    shortDescription: "A next-generation gaming console with fast loading and 4K entertainment.",
    description:
      "PlayBox Series S supports high-frame-rate gaming, digital downloads, streaming apps, and immersive controller feedback.",
    image: "/products/gaming.jpg",
    featured: false,
    rating: 4.9,
    specs: {
      Storage: "1TB SSD",
      Output: "Up to 4K",
      Controller: "Wireless haptics",
      Games: "Digital library",
    },
  },
];

export const categories = Array.from(new Set(products.map((product) => product.category)));

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price);
}
