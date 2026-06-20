import Link from "next/link"
import Image from "next/image"
import { Nunito } from "next/font/google"

const nunito = Nunito({ subsets: ["latin"] })

export default function Hero() {
  return (
    <section className="min-h-screen bg-white">
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            <h1
              className={`${nunito.className} text-[2.75rem] leading-[1.2] font-bold text-[#1E1B48] md:text-5xl lg:text-[3.25rem]`}
            >
              Daily Life Assistance - Your One-Stop App
            </h1>
            <p className="text-[#4B5563] text-lg max-w-[600px] leading-relaxed">
              Simplify your daily routine with our user-friendly app, designed to help you navigate everyday tasks and
              challenges.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="#"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#4339F2] px-8 text-base font-medium text-white transition-colors hover:bg-[#3730E1]"
              >
                Explore Features
              </Link>
              <Link
                href="#"
                className="inline-flex h-12 items-center justify-center rounded-full bg-[#4339F2] px-8 text-base font-medium text-white transition-colors hover:bg-[#3730E1]"
              >
                Download Now
              </Link>
            </div>
          </div>
          <div className="relative h-[550px] w-full">
            <Image
              src="https://imgproxy.gamma.app/resize/quality:80/resizing_type:fit/width:1200/https://cdn.gamma.app/ib5crzer0fscxxu/generated-images/lk13u41j1X7PJmuGbE47A.jpg"
              alt="Daily Life Assistance App Illustration"
              
              width={400}
              height={300}
              className="object-contain rounded-3xl shadow-xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}

