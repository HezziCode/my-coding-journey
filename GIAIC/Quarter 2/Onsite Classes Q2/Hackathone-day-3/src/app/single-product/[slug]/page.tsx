import { useState, useEffect } from 'react';
import client from '@/sanity/lib/client';
import { useRouter } from 'next/router';

interface Product {
  _id: string;
  name: string;
  imagePath: string;
  description: string;
  price: number;
  category: string;
  stockLevel: number;
  isFeaturedProduct: boolean;
  reviews: string[];
}

export default function ProductPage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { slug } = router.query;

  useEffect(() => {
    if (!slug) return;

    const fetchProduct = async () => {
      try {
        const query = `*[_type == 'product' && slug.current == $slug][0]`;  // Adjust query to use $slug as parameter
        const productData = await client.fetch(query, { slug: slug as string }); // Pass slug as a string

        if (productData) {
          setProduct(productData);
        } else {
          console.log('Product not found');
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  if (loading) {
    return <p className="text-center text-lg">Loading...</p>;
  }

  if (!product) {
    return <p className="text-center text-lg">Product not found.</p>;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">{product.name}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div className="border rounded-lg p-4 shadow-lg">
          <img
            src={product.imagePath}
            alt={product.name}
            className="w-full h-48 object-cover rounded-md mb-4"
          />
          <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
          <p className="text-gray-600 mb-4">{product.description}</p>
          <div className="flex justify-between items-center text-lg">
            <p className="text-green-500 font-semibold">Price: ${product.price}</p>
            <p
              className={`text-sm font-medium ${product.isFeaturedProduct ? 'text-yellow-500' : 'text-gray-500'}`}
            >
              {product.isFeaturedProduct ? 'Featured' : 'Not Featured'}
            </p>
          </div>
          <div className="mt-2">
            <p className="text-sm text-gray-500">Category: {product.category}</p>
            <p className="text-sm text-gray-500">Stock Level: {product.stockLevel}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
