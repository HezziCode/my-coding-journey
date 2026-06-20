import React from 'react'

const BookDetails = async ({params}:{
  params:{
    id:string
  }
}) => {
    // type BookDetails = {
    //     id:number,
    //     name:string,
    //     type:string,
    //     available:boolean,
    //     author:string,
    //     price:number,   
    //     "current-stock":number,
    // }b
    const res = await fetch (`https://simple-books-api.glitch.me/books/${params.id}`)
    const data = await res.json();
    console.log(data);

   
    
  return (
    <div>
        <h1 className='flex justify-center items-center h-screen'>Details of Book {data.name}</h1>
        <h2> </h2>

        
    </div>
  )
}

export default BookDetails