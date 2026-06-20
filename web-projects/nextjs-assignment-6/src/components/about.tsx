import Image from 'next/image'
import earn from '/public/earn.png'
import shopping from '/public/shopping.png'
const About = () => {
  return (
    <>
    {/* About first section */}
    <div>
    <section className="text-gray-900 body-font">
  <div className="container mx-auto flex px-5 py-16 md:flex-row flex-col items-center">
    <div className="lg:flex-grow md:w-1/2 lg:pr-16 md:pr-12 flex flex-col md:items-start md:text-left mb-10 md:mb-0 items-center text-center">
      <h1 className="title-font sm:text-4xl text-3xl mb-4 font-semibold">
        Our Story
      </h1>
      <p className="mb-6 leading-relaxed text-lg">
        Launched in 2015, Exclusive is South Asia’s premier online shopping
        marketplace with an active presence in Bangladesh. Supported by a wide
        range of tailored marketing, data, and service solutions, Exclusive has
        10,500 sellers and 300 brands and serves 3 million customers across the
        region.
      </p>
      <p className="text-lg">
        Exclusive has more than 1 million products to offer, growing very fast.
        Exclusive offers a diverse assortment in categories ranging from
        consumer goods to services.
      </p>
    </div>
    <div className="lg:max-w-lg lg:w-full md:w-1/2 w-5/6">
      <Image
        className="object-cover object-center rounded"
        alt="Shopping Experience"
        src={shopping}
        width={500}
        height={600}
      />
    </div>
  </div>
</section>

    </div>
    { /* About second section */}
    <div className='w-[1170px] h-[230px]'> 
    <Image 
    src={earn}
    alt='design of dollars'
    width={400}
    height={400}
    />
    </div>

    </>
  )
}

export default About