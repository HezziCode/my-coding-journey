import { client } from "@/sanity/lib/client";

interface Icar {
  
    name: string,
    image: { _type: 'image', asset: [object] },
    price: number,
    _type: string
 
}

export default async function Home() {
 const res:Icar = await client.fetch(`*[_type == "car"]`)
 console.log(res);
 
  return (
  <div>
    {
    res.map((data)=>{
      return(
        <div key={data.price}>
          <h1>{data.name}</h1>
          <h1>{data.price}</h1>
          <h1>{data._type}</h1>
          <h1>{data.image}</h1>
        </div>
      )
    })
  }
  </div>
  );
}
