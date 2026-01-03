export interface ProductVariant {
  id: string;
  name: string;
  color: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  price: string;
  rawPrice: number;
  description: string;
  reviews: {
    rating: number;
    count: number;
  };
  colors: ProductVariant[];
  sizes: string[];
  fit: string;
  images: string[];
  features: string[];
}

// Helper function to generate 4 images with the same base path
const generateProductImages = (imageNumber: number): string[] => {
  // Generate 5 of the same image based on product number
  const baseImage = `/hero-images/img${imageNumber}.png`;
  return [baseImage, baseImage, baseImage, baseImage, baseImage];
};

export const products: Product[] = [
  // Product 1 through Product 8 with demo images
  {
    id: 'product-1',
    name: 'Premium Collection — Product 1',
    price: '₹ 1,990.00',
    rawPrice: 1990,
    description: 'Premium quality product designed for everyday elegance and comfort.',
    reviews: { rating: 4.7, count: 42 },
    colors: [{ id: 'default', name: 'Default', color: '#000000', image: '/hero-images/img1.png' }],
    sizes: ['X-Small', 'Small', 'Medium', 'Large', 'X-Large'],
    fit: 'Relaxed Fit',
    images: generateProductImages(1),
    features: ['In stock, ready to ship', 'Free shipping on all orders', 'Cash on delivery available']
  },
  {
    id: 'product-2',
    name: 'Premium Collection — Product 2',
    price: '₹ 2,190.00',
    rawPrice: 2190,
    description: 'Premium quality product designed for everyday elegance and comfort.',
    reviews: { rating: 4.8, count: 38 },
    colors: [{ id: 'default', name: 'Default', color: '#000000', image: '/hero-images/img2.png' }],
    sizes: ['X-Small', 'Small', 'Medium', 'Large', 'X-Large'],
    fit: 'Relaxed Fit',
    images: generateProductImages(2),
    features: ['In stock, ready to ship', 'Free shipping on all orders', 'Cash on delivery available']
  },
  {
    id: 'product-3',
    name: 'Premium Collection — Product 3',
    price: '₹ 2,390.00',
    rawPrice: 2390,
    description: 'Premium quality product designed for everyday elegance and comfort.',
    reviews: { rating: 4.9, count: 56 },
    colors: [{ id: 'default', name: 'Default', color: '#000000', image: '/hero-images/img3.png' }],
    sizes: ['X-Small', 'Small', 'Medium', 'Large', 'X-Large'],
    fit: 'Relaxed Fit',
    images: generateProductImages(3),
    features: ['In stock, ready to ship', 'Free shipping on all orders', 'Cash on delivery available']
  },
  {
    id: 'product-4',
    name: 'Premium Collection — Product 4',
    price: '₹ 2,590.00',
    rawPrice: 2590,
    description: 'Premium quality product designed for everyday elegance and comfort.',
    reviews: { rating: 4.6, count: 34 },
    colors: [{ id: 'default', name: 'Default', color: '#000000', image: '/hero-images/img4.png' }],
    sizes: ['X-Small', 'Small', 'Medium', 'Large', 'X-Large'],
    fit: 'Relaxed Fit',
    images: generateProductImages(4),
    features: ['In stock, ready to ship', 'Free shipping on all orders', 'Cash on delivery available']
  },
  {
    id: 'product-5',
    name: 'Premium Collection — Product 5',
    price: '₹ 2,790.00',
    rawPrice: 2790,
    description: 'Premium quality product designed for everyday elegance and comfort.',
    reviews: { rating: 4.7, count: 48 },
    colors: [{ id: 'default', name: 'Default', color: '#000000', image: '/hero-images/img5.png' }],
    sizes: ['X-Small', 'Small', 'Medium', 'Large', 'X-Large'],
    fit: 'Relaxed Fit',
    images: generateProductImages(5),
    features: ['In stock, ready to ship', 'Free shipping on all orders', 'Cash on delivery available']
  },
  {
    id: 'product-6',
    name: 'Premium Collection — Product 6',
    price: '₹ 2,990.00',
    rawPrice: 2990,
    description: 'Premium quality product designed for everyday elegance and comfort.',
    reviews: { rating: 4.8, count: 52 },
    colors: [{ id: 'default', name: 'Default', color: '#000000', image: '/hero-images/img6.png' }],
    sizes: ['X-Small', 'Small', 'Medium', 'Large', 'X-Large'],
    fit: 'Relaxed Fit',
    images: generateProductImages(6),
    features: ['In stock, ready to ship', 'Free shipping on all orders', 'Cash on delivery available']
  },
  {
    id: 'product-7',
    name: 'Premium Collection — Product 7',
    price: '₹ 3,190.00',
    rawPrice: 3190,
    description: 'Premium quality product designed for everyday elegance and comfort.',
    reviews: { rating: 4.9, count: 61 },
    colors: [{ id: 'default', name: 'Default', color: '#000000', image: '/hero-images/img7.png' }],
    sizes: ['X-Small', 'Small', 'Medium', 'Large', 'X-Large'],
    fit: 'Relaxed Fit',
    images: generateProductImages(7),
    features: ['In stock, ready to ship', 'Free shipping on all orders', 'Cash on delivery available']
  },
  {
    id: 'product-8',
    name: 'Premium Collection — Product 8',
    price: '₹ 3,390.00',
    rawPrice: 3390,
    description: 'Premium quality product designed for everyday elegance and comfort.',
    reviews: { rating: 4.7, count: 45 },
    colors: [{ id: 'default', name: 'Default', color: '#000000', image: '/hero-images/img8.png' }],
    sizes: ['X-Small', 'Small', 'Medium', 'Large', 'X-Large'],
    fit: 'Relaxed Fit',
    images: generateProductImages(8),
    features: ['In stock, ready to ship', 'Free shipping on all orders', 'Cash on delivery available']
  }
];

export function getProductById(id: string) {
  // Only allow product-1 through product-8
  const validProductIds = ['product-1', 'product-2', 'product-3', 'product-4', 'product-5', 'product-6', 'product-7', 'product-8'];
  
  if (!validProductIds.includes(id)) {
    return null;
  }
  
  return products.find(p => p.id === id) || null;
}
