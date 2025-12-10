import { Api } from '@/services/service';
import React, { useState, useEffect } from 'react'
import { useRouter } from "next/router";

function orders(props) {
    const router = useRouter();
    const [ordersData, setOrdersData] = useState([]);

    useEffect(() => {
        getProductRequestbyUser()
    }, [])

    const getProductRequestbyUser = async () => {
        props.loader(true);
        Api("get", "getProductRequestbyUser", "", router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                setOrdersData(res.data);
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    return (
        <div className="bg-white w-full pt-[40px]">
            <section className="bg-white w-full md:py-10 py-5 md:px-0 px-5">
                <div className="md:px-48 px-0 curl  mx-auto w-full">
                    <div className='grid md:grid-cols-2 grid-cols-1 w-full gap-5'>

                        {ordersData.map((item, i) => (<div key={i} className='grid md:grid-cols-3 grid-cols-1 w-full gap-5 bg-white shadow-2xl p-5 rounded-[10px]'>
                            <div className='col-span-2 flex gap-5'>
                                <img className='w-20 h-20 rounded-[10px]' src={item?.productDetail?.image[0]} />
                                <div>
                                    <p className='text-black text-base font-bold'>{item?.productDetail?.product?.name}</p>
                                    <div className='flex justify-start items-center pt-[6px]'>
                                        <p className='text-custom-darkGray text-xs font-bold'>Color:</p>
                                        <p className="h-[10px] w-[10px] rounded-full border border-black ml-2" style={{ backgroundColor: item?.productDetail?.color }}></p>
                                    </div>
                                    <p className='text-custom-darkGray text-xs font-bold pt-[6px]'>Quantity: {item?.productDetail?.qty || 1}</p>
                                    <p className='text-custom-darkGray text-xs font-bold pt-[6px]'>Order ID: {item?._id}</p>
                                </div>
                            </div>
                            <p className='text-custom-red text-base font-bold text-right'>$ {item?.productDetail?.total}</p>
                        </div>))}




                    </div>
                </div>
            </section>
        </div>
    )
}

export default orders
