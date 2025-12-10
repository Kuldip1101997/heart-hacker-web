import React from 'react'

function ReachOutToUs() {
    return (
        <section className='bg-white w-full'>
            <div className="md:px-48 px-0 curl  mx-auto w-full">
                <div className='grid md:grid-cols-4 grid-cols-1 w-full gap-5'>
                    <div className='flex flex-col justify-start items-center'>
                        <img className='w-[24px] h-[24px]' src='/reachOutToUs.png' />
                        <p className='text-custom-blackColor font-normal text-2xl pt-5'>Reach out to us</p>
                        <p className='text-custom-blackColor font-normal text-lg text-center pt-5'>Need assistance? Write to us at <span className='font-bold'>support@gmail.com</span> or call us at</p>
                        <p className='text-custom-blackColor font-bold text-lg text-center pt-2'>1234657890 <span className='font-normal'>on weekdays from 10:00AM to 7:00 PM & 10:00 AM to 6:00 PM on Saturdays.</span></p>
                    </div>
                    <div className='flex flex-col justify-start items-center'>
                        <img className='w-[24px] h-[24px]' src='/enjoyImg.png' />
                        <p className='text-custom-blackColor font-normal text-2xl pt-5'>Enjoy 30 day trial</p>
                        <p className='text-custom-blackColor font-normal text-lg text-center pt-5'>We know you'll love your partner. If you buy one and decide it’s not for you, return it for a full refund. T&C apply</p>
                    </div>
                    <div className='flex flex-col justify-start items-center'>
                        <img className='w-[24px] h-[24px]' src='/warrantyImg.png' />
                        <p className='text-custom-blackColor font-normal text-2xl pt-5'>Warranty</p>
                        <p className='text-custom-blackColor font-normal text-lg text-center pt-5'>We offer a warranty of up to 6 years on select luggage and one year on our bags & backpacks. </p>
                    </div>
                    <div className='flex flex-col justify-start items-center'>
                        <img className='w-[24px] h-[24px]' src='/cashOnDeliveryImg.png' />
                        <p className='text-custom-blackColor font-normal text-2xl pt-5'>Cash on delivery</p>
                        <p className='text-custom-blackColor font-normal text-lg text-center pt-5'>Order now and pay cash during delivery.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ReachOutToUs
