import Head from "next/head";

const HearthckerClubTerms = () => {
  return (
    <>
      {/* <Head>
        <title>Hearthcker Club Terms and Conditions</title>
        <meta
          name="description"
          content="Read the terms and conditions of the Hearthcker Club membership."
        />
        <link rel="icon" href="/" />
      </Head> */}

      <div className="w-full min-h-screen bg-gray-100 py-10">
        {/* Container with max-width control and responsive padding */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="p-6 sm:p-8 lg:p-10 w-[full]  ">
            <h1 className="text-3xl sm:text-4xl font-semibold text-gray-800 text-center mb-8">
              Hearthcker Club Terms and Conditions
            </h1>

            <p className="text-lg sm:text-xl text-gray-700 mb-6">
            Hearthcker Club membership is a unique membership. but Membership once purchased cannot be returned or canceled. Membership benefits can only be used by the Hearthcker Club member and
            are not transferable. The membership benefits are only applicable on www.Hearthcker.com 
            Membership will automatically expire after 6 months without any option of auto-renewal. 
            </p>

            <p className="text-lg sm:text-xl text-gray-700 mb-6">
            The Hearthcker Club membership is for individuals only. It is not a corporate membership and cannot be used for B2B/bulk orders. Misuse of the membership benefits may result in termination 
            of membership or withdrawal of benefits at the sole discretion of Hearthcker. Hearthcker 
            reserves the right to revise the terms and conditions as well as change rules and regulations governing Hearthcker Club membership without prior notice. The member will be informed about 
            any change within a specific time frame. Benefits and offers including the 5%to10% discount may change without prior intimation. 
            </p>

            <p className="text-lg sm:text-xl text-gray-700 mb-6">
            Hearthcker will not be responsible for any liability arising from such situations or offers. Hearthcker will use the member’s personal data only to provide them with information relating 
            to products and services offered by Hearthcker. For a membership card, you can email us or 
            call our customer support number. 
            </p>

            <p className="text-lg sm:text-xl text-gray-700 mb-6">
            The membership card is not for bulk orders, but if a client requires one, we can create it
            based on company guidelines, including the offers that can be included with terms and conditions.
            </p>

          </section>
        </div>
      </div>
    </>
  );
};

export default HearthckerClubTerms;
