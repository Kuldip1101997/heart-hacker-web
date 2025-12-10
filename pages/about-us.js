import ReachOutToUs from '@/components/ReachOutToUs';
import React from 'react'
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

function AboutUs() {

    const responsive = {
        superLargeDesktop: {
            // the naming can be any, depends on you.
            breakpoint: { max: 4000, min: 3000 },
            items: 5
        },
        desktop: {
            breakpoint: { max: 3000, min: 1024 },
            items: 1
        },
        tablet: {
            breakpoint: { max: 1024, min: 464 },
            items: 2
        },
        mobile: {
            breakpoint: { max: 464, min: 0 },
            items: 1
        }
    };

    const dates = [
        {
            url: '/image-46.png',
            name: "Rohan",
            founderName: "founder",
            desc: "#GoingPlaces",
        },
        {
            url: '/image-46.png',
            name: "Rohan",
            founderName: "founder",
            desc: "#GoingPlaces",
        },
    ];

    return (
        <div className="bg-white w-full pt-[40px]">
            <section className="bg-white w-full md:py-10 py-5 md:px-0 px-5">
                <div className="md:px-48 px-0 curl  mx-auto w-full">
                    <p className='text-black text-2xl font-bold text-center md:pb-10 pb-5'>The Heart Hacker Movement</p>

                    <div className='grid md:grid-cols-2 grid-cols-1 w-full'>
                        <div>
                            <img src='/aboutUsImg.png' />
                        </div>
                        <div className='md:px-20 flex flex-col  justify-center items-start md:pt-0 pt-5'>
                            <p className='text-black md:text-[40px] text-xl font-extrabold'>WE MOVE TO THRIVE</p>
                            <p className='text-black font-normal text-[15px] md:pt-3 pt-2'>Hearthcker is designed for travelers who love to make a style statement everywhere they go. While our bags offer world-class functional features, we are committed to helping you Move in Style through vibrant and unique designs that add an edge to your personality.</p>
                            {/* <p className='text-black font-normal text-[15px] md:pt-5 pt-2'>As long as they have a destination in mind - whether it’s a life goal, career aim or even a trip - they have a purpose in life. They’re #GoingPlaces. </p>
                            <p className='text-black font-normal text-[15px] md:pt-5 pt-2'>Heart Hacker elevates the joy of travel for everyone #GoingPlaces.</p>
                        */}
                        </div>
                    </div>

                    <div className='grid md:grid-cols-2 grid-cols-1 w-full'>
                        <div className='md:px-20 flex flex-col  justify-center items-start md:pt-0 pt-5'>
                            <p className='text-black md:text-[40px] text-xl font-extrabold'>LESS BUT BETTER</p>
                            <p className='text-black font-bold text-[17px] md:pt-3 pt-2'>Behind our stylish aesthetics designer are over creative designer and engineering innovation, resulting in products that are as durable and reliable as they are stylish!</p>
                            {/* <p className='text-black font-normal text-[15px] pt-2'>Everything we do has to be just right. From the super silent ninja wheels to the colour matched zippers. It’s the little things that speak the loudest.</p>
                         */}
                        </div>
                        <div className='md:pt-0 pt-5'>
                            <img src='/aboutUsImg-1.png' />
                        </div>
                    </div>

                    <div className='grid md:grid-cols-2 grid-cols-1 w-full'>
                        <div className='md:pt-0 pt-5'>
                            <img src='/aboutUsImg-2.png' />
                        </div>
                        <div className='md:px-20 flex flex-col  justify-center items-start md:pt-0 pt-5'>
                            <p className='text-black md:text-[40px] text-xl font-extrabold'>Hearthcker offers</p>
                            <p className='text-black font-normal text-[15px] md:pt-3 pt-2'>Hearthcker offers a wide variety of products including trolleys, rucksacks, backpacks, duffels, laptop bags, everyday travel accessories etc. all made from quality materials. For bulk or corporate orders, we provide the best prices and tailored solutions to meet your specific needs.</p>
                        </div>
                    </div>

                    {/* 
                    <div className='w-full h-[30px] bg-custom-yellow mt-5 flex justify-center items-center'>
                        <p className='text-black md:text-2xl text-xl font-bold'>THE PRESS LOVES US</p>
                    </div>

                    <div className='bg-white w-full flex flex-col justify-center items-center md:pt-10 pt-5'>
                        <p className='text-black md:text-2xl text-xl font-bold text-center'>“Pleasant hues and decidedly attention-grabbing colours”</p>
                        <img className='mt-5 w-[200px] h-[70px] object-contain' src='/image-45.png' />
                    </div> */}

                </div>
            </section>

            {/* <section className='bg-black w-full md:py-10 py-5 md:px-0 px-5'>
                <div className="md:px-48 px-0 curl  mx-auto w-full">
                    <p className='text-white md:text-2xl text-xl font-semibold text-center'>MEET THE TEAM</p>
                    <Carousel className='z-40'
                        responsive={responsive}
                        // autoPlay={true}
                        infinite={true}
                    // arrows={false}
                    >
                        {dates.map((d, i) => (
                            <div className='slider flex flex-col justify-center items-center' key={i}>
                                <img className={`h-[100%] w-[100%] object-contain`} src={d.url} />
                                <p className='text-white font-semibold md:text-[41px] text-base pt-5'>{d.name}</p>
                                <p className='text-white text-xs font-medium pt-2'>{d.founderName}</p>
                                <p className='text-white font-normal text-sm md:pt-5 pt-2'>{d.desc}</p>
                            </div>
                        ))}
                    </Carousel>
                </div>
            </section> */}

            <section className='md:py-10 py-5 md:px-0 px-5'>
                <ReachOutToUs />
            </section>

        </div>
    )
}

export default AboutUs
