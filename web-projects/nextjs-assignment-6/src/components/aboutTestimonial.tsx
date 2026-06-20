import Image from 'next/image'
import clients from '/public/clients.png'
import testimonial from '/public/testimonial.png'
import client from '/public/client.png'
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PiTwitterLogo } from 'react-icons/pi';
import { FiLinkedin } from 'react-icons/fi';
import { SiInstagram } from 'react-icons/si';
import { BiSolidCheckShield } from 'react-icons/bi';
import { FaTruckFast } from 'react-icons/fa6';
import { TfiHeadphoneAlt } from 'react-icons/tfi';


const AboutTestimonial = () => {
  return (
    <>
    <section className="body-font">
      <div className="container px-5 py-24 mx-auto">
        <div className="flex flex-wrap sm:-m-4 -mx-4 -mb-10 -mt-4">
          <div className="p-4 md:w-1/3 sm:mb-0 mb-6">
            <div className="rounded-lg w-[300px] h-[380px] overflow-hidden ">
              <Image
                alt="Testimonial"
                width={500}
                height={500}
                className="object-cover object-center h-full bg-[#F5F5F5]"
                src={clients}
              />
            </div>
            <h2 className="text-3xl font-medium text-black mt-5">
            Tom Cruise
            </h2>
            <p className="text-base text-black leading-relaxed mt-2">
            Founder & Chairman
            </p>
            <div className="flex space-x-2 mt-2">
            <Button variant="ghost" size="icon" className="text-black hover:text-slate-800">
            <Link href={'https://www.instagram.com/itx_hezzi/'} target="_blank"><SiInstagram size={20} /></Link>
            </Button>
            <Button variant="ghost" size="icon" className="text-black hover:text-slate-800">
            <Link href={'https://x.com/Huzaifa20008'} target="_blank"><PiTwitterLogo size={20} /></Link>
            </Button>
            <Button variant="ghost" size="icon" className="text-black hover:text-slate-800">
             <Link href={'https://www.linkedin.com/in/muhammad-huzaifa-9102282b7/'} target="_blank"><FiLinkedin size={20} /></Link>
            </Button>
          </div>
          </div>
          <div className="p-4 md:w-1/3 sm:mb-0 mb-6">
          <div className="rounded-lg w-[300px] h-[380px] overflow-hidden ">
              <Image
                alt="Testimonial"
                width={500}
                height={500}
                className="object-cover object-center h-full bg-[#F5F5F5]"
                src={testimonial}
              />
            </div>
            <h2 className="text-3xl font-medium text-black mt-5">
            Emma Watson
            </h2>
            <p className="text-base text-black leading-relaxed mt-2">
            Managing Director
            </p>
            <div className="flex space-x-2 mt-2">
            <Button variant="ghost" size="icon" className="text-black hover:text-slate-800">
            <Link href={'https://www.instagram.com/itx_hezzi/'} target="_blank"><SiInstagram size={20} /></Link>
            </Button>
            <Button variant="ghost" size="icon" className="text-black hover:text-slate-800">
            <Link href={'https://x.com/Huzaifa20008'} target="_blank"><PiTwitterLogo size={20} /></Link>
            </Button>
            <Button variant="ghost" size="icon" className="text-black hover:text-slate-800">
             <Link href={'https://www.linkedin.com/in/muhammad-huzaifa-9102282b7/'} target="_blank"><FiLinkedin size={20} /></Link>
            </Button>
          </div>
          </div>
          <div className="p-4 md:w-1/3 sm:mb-0 mb-6">
          <div className="rounded-lg w-[300px] h-[380px] overflow-hidden ">
              <Image
                alt="Testimonial"
                width={500}
                height={500}
                className="object-cover object-center h-full bg-[#F5F5F5]"
                src={client}
              />
            </div>
            <h2 className="text-3xl font-medium text-black mt-5">
            Will Smith
            </h2>
            <p className="text-base text-black leading-relaxed mt-2">
            Product Designer
            </p>
            <div className="flex space-x-2 mt-2">
            <Button variant="ghost" size="icon" className="text-black hover:text-slate-800">
            <Link href={'https://www.instagram.com/itx_hezzi/'} target="_blank"><SiInstagram size={20} /></Link>
            </Button>
            <Button variant="ghost" size="icon" className="text-black hover:text-slate-800">
            <Link href={'https://x.com/Huzaifa20008'} target="_blank"><PiTwitterLogo size={20} /></Link>
            </Button>
            <Button variant="ghost" size="icon" className="text-black hover:text-slate-800">
             <Link href={'https://www.linkedin.com/in/muhammad-huzaifa-9102282b7/'} target="_blank"><FiLinkedin size={20} /></Link>
            </Button>
          </div>
          </div>
        </div>
      </div>
    </section>
    
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        { /* Free Delivery Feature */}
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="border border-[#7D8184] bg-[#7D8184] rounded-full p-4 inline-flex justify-center items-center">
            <div className="w-[80px] h-[80px] bg-[#000000] rounded-full flex justify-center items-center">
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
            <div className="w-[80px] h-[80px] bg-[#000000] rounded-full flex justify-center items-center">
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
            <div className="w-[80px] h-[80px] bg-[#000000] rounded-full flex justify-center items-center">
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

  );
};

export default AboutTestimonial;
