// pages/privacy-policy.js

import Head from "next/head";

const PrivacyPolicy = () => {
  return (
    <>
      {/* Add Head component for SEO and meta details */}
      {/* <Head>
        <title>Privacy Policy | Hearthcker</title>
        <meta name="description" content="Privacy Policy for Hearthcker website and services." />
        <link rel="icon" href="/favicon.ico" />
        {/* Canonical URL for Privacy Policy */}
        {/* <link rel="canonical" href="https://www.yoursite.com/privacy-policy" /> */}
      {/* </Head> */}

      <div className="min-h-screen bg-gray-100 py-10">
        {/* Container */}
        <div className="max-w-screen-xl mx-auto px-6 lg:px-12">
          <section className=" p-8">
            <h1 className="text-3xl font-semibold text-gray-800 text-center mb-8">
              Privacy Policy
            </h1>

            <p className="text-lg text-gray-700 mb-4">
            Thank you for visiting <strong>www.hearthcker.com</strong>, an online store exclusively for high-quality and soft luggage of international standards. Hearthcker products enjoy a strong reputation for quality, service, and customer satisfaction.
            </p>

            <p className="text-lg text-gray-700 mb-4">
            Your visit to this website is subject to this Payment, Delivery and Returns Policy, Terms and Conditions, and our Privacy Policy available here on this website.
            </p>

            <p className="text-lg text-gray-700 mb-4">
            Hearthcker products are sold by us through this website. By placing an order on this website, you are entering into a purchase/sale transaction solely with Hearthcker.
            </p>

            <p className="text-lg text-gray-700 mb-4">
            To place an order, you will need to complete the transaction on the website. This may or may not be assisted by a phone call with the customer service representative. By placing an order on the site or on the phone, you are agreeing to the terms and conditions and payment policy published in the appropriate section of the website.
            </p>

            <p className="text-lg text-gray-700 mb-4">
            After you have made your selection and added products to your shopping cart, you will need to proceed to the checkout section.
            </p>

            <p className="text-lg text-gray-700 mb-4">
            In this section, you will be asked for your address and other contact information, as well as payment-related details.
            </p>

            <p className="text-lg text-gray-700 mb-4">
            Once the payment transaction has been successfully completed, your order will be processed upon receipt of funds from the bank or Credit Card Company. At this stage, the sale is considered complete. Thereafter, your products will be shipped based on product availability and completion of logistics operations.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Payment Options</h2>
            <p className="text-lg text-gray-700 mb-4">
            The following modes of payments are available:
            </p>
            <ul className="list-disc pl-6 mt-2 text-gray-700">
              <li>-	Domestic and international credit cards issued by banks and institutions that are part of the Visa & Mastercard Network</li>
              <li>-	Visa Debit cards</li>
              <li>-	Netbanking/Direct Debit Payments from select banks in India.</li>
            </ul>

            <p className="text-lg text-gray-700 mb-4">

            A full list is available at the time of checkout and prior to making payments for purchases.
            </p>

            
            <p className="text-lg text-gray-700 mb-4">
            When you are making a payment using your credit card or debit card, please carefully check the 16-digit card number, CVV number, or any other details you fill in. If you face any issues, you can call our customer care for assistance.
            </p>

            <p className="text-lg text-gray-700 mb-4">
            Note: Do not share any of your card details, CVV number, or OTP with anyone.            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">
Product Pricing
</h2>
            <p className="text-lg text-gray-700 mb-4">
            Product prices listed on the website are current. While every care has been taken to label the products accurately, errors in data entry and updates may occur. We reserve the right to cancel the order if a transaction was made at an incorrect price. In such a case, we will give a full refund of all money received for such errors.
            </p>

            <p className="text-lg text-gray-700 mb-4">
            The price mentioned on the website is inclusive of all taxes. A breakdown of taxes will be provided in the invoice.          
            </p>
            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Prices are subject to change without advance notice.</h2>

            <p className="text-lg text-gray-700 mb-4">
            All prices on this website are in Indian Rupees. For international cards used on the site, the bank's applicable exchange rate and charges will apply. We have no jurisdiction over these and any disputes or queries regarding exchange rates and bank charges should be directed to the bank or institution that issued your card.
            </p>


            <p className="text-lg text-gray-700 mb-4">
            All orders are acknowledged at current prevailing pricing. We will bill at the price prevailing at the time of receipt of payment and invoice issuance.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Security</h2>
            <p className="text-lg text-gray-700 mb-4">
            Credit card and Debit card information is not stored by us and is not collected by us. This information is handled directly by the payment gateway, which is authorized and compliant with the regulations of various banks and institutions it is affiliated with.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Out of Stock Situations</h2>
            <p className="text-lg text-gray-700 mb-4">
            We strive to ensure all products listed on the site are in stock for dispatch. However, in case an item is unavailable, we will contact you within 2 business days and give you the option to exchange, delay, or cancel the order based on your convenience.
            </p>

            <h2 className="text-2xl font-semibold text-gray-800 mt-8 mb-4">Delivery of Products</h2>
            <p className="text-lg text-gray-700 mb-4">
            Purchases are shipped from our own or third-party warehouses/stores or offices in India. Our goal is to make sure the products reach you within the following timeframes:
            </p>
          
          </section>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;
