import { useState } from "react";
import Head from "next/head"; // Importing Head from next/head

const FAQ = () => {
  
  const [activeFAQ, setActiveFAQ] = useState(null);

  const faqData = [
    {
      id: 1,
      question: "Do you charge for shipping?",
      answer: "No! We offer free delivery across India. International deliveries may have charges depending on location. T&C apply*.",
    },
    {
      id: 2,
      question: "What payment methods are accepted?",
      answer: (
        <>
          <ul className="text-gray-600 mt-2 list-disc pl-6">
            <li>-	We accept various payment methods including</li>
            <li>Credit & Debit Cards</li>
            <li>UPI Platforms</li>
            <li>Mobile Wallets (Paytm, PhonePe, etc.)</li>
            <li>Net Banking</li>
          </ul>
        </>
      ),
    },
    {
      id: 3,
      question: "Is Cash on Delivery (COD) available?",
      answer: "Yes, COD is available for your convenience. T&C apply*",
    },
    {
      id: 4,
      question: " How can I cancel my order?",
      answer: (
        <>
         You can easily cancel your order before the invoice is generated through our{" "}
          <a href="mailto:support@hearthcker.com" className="text-blue-600">
            support@hearthcker.com
          </a>{" "}
          or call on customer care number <span className="text-blue-600">1234567890</span>. T&C apply*.
        </>
      ),
    },
    {
      id: 5,
      question: "How do I return my order? ",
      answer: "We allow returns within 5 days of purchase if the product is unused and in good condition.",
    },
    {
      id: 6,
      question: "What is the refund policy?",
      answer: "Refunds are processed within 5 days after receiving the returned product.",
    },
    {
      id: 7,
      question: "Do I need to pay for return shipping?",
      answer: "No, returns are free and we'll handle the pickup for you. T&C apply*.",
    },
    {
      id: 8,
      question: "How will I receive my refund?",
      answer: "Through RTGS / Bank Transfer as per refund request.  T&C apply*.",
    },
    {
      id: 9,
      question: "Can I exchange my product?",
      answer: "Currently, we do not offer exchanges, but we accept returns as per our policy. T&C apply*",
    },
    {
      id: 10,
      question: "How do I get in touch with customer service?",
      answer: (
        <>
         You can reach us at{" "}
          <a href="mailto:support@hearthcker.com" className="text-blue-600">
            support@hearthcker.com
          </a>{" "}
          or call us at <span className="text-blue-600">1234567890</span>. Our team is available from Monday to Saturday, 10 AM to 6 PM.
        </>
      ),
    },
    {
      id: 11,
      question: "What is your warranty policy?  ",
      answer: "Each product comes with its own warranty.we offer up to 3 years or 5 years of coverage depending on the range. T&C apply*",
    },
    {
      id: 12,
      question: "Do you ship internationally? ",
      answer: "YesWe provide international shipping. T&C apply*",
    },
    {
      id: 13,
      question: "How long will my order take to arrive?",
      answer: (
        <>
          <ul className="text-gray-600 mt-2 list-disc pl-6">
            <li>Metro Cities: 3-4 Days.T&C apply*</li>
            <li>Other regions: 5-6 Days. T&C apply*</li>
            <li>International - 7-9 Days. T&C apply*</li>
          </ul>
        </>
      ),
    },
  ];

  return (
    <>
    
      {/* <Head>
        <title>FAQ | Heart Hacker</title>
        <meta name="description" content="Frequently Asked Questions for Hearthcker website and services." />
        <link rel="icon" href="/favicon.ico" />
        {/* Canonical Tag */}
        {/* <link rel="canonical" href="https://www.yoursite.com/faq" /> */}
      {/* </Head> */}

      <div className="flex justify-center items-start min-h-screen bg-gray-50 py-10">
        
        <div className="flex flex-col lg:flex-row max-w-screen-xl w-full mx-auto gap-8 lg:gap-20">
          
        <div className="w-full lg:w-1/4 p-8 lg:ml-20 overflow-y-auto max-h-screen scrollbar-hide">

            
            <h2 className="text-3xl font-semibold text-gray-800 mb-6 text-center">
           
Frequently Asked Questions (FAQ)

            </h2>

            
            <ul className="space-y-6">
              {faqData.map((faq) => (
                <li
                  key={faq.id}
                  onClick={() => setActiveFAQ(faq.id)} 
                  className={`cursor-pointer text-lg font-medium transition-all duration-300 p-3 ${
                    activeFAQ === faq.id
                      ? "bg-customBlue text-white" 
                      : "text-gray-700 hover:bg-customBlue hover:text-white hover:scale-105 hover:-translate-x-1 hover:-translate-y-1" // Hover state with custom blue background and white text
                  }`}
                >
                  {faq.question}
                </li>
              ))}
            </ul>
          </div>

        
          <div className="flex-1 p-8  min-h-screen">
            
            <h2 className="text-2xl font-semibold text-gray-800 mb-10 text-center border-b-4 pb-8 border-customBlue">
              {activeFAQ
                ? faqData.find((faq) => faq.id === activeFAQ).question
                : "Select a FAQ to view details"}
            </h2>

            
            <div className="text-gray-700 flex justify-center items-center">
              <div className="max-w-3xl text-left w-full space-y-4">
                
                {activeFAQ
                  ? faqData.find((faq) => faq.id === activeFAQ).answer
                  : "Please click on any FAQ item from the sidebar to view the answer."}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FAQ;
