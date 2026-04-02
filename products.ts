export interface Product {
  id: string;
  name: string;
  category: 'Headphones' | 'Watches' | 'Perfumes' | 'T-Shirts';
  price: number;
  image: string;
  gallery?: string[];
  description: string;
  features: string[];
  isNew: boolean;
  inStock: boolean;
}

export const products: Product[] = [
  {
    id: 'h1',
    name: 'NovaCart Sonic Pro',
    category: 'Headphones',
    price: 299,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1461141346587-763ab02bced9?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Experience pure audio perfection with our flagship noise-cancelling headphones. Crafted with premium materials for ultimate comfort and sound isolation.',
    features: ['Active Noise Cancellation', '40-hour battery life', 'Premium leather ear cushions', 'High-Res Audio certified'],
    isNew: true,
    inStock: true
  },
  {
    id: 'h2',
    name: 'NovaCart Studio Wireless',
    category: 'Headphones',
    price: 199,
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1461141346587-763ab02bced9?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Studio-quality sound in a sleek, wireless design. Perfect for audiophiles on the go.',
    features: ['Bluetooth 5.2', 'Custom 40mm drivers', 'Foldable design', 'Built-in voice assistant'],
    isNew: true,
    inStock: false
  },
  {
    id: 'w1',
    name: 'Chronos Gold Edition',
    category: 'Watches',
    price: 499,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1587836374828-cb4387df3eb7?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A masterpiece of horology. The Chronos Gold Edition combines classic elegance with modern precision.',
    features: ['Automatic movement', 'Sapphire crystal glass', '18k gold plating', 'Water resistant to 50m'],
    isNew: true,
    inStock: true
  },
  {
    id: 'w2',
    name: 'Obsidian Minimalist',
    category: 'Watches',
    price: 249,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1587836374828-cb4387df3eb7?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Sleek, black, and undeniably modern. The Obsidian Minimalist is for those who appreciate understated luxury.',
    features: ['Matte black finish', 'Swiss quartz movement', 'Genuine leather strap', 'Ultra-thin profile'],
    isNew: true,
    inStock: true
  },
  {
    id: 'p1',
    name: 'Oud Noir',
    category: 'Perfumes',
    price: 129,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'A captivating blend of rare oud wood, spices, and dark florals. A signature scent for the bold.',
    features: ['Eau de Parfum', 'Long-lasting fragrance', 'Notes of oud, rose, and amber', '100ml bottle'],
    isNew: true,
    inStock: true
  },
  {
    id: 'p2',
    name: 'Golden Elixir',
    category: 'Perfumes',
    price: 149,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Luminous and luxurious. Golden Elixir captures the essence of a sun-drenched afternoon.',
    features: ['Eau de Parfum', 'Notes of bergamot, jasmine, and vanilla', 'Elegant glass flacon', '50ml bottle'],
    isNew: true,
    inStock: false
  },
  {
    id: 't1',
    name: 'Signature Supima Tee',
    category: 'T-Shirts',
    price: 49,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'The ultimate everyday luxury. Crafted from 100% Supima cotton for unparalleled softness and durability.',
    features: ['100% Supima Cotton', 'Tailored fit', 'Pre-shrunk', 'Available in Black, White, and Gold'],
    isNew: true,
    inStock: true
  },
  {
    id: 't2',
    name: 'NovaCart Crest Graphic Tee',
    category: 'T-Shirts',
    price: 59,
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop'
    ],
    description: 'Make a statement with our subtle gold crest logo on a premium heavyweight cotton tee.',
    features: ['Heavyweight cotton', 'Relaxed fit', 'Embroidered gold crest', 'Durable construction'],
    isNew: true,
    inStock: true
  }
];

export const categories = ['Headphones', 'Watches', 'Perfumes', 'T-Shirts'];
