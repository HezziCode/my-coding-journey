import { IoCallOutline } from "react-icons/io5";
import { MdOutlineEmail } from "react-icons/md";

const Contact = () => {
  return (
    <>
      <main>
        <div className="flex flex-col lg:flex-row items-start lg:items-stretch justify-between gap-8 p-8 mt-20 mb-20">
          {/* Left Section */}
          <div className="w-full lg:w-1/3 p-6 bg-white shadow-lg rounded-md">
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <IoCallOutline className="text-white bg-red-500 text-4xl p-2 rounded-full" />
                <h2 className="text-xl font-semibold">Call To Us</h2>
              </div>
              <p className="text-gray-600">
                We are available 24/7, 7 days a week.
              </p>
              <p className="text-gray-800 font-medium mt-2">
                Phone: +8801611112222
              </p>
            </div>
            <hr className="my-4 border-gray-300" />
            <div>
              <div className="flex items-center gap-4 mb-4">
                <MdOutlineEmail className="text-white bg-red-500 text-4xl p-2 rounded-full" />
                <h2 className="text-xl font-semibold">Write To Us</h2>
              </div>
              <p className="text-gray-600">
                Fill out our form and we will contact you within 24 hours.
              </p>
              <p className="text-gray-800 font-medium mt-2">
                Email: customer@exclusive.com
              </p>
              <p className="text-gray-800 font-medium">
                Support: support@exclusive.com
              </p>
            </div>
          </div>

          {/* Right Section */}
          <div className="w-full lg:w-2/3 p-8 bg-white shadow-lg rounded-md">
            <form className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full sm:w-1/3">
                  <input
                    type="text"
                    placeholder="Your Name *"
                    className="w-full bg-gray-100 rounded border border-gray-300 py-2 px-4 focus:outline-none focus:border-red-500 focus:bg-white"
                  />
                </div>
                <div className="w-full sm:w-1/3">
                  <input
                    type="email"
                    placeholder="Your Email *"
                    className="w-full bg-gray-100 rounded border border-gray-300 py-2 px-4 focus:outline-none focus:border-red-500 focus:bg-white"
                  />
                </div>
                <div className="w-full sm:w-1/3">
                  <input
                    type="text"
                    placeholder="Your Phone *"
                    className="w-full bg-gray-100 rounded border border-gray-300 py-2 px-4 focus:outline-none focus:border-red-500 focus:bg-white"
                  />
                </div>
              </div>
              <div>
                <textarea
                  placeholder="Your Message"
                  className="w-full bg-gray-100 rounded border border-gray-300 py-2 px-4 h-32 focus:outline-none focus:border-red-500 focus:bg-white resize-none"
                ></textarea>
              </div>
              <div className="text-right">
                <button
                  type="submit"
                  className="bg-red-500 hover:bg-red-600 text-white font-medium py-2 px-6 rounded focus:outline-none"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
};

export default Contact;
