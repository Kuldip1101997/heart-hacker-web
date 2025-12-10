

import Head from 'next/head'

export default function Terms() {
  return (
    <div className="bg-gray-100 flex items-center justify-center" style={{ height: '100vh' }}>
   {/* <Head>
  <title>Terms of Service | Heart Hacker</title>
  <meta name="description" content="Terms of service for Hearthcker website and services." />
  {*/}
  
  {/* Canonical Tag */}
  {/* <link rel="canonical" href= /> */}
   {/* </Head> */} 


      <main className="w-full max-w-4xl px-6 py-8 mb-20 ">
        <section>
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Terms of Service for Hearthcker</h1>

          <p className="text-lg text-gray-700 mb-6 text-center">
          Hearthcker offers this website and its services to you, conditioned upon your acceptance of the following terms. By using this site or purchasing our products, you agree to these Terms. You must not use our services for unlawful purposes or transmit harmful code. We reserve the right to refuse service, modify prices, and change or discontinue services at any time.</p>

          <p className="text-lg text-gray-700 mb-6 text-center">
          . All user-submitted content remains the property of Hearthcker and is subject to our policies. For support, please contact us at  <a href="mailto:support@hearthcker.com" className="text-blue-600 hover:underline">support@hearthcker.com.</a>
          </p>

        </section>
      </main>
    </div>
  )
}
