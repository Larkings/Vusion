// ─── Types ─────────────────────────────────────────────────────────────────

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  title: string;
  subtitle: string;
  category: "iem" | "earasers";
  type: string;
  price: number;
  priceDisplay: string;
  priceRange?: string;
  badge?: string;
  tagline: string;
  shortDescription: string;
  description: string;
  features: string[];
  specs: ProductSpec[];
  isFlagship?: boolean;
  featured?: boolean;
  available: boolean;
}

// ─── Product catalogue ─────────────────────────────────────────────────────

export const PRODUCTS: Product[] = [
  {
    slug: "vusion-thrive",
    title: "Vusion Thrive",
    subtitle: "",
    category: "iem",
    type: "In-Ear Monitor",
    price: 199,
    priceDisplay: "€199",
    badge: "Best Seller",
    tagline: "Your stage companion.",
    shortDescription:
      "Studio-accurate sound in a lightweight, all-day-wear package. Built for every performer who demands more.",
    description:
      "The Vusion Thrive is your gateway into professional in-ear monitoring. With a single precision-tuned balanced armature driver, the Thrive delivers a flat, accurate response that lets you hear your mix exactly as it is — no coloration, no distortion. Built for the performer who's ready to take their stage game to the next level.",
    features: [
      "Single balanced armature driver",
      "Detachable MMCX cable",
      "Extended frequency range: 20Hz–18kHz",
      "3-tip silicone ear tip set (S/M/L)",
      "Passive noise isolation: -26dB",
      "Lightweight aluminium shell",
    ],
    specs: [
      { label: "Driver", value: "1× Balanced Armature" },
      { label: "Frequency Response", value: "20Hz – 18kHz" },
      { label: "Impedance", value: "32Ω" },
      { label: "Sensitivity", value: "116dB/mW" },
      { label: "Noise Isolation", value: "-26dB" },
      { label: "Cable", value: "1.3m Detachable MMCX" },
      { label: "Weight", value: "7g (per ear)" },
    ],
    available: true,
    featured: true,
  },
  {
    slug: "vusion-live-passive-ambience",
    title: "Vusion LIVE",
    subtitle: "Passive Ambience",
    category: "iem",
    type: "In-Ear Monitor · DJ",
    price: 299,
    priceDisplay: "€299",
    badge: "DJ Favourite",
    tagline: "Hear the room. Own the night.",
    shortDescription:
      "Passive ambient control lets you stay connected to the crowd without removing your monitors. Engineered for the DJ booth.",
    description:
      "The Vusion LIVE Passive Ambience IEM was engineered specifically for the DJ booth. Its patent-pending passive ambient valve lets you dial in exactly how much crowd noise enters your ear canal — so you can feel the energy of the room while maintaining perfect monitor isolation. Dual drivers deliver the punchy low end DJs need without sacrificing high-frequency detail.",
    features: [
      "Adjustable passive ambient valve",
      "Dual balanced armature drivers (bass + highs)",
      "DJ-tuned bass response",
      "Reinforced DJ-booth cable with strain relief",
      "Carry case included",
      "Passive noise isolation: adjustable 0–25dB",
    ],
    specs: [
      { label: "Driver", value: "2× Balanced Armature" },
      { label: "Frequency Response", value: "18Hz – 20kHz" },
      { label: "Impedance", value: "32Ω" },
      { label: "Sensitivity", value: "118dB/mW" },
      { label: "Noise Isolation", value: "Adjustable 0–25dB" },
      { label: "Cable", value: "1.3m Reinforced MMCX" },
      { label: "Weight", value: "9g (per ear)" },
    ],
    available: true,
    featured: true,
  },
  {
    slug: "vusion-4-driver-adel",
    title: "Vusion 4 Driver",
    subtitle: "ADEL",
    category: "iem",
    type: "In-Ear Monitor · Pro",
    price: 599,
    priceDisplay: "€599",
    badge: "Award Winning",
    tagline: "Four drivers. One perfect mix.",
    shortDescription:
      "Quad balanced armature drivers with ADEL membrane technology. Precision soundstage for the serious musician.",
    description:
      "The Vusion 4 Driver ADEL represents a new standard in professional in-ear monitoring. Four precision-matched balanced armature drivers, a three-way crossover network, and Ambrose Diaphonic Ear Lens (ADEL) membrane technology work in concert to produce a soundstage that rivals studio monitors — while protecting your ears from harmful static pressure buildup.",
    features: [
      "4× Balanced armature drivers (3-way crossover)",
      "ADEL membrane — eliminates harmful ear pressure",
      "Ultra-wide soundstage",
      "Replaceable ADEL module",
      "Premium woven cable with memory wire",
      "Custom-fit foam tips included",
    ],
    specs: [
      { label: "Driver", value: "4× Balanced Armature" },
      { label: "Frequency Response", value: "10Hz – 22kHz" },
      { label: "Impedance", value: "16Ω" },
      { label: "Sensitivity", value: "119dB/mW" },
      { label: "Crossover", value: "3-way, 4-driver" },
      { label: "ADEL Module", value: "S1 (included)" },
      { label: "Noise Isolation", value: "-30dB" },
      { label: "Cable", value: "1.3m Premium Woven MMCX" },
    ],
    available: true,
    featured: true,
  },
  {
    slug: "helyes-active-ambient-mic-iem",
    title: "HELYES",
    subtitle: "Active Ambient Mic IEM",
    category: "iem",
    type: "In-Ear Monitor · Flagship",
    price: 1999,
    priceDisplay: "€1.999",
    badge: "Flagship",
    tagline: "Hear everything. Miss nothing.",
    shortDescription:
      "Active microphone ambient technology. Five-driver array. The most advanced IEM ever made for performance professionals.",
    description:
      "The HELYES is Vusion Audio's magnum opus. An active ambient microphone system — controlled via a dedicated digital interface — lets you mix the real world into your monitor signal with surgical precision. Five custom balanced armature drivers, a four-way crossover, and ADEL membrane technology combine to produce a listening experience that must be heard to be believed. This is the IEM for artists who accept nothing less than perfect.",
    features: [
      "Active ambient microphone system",
      "5× Custom balanced armature drivers",
      "Digital ambient mixing (±30dB fine control)",
      "ADEL membrane — zero ear fatigue on long sets",
      "Adjustable crossover filter",
      "Premium Litz cable with in-line controller",
      "Pelican travel case included",
      "Custom-fit option available (additional)",
    ],
    specs: [
      { label: "Driver", value: "5× Custom Balanced Armature" },
      { label: "Frequency Response", value: "8Hz – 25kHz" },
      { label: "Impedance", value: "12Ω" },
      { label: "Sensitivity", value: "122dB/mW" },
      { label: "Ambient Mic", value: "Active, adjustable ±30dB" },
      { label: "Crossover", value: "4-way, 5-driver" },
      { label: "ADEL Module", value: "S2 Custom" },
      { label: "Noise Isolation", value: "-35dB (passive mode)" },
      { label: "Cable", value: "1.3m Litz Wire + Inline Controller" },
    ],
    isFlagship: true,
    available: true,
    featured: true,
  },
  {
    slug: "earasers-musicians-plugs",
    title: "Earasers",
    subtitle: "Musicians Plugs",
    category: "earasers",
    type: "Hearing Protection",
    price: 49,
    priceDisplay: "€49",
    priceRange: "€49 – €79",
    tagline: "Protect your future.",
    shortDescription:
      "Hi-fi hearing protection that doesn't muffle the music. Flat attenuation — the music stays natural, the volume drops safely.",
    description:
      "Earasers by Westone offer the clearest, most natural hearing protection available. Unlike standard foam earplugs that muffle and distort sound, Earasers use a precision-tuned filter to attenuate all frequencies equally — keeping the music sounding natural while protecting your hearing from the cumulative damage of stage and club volumes.",
    features: [
      "High-fidelity flat attenuation (-19dB)",
      "Natural sound quality at reduced volume",
      "Reusable medical-grade silicone",
      "Fits over most IEM cables",
      "Available in multiple sizes",
      "Carrying case included",
    ],
    specs: [
      { label: "Attenuation", value: "-19dB (flat response)" },
      { label: "Type", value: "Hi-fi hearing protection" },
      { label: "Material", value: "Medical-grade silicone" },
      { label: "Sizes", value: "XS, S, M, L" },
      { label: "Reusable", value: "Yes" },
      { label: "Lifespan", value: "Up to 2 years" },
    ],
    available: true,
    featured: false,
  },
];

// ─── Helper functions ──────────────────────────────────────────────────────

export const getProductBySlug = (slug: string): Product | undefined =>
  PRODUCTS.find((p) => p.slug === slug);

export const getIEMProducts = (): Product[] =>
  PRODUCTS.filter((p) => p.category === "iem" && !p.isFlagship);

export const getFlagshipProduct = (): Product | undefined =>
  PRODUCTS.find((p) => p.isFlagship);

export const getEarasersProducts = (): Product[] =>
  PRODUCTS.filter((p) => p.category === "earasers");

export const getAllProducts = (): Product[] => PRODUCTS;
