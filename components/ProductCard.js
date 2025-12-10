import React, { useState } from 'react'
import { useRouter } from "next/router";
import "animate.css/animate.compat.css"
import ScrollAnimation from 'react-animate-on-scroll';

function ProductCard({ item, i, url }) {
    const router = useRouter();
    const [selectedImage, setSelectedImage] = useState(item?.varients[0]?.image[0]);

    return (
        <ScrollAnimation
            animateIn='fadeIn'
            animateOnce={true}
            initiallyVisible={false}
        >
            <div className="md:p-5 relative flex flex-col justify-start items-center group">
                {/* border border-black h-[600px]  */}
                <div className='w-full overflow-hidden flex justify-center items-cente'>
                    <img className="w-full object-contain group-hover:scale-110 group-hover:duration-500" src={selectedImage} onClick={() => { router.push(url) }} />

                </div>
                <button className="bg-custom-red h-[24px] w-[75px] rounded-[60px] text-white font-bold text-xs absolute top-[20px] left-[20px]">Save {(Math.round((item?.price * 100) / item?.offer)) - 100}%</button>
                <p className="text-custom-blackColor font-bold text-base text-center">{item?.name}</p>
                <p className="text-custom-red font-normal text-base pt-1">₹{item?.price}<del className="text-[#1A1A1A70] font-normal text-base pl-2">₹{item?.offer}</del></p>
                <div className="flex mt-3 gap-2">
                    {item?.varients.map((items, d) => (<img key={d} className={`h-[45px] w-[45px ${selectedImage === items?.image[0] ? 'border border-black rounded' : ''}`} src={items?.image[0]} onClick={() => {
                        setSelectedImage(items?.image[0])
                    }} />))}
                </div>
            </div>
        </ScrollAnimation>
    )
}

export default ProductCard
