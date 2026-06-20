
import Link from "next/link";
export default function Header () {
    return (
        <div className="flex bg-orange-500">
            <header>
       <h1 className="text-3xl font-semibold text-yellow-300 py-2 ml-10">M.<span className="text-neutral-50">Huzaifa</span></h1>
        </header>
        <nav>
        <ul className="flex justify-between ">
          <li  className="text-1xl cursor-pointer mt-4 ml-48 font-semibold"><Link href="/">Home</Link></li>
          <li  className="text-1xl mt-4 ml-36 cursor-pointer font-semibold"><Link href="/about">About</Link></li>
          <li  className="text-1xl mt-4 ml-36 cursor-pointer font-semibold"><Link href="/gallery">Gallery</Link></li>
          <li  className="text-1xl mt-4 ml-36 cursor-pointer font-semibold"><Link href="/contact">Contact</Link></li>
        </ul>
        </nav>
        </div>
    );
}

