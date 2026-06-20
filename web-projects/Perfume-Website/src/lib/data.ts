export interface Perfume {
  id: number;
  src: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  fullDescription: string;
  notes: {
    top: string;
    middle: string;
    base: string;
  };
  size: string;
}

export const perfumes: Perfume[] = [
  {
    id: 1,
    src: "/1.jpeg",
    name: "Elegance Bloom",
    tagline: "A delicate floral symphony.",
    description: "Experience the enchanting aroma of fresh blossoms with a hint of musk.",
    price: 120,
    fullDescription: "Elegance Bloom is a sophisticated fragrance that captures the essence of a blooming garden. It's perfect for those who appreciate timeless elegance and a touch of romance. The scent is light yet long-lasting, making it ideal for both day and evening wear.",
    notes: {
      top: "Peony, Litchi, Freesia",
      middle: "Rose, Lily-of-the-Valley, Magnolia",
      base: "Cedarwood, Amber, Musk",
    },
    size: "100ml",
  },
  {
    id: 2,
    src: "/2.jpg",
    name: "Mystic Woods",
    tagline: "Deep, earthy, and captivating.",
    description: "Unleash your inner mystery with notes of sandalwood and patchouli.",
    price: 150,
    fullDescription: "Mystic Woods is a rich and grounding fragrance that evokes the feeling of a walk through a dense forest. Its warm and earthy notes create a sense of calm and confidence. This is a unisex fragrance that is both powerful and alluring.",
    notes: {
      top: "Bergamot, Pink Pepper",
      middle: "Sandalwood, Cedarwood",
      base: "Patchouli, Vetiver, Musk",
    },
    size: "100ml",
  },
  {
    id: 3,
    src: "/3.jpg",
    name: "Golden Hour",
    tagline: "Warm, radiant, unforgettable.",
    description: "Embrace the golden glow of sunset with amber and vanilla accords.",
    price: 135,
    fullDescription: "Golden Hour is a warm and inviting fragrance that captures the magic of a sunset. Its sweet and spicy notes create a feeling of comfort and luxury. This is the perfect fragrance for a cozy evening or a special occasion.",
    notes: {
      top: "Mandarin, Ginger",
      middle: "Jasmine, Orange Blossom",
      base: "Amber, Vanilla, Sandalwood",
    },
    size: "100ml",
  },
  {
    id: 4,
    src: "/4.jpg",
    name: "Ocean Breeze",
    tagline: "Fresh, invigorating, serene.",
    description: "A refreshing escape to the seaside with crisp aquatic notes.",
    price: 110,
    fullDescription: "Ocean Breeze is a light and refreshing fragrance that transports you to the coast. Its aquatic and citrus notes create a feeling of serenity and freedom. This is the perfect fragrance for a summer day or a beach vacation.",
    notes: {
      top: "Lemon, Bergamot, Sea Salt",
      middle: "Jasmine, Lily",
      base: "Musk, Cedarwood",
    },
    size: "100ml",
  },
  {
    id: 5,
    src: "/5.jpg",
    name: "Velvet Night",
    tagline: "Luxurious, sensual, alluring.",
    description: "Indulge in the rich embrace of jasmine and dark chocolate.",
    price: 160,
    fullDescription: "Velvet Night is a decadent and sensual fragrance that is perfect for a night out. Its rich floral and gourmand notes create a feeling of luxury and seduction. This is a fragrance for those who are not afraid to make a statement.",
    notes: {
      top: "Blackcurrant, Pear",
      middle: "Jasmine, Iris, Orange Blossom",
      base: "Dark Chocolate, Patchouli, Vanilla",
    },
    size: "100ml",
  },
  {
    id: 6,
    src: "/6.jpg",
    name: "Citrus Zest",
    tagline: "Vibrant, energetic, uplifting.",
    description: "Awaken your senses with a burst of lemon and grapefruit.",
    price: 105,
    fullDescription: "Citrus Zest is a bright and energetic fragrance that is perfect for a pick-me-up. Its zesty and fruity notes create a feeling of happiness and vitality. This is the perfect fragrance to start your day with a smile.",
    notes: {
      top: "Lemon, Grapefruit, Bergamot",
      middle: "Ginger, Mint",
      base: "Vetiver, Cedarwood",
    },
    size: "100ml",
  },
  {
    id: 7,
    src: "/7.jpg",
    name: "Spiced Amber",
    tagline: "Exotic, warm, comforting.",
    description: "A cozy blend of cinnamon, clove, and warm amber.",
    price: 145,
    fullDescription: "Spiced Amber is a warm and comforting fragrance that is perfect for a cold day. Its spicy and sweet notes create a feeling of coziness and relaxation. This is the perfect fragrance to curl up with a good book and a cup of tea.",
    notes: {
      top: "Cinnamon, Clove, Nutmeg",
      middle: "Amber, Vanilla",
      base: "Sandalwood, Musk",
    },
    size: "100ml",
  },
  {
    id: 8,
    src: "/8.jpg",
    name: "Rainforest Dew",
    tagline: "Ethereal, fresh, natural.",
    description: "Immerse yourself in the lush greenery and fresh rain of the rainforest.",
    price: 125,
    fullDescription: "Rainforest Dew is a fresh and natural fragrance that captures the essence of a rainforest after a storm. Its green and aquatic notes create a feeling of peace and tranquility. This is the perfect fragrance for those who love nature and the outdoors.",
    notes: {
      top: "Green Leaves, Bergamot",
      middle: "Water Lily, Jasmine",
      base: "Musk, Vetiver",
    },
    size: "100ml",
  },
  {
    id: 9,
    src: "/9.jpg",
    name: "Midnight Bloom",
    tagline: "Mysterious, elegant, rare.",
    description: "A rare night-blooming flower, captured in a bottle.",
    price: 175,
    fullDescription: "Midnight Bloom is a rare and mysterious fragrance that is perfect for a special occasion. Its exotic floral and woody notes create a feeling of elegance and intrigue. This is a fragrance for those who want to stand out from the crowd.",
    notes: {
      top: "Black Orchid, Ylang-Ylang",
      middle: "Jasmine, Tuberose",
      base: "Sandalwood, Patchouli, Incense",
    },
    size: "100ml",
  },
];