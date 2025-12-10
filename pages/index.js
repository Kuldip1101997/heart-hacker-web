import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import { useRouter } from "next/router";
import ProductCard from "@/components/ProductCard";
import { MdNavigateNext } from "react-icons/md";
import Marquee from "react-fast-marquee";
import { IoIosArrowBack } from "react-icons/io";
import { useRef, useState, useEffect } from "react";
import { Api } from "@/services/service";
import NewProductsCard from "@/components/NewProductsCard";
import "animate.css/animate.compat.css"
import ScrollAnimation from 'react-animate-on-scroll';

export default function Home(props) {
  const router = useRouter();
  const carRef = useRef()
  const carRef1 = useRef()
  const [state, setState] = useState(0)
  const [carouselImg, setCarouselImg] = useState([]);
  const [productsList, setProductsList] = useState([]);
  const [arrivalList, setArrivalList] = useState([]);

  const [showVideo, setshowVideo] = useState(false)
  const [sellersData, setSellersData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [productCard, setProductCard] = useState([]);
  const [productVideo, setProductVideo] = useState([]);
  const videoRef = useRef([]);
  const videoRef2 = useRef(null);


  useEffect(() => {
    getsetting()
    getProduct()
    getCategory()
    if (videoRef2.current) {
      videoRef2.current.play()
    }
  }, [])

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.forEach((video) => {
        if (video) {
          video.play();
        }
      });
    }

  }, [productVideo]);

  const responsive2 = {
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
      url: '/logos/ESTD.svg',
      name: "Rohan",
      founderName: "founder",
      desc: "#GoingPlaces",
    },
    // {
    //   url: '/logos/OffikraftLogoPDFFile.pdf',
    //   name: "Rohan",
    //   founderName: "founder",
    //   desc: "#GoingPlaces",
    // },
    {
      url: '/logos/Signature-Whisky-Logo.png',
      name: "Rohan",
      founderName: "founder",
      desc: "#GoingPlaces",
    },
    {
      url: '/logos/thumbnail.png',
      name: "Rohan",
      founderName: "founder",
      desc: "#GoingPlaces",
    },
    // {
    //   url: '/logos/victorinoxlogo.pdf',
    //   name: "Rohan",
    //   founderName: "founder",
    //   desc: "#GoingPlaces",
    // },
  ];

  const getsetting = async () => {
    props.loader(true);
    Api("get", 'getsetting', '', router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        if (res?.success) {
          if (res?.setting.length > 0) {
            setCarouselImg(res?.setting[0].carousel)
            setProductVideo(res?.setting[0].videos)
            setProductCard(res?.setting[0].modelCard)
          }
          // props.toaster({ type: "success", message: res?.message });
        } else {
          props.loader(false);
          console.log(res?.data?.message);
          props.toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  }

  const getProduct = async () => {
    props.loader(true);
    Api("get", "getProductForHome", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setSellersData(res.data.bestseller);
        setArrivalList(res.data.arrival)
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };



  const getCategory = async () => {
    props.loader(true);
    Api("get", "getCategory", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setCategoryData(res.data);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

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

  const responsived = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 5
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4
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

  const imageScrollData = [
    {
      url: '/image-4.png'
    },
    {
      url: '/image-5.png'
    },
    {
      url: '/image-6.png'
    },
    {
      url: '/image-7.png'
    },
  ]

  return (
    <div className="bg-white w-full pt-[40px]">
      <section className="bg-gradient-to-r md:min-h-screen from-custom-darkBlue to-custom-gray  md:py-10 py-5 md:px-0 px-5">
        <div className="md:px-48 px-0 curl  mx-auto w-full">
          <Carousel
            responsive={responsive}
            autoPlay={true}
            infinite={true}
            arrows={false}
          >
            {carouselImg.map((d, i) => (
              <div className='slider' key={i}>
                <img className={`h-full w-full object-contain`} src={d} />
              </div>
            ))}
          </Carousel>
        </div>
      </section>

      <section className="bg-white w-full md:py-10 py-5 md:px-0 px-5">
        <div className="md:px-48 px-0 curl  mx-auto w-full ">

          <div className="md:grid md:grid-cols-5 flex w-full overflow-y-auto md:gap-5 gap-2">
            {categoryData.map((item, i) => (
              <ScrollAnimation key={i} delay={i * 100}
                animateIn='bounceInRight'
                // animateIn='fadeIn'
                animateOut='bounceOutLeft'
                animateOnce={true}
                initiallyVisible={false}
              >
                <div className="group bg-[url('/image-3.png')] bg-no-repeat py-5  h-full md:w-full w-40 bg-cover rounded-[13px] flex flex-col justify-start items-center overflow-hidden" onClick={() => { router.push(`/categories/${item?._id}`) }}>
                  <img className="w-full group-hover:scale-110 group-hover:duration-500" src={item?.image} />
                  <p className="text-black text-base font-bold px-5 text-center ">{item?.name}</p>
                </div>
              </ScrollAnimation>
            ))}
          </div>

        </div>
      </section>

      <section className="bg-white w-full md:py-10 py-5 md:px-0 px-5">
        <Marquee className='md:h-[100px]' play='true' speed='100' loop={0}>
          <p className="md:text-6xl text-2xl font-normal text-custom-newBlack text-center">&nbsp; &nbsp; &nbsp; designed for #goingplaces &nbsp; &nbsp; &nbsp; designed for #goingplaces &nbsp; &nbsp; &nbsp; designed for #goingplaces &nbsp; &nbsp; &nbsp; designed for #goingplaces &nbsp; &nbsp; &nbsp; designed for #goingplaces &nbsp; &nbsp; &nbsp; designed for #goingplaces &nbsp; &nbsp; &nbsp; designed for #goingplaces &nbsp; &nbsp; &nbsp; designed for #goingplaces &nbsp; &nbsp; &nbsp; designed for #goingplaces &nbsp; &nbsp; &nbsp; designed for #goingplaces</p>
        </Marquee>

        <div className="md:px-48 px-0 curl  lg:max-w-8xl mx-auto w-full">
          <Carousel
            responsive={responsived}
            autoPlay={false}
            infinite={true}
            ref={carRef}
            arrows={false}>

            {productCard.map((item, i) => (
              <ScrollAnimation key={i}
                animateIn='fadeIn'
                animateOnce={true}
                initiallyVisible={false}
              >
                <div className="p-5" onClick={() => router.push(`/product-details/${item?.product}`)}>
                  <div className="relative  justify-center group">
                    <img className="w-full object-contain" src={item.url} />
                    <div className="w-full h-[0px]  flex justify-center items-center opacity-0 absolute bottom-0 group-hover:opacity-100 group-hover:bg-[#00000050] group-hover:rounded  group-hover:h-full group-hover:-transition group-hover:duration-700">
                      <div className="h-8 w-8 bg-white rounded-full flex justify-center items-center opacity-0 group-hover:opacity-100 group-hover:delay-300 group-hover:duration-700">
                        <MdNavigateNext className='w-4 h-4 text-black' />
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>))}
          </Carousel>

          <div className="pt-5 flex justify-center items-center gap-5">
            <div className="w-full h-[2px] bg-[#1A1A1A10] relative overflow-hidden">
              <div className="h-[2px] bg-custom-blackColor absolute" style={{ width: `${state}%` }}></div>
            </div>
            <div className="flex gap-5">
              <div onClick={() => {
                carRef.current.previous();
                console.log(carRef.current)
                const nextSlide = carRef.current.state.currentSlide
                const curVlaue = (100 / imageScrollData.length) * nextSlide
                console.log(curVlaue)
                setState(curVlaue)
                console.log(nextSlide)
              }} className="w-[48px] h-[48px] bg-transparent border border-black rounded-full flex justify-center items-center">
                <IoIosArrowBack className='w-5 h-5 text-black' />
              </div>
              <div onClick={() => {
                carRef.current.next();
                const nextSlide = carRef.current.state.currentSlide - 3
                const curVlaue = (100 / imageScrollData.length) * nextSlide
                console.log(curVlaue)
                setState(curVlaue)
                console.log(nextSlide)
              }}
                className="w-[48px] h-[48px] bg-transparent border border-black rounded-full flex justify-center items-center">
                <IoIosArrowBack className='w-5 h-5 text-black rotate-180' />
              </div>
            </div>
          </div>



        </div >
      </section >

      <section className="bg-white w-full md:py-10 py-5 md:px-0 px-5">
        <div className="md:px-48 px-0 curl  mx-auto w-full">
          <p className="text-custom-blackColor md:text-4xl text-2xl font-normal text-center">The difference is in the details</p>
          <div className="md:grid md:grid-cols-5 flex w-full overflow-y-auto md:gap-5 gap-2">
            {productVideo.map((item, i) => (
              <ScrollAnimation key={i}
                animateIn='fadeIn'
                animateOnce={true}
                initiallyVisible={false}
              >
                <div className="md:w-full w-40" onClick={() => router.push(`/product-details/${item?.product?._id}`)} >
                  <video ref={(el) => (videoRef.current[i] = el)} onLoad={() => {
                    item.play = true; setProductVideo([...productVideo]);
                  }} className="w-full object-contain" controls={false} muted loop={true} autoplay={item?.play || false} >
                    <source src={item?.url} type="video/mp4" />
                  </video>
                  <div className="flex justify-start items-start pt-5">
                    <img className="md:w-[80px] md:h-[80px] w-10 object-contain" src="/image-61.png" />
                    <div>
                      <p className="text-black md:text-[21px] text-sm font-normal">{item?.product?.name}</p>
                      <p className="text-custom-red md:text-[21px] text-sm font-bold">₹ {item?.product?.price} {item?.product?.offer > 0 && <del className="font-normal text-[#1A1A1A70] md:text-[21px] text-sm ml-2">₹{item?.product?.offer} </del>}</p>
                      <button className="md:text-lg text-sm font-normal text-white md:h-[29px] md:w-[87px] md:px-0 px-2 rounded bg-custom-darkYellow mt-2">{(Math.round((item?.product?.price * 100) / item?.product?.offer)) - 100}% Off</button>
                    </div>
                  </div>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white w-full md:py-10 py-5 md:px-0 px-5">
        <div className="md:px-48 px-0 curl  mx-auto w-full">
          <div className="pb-5 flex justify-between items-center">
            <p className="text-custom-blackColor font-normal md:text-[44px] text-2xl">Bestsellers</p>
            <div className="flex cursor-pointer" onClick={() => { router.push('/categories/all') }}>
              <p className="text-custom-blackColor font-normal text-base">View all</p>
              <img className="w-[24px] h-[24px] ml-3" src="/nextImg.png" />
            </div>
          </div>

          <div className="grid md:grid-cols-4 grid-cols-2 w-full gap-5">
            {sellersData.map((item, i) => (<ProductCard item={item} i={i} url={`/product-details/${item?._id}`} />))}
          </div>

          {sellersData?.length === 0 && <div className="flex justify-center items-center h-[500px]">
            <p className="text-black text-xl font-bold">No product for now!</p>
          </div>}

        </div>
      </section >

      <section className=" object-cover bg-center w-full flex flex-col justify-center items-center md:px-0 px-5">
        {/* <div className="md:px-48 px-0 curl  mx-auto w-full flex flex-col justify-center items-center">
          <p className="text-white md:text-[56px] text-2xl font-normal">#GoingPlaces</p>
          <p className="text-white font-normal md:text-xl text-base pt-2 md:w-[712px] text-center">We are on a mission to help folks who are #goingplaces travel with ease and get there looking sharp</p>
        </div> */}
        <video ref={(el) => (videoRef2.current = el)} className="w-full object-contain rounded" controls={false} muted loop={true} autoplay={true} >
          <source src='/video/hearthacker_a.mp4' type="video/mp4" />
        </video>
      </section>

      <section className="bg-white w-full md:py-10 py-5 md:px-0 px-5">
        <Marquee className='md:h-[100px]' play='true' speed='100' loop={0}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((i) => (<p key={i} className="text-custom-blackColor font-normal md:text-[80px] text-2xl">&nbsp; &nbsp; &nbsp; Arrivals </p>))}
        </Marquee>
        <div className="md:px-48 px-0 curl  mx-auto w-full">
          <div className="flex justify-end items-end md:mt-10 mt-5 mb-5 cursor-pointer" onClick={() => { router.push('/categories/all') }}>
            <p className="text-custom-blackColor font-normal text-base">View all</p>
            <img className="w-[24px] h-[24px] ml-3" src="/nextImg.png" />
          </div>

          <div className="grid md:grid-cols-3 grid-cols-2 w-full gap-5">
            {/* {productsList.map((item, i) => (<NewProductsCard item={item} i={i} />))} */}
            {arrivalList.map((item, i) => (<ProductCard item={item} i={i} url={`/product-details/${item?._id}`} />))}
          </div>

          {arrivalList?.length === 0 && <div className="flex justify-center items-center h-[500px]">
            <p className="text-black text-xl font-bold">No product for now!</p>
          </div>}

        </div>
      </section>

      <section className="bg-white w-full md:py-10 py-5 md:px-0 px-5">
        <div className="md:px-48 px-0 curl  mx-auto w-full">
          <Carousel className='z-40'
            responsive={responsive2}
            autoPlay={true}
            infinite={true}
          // arrows={false}
          >
            {dates.map((d, i) => (
              <div className="flex flex-col justify-center items-center">
                {/* <img className="h-[48px] w-[500px] object-contain" src="/image-44.png" /> */}
                <img className="w-[300px]  object-contain mt-5" src={d?.url} />
              </div>
            ))}
          </Carousel>


        </div>
      </section >

    </div >
  );
}
