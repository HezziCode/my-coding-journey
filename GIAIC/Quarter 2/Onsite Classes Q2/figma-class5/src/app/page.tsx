/* eslint-disable @next/next/no-img-element */
export default function Home() {
  return (
    <main className="flex flex-col gap-6 items-center mt-16 mx-10">
      <h1 className="text-2xl font-bold">Hey, I am Muhammad Huzaifa</h1>
      <p className="text-lg text-gray-800">I am junior front-end developer recently i am learning from GIAIC from Sir Hamza Syed</p>
      <button className="bg-black  text-white rounded-xl py-2 px-5 hover:bg-slate-800">Contact Us</button>
      <img className="float-right " src="/pic4.jpeg" alt="profile" title="M.Huzaifa" width={500} />
      </main>
  );
}