import React from 'react'
import Link from 'next/link'
const Product = async () => {
  const res = await fetch('https://simple-books-api.glitch.me/books')
  const data = await res.json()
  console.log(data);
  
  return (
    <div className='mt-6'>
        {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          data.map((item:any, i:number)=>{
            return (
              <div key={item.id}>
                <ul>
                  <li>
                <Link className='pl-5' href={`/product/${item.id}`}>{i+1}:{item.name}</Link>
                </li>
                </ul>
              </div>
            )
          })
        }
    </div>
  )
}  

export default Product