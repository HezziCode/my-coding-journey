import React from 'react'

const ProDetail = async (params:{ params: { proDetail: string }}) => {
  const res = await fetch(`https://simple-books-api.glitch.me/books/${params.params.proDetail}`)
  const data = await res.json()

  return (
    <div key={data.id}  className='pl-5'>
   <h1>Here are product Details</h1>
    <p>ID: {data.id}</p>
    <p>Title: {data.name}</p>
    <p>Body: {data.type}</p>
    <p>Availability: {data.available ? "Yes" : "Not"}</p>

    </div>
  )
}

export default ProDetail;

