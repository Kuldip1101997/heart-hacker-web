// pages/warranty-registration.js

import Head from "next/head";

const ClaimWarranty = () => {
  return (
    <>
{/*       
      <Head>
        <title>Warranty & Registration | Hearthcker</title>
        <meta
          name="description"
          content="Learn how to activate your e-warranty and what is covered under warranty."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="" />
      </Head> */}

      <div className="min-h-screen bg-gray-100 py-10 flex items-center justify-center">
        
        <div className="w-[100%] md:w-[80%] max-w-full px-4 sm:px-6 lg:px-8 ">
          <section className="p-8">
            <h1 className="text-3xl font-semibold text-gray-800 text-center mb-8">
            Terms and Conditions
            </h1>

            <p className="text-lg text-gray-700 mb-4">
            To claim the warranty, users must activate the product e-warranty via the company website at       <a href="mailto:www.Hearthcker.com " className="text-blue-600 hover:underline">www.Hearthcker.com </a> or by contacting the call center at  <strong>1234567890</strong>.It is essential to register the product for e-warranty before making any warranty claims. For more details, visit your nearest Hearthcker exclusive outlet. Users are required to deliver the defective product at their own expense to the nearest service center as indicated in the service ticket.
            </p>

            <p className="text-lg text-gray-700 mb-4">
            This warranty does not cover damages caused by accidents, mishandling, negligence, unauthorized repairs, tampering, loss of components/accessories, normal wear and tear, exposure to extreme heat, solvents, acids, or water/rain. It also excludes the replacement or repair of briefcase folios and suitcase divider flaps, powder coating, gold plating, wood finishes on locks, frames, channels, or other metallic surfaces. Damages such as zip bursts, cracks, dents, scratches, tearing of inner lining or other fabrics, mishandling and abuse in transit by the carrier company (e.g., airlines), damages to leather trimmings, and aesthetic issues related to printing are also not covered.
            </p>
   
            <p className="text-lg text-gray-700 mb-4">
            The company will repair or replace the defective product within a reasonable timeframe at its discretion, and its decision on the nature of defects and warranty applicability is final. The company reserves the right to change product specifications without notice and may offer an equivalent model if spares for the given model are unavailable. The company's liability is limited to the repair or replacement of the defective product and shall not exceed the price paid by the customer.
            </p>
           
            <p className="text-lg text-gray-700 mb-4">
              This warranty excludes all conditions or liabilities not expressly mentioned herein. Locks and security mechanisms on the luggage are intended to delay theft and cannot completely prevent it.
            </p>

           
            <p className="text-lg text-gray-700 mb-4">
            For international warranty claims, the following procedure must be followed: Users can contact the company's call center or email at <span></span>
            <a href="mailto:support@hearthcker.com" className="text-blue-600 hover:underline">support@Hearthcker.com</a>
            </p>

          </section>
        </div>
      </div>
    </>
  );
};

export default ClaimWarranty;
