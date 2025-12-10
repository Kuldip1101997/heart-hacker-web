import React, { useContext, useEffect, useState } from 'react'
import { IoIosStar } from "react-icons/io";
import { FaAngleDown } from "react-icons/fa6";
import ReachOutToUs from '@/components/ReachOutToUs';
import { useRouter } from "next/router";
import { Api } from '@/services/service';
import moment from 'moment';
import { IoAddSharp, IoCloseCircleOutline, IoRemoveSharp } from "react-icons/io5";
import { MdDeleteOutline } from "react-icons/md";
import { cartContext, openCartContext } from '../_app';
import { FaCheck } from 'react-icons/fa';
import { produce } from 'immer';

function ProductDetails(props) {
    const router = useRouter();
    console.log(router)

    const [productsId, setProductsId] = useState([]);
    const [selectedImage, setSelectedImage] = useState('');
    const [openDescription, setOpenDescription] = React.useState(false);
    const [selectedImageList, setSelectedImageList] = useState([]);
    const [addCart, setAddCart] = useState([]);
    const [openCart, setOpenCart] = useContext(openCartContext);
    const [cartData, setCartData] = useContext(cartContext);

    const [selectedColor, setSelectedColor] = useState({});

    useEffect(() => {
        if (router?.query?.id) {
            getProductById()
            let cart = localStorage.getItem("addCartDetail");
            if (cart) {
                setAddCart(JSON.parse(cart));
            }
        }
    }, [router?.query?.id])

    const getProductById = async () => {
        props.loader(true);
        Api("get", `getProductById/${router?.query?.id}`, '', router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                setProductsId(res.data);
                console.log(res?.data?.minQuantity)
                res.data?.varients[0].selected.forEach(ele => {
                    ele.request = 0
                })
                setSelectedColor(res.data?.varients[0])
                setSelectedImageList(res.data?.varients[0].image)
                setSelectedImage(res.data?.varients[0].image[0])
                // getproductByCategory(res.data.category?._id, res.data._id)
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
                    <div className='grid md:grid-cols-2 grid-cols-1 w-full md:gap-10 gap-5'>
                        <img className='w-full' src={selectedImage} />
                        <div>
                            <p className='md:text-[44px] text-2xl md:leading-[48px] text-custom-blackColor'>{productsId?.name}</p>
                            <div className='flex  md:pt-5 pt-2'>
                                <div className='flex justify-start items-center'>
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                </div>
                                <p className='text-custom-blackColor font-normal text-base ml-2'>22 reviews</p>
                            </div>

                            <p className='md:pt-5 pt-2 text-custom-blackColor font-normal text-base md:w-[290px]'>Expected Delivery Date <span className='font-bold'>{moment(new Date).format('ddd, MMM YYYY')} - {moment(new Date).format('ddd, MMM YYYY')} </span></p>
                            {/* Fri, Sep 20 - Sun, Sep 22 */}
                            {/* {moment(value).format('DD MMM YYYY')} */}
                            <div className='md:pt-5 pt-2 flex justify-start items-center'>
                                <p className='text-custom-red font-normal md:text-xl text-base'>₹{productsId?.price}<del className='text-[#1A1A1A70] font-normal text-base ml-2'>MRP : ₹{productsId?.offer}</del></p>
                                <button className="bg-custom-red h-[24px] w-[75px] rounded-[60px] text-white font-bold text-xs ml-2">Save {(Math.round((productsId?.price * 100) / productsId?.offer)) - 100}%</button>
                            </div>

                            <p className='text-[#1A1A1A70] font-normal text-sm'>(inclusive of all taxes)</p>

                            {/* <div className='md:pt-10 pt-5'>
                                <img className='w-[391px] h-[40px]' src='/image-48.png' />
                            </div> */}

                            <p className='text-[#1A1A1A70] font-normal text-base pt-5 pb-5'>Color</p>
                            {/* :<span className='text-custom-blackColor font-normal text-base ml-2'>Headspace</span> */}
                            <div className='flex gap-2'>
                                {productsId?.varients?.map((item, i) => (
                                    <div key={i} className='md:w-[37px] w-[19px] md:h-[37px] h-[19px] rounded-full flex justify-center items-center border border-black' style={{ background: item?.color }}
                                        onClick={() => {
                                            // item.selected.forEach(ele => {
                                            //     ele.request = 0
                                            // })
                                            setSelectedColor(item)
                                            setSelectedImageList(item?.image)
                                            setSelectedImage(item?.image[0])
                                        }}
                                    >
                                        {selectedColor?.color === item?.color && <FaCheck className='md:w-[18px] w-[11px] md:h-[15px] h-[8px] text-white' />}
                                    </div>
                                ))}
                            </div>

                            <div className='md:pt-5 pt-5 flex gap-3 border-b border-b-[#1A1A1A20] pb-5'>
                                {selectedImageList?.map((item, d) => (<img key={d} className={`w-[45px] h-[45px] ${selectedImage === item ? 'border border-black rounded' : ''}`} src={item} onClick={() => {
                                    setSelectedImage(item)
                                }} />))}
                            </div>

                            {/* <div className='bg-custom-offWhite w-full p-5 rounded-[8px] boxShadow mt-5'>
                                <p className='text-custom-newBlackColor font-bold text-sm'>Protect Your Backpacks From The Rain</p>
                                <div className='flex justify-start items-center pt-2'>
                                    <input className='w-[13px] h-[13px]' type='checkbox' />
                                    <p className='text-custom-darkGray text-sm font-normal ml-2'>Add Rain Cover (+₹699)</p>
                                </div>
                            </div> */}

                            <button className='text-base text-white font-bold bg-custom-blackColor w-full md:h-[60px] h-[40px] rounded-[60px] mt-5' onClick={() => {
                                const d = cartData
                                const c = cartData.find(f => f._id === productsId?._id && f.selectedColor.color === selectedColor.color)
                                if (!c) {
                                    const nextState = produce(cartData, draft => {
                                        draft.push({
                                            ...productsId,
                                            selectedColor,
                                            qty: 1,
                                            total: productsId.price
                                        })
                                    })
                                    setCartData(nextState)
                                    localStorage.setItem("addCartDetail", JSON.stringify(nextState));
                                }
                                setOpenCart(true)
                                // openDrawer();

                            }}>Add to cart</button>



                            {/* <div className='bg-custom-newBlackColors md:w-[360px]  rounded-[20px] p-5 mt-5'>
                                <p className='text-white text-2xl font-normal text-center'>Hurry up! Sale ends in</p>
                                <div className='grid grid-cols-4 gap-5 mt-5'>
                                    <div className='flex flex-col justify-center items-center'>
                                        <div className="bg-custom-darkGrayColor h-[54px] w-full flex justify-center items-center rounded-[16px]">
                                            <p className='text-white font-normal md:text-4xl text-xl'>08</p>
                                        </div>
                                        <p className='text-white text-sm font-normal pt-3'>Days</p>
                                    </div>
                                    <div className='flex flex-col justify-center items-center'>
                                        <div className="bg-custom-darkGrayColor h-[54px] w-full flex justify-center items-center rounded-[16px]">
                                            <p className='text-white font-normal md:text-4xl text-xl'>06</p>
                                        </div>
                                        <p className='text-white text-sm font-normal pt-3'>Hours</p>
                                    </div>
                                    <div className='flex flex-col justify-center items-center'>
                                        <div className="bg-custom-darkGrayColor h-[54px] w-full flex justify-center items-center rounded-[16px]">
                                            <p className='text-white font-normal md:text-4xl text-xl'>36</p>
                                        </div>
                                        <p className='text-white text-sm font-normal pt-3'>Minutes</p>
                                    </div>
                                    <div className='flex flex-col justify-center items-center'>
                                        <div className="bg-custom-darkGrayColor h-[54px] w-full flex justify-center items-center rounded-[16px]">
                                            <p className='text-white font-normal md:text-4xl text-xl'>04</p>
                                        </div>
                                        <p className='text-white text-sm font-normal pt-3'>Seconds</p>
                                    </div>
                                </div>
                            </div> */}

                            <p className='text-custom-blackColor font-normal text-base pt-5 border-b border-b-[#1A1A1A20] pb-5'>{productsId?.short_description}</p>

                            <div className='md:pt-5 pt-3 border-b border-b-[#1A1A1A20] md:pb-5 pb-3'>
                                <div className='flex justify-between items-center'>
                                    <p className='text-custom-blackColor font-bold text-base'>Description</p>
                                    {!openDescription && <img className='w-[24px] h-[24px]' src='/downIconImg.png' onClick={() => setOpenDescription(true)} />}
                                    {openDescription && <img className='w-[24px] h-[24px] rotate-180' src='/downIconImg.png' onClick={() => setOpenDescription(false)} />}
                                </div>
                                {openDescription && <p className='text-black text-base font-normal pt-2'>{productsId?.long_description}</p>}
                            </div>

                            {/* <div className='md:pt-5 pt-3 border-b border-b-[#1A1A1A20] md:pb-5 pb-3 flex justify-between items-center'>
                                <p className='text-custom-blackColor font-bold text-base'>Warranty & Returns</p>
                                <img className='w-[24px] h-[24px]' src='/downIconImg.png' />
                            </div>

                            <div className='md:pt-5 pt-3 border-b border-b-[#1A1A1A20] md:pb-5 pb-3 flex justify-between items-center'>
                                <p className='text-custom-blackColor font-bold text-base'>More Information</p>
                                <img className='w-[24px] h-[24px]' src='/downIconImg.png' />
                            </div> */}
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white w-full md:py-10 py-5 md:px-0 px-5">
                <div className="md:px-48 px-0 curl  mx-auto w-full">
                    <p className='text-custom-blackColor font-normal md:text-9xl text-2xl text-center'>30 days trial</p>

                    <div className='grid md:grid-cols-2 grid-cols-1 w-full gap-5 md:mt-10 mt-5'>
                        <div className='flex flex-col justify-center items-start'>
                            <div className='flex justify-start items-center'>
                                <img className='h-[2px] w-[40px]' src='/image-54.png' />
                                <p className='text-custom-blackColor font-normal text-base ml-5'>01</p>
                            </div>
                            <p className='text-custom-blackColor font-normal md:text-[56px] text-xl	md:leading-[60px] md:pt-5 pt-2'>Your day, divided.</p>
                            <p className='text-custom-blackColor font-normal text-base md:pt-5 pt-2'>14 pockets. 3 compartments. Comes with dedicated spaces for work,
                                life and the in-betweens. Stay organised!</p>
                        </div>
                        <div>
                            <img className='w-full object-contain' src='/image-53.png' />
                        </div>
                    </div>

                    <div className='grid md:grid-cols-2 grid-cols-1 w-full gap-5 md:mt-10 mt-5'>
                        <div className='flex flex-col justify-center items-start'>
                            <div className='flex justify-start items-center'>
                                <img className='h-[2px] w-[40px]' src='/image-54.png' />
                                <p className='text-custom-blackColor font-normal text-base ml-5'>02</p>
                            </div>
                            <p className='text-custom-blackColor font-normal md:text-[56px] text-xl	md:leading-[60px] md:pt-5 pt-2'>Shock-proof tech
                                compartment</p>
                            <p className='text-custom-blackColor font-normal text-base md:pt-5 pt-2'>Opens flat and protects your tech from accidental drops. Fits up to a
                                16” laptop and an 11” iPad Pro. Laptop sleeve comes with a scratch-
                                proof microsuede lining.</p>
                        </div>
                        <div>
                            <img className='w-full object-contain' src='/image-55.png' />
                        </div>
                    </div>

                    <div className='grid md:grid-cols-2 grid-cols-1 w-full gap-5 md:mt-10 mt-5'>
                        <div className='flex flex-col justify-center items-start'>
                            <div className='flex justify-start items-center'>
                                <img className='h-[2px] w-[40px]' src='/image-54.png' />
                                <p className='text-custom-blackColor font-normal text-base ml-5'>03</p>
                            </div>
                            <p className='text-custom-blackColor font-normal md:text-[56px] text-xl	md:leading-[60px] md:pt-5 pt-2'>Shock-proof tech
                                compartment</p>
                            <p className='text-custom-blackColor font-normal text-base md:pt-5 pt-2'>Opens flat and protects your tech from accidental drops. Fits up to a
                                16” laptop and an 11” iPad Pro. Laptop sleeve comes with a scratch-
                                proof microsuede lining.</p>
                        </div>
                        <div>
                            <img className='w-full object-contain' src='/image-56.png' />
                        </div>
                    </div>

                    <div className='grid md:grid-cols-2 grid-cols-1 w-full gap-5 md:mt-10 mt-5'>
                        <div className='flex flex-col justify-center items-start'>
                            <div className='flex justify-start items-center'>
                                <img className='h-[2px] w-[40px]' src='/image-54.png' />
                                <p className='text-custom-blackColor font-normal text-base ml-5'>04</p>
                            </div>
                            <p className='text-custom-blackColor font-normal md:text-[56px] text-xl	md:leading-[60px] md:pt-5 pt-2'>Premium zippers</p>
                            <p className='text-custom-blackColor font-normal text-base md:pt-5 pt-2'>Colour-matched and designed to simply glide. This backpack
                                breathes magic into every last detail.</p>
                        </div>
                        <div>
                            <img className='w-full object-contain' src='/image-57.png' />
                        </div>
                    </div>

                    <div className='grid md:grid-cols-2 grid-cols-1 w-full gap-5 md:mt-10 mt-5'>
                        <div className='flex flex-col justify-center items-start'>
                            <div className='flex justify-start items-center'>
                                <img className='h-[2px] w-[40px]' src='/image-54.png' />
                                <p className='text-custom-blackColor font-normal text-base ml-5'>05</p>
                            </div>
                            <p className='text-custom-blackColor font-normal md:text-[56px] text-xl	md:leading-[60px] md:pt-5 pt-2'>Adjustable shoulder
                                strap buckles</p>
                            <p className='text-custom-blackColor font-normal text-base md:pt-5 pt-2'>Shoulder strap buckles that come with a lock. Makes it super easy to
                                secure and adjust the shoulder strap length.</p>
                        </div>
                        <div>
                            <img className='w-full object-contain' src='/image-58.png' />
                        </div>
                    </div>

                    <div className='grid md:grid-cols-2 grid-cols-1 w-full gap-5 md:mt-10 mt-5'>
                        <div className='flex flex-col justify-center items-start'>
                            <div className='flex justify-start items-center'>
                                <img className='h-[2px] w-[40px]' src='/image-54.png' />
                                <p className='text-custom-blackColor font-normal text-base ml-5'>06</p>
                            </div>
                            <p className='text-custom-blackColor font-normal md:text-[56px] text-xl	md:leading-[60px] md:pt-5 pt-2'>Size specification</p>
                            <p className='text-custom-blackColor font-normal text-base md:pt-5 pt-2'>Size - 44 x 29 x 23 cm <br />
                                Weight - 1.35 Kg <br />
                                Capacity - When not expanded - 30 L | When expanded - 38 L</p>
                        </div>
                        <div>
                            <img className='w-full object-contain' src='/image-59.png' />
                        </div>
                    </div>

                </div>
            </section>

            <section className="bg-white w-full md:py-10 py-5 md:px-0 px-5">
                <div className="md:px-48 px-0 curl  mx-auto w-full">

                    <div className='bg-white BoxShadow p-5'>
                        <p className='text-custom-newBlackColor font-normal text-2xl text-center'>Verified Customer Reviews</p>
                        <div className='flex justify-center items-center md:pt-5'>
                            <div className='md:flex justify-start items-center'>

                                <div className='md:mr-20 md:pr-20 md:border-r md:border-l-[#33999910]'>
                                    <div className='flex  pt-5'>
                                        <div className='flex justify-start items-center'>
                                            <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                            <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                            <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                            <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                            <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                        </div>
                                        <p className='text-custom-newBlackColor font-normal text-base ml-2'>4.91 out of 5</p>
                                    </div>
                                    <p className='text-custom-newBlackColor font-normal text-base pt-1'>Based on 22 reviews</p>
                                </div>

                                <button className='text-white text-base font-bold bg-custom-green w-[240px] h-[40px] md:mt-0 mt-5'>Write a review</button>
                            </div>
                        </div>
                    </div>

                    <div className='bg-white BoxShadow p-5 mt-5'>
                        <div className='flex justify-start items-center'>
                            <p className='text-custom-green font-normal text-sm'>Highest Rating</p>
                            <FaAngleDown className='w-[18px] h-[18px] text-custom-green ml-2' />
                        </div>
                    </div>

                    <div className='grid md:grid-cols-3 grid-cols-1 w-full gap-5 mt-5'>

                        <div className='bg-white w-full  BoxShadow p-5'>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-start items-center'>
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                </div>
                                <p className='text-custom-newGray font-normal text-xs'>16/09/2024</p>
                            </div>
                            <div className='pt-5 flex justify-start items-start'>
                                <img className='w-[36px] h-[36px]' src='/userImg.png' />
                                <div className='flex justify-between items-start'>
                                    <div className='pl-3'>
                                        <p className='text-custom-newBlackColor font-normal text-base'>Nagendra Prasad C A </p>
                                        <p className='text-custom-newGray font-normal text-xs'>Bengaluru, IN</p>
                                    </div>
                                    <button className='bg-custom-green h-[16px] w-[120px] text-white font-normal text-xs ml-3'>Verified Customer</button>
                                </div>
                            </div>
                            <p className='text-custom-newBlackColor font-normal text-base pt-3'>The Em Telescope Backpack - 38 L</p>
                        </div>

                        <div className='bg-white w-full BoxShadow p-5'>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-start items-center'>
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                </div>
                                <p className='text-custom-newGray font-normal text-xs'>11/09/2024</p>
                            </div>
                            <div className='pt-5 flex justify-start items-start'>
                                <img className='w-[36px] h-[36px]' src='/userImg-1.png' />
                                <div className='flex justify-between items-start'>
                                    <div className='pl-3'>
                                        <p className='text-custom-newBlackColor font-normal text-base'>Customer</p>
                                        <p className='text-custom-newGray font-normal text-xs'>Mumbai, IN</p>
                                    </div>
                                </div>
                            </div>
                            <p className='text-custom-newBlackColor font-bold text-base pt-3'>Well designed</p>
                            <p className='text-custom-newBlackColor font-normal text-base pt-3'>A lot of thought seems to have gone into the design of this
                                backpack. Well divided space of 30 L , expandable by... </p>
                        </div>

                        <div className='bg-white w-full BoxShadow p-5'>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-start items-center'>
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                </div>
                                <p className='text-custom-newGray font-normal text-xs'>04/09/2024</p>
                            </div>
                            <div className='pt-5 flex justify-start items-start'>
                                <img className='w-[36px] h-[36px]' src='/userImg.png' />
                                <div className='flex justify-between items-start'>
                                    <div className='pl-3'>
                                        <p className='text-custom-newBlackColor font-normal text-base'>Ashish Krishnan</p>
                                        <p className='text-custom-newGray font-normal text-xs'>Abu Dhabi, AE</p>
                                    </div>
                                    <button className='bg-custom-green h-[16px] w-[120px] text-white font-normal text-xs ml-3'>Verified Customer</button>
                                </div>
                            </div>
                            <p className='text-custom-newBlackColor font-normal text-base pt-3'>It's worth it</p>
                        </div>

                        <div className='bg-white w-full BoxShadow p-5'>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-start items-center'>
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                </div>
                                <p className='text-custom-newGray font-normal text-xs'>01/09/2024</p>
                            </div>
                            <div className='pt-5 flex justify-start items-start'>
                                <img className='w-[36px] h-[36px]' src='/userImg.png' />
                                <div className='flex justify-between items-start'>
                                    <div className='pl-3'>
                                        <p className='text-custom-newBlackColor font-normal text-base'>Steffi Miranda </p>
                                        <p className='text-custom-newGray font-normal text-xs'>Baltimore, US</p>
                                    </div>
                                    <button className='bg-custom-green h-[16px] w-[120px] text-white font-normal text-xs ml-3'>Verified Customer</button>
                                </div>
                            </div>
                            <p className='text-custom-newBlackColor font-normal text-base pt-3'>Love the bags</p>
                        </div>

                        <div className='bg-white w-full BoxShadow p-5'>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-start items-center'>
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                </div>
                                <p className='text-custom-newGray font-normal text-xs'>26/08/2024</p>
                            </div>
                            <div className='pt-5 flex justify-start items-start'>
                                <img className='w-[36px] h-[36px]' src='/userImg.png' />
                                <div className='flex justify-between items-start'>
                                    <div className='pl-3'>
                                        <p className='text-custom-newBlackColor font-normal text-base'>Shabbir Hussain</p>
                                        <p className='text-custom-newGray font-normal text-xs'>Bengaluru, IN</p>
                                    </div>
                                </div>
                            </div>
                            <p className='text-custom-newBlackColor font-bold text-base pt-3'>Good product</p>
                            <p className='text-custom-newBlackColor font-normal text-base pt-3'>This product is really nice and weight distribution is very
                                good, I would like to buy more such bags in future</p>
                        </div>

                        <div className='bg-white w-full BoxShadow p-5'>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-start items-center'>
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                </div>
                                <p className='text-custom-newGray font-normal text-xs'>28/08/2024</p>
                            </div>
                            <div className='pt-5 flex justify-start items-start'>
                                <img className='w-[36px] h-[36px]' src='/userImg.png' />
                                <div className='flex justify-between items-start'>
                                    <div className='pl-3'>
                                        <p className='text-custom-newBlackColor font-normal text-base'>Mithun R</p>
                                        <p className='text-custom-newGray font-normal text-xs'>Bengaluru, IN</p>
                                    </div>
                                    <button className='bg-custom-green h-[16px] w-[120px] text-white font-normal text-xs ml-3'>Verified Customer</button>
                                </div>
                            </div>
                            <p className='text-custom-newBlackColor font-normal text-base pt-3'>Excellent product…! Quality is top notch</p>
                        </div>

                        <div className='bg-white w-full BoxShadow p-5'>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-start items-center'>
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                </div>
                                <p className='text-custom-newGray font-normal text-xs'>24/08/2024</p>
                            </div>
                            <div className='pt-5 flex justify-start items-start'>
                                <img className='w-[36px] h-[36px]' src='/userImg.png' />
                                <div className='flex justify-between items-start'>
                                    <div className='pl-3'>
                                        <p className='text-custom-newBlackColor font-normal text-base'>RAJEEB MISRA</p>
                                        <p className='text-custom-newGray font-normal text-xs'>Indore, IN</p>
                                    </div>
                                    <button className='bg-custom-green h-[16px] w-[120px] text-white font-normal text-xs ml-3'>Verified Customer</button>
                                </div>
                            </div>
                            <p className='text-custom-newBlackColor font-normal text-base pt-3'>Indore, IN</p>
                        </div>

                        <div className='bg-white w-full BoxShadow p-5'>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-start items-center'>
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                </div>
                                <p className='text-custom-newGray font-normal text-xs'>12/08/2024</p>
                            </div>
                            <div className='pt-5 flex justify-start items-start'>
                                <img className='w-[36px] h-[36px]' src='/userImg.png' />
                                <div className='flex justify-between items-start'>
                                    <div className='pl-3'>
                                        <p className='text-custom-newBlackColor font-normal text-base'>Ranith Chatterjee</p>
                                        <p className='text-custom-newGray font-normal text-xs'>Thiruvananthapuram, IN</p>
                                    </div>
                                </div>
                            </div>
                            <p className='text-custom-newBlackColor font-bold text-base pt-3'>Em telescope</p>
                            <p className='text-custom-newBlackColor font-normal text-base pt-3'>Absolutely phenomenal</p>
                        </div>

                        <div className='bg-white w-full BoxShadow p-5'>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-start items-center'>
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                </div>
                                <p className='text-custom-newGray font-normal text-xs'>14/08/2024</p>
                            </div>
                            <div className='pt-5 flex justify-start items-start'>
                                <img className='w-[36px] h-[36px]' src='/userImg.png' />
                                <div className='flex justify-between items-start'>
                                    <div className='pl-3'>
                                        <p className='text-custom-newBlackColor font-normal text-base'>Shivani Dalvi</p>
                                        <p className='text-custom-newGray font-normal text-xs'>Pune, IN</p>
                                    </div>
                                    <button className='bg-custom-green h-[16px] w-[120px] text-white font-normal text-xs ml-3'>Verified Customer</button>
                                </div>
                            </div>
                            <p className='text-custom-newBlackColor font-normal text-base pt-3'>The Em Telescope Backpack - 38 L</p>
                        </div>

                        <div className='bg-white w-full BoxShadow p-5'>
                            <div className='flex justify-between items-center'>
                                <div className='flex justify-start items-center'>
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow mr-2' />
                                    <IoIosStar className='w-[16px] h-[16px] text-custom-newYellow' />
                                </div>
                                <p className='text-custom-newGray font-normal text-xs'>10/08/2024</p>
                            </div>
                            <div className='pt-5 flex justify-start items-start'>
                                <img className='w-[36px] h-[36px]' src='/userImg.png' />
                                <div className='flex justify-between items-start'>
                                    <div className='pl-3'>
                                        <p className='text-custom-newBlackColor font-normal text-base'>Shivam Nagpal</p>
                                        <p className='text-custom-newGray font-normal text-xs'>Bengaluru, IN</p>
                                    </div>
                                    <button className='bg-custom-green h-[16px] w-[120px] text-white font-normal text-xs ml-3'>Verified Customer</button>
                                </div>
                            </div>
                            <p className='text-custom-newBlackColor font-normal text-base pt-3'>The Em Telescope Backpack - 38 L</p>
                        </div>

                    </div>

                </div>
            </section>

            <section className="bg-custom-linearGradientYellow2 w-full md:py-10 py-5 md:px-0 px-5"
            // style={{ background: "linear-gradient(286.93deg, #F1CB46 0%, #FA964B 54%, #FFC968 99%)" }}
            >
                <div className="md:px-48 px-0 curl  mx-auto w-full">
                    <div className='flex flex-col justify-center items-center'>
                        <p className='text-white md:text-[56px] text-2xl font-normal'>Happiness Guaranteed</p>
                        <p className='text-white text-base font-normal text-center md:w-[700px] md:pt-8 pt-2'>{`We pour a whole lot of love into the making of each Mokobara. All so that you have the best-est time with us :)`}</p>
                        <p className='text-white text-base font-normal text-center md:w-[700px] md:pt-5 pt-2'>From the very first time you meet your Mokobara, and through all the times you explore the world with it, our team of human sunflowers have your back. We’re always available at hello@mokobara.com for any help.</p>
                        <p className='text-white text-base font-normal text-center md:pt-5 pt-2'>Here’s to #GoingPlaces together.</p>
                    </div>
                </div>
            </section>

            <section className='md:py-10 py-5 md:px-0 px-5'>
                <ReachOutToUs />
            </section>

        </div>
    )
}

export default ProductDetails
