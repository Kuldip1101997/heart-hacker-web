import React, { useState } from 'react'
import { useRouter } from "next/router";

function NewProductsCard({ item, i, url }) {
    const router = useRouter();
    const [selectedImage, setSelectedImage] = useState(item?.varients[0]?.image[0]);
    return (
        <div key={i} className="md:p-5 relative flex flex-col justify-start items-center">
            <img className="w-full object-contain" src={selectedImage} />
            {/* onClick={() => { router.push(url) }} */}
            {/* <button className="bg-custom-red h-[24px] w-[73px] rounded-[60px] text-white font-bold text-xs absolute top-[20px] left-[20px]">Save 41%</button> */}
            <p className="text-custom-blackColor font-bold text-base text-center">{item?.name}</p>
            <p className="text-custom-red font-normal text-base pt-1">₹{item?.price}<del className="text-[#1A1A1A70] font-normal text-base pl-2">₹{item?.offer}</del></p>
            <div className="flex mt-3 gap-2">
                {item?.varients.map((items, d) => (<img key={d} className={`h-[45px] w-[45px] ${selectedImage === items?.image[0] ? 'border border-black rounded' : ''}`} src={items?.image[0]} onClick={() => {
                    setSelectedImage(items?.image[0])
                }} />))}
            </div>
        </div>
    )
}

export default NewProductsCard
