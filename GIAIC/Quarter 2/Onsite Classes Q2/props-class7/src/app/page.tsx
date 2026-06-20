import Button from '../components/button';

export default function Home() {
  return (
    <>
      <div className='bg-black h-screen p-4 md:p-8'>
        <h1 className="text-2xl md:text-3xl font-semibold text-red-500 sm:text-green-400 xl:text-gray-50 text-center md:text-left">
          Today we are going to understand the props concept and how to use it in Next.js. We will also learn how to pass props to a component and how to use them effectively. Finally, we will create a button component and use it on our Home page. Here's an example of a button with alert functionality:
        </h1>
      
        <div className="flex flex-col md:flex-row justify-evenly items-center space-y-4 md:space-y-0 md:space-x-4 mt-8">
          {/* Reusable Button component with different props */}
          <Button text="About Us" className="bg-blue-900 text-gray-50" />
          <Button text="Contact Us" className="bg-red-800 hover:bg-red-600 text-gray-50" />
        </div>
      </div>
    </>
  );
}
