import Image from 'next/image';
import Link from 'next/link';
import login from '../../../public/login.png';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { FcGoogle } from "react-icons/fc";

const Login = () => {
  return (
    <main className="flex flex-col md:flex-row items-center justify-between h-screen px-6 md:px-10">
      {/* Left side image */}
      <div className="w-full md:w-1/2 flex justify-center mb-6 md:mb-0">
        <Image
          src={login}
          alt="Mobile photo for login page"
          height={450}
          width={500}
          className="max-w-full h-auto"
        />
      </div>

      {/* Right side login setup */}
      <div className="w-full md:w-1/2 flex justify-center items-center">
        <div className="w-full md:w-3/4">
          <h1 className="text-2xl md:text-3xl font-bold mb-4 text-center md:text-left">
            Create an account
          </h1>
          <p className="font-semibold text-gray-600 mb-6 text-center md:text-left">
            Enter your details below
          </p>
          {/* Name */}
          <Input
            className="w-full bg-transparent border-0 border-b border-gray-300 focus:outline-none focus:ring-0 focus:border-black my-4"
            placeholder="Name"
          />
          {/* Email or Phone Input */}
          <Input
            className="w-full bg-transparent border-0 border-b border-gray-300 focus:outline-none focus:ring-0 focus:border-black my-4"
            placeholder="Email or Phone Number"
          />
          
          {/* Password Input */}
          <Input
            className="w-full bg-transparent border-0 border-b border-gray-300 focus:outline-none focus:ring-0 focus:border-black my-4"
            placeholder="Password"
          />
          
          {/* Login Button */}
          <Button className="bg-[#DB4444] text-[#FAFAFA] hover:bg-[#C43737] w-full py-2 rounded-md my-4">
            Create Account
          </Button>
          {/* login with google */}
          <Button className="bg-white border border-gray-400 text-black hover:bg-[#e3e3e3] w-full py-2 rounded-md my-4">
          <FcGoogle />  Sign up with Google
          </Button>
          {/* Forget Password Link */}
          <p className="text-gray-400 text-sm font-semibold text-center md:text-left">
  Already have an account?{''}
  <Link href="/login" className="ml-3 underline underline-offset-4 text-gray-600">
    Log in
  </Link>
</p>

        </div>
      </div>
    </main>
  );
};

export default Login;
