/* eslint-disable react/no-unescaped-entities */
import Image from 'next/image';
import Link from 'next/link';
import { MdOutlineArrowForwardIos } from "react-icons/md";
import mobile from '../../public/mobile.png';

const Headers = () => {
  return (
    <>
      <main className="flex flex-col lg:flex-row items-center justify-between px-4 lg:px-10 py-6 lg:py-12">
        {/* Left side text */}
        <div className="space-y-4 lg:pl-[135px] text-center lg:text-left w-full lg:w-auto">
          <Link className="hover:underline underline-offset-2" href={'/'}>
            <h2 className="flex justify-center lg:justify-start">Womans Fashion <span className="pl-2 lg:pl-12 mt-1"><MdOutlineArrowForwardIos /></span></h2>
          </Link>
          <Link className="hover:underline underline-offset-2" href={'/'}>
            <h2 className="flex justify-center lg:justify-start">Men's Fashion <span className="pl-2 lg:pl-[66px] mt-1"><MdOutlineArrowForwardIos /></span></h2>
          </Link>
          <Link className="hover:underline underline-offset-2" href={'/'}>
            <h2 className="flex justify-center lg:justify-start">Electronics <span className="pl-2 lg:pl-[66px] mt-1"></span></h2>
          </Link>
          <Link className="hover:underline underline-offset-2" href={'/'}>
            <h2 className="flex justify-center lg:justify-start">Home & Lifestyle <span className="pl-2 lg:pl-[66px] mt-1"></span></h2>
          </Link>
          <Link className="hover:underline underline-offset-2" href={'/'}>
            <h2 className="flex justify-center lg:justify-start">Medicine <span className="pl-2 lg:pl-[66px] mt-1"></span></h2>
          </Link>
          <Link className="hover:underline underline-offset-2" href={'/'}>
            <h2 className="flex justify-center lg:justify-start">Sports & Outdoor <span className="pl-2 lg:pl-[66px] mt-1"></span></h2>
          </Link>
          <Link className="hover:underline underline-offset-2" href={'/'}>
            <h2 className="flex justify-center lg:justify-start">Baby’s & Toys <span className="pl-2 lg:pl-[66px] mt-1"></span></h2>
          </Link>
          <Link className="hover:underline underline-offset-2" href={'/'}>
            <h2 className="flex justify-center lg:justify-start">Groceries & Pets <span className="pl-2 lg:pl-[66px] mt-1"></span></h2>
          </Link>
          <Link className="hover:underline underline-offset-2" href={'/'}>
            <h2 className="flex justify-center lg:justify-start">Health & Beauty <span className="pl-2 lg:pl-[66px] mt-1"></span></h2>
          </Link>
        </div>

        {/* border */}
        <span className="border-r-[1px] border-solid border-gray-300 h-full hidden lg:block pt-[256px]"></span>

        {/* Right side image */}
        <div className="flex items-center justify-center lg:items-end lg:justify-end pr-[40px] lg:pr-[160px] w-full lg:w-auto mt-4 lg:mt-0">
          <Image
            src={mobile}
            alt="Mobile Image"
            height={700}  
            width={600}
          />
        </div>
      </main>
    </>
  );
};

export default Headers;
