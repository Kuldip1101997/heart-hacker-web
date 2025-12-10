import ProductCard from '@/components/ProductCard'
import React, { useEffect, useState } from 'react'
import { MdNavigateNext } from 'react-icons/md'
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import ReachOutToUs from '@/components/ReachOutToUs';
import { FaCircleChevronDown } from "react-icons/fa6";
import { FaCircleChevronUp } from "react-icons/fa6";
import { FaAngleDown } from "react-icons/fa6";
import { FaAngleUp } from "react-icons/fa6";
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import { Api } from '@/services/service';
import { useRouter } from "next/router";
import { Drawer, Typography, IconButton, Button } from '@mui/material';
import FormControl from '@mui/material/FormControl';
import Checkbox from '@mui/material/Checkbox';

const sortByData = [
    {
        name: 'Featured',
        value: 'featured'
    },
    {
        name: 'Best selling',
        value: 'is_top'
    },
    {
        name: 'Alphabetically, A-Z',
        value: 'a_z'
    },
    {
        name: 'Alphabetically, Z-A',
        value: 'z_a'
    },
    {
        name: 'Price, low to high',
        value: 'low'
    },
    {
        name: 'Price, high to low',
        value: 'high'
    },
    {
        name: 'Date, old to new',
        value: 'old'
    },
    {
        name: 'Date, new to old',
        value: 'new'
    },
]

function TotesHandbags(props) {
    const router = useRouter();
    console.log(router)
    const [openColor, setOpenColor] = React.useState(false);
    const [openPrice, setOpenPrice] = React.useState(false);
    const [value, setValue] = React.useState([20, 37]);
    const [productsList, setProductsList] = useState([]);

    const [categoryList, SetCategoryList] = useState([])
    const [category, setCategory] = useState({})
    const [productList, SetProductList] = useState([])
    // const [showCategory, setShowCategory] = React.useState(false);
    const [openData, setOpenData] = React.useState(false);
    const [colorList, SetColorList] = useState([])
    const [openColors, setOpenColors] = React.useState(false);
    const [selectedSortBy, setSelectedSortBy] = useState('')
    const [selectedColor, setSelectedColor] = useState([])

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    function valuetext(value) {
        return `${value}°C`;
    }

    useEffect(() => {
        getCategory()
    }, [])

    useEffect(() => {
        if (router.query.id) {
            getproductByCategory()
            getColors()
        }

    }, [router.query])

    const getCategory = async () => {
        props.loader(true);
        Api("get", "getCategory", "", router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                SetCategoryList(res.data);
                if (router.query.id) {
                    const d = res.data.find((f) => f._id === router.query.id)
                    setCategory(d)

                } else {
                    getproductByCategory()
                    // setCategory(res.data[0])
                }

            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const getproductByCategory = async () => {
        props.loader(true);
        let parmas = {}
        let url = `getProductBycategoryId`
        if (router.query.id && router.query.id !== 'all') {
            parmas.category = router.query.id
        }
        // if (router.query.is_top) {
        //     parmas.is_top = true
        // }
        // if (router.query.is_new) {
        //     parmas.is_new = true
        // }
        // console.log(selectedColor)
        if (selectedSortBy) {
            parmas.sort_by = selectedSortBy
        }
        if (selectedColor) {
            parmas['colors[]'] = selectedColor
        }
        // if (brand) {
        //     parmas.brand = brand
        // }
        // if (gender) {
        //     parmas.gender = gender
        // }
        Api("get", url, "", router, parmas).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                SetProductList(res.data)
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    const getColors = async () => {
        props.loader(true);
        Api("get", "getcolors", "", router).then(
            (res) => {
                props.loader(false);
                console.log("res================>", res);
                SetColorList(res.data?.uniqueColors);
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
                    <div className='grid md:grid-cols-4 grid-cols-1 w-full md:gap-5'>

                        <div className='w-full'>
                            <div className='bg-white h-max border border-[#00000010] rounded-[20px] w-full p-5'>
                                <div className='flex justify-between items-center border-b border-[#00000010] pb-5'>
                                    <p className='text-xl text-black font-normal AbrilFatface'>Filters</p>
                                    <img className='w-[20px] h-[18px]' src='/filtersIcon.png' />
                                </div>
                                {/* <div className='flex justify-between items-center pt-5 cursor-pointer'>
                                <p className='text-bas font-normal text-black'>In stock only</p>
                                <Switch />
                            </div> */}

                                {/* <div className='border-b border-[#00000010] pb-5'>
                                    <div className='flex justify-between items-center pt-5 cursor-pointer'>
                                        <p className={`text-bas font-normal text-black`}>Price</p>
                                        {!openPrice && <div className='w-[24px] h-[24px] rounded-full bg-custom-lightGray flex justify-center items-center' onClick={() => { setOpenPrice(true) }}>
                                            <FaAngleDown className='w-[10px] h-[10px] text-black' />
                                        </div>}
                                        {openPrice && <div className='w-[24px] h-[24px] rounded-full bg-custom-lightGray flex justify-center items-center' onClick={() => { setOpenPrice(false) }}>
                                            <FaAngleUp className='w-[10px] h-[10px] text-black' />
                                        </div>}
                                    </div>

                                    {openPrice && <div className='pt-5'>
                                        <Box >
                                            <Slider
                                                getAriaLabel={() => 'Temperature range'}
                                                value={value}
                                                onChange={handleChange}
                                                valueLabelDisplay="auto"
                                                getAriaValueText={valuetext}
                                            />
                                        </Box>
                                    </div>}
                                </div> */}


                                <div className='border-b border-[#00000010] pt-5'>
                                    <div className='flex justify-between items-center w-full  pb-5'>
                                        <p className='text-bas font-normal text-black'>Sort By</p>
                                        {!openData && <div className='w-[24px] h-[24px] rounded-full bg-custom-lightGray flex justify-center items-center' onClick={() => { setOpenData(true) }}>
                                            <FaAngleDown className='w-[10px] h-[10px] text-black' />
                                        </div>}
                                        {openData && <div className='w-[24px] h-[24px] rounded-full bg-custom-lightGray flex justify-center items-center' onClick={() => { setOpenData(false) }}>
                                            <FaAngleUp className='w-[10px] h-[10px] text-black' />
                                        </div>}
                                        {/* {!openData && <FaCircleChevronDown className='text-lg text-custom-newDarkGray' onClick={() => { setOpenData(true) }} />}
                                            {openData && < FaCircleChevronUp className='text-lg text-custom-newDarkGray' onClick={() => setOpenData(false)} />} */}
                                    </div>
                                    {openData && <FormControl className=''>
                                        <FormGroup className='flex flex-col' >
                                            {sortByData.map((item, i) => (<FormControlLabel key={i}
                                                control={
                                                    <Checkbox onChange={() => {
                                                        if (selectedSortBy === item?.value) {
                                                            setSelectedSortBy('')
                                                        } else {
                                                            setSelectedSortBy(item?.value)
                                                            getproductByCategory()
                                                        }

                                                    }}
                                                        checked={item?.value === selectedSortBy}
                                                    />}
                                                label={item?.name} />))}
                                        </FormGroup>
                                    </FormControl>}
                                </div>

                                <div className='w-full'>
                                    {/* border-b border-[#00000010] */}
                                    <div className='flex justify-between items-center w-full  py-5'>
                                        <p className='text-bas font-normal text-black'>Color</p>
                                        {!openColors && <div className='w-[24px] h-[24px] rounded-full bg-custom-lightGray flex justify-center items-center' onClick={() => { setOpenColors(true) }}>
                                            <FaAngleDown className='w-[10px] h-[10px] text-black' />
                                        </div>}
                                        {openColors && <div className='w-[24px] h-[24px] rounded-full bg-custom-lightGray flex justify-center items-center' onClick={() => { setOpenColors(false) }}>
                                            <FaAngleUp className='w-[10px] h-[10px] text-black' />
                                        </div>}
                                        {/* {!openColors && <FaCircleChevronDown className='text-lg text-custom-newDarkGray' onClick={() => { setOpenColors(true) }} />}
                                            {openColors && < FaCircleChevronUp className='text-lg text-custom-newDarkGray' onClick={() => setOpenColors(false)} />} */}
                                    </div>
                                    <div className='flex  justify-start items-start w-full gap-3 flex-wrap mb-3 '>
                                        {openColors && colorList?.map((item, i) => (<p key={i} className={`w-5 h-5  rounded-full border border-black  ${selectedColor.includes(item) && 'outline outline-offset-2 outline-2'}`} style={{ backgroundColor: item }}
                                            onClick={() => {
                                                if (!selectedColor.includes(item)) {
                                                    selectedColor.push(item);
                                                    setSelectedColor([...selectedColor])
                                                    getproductByCategory()
                                                } else {
                                                    const newData = selectedColor.filter(f => f !== item)
                                                    setSelectedColor(newData)
                                                }
                                            }}
                                        ></p>))}
                                    </div>
                                </div>

                                {/* {categoryList.map((item) => (<div key={item._id} className='flex justify-between items-center pt-5 cursor-pointer' onClick={() => { setCategory(item) }}>
                                    <p className={`text-bas font-normal ${item._id === category._id ? 'text-[#000000]' : 'text-[#00000060]'} `}>{item.name}</p>
                                    <MdNavigateNext className={`text-xl ${item._id === category._id ? 'text-[#000000]' : 'text-[#00000060]'} `} />
                                </div>))} */}
                            </div>




                        </div>

                        <div className='col-span-3 grid md:grid-cols-3 grid-cols-1 w-full gap-5 md:pt-0 pt-5'>
                            {productList.map((item, i) => (<ProductCard item={item} i={i} url={`/product-details/${item?._id}`} />))}
                        </div>
                    </div>
                </div>
            </section>

            <section className='md:py-10 py-5 md:px-0 px-5'>
                <ReachOutToUs />
            </section>
        </div>
    )
}

export default TotesHandbags
