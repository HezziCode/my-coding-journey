import { Heart, Eye, ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from "@/lib/utils"
import Image from 'next/image'

export default function Page() {
  const products = [
    {
      id: 1,
      name: "Breed Dry Dog Food",
      price: 100,
      rating: 3,
      reviews: 35,
      image: "/picnine.png",
      isNew: false,
      colors: [],
    },
    {
      id: 2,
      name: "CANON EOS DSLR Camera",
      price: 360,
      rating: 4,
      reviews: 95,
      image: "/picten.png",
      isNew: false,
      colors: [],
    },
    {
      id: 3,
      name: "ASUS FHD Gaming Laptop",
      price: 700,
      rating: 5,
      reviews: 325,
      image: "/piceleven.png",
      isNew: false,
      colors: [],
    },
    {
      id: 4,
      name: "Curology Product Set",
      price: 500,
      rating: 4,
      reviews: 145,
      image: "/pictwelve.png",
      isNew: false,
      colors: [],
    },
    {
      id: 5,
      name: "Kids Electric Car",
      price: 960,
      rating: 5,
      reviews: 65,
      image: "/pictherteen.png",
      isNew: true,
      colors: ["#000000", "#FF0000"],
    },
    {
      id: 6,
      name: "Jr. Zoom Soccer Cleats",
      price: 1160,
      rating: 5,
      reviews: 35,
      image: "/picfourteen.png",
      isNew: false,
      colors: ["#000000", "#FF0000"],
    },
    {
      id: 7,
      name: "GP11 Shooter USB Gamepad",
      price: 660,
      rating: 5,
      reviews: 55,
      image: "/picfifteen.png",
      isNew: true,
      colors: ["#000000", "#FF0000"],
    },
    {
      id: 8,
      name: "Quilted Satin Jacket",
      price: 660,
      rating: 5,
      reviews: 55,
      image: "/picsixteen.png",
      isNew: false,
      colors: ["#000000", "#FF0000"],
    },
  ]

  return (
    <div className="min-h-screen bg-white p-4 md:p-6 lg:p-8">
      <div className="container mx-auto">
        <div className="mb-2">
       
        <div className="flex items-center">
  <div className="w-4 h-12 flex flex-col bg-[#DB4444] rounded-none"></div>
  <span className="text-[#DB4444] text-base ml-2">Our Products</span>
</div>
        
        </div>
        
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-4xl font-medium md:text-3xl lg:text-4xl">
            Explore Our Products
          </h1>
          <div className="flex gap-2">
            <button className="rounded-full bg-gray-100 p-2 hover:bg-gray-200">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button className="rounded-full bg-gray-100 p-2 hover:bg-gray-200">
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="group relative overflow-hidden rounded-lg  p-4"
            >
              {product.isNew && (
                <span className="absolute left-4 top-4 z-10 rounded bg-green-400 px-2 py-1 text-xs font-semibold text-white">
                  NEW
                </span>
              )}
              <div className="relative mb-4  aspect-square overflow-hidden rounded-lg bg-[#F5F5F5]">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={500}
                  height={500}
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute right-2 top-2 flex flex-col gap-2">
                  <button className="rounded-full bg-white p-2 shadow-md transition-transform hover:scale-110">
                    <Heart className="h-4 w-4" />
                  </button>
                  <button className="rounded-full bg-white p-2 shadow-md transition-transform hover:scale-110">
                    <Eye className="h-4 w-4" />
                  </button>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-center bg-black bg-opacity-70 p-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <button className="w-full rounded-md bg-black px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-105">
                    Add To Cart
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium">{product.name}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-red-500">
                    ${product.price}
                  </span>
                  <div className="flex items-center">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        className={cn(
                          "h-4 w-4",
                          i < product.rating ? "text-yellow-400" : "text-gray-200"
                        )}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                    <span className="ml-2 text-sm text-gray-500">
                      ({product.reviews})
                    </span>
                  </div>
                </div>
                {product.colors.length > 0 && (
                  <div className="flex gap-1">
                    {product.colors.map((color, i) => (
                      <div
                        key={i}
                        className="h-4 w-4 rounded-full border border-gray-300"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-8 flex justify-center">
        <button className="px-8 py-3 bg-red-500 text-white rounded hover:bg-red-600 transition-colors">
          View All Products
        </button>
      </div>
      </div>
      
  )
}

