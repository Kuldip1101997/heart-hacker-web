import Head from "next/head";

const AboutUs = () => {
  return (
    <>
      {/* <Head>
        <title>About Us | Hearthcker</title>
        <meta
          name="description"
          content="Hearthcker offers stylish, functional, and durable travel bags designed for modern travelers."
        />
        <link rel="icon" href="/" />
      </Head> */}

      <div className="w-full min-h-screen bg-gray-100 py-12">
        {/* Container with max-width control and responsive padding */}
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <section className=" p-6 sm:p-8 lg:p-12">
            <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 text-center mb-8">
            About US
            </h1>

            <p className="text-lg sm:text-xl text-gray-700 mb-6 leading-relaxed">
            Hearthcker is designed for travelers who love to make a style statement everywhere they go. While our bags offer world-class functional features, we are committed to helping you Move in Style through vibrant and unique designs that add an edge to your personality.  
            </p>

            <p className="text-lg sm:text-xl text-gray-700 mb-6 leading-relaxed">
            Behind our stylish aesthetics designer are over creative designer and engineering innovation, resulting in products that are as durable and reliable as they are stylish!
            </p>

            <p className="text-lg sm:text-xl text-gray-700 mb-6 leading-relaxed">
            Hearthcker offers a wide variety of products including trolleys, rucksacks, backpacks, duffels, laptop bags, everyday travel accessories etc. all made from quality materials. For bulk or corporate orders, we provide the best prices and tailored solutions to meet your specific needs.
            </p>

           
          </section>
        </div>
      </div>
    </>
  );
};

export default AboutUs;
