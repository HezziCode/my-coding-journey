'use client';

import { useState, useEffect } from 'react';
import client from '@/sanity/lib/client';
import Link from 'next/link'; // Import Link from next
import ProductReviews from '../../../reviews';

interface Product {
  _id: string;
  name: string;
  imagePath: string;
  description: string;
  price: number;
  category: string;
  stockLevel: number;
  isFeaturedProduct: boolean;
  slug: string; // Add slug to the Product interface
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const query = `*[_type == 'product']`;
        const productsData = await client.fetch(query);
        setProducts(productsData);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Products</h1>
      
      {loading ? (
        <p className="text-center text-lg">Loading...</p>
      ) : products.length > 0 ? (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <li key={product._id} className="border rounded-lg p-4 shadow-lg hover:shadow-xl transition-all duration-300">
              {/* Wrap product name and image in a Link component */}
              <Link href={`/product/${product.slug}`}>
                <img
                  src={product.imagePath}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-md mb-4 cursor-pointer"
                />
                <h2 className="text-xl font-semibold mb-2 cursor-pointer">{product.name}</h2>
              </Link>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <div className="flex justify-between items-center text-lg">
                <p className="text-green-500 font-semibold">Price: ${product.price}</p>
                <p className={`text-sm font-medium ${product.isFeaturedProduct ? 'text-yellow-500' : 'text-gray-500'}`}>
                  {product.isFeaturedProduct ? 'Featured' : 'Not Featured'}
                </p>
              </div>
              <div className="mt-2">
                <p className="text-sm text-gray-500">Category: {product.category}</p>
                <p className="text-sm text-gray-500">Stock Level: {product.stockLevel}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-center text-lg">No products available.</p>
      )}
          <ProductReviews productId={''}/>
    </div>
  );
}
