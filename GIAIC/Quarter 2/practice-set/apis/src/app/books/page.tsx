import Link from 'next/link';
import React from 'react'

const Books = async () => {
    const res = await fetch ('https://simple-books-api.glitch.me/books')
    const data:Books[] = await res.json();
    console.log(data);

    type Books = {
        id:number,
        name:string,
        type:string,
        available:boolean
    }
    
  return (
    <div>
        <h1>Books</h1>
        {
            data.map((book)=>{
                return <h1 key={book.id}><Link href={`/books/${book.id}`}>{book.name}</Link></h1>
            })
        }
    </div>
  )
}

export default Books