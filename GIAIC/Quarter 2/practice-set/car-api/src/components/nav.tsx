import Link from "next/link";

export default function Home() {
    return (
    <div>
      <ul className="flex justify-center gap-5 text-2xl">
        <li>Home</li>
        <li>About</li>
       <Link href='/product'><li>Product</li></Link>
      </ul>
    </div>
    );
  }
  