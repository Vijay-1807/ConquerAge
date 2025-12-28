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

export const products: Product[] = [
  {
    id: 'half-zip-polo-brown',
    name: 'HEAVY RELAXED HALF ZIP POLO — BROWN',
    price: '₹ 1,490.00',
    rawPrice: 1490,
    description: 'A premium heavy-weight relaxed fit half-zip polo designed for ultimate comfort and style.',
    reviews: {
      rating: 4.8,
      count: 38
    },
    colors: [
      { id: 'black', name: 'Black', color: '#000000', image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2664-19.jpg' },
      { id: 'brown', name: 'Brown', color: '#8B5E3C', image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2632-26.jpg' },
      { id: 'white', name: 'White', color: '#FFFFFF', image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2556-23.jpg' },
      { id: 'greyish', name: 'Greyish', color: '#D3D3D3', image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2678-27.jpg' },
    ],
    sizes: ['X-Small', 'Small', 'Medium', 'Large', 'X-Large', 'XX-Large'],
    fit: 'Relaxed Fit',
    images: [
      'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2632-26.jpg',
      'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2616_ebee920a-d75f-4f7e-bf10-038212c1a4bc-10.jpg',
      'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2385_0e5f3527-aee2-4cc8-8f05-2c61666b0f20-11.jpg',
      'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2405_257caa55-6dc3-49ba-bcb1-8ed055af2ee8-12.jpg',
    ],
    features: [
      'In stock, ready to ship',
      'Free shipping on all orders',
      'Cash on delivery available',
    ]
  },
  {
    id: '1',
    name: 'Live-In Hoodie — Black',
    price: '₹ 2,590.00',
    rawPrice: 2590,
    description: 'The ultimate heavy-weight hoodie for your daily rotation.',
    reviews: { rating: 4.9, count: 56 },
    colors: [{ id: 'black', name: 'Black', color: '#000000', image: '' }],
    sizes: ['S', 'M', 'L', 'XL'],
    fit: 'Relaxed Fit',
    images: ['https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/4e7f6a4a-880f-435e-b117-480dbc5846c8-desiminimals-com/assets/images/DSC_2616_ebee920a-d75f-4f7e-bf10-038212c1a4bc-10.jpg'],
    features: ['In stock', 'Free shipping']
  }
];

export function getProductById(id: string) {
  return products.find(p => p.id === id) || products[0];
}
