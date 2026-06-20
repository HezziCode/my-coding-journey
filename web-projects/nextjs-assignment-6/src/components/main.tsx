/* eslint-disable react/no-unescaped-entities */
'use client'
import { cn } from '@/lib/utils'
import { Heart, Eye } from 'lucide-react'
import Image from 'next/image'


interface Product {
  id: number
  name: string
  currentPrice: number
  originalPrice: number
  discount: number
  rating: number
  reviews: number
  image: string
}

export default function FlashSales() {
  const products: Product[] = [
    {
      id: 1,
      name: "HAVIT HV-G92 Gamepad",
      currentPrice: 120,
      originalPrice: 160,
      discount: 40,
      rating: 5,
      reviews: 88,
      image: "/picone.png"
    },
    {
      id: 2,
      name: "AK-900 Wired Keyboard",
      currentPrice: 960,
      originalPrice: 1160,
      discount: 35,
      rating: 4,
      reviews: 75,
      image: "/pictwo.png"
    },
    {
      id: 3,
      name: "IPS LCD Gaming Monitor",
      currentPrice: 370,
      originalPrice: 400,
      discount: 30,
      rating: 5,
      reviews: 99,
      image: "/picthree.png"
    },
    {
      id: 4,
      name: "S-Series Comfort Chair",
      currentPrice: 375,
      originalPrice: 400,
      discount: 25,
      rating: 5,
      reviews: 99,
      image: "/picfour.png"
    }
  ]

  return (
    <>
    <div className="w-full px-4 py-8 md:px-6 lg:px-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-4">
              <div className="h-12 w-4 bg-red-500" />
              <span className="text-red-500 font-medium">Today's</span>
            </div>
            <h2 className="text-4xl font-semibold mt-2">Flash Sales</h2>
          </div>
          {/* Static Time Placeholder */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="text-center">
                <div className="text-3xl font-bold">03</div>
                <div className="text-sm text-gray-500">Days</div>
              </div>
              <div className="text-2xl">:</div>
              <div className="text-center">
                <div className="text-3xl font-bold">23</div>
                <div className="text-sm text-gray-500">Hours</div>
              </div>
              <div className="text-2xl">:</div>
              <div className="text-center">
                <div className="text-3xl font-bold">19</div>
                <div className="text-sm text-gray-500">Minutes</div>
              </div>
              <div className="text-2xl">:</div>
              <div className="text-center">
                <div className="text-3xl font-bold">56</div>
                <div className="text-sm text-gray-500">Seconds</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="group relative bg-white rounded-lg p-4">
            <div className="relative aspect-square mb-4">
              <div className="absolute top-2 left-2 z-10 bg-red-500 text-white px-2 py-1 rounded">
                -{product.discount}%
              </div>
              <div className="absolute top-2 right-2 z-10 flex flex-col gap-2">
                <button className="p-2 bg-white rounded-full hover:bg-gray-100">
                  <Heart className="w-6 h-6" />
                </button>
                <button className="p-2 bg-white rounded-full hover:bg-gray-100">
                  <Eye className="w-5 h-5" />
                </button>
              </div>
              <Image
                src={product.image}
                alt={product.name}
                height={400}
                width={400}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="space-y-2">
              <h3 className="font-medium">{product.name}</h3>
              <div className="flex items-center gap-2">
                <span className="text-red-500 font-semibold">${product.currentPrice}</span>
                <span className="text-gray-500 line-through">${product.originalPrice}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={cn(
                        "w-4 h-4",
                        i < product.rating ? "text-yellow-400" : "text-gray-300"
                      )}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-gray-500">({product.reviews})</span>
              </div>
              <button className="w-full py-2 bg-black text-white rounded hover:bg-gray-800 transition-colors">
                Add To Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <button className="px-8 py-3 bg-red-500 text-white rounded hover:bg-red-600 transition-colors">
          View All Products
        </button>
      </div>
    </div>
    </>
  )
}
