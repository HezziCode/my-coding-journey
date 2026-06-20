import { ChevronLeft, ChevronRight, Gamepad, Headphones, Camera, Smartphone, Monitor, Watch, Eye, Heart } from 'lucide-react'
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from 'next/image'

interface Category {
  icon: React.ComponentType<{ className?: string }>
  label: string
  active?: boolean
}

const categories: Category[] = [
  { icon: Smartphone, label: "Phones" },
  { icon: Monitor, label: "Computers" },
  { icon: Watch, label: "SmartWatch" },
  { icon: Camera, label: "Camera", active: true },
  { icon: Headphones, label: "HeadPhones" },
  { icon: Gamepad, label: "Gaming" },
]

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  image: string
}

const products: Product[] = [
  {
    id: "1",
    name: "The north coat",
    price: 260,
    originalPrice: 360,
    rating: 5,
    reviews: 65,
    image: "/picfive.png",
  },
  {
    id: "2",
    name: "Gucci duffle bag",
    price: 960,
    originalPrice: 1160,
    rating: 5,
    reviews: 65,
    image: "/picsix.png",
  },
  {
    id: "3",
    name: "RGB liquid CPU Cooler",
    price: 160,
    originalPrice: 170,
    rating: 5,
    reviews: 65,
    image: "/picseven.png",
  },
  {
    id: "4",
    name: "Small BookSelf",
    price: 360,
    rating: 5,
    reviews: 65,
    image: "/piceight.png",
  },
]

export function MainTwo() {
  return (
    <>
    <div className="space-y-12 py-8">
      <section>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-4 h-12 bg-[#DB4444] ml-10 rounded-none" />
          <span className="text-[#DB4444] text-base">Categories</span>
        </div>
        <div className="flex items-center justify-between mb-8 ml-10">
          <h2 className="text-4xl font-medium">Browse By Category</h2>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full border-black"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-12 w-12 rounded-full border-black"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Card
              key={category.label}
              className={cn(
                "flex flex-col items-center justify-center py-8 hover:bg-[#DB4444] hover:text-white transition-colors cursor-pointer",
                category.active && "bg-[#DB4444] text-white"
              )}
            >
              <category.icon className="h-12 w-12 mb-4" />
              <span className="text-base">{category.label}</span>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-6">
          <div className="w-4 h-12 bg-[#DB4444] rounded-none ml-10" />
          <span className="text-[#DB4444] text-base">This Month</span>
        </div>
        <div className="flex items-center justify-between mb-8 ml-10">
          <h2 className="text-4xl font-medium">Best Selling Products</h2>
          <Button className="bg-[#DB4444] rounded-sm mr-5 px-6 py-5 hover:bg-[#DB4444]/90">View All</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <Card key={product.id} className="p-6 space-y-4">
              <div className="relative aspect-square">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover rounded-lg"
                />
                 <div className="absolute top-2 right-2 z-10 flex flex-col gap-2">
                <button className="p-2 bg-white rounded-full hover:bg-gray-100">
                  <Heart className="w-6 h-6" />
                </button>
                <button className="p-2 bg-white rounded-full hover:bg-gray-100">
                  <Eye className="w-6 h-6" />
                </button>
              </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-medium text-lg">{product.name}</h3>
                <div className="flex gap-3">
                  <span className="text-[#DB4444]">${product.price}</span>
                  {product.originalPrice && (
                    <span className="text-gray-500 line-through">
                      ${product.originalPrice}
                    </span>
                  )}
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
                  <span className="text-xs text-gray-500">
                    ({product.reviews})
                  </span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>

    <div className="w-full max-w-[1000px] h-[400px] sm:h-[600px] mb-10 mt-5 rounded-sm mx-auto bg-gradient-to-br from-black to-gray-900 text-white overflow-hidden">
      <div className="h-full w-full px-4 md:px-8 py-6 md:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <span className="text-[#00ff66] text-sm font-medium">
                Categories
              </span>
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Enhance Your<br />Music Experience
            </h1>

            {/* Timer Circles */}
            <div className="flex gap-3">
              <div className="flex flex-col items-center">
                <div className="bg-white text-black rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg md:text-xl font-bold">23</div>
                    <div className="text-[10px] md:text-xs">Hours</div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="bg-white text-black rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg md:text-xl font-bold">05</div>
                    <div className="text-[10px] md:text-xs">Days</div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="bg-white text-black rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg md:text-xl font-bold">59</div>
                    <div className="text-[10px] md:text-xs">Minutes</div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="bg-white text-black rounded-full w-14 h-14 md:w-16 md:h-16 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-lg md:text-xl font-bold">35</div>
                    <div className="text-[10px] md:text-xs">Seconds</div>
                  </div>
                </div>
              </div>
            </div>

            <Button 
              className="bg-[#00ff66] hover:bg-[#00cc52] text-black font-semibold px-6 py-2 text-sm rounded-md transition-colors"
            >
              Buy Now!
            </Button>
          </div>

          {/* Right Content - Speaker Image */}
          <div className="relative h-full flex items-center justify-center">
            <Image
              src="/headphone.png"
              alt="JBL Speaker"
              height={400}
              width={400}
              className="object-contain w-full h-auto max-h-[300px] transform hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

