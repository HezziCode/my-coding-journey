import React from 'react'
import Link from 'next/link'

const CarProduct = () => {
  return (
    <div>
        <ul>
            <Link href='carproduct/carProDetails'><li>Car Engines</li></Link>
            <li>Car Headlight</li>
            <li>Car Tires</li>
        </ul>
    </div>
  )
}

export default CarProduct