/* eslint-disable react/no-unescaped-entities */
import Image from "next/image"
import Link from "next/link"
import { BiSolidCheckShield } from "react-icons/bi"
import { FaTruckFast } from "react-icons/fa6"
import { TfiHeadphoneAlt } from "react-icons/tfi"

export default function MainFour() {
  return (
    <>
    <main className="container mx-auto px-4 py-8">
      {/* Featured Section Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-4 h-12 bg-red-500 rounded-none" />
          <span className="text-base text-[#DB4444] font-medium">Featured</span>
        </div>
        <h1 className="text-4xl font-semibold">New Arrival</h1>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 relative group overflow-hidden rounded-sm bg-black">
          <div className="relative aspect-[1.5/1]">
            <Image
              src="/picseventeen.png"
              alt="PlayStation 5"
              width={500}
              height={500}
              className="transition-transform duration-300 group-hover:scale-105"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 66.66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h2 className="text-3xl font-semibold mb-4">PlayStation 5</h2>
              <p className="text-base mb-6">Black and White version of the PS5 coming out on sale.</p>
              <Link 
                href="#" 
                className="inline-block text-sm font-medium hover:underline"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>

        {/* Women's Collections*/}
        <div className="lg:col-span-4 relative group overflow-hidden rounded-sm bg-black">
          <div className="relative aspect-[0.9/1]">
            <Image
              src="/piceighteen.png"
              alt="Women's Collections"
              width={500}
              height={500}
              className="transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33.33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h2 className="text-2xl font-semibold mb-4">Women's Collections</h2>
              <p className="text-sm mb-6">Featured woman collections that give you another vibe.</p>
              <Link 
                href="#" 
                className="inline-block text-sm font-medium hover:underline"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>

        {/* Speakers Card*/}
        <div className="lg:col-span-6 relative group overflow-hidden rounded-sm bg-black">
          <div className="relative aspect-[1.5/1]">
            <Image
              src="/picnighteen.png"
              alt="Speakers"
              width={500}
              height={500}
              className="transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h2 className="text-2xl font-semibold mb-4">Speakers</h2>
              <p className="text-sm mb-6">Amazon wireless speakers</p>
              <Link 
                href="#" 
                className="inline-block text-sm font-medium hover:underline"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>

        {/* Perfume Card*/}
        <div className="lg:col-span-6 relative group overflow-hidden rounded-sm bg-black">
          <div className="relative aspect-[1.5/1]">
            <Image
              src="/pictwenty.png"
              alt="Perfume"
              width={500}
              height={500}
              className="transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/0" />
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h2 className="text-2xl font-semibold mb-4">Perfume</h2>
              <p className="text-sm mb-6">GUCCI INTENSE OUD EDP</p>
              <Link 
                href="#" 
                className="inline-block text-sm font-medium hover:underline"
              >
                Shop Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
    { /* Free Delivery Feature */}
    <div className="container mx-auto px-3 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="border border-[#7D8184] bg-[#7D8184] rounded-full p-4 inline-flex justify-center items-center">
            <div className="w-[70px] h-[70px] bg-[#000000] rounded-full flex justify-center items-center">
              <FaTruckFast className="w-[35px] h-[35px] text-white" />
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold">FREE AND FAST DELIVERY</h2>
            <p className="text-gray-600">Free delivery for all orders over $140</p>
          </div>
        </div>

        {/* Customer Service Feature */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="border border-[#7D8184] bg-[#7D8184] rounded-full p-4 inline-flex justify-center items-center">
            <div className="w-[70px] h-[70px] bg-[#000000] rounded-full flex justify-center items-center">
              <TfiHeadphoneAlt className="w-[35px] h-[35px] text-white" />
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold">24/7 CUSTOMER SERVICE</h2>
            <p className="text-gray-600">Friendly 24/7 customer support</p>
          </div>
        </div>

        {/* Money Back Feature */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="border border-[#7D8184] bg-[#7D8184] rounded-full p-4 inline-flex justify-center items-center">
            <div className="w-[70px] h-[70px] bg-[#000000] rounded-full flex justify-center items-center">
              <BiSolidCheckShield className="w-[35px] h-[35px] text-white" />
            </div>
          </div>
          <div className="space-y-2">
            <h2 className="text-xl font-bold">MONEY BACK GUARANTEE</h2>
            <p className="text-gray-600">We return money within 30 days</p>
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

