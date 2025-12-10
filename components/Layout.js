/* eslint-disable react-hooks/exhaustive-deps */
import Footer from "./Footer";
import { useRouter } from "next/router";
import { useEffect, useState, useContext } from "react";
import { cartContext, openCartContext, userContext } from "../pages/_app";
import Navbar from "./navbar";
import { IoAddSharp, IoCloseCircleOutline, IoList, IoRemoveSharp } from "react-icons/io5";
import Image from "next/image";
import Link from "next/link";
// import * as rdd from "react-device-detect";
// import MobileFooter from "./MobileFooter";
import Marquee from "react-fast-marquee";
import { Drawer, Typography, IconButton, Button } from '@mui/material';
import { MdDeleteOutline } from "react-icons/md";
import ProductDetails from "@/pages/product-details/[id]";
import { Api } from "@/services/service";
import { RxCrossCircled } from 'react-icons/rx'
import { produce } from "immer"

const Layout = ({ children, loader, toaster, constant }) => {
  const [user, setUser] = useContext(userContext);
  const router = useRouter();
  console.log(router)
  const [open, setOpen] = useState(false);
  const [organizationOpen, setOrganizationOpen] = useState(false);
  const [orgList, setOrgList] = useState([]);
  const [toggleDrawer, setToggleDrawer] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [userName, setUserName] = useState("ADMIN");
  const [showCart, setShowCart] = useState(false);
  const [CartTotal, setCartTotal] = useState(0);
  const [CartItem, setCartItem] = useState(0);
  const [openCart, setOpenCart] = useContext(openCartContext);
  const [cartData, setCartData] = useContext(cartContext);
  console.log(cartData)
  const [showcart, setShowcart] = useState(false);
  const [shippingAddressData, setShippingAddressData] = useState({
    firstName: "",
    address: "",
    pinCode: "",
    phoneNumber: "",
    city: "",
    country: "",
  });

  const menuItems = [
    // {
    //   href: "/myProfile/dashboard",
    //   title: "Dashboard"
    // },
    {
      href: "/myProfile/profile",
      title: "Profile"
    },
    {
      href: "/myProfile/history",
      title: "My Booking"
    },
    // {
    //   href: "/myProfile/my-booking",
    //   title: "All Booking"
    // },
    // {
    //   href: "/myProfile/notifications",
    //   title: "Notifications"
    // },
    {
      href: "/myProfile/changePassword",
      title: "Change Password"
    },
    {
      href: "/",
      title: "Signout"
    },
  ];

  const goToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // useEffect(() => {
  //   setMobile(rdd.isMobile);
  //   if (rdd.isBrowser) {
  //     setToggleDrawer(true);
  //   }
  // }, [mobile]);

  useEffect(() => {
    const sumWithInitial = cartData?.reduce(
      (accumulator, currentValue) => accumulator + Number(currentValue?.total || 0),
      0,
    );
    const sumWithInitial1 = cartData?.reduce(
      (accumulator, currentValue) => accumulator + Number(currentValue?.qty || 0),
      0,
    );
    setCartItem(sumWithInitial1)
    setCartTotal(sumWithInitial)
  }, [cartData, openCart])

  useEffect(() => {

    router.events.on("routeChangeComplete", () => {
      loader(false);
    });
    router.events.on("routeChangeStart", () => {
      loader(true);
    });
    loader(false);
  }, []);
  //console.log(router.pathname === '/demo')

  useEffect(() => {
    if (openCart && user?._id) {
      profile()
    }
  }, [openCart]);

  const handleClose = () => {
    setOpen(false);
    setOrganizationOpen(false);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const openDrawer = async (item) => {
    setShowCart(true)
  };

  const closeDrawer = async () => {
    setOpenCart(false);
  }

  const cartClose = (item, i) => {
    const nextState = produce(cartData, draftState => {
      if (i !== -1) {
        draftState.splice(i, 1);
      }
    })
    setCartData(nextState)
    localStorage.setItem("addCartDetail", JSON.stringify(nextState));
  }

  const profile = () => {
    loader(true);
    Api("get", "getProfile", "", router).then(
      (res) => {
        console.log("res================>", res);
        loader(false);

        if (res?.status) {
          if (res.data?.shipping_address) {
            setShippingAddressData(res.data?.shipping_address);
          }

        } else {
          console.log(res?.data?.message);
          toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        loader(false);
        console.log(err);
        toaster({ type: "error", message: err?.data?.message });
        toaster({ type: "error", message: err?.message });
      }
    );
  };

  const createProductRquest = (e) => {
    e.preventDefault();
    // if (cartData?.length === 0) {
    //   toaster({ type: "warning", message: 'Your cart is empty' });
    //   return
    // }
    let data = []

    cartData.forEach(element => {
      data.push({
        product: element?._id,
        image: element.selectedColor?.image,
        color: element.selectedColor?.color,
        total: element.total,
        price: element.price,
        qty: element.qty,
        seller_id: element.userid,
      })
    });
    let newData = {
      productDetail: data,
      total: CartTotal.toFixed(2),
      shipping_address: shippingAddressData
    }

    console.log(data)
    console.log(newData)
    loader(true);
    Api("post", 'createProductRquest', newData, router).then(
      (res) => {
        loader(false);
        console.log("res================>", res);
        if (res.status) {
          setCartData([]);
          setCartTotal(0);
          setShowcart(false)
          localStorage.removeItem("addCartDetail");
          toaster({ type: "success", message: res.data?.message });
          router.push('/orders')
        }
        else {
          toaster({ type: "error", message: res?.data?.message });
        }

      },
      (err) => {
        loader(false);
        console.log(err);
        toaster({ type: "error", message: err?.message });
      }
    );
  }



  return (
    <>
      {!mobile && router.route.includes('myProfile') && <div className="md:min-h-screen flex sm:flex-1 flex-col">
        {router.route !== "/" && router.route !== "/signup" && (
          <header className={`bg-black fixed top-0 w-full h-16 flex  font-semibold uppercase shadow-lg z-30 ${toggleDrawer ? "ml-60" : "ml-0"}`}>
            <div className="flex justify-center items-center  ">
              {mobile && (
                <IoList
                  className="text-custom-blue h-8 w-8 mx-5"
                  onClick={() => {
                    setToggleDrawer(!toggleDrawer);
                  }}
                />
              )}
              <div className={`flex-1  justify-center items-center ${toggleDrawer ? "hidden md:flex" : "flex"}`}>
                <div className="h-8 w-8 relative ml-0 md:ml-10  ">
                  <Image
                    src={user?.profile || "/images.png"}
                    alt="icon"
                    layout="fill" // required
                    objectFit="cover"
                    className="rounded-full"
                  ></Image>
                </div>
                <h2 className="text-xs text-white font-bold ml-2 uppercase ">
                  {userName}
                </h2>
              </div>

              <div
                className={`flex-1  fixed right-5 justify-end ${toggleDrawer ? "hidden md:flex" : "flex"}`}>
                <div
                  className="flex-1 flex justify-center item-center cursor-pointer"
                  onClick={handleClickOpen}>
                </div>
              </div>
            </div>
          </header>
        )}

        <aside className={`bg-black w-60  fixed  min-h-screen z-40 border-r-2 border-custom-lightBlu`}>
          {/* border-r-2 border-custom-lightBlue */}
          <div className=" w-60 h-60 p-4   flex justify-center items-center  border-b-2 border-custom-lightBlue">
            {/* border-4 border-b-2 border-custom-lightBlue */}
            <img onClick={() => router.push("/")} src="/logo.png" className="rounded-md overflow-hidden" />
          </div>

          <nav>
            <ul>
              {menuItems.map((item) => (
                <div key={item.title}>
                  <li
                    className="py-2  flex  px-5 align-middle "
                    // border-b-2 border-custom-lightBlue
                    onClick={() => {
                      // router.push(item.href);
                      // if (mobile) {
                      //   setToggleDrawer(!toggleDrawer);
                      // }
                    }}
                  >
                    {item?.title === "Signout" ? (
                      <div
                        onClick={() => {
                          setUser({});
                          localStorage.removeItem(
                            "userDetail"
                          );
                          localStorage.removeItem("token");
                          router.push('/')
                        }}
                        className="block font-nunito font-semibold hover:font-bold md:text-md cursor-pointer  text-lg py-1  pl-0  text-white  hover:hover:text-custom-yellow text-left  hover:border-b-2 hover:border-custom-yellow "
                      >
                        {item.title}
                      </div>
                    ) : (
                      <Link href={item.href}>
                        <p className={`${router.route === item.href ? 'text-custom-yellow border-b-2 border-custom-yellow' : 'text-white'} font-nunito font-semibold hover:font-bold md:text-md cursor-pointer  text-lg py-1  pl-0    hover:hover:text-custom-yellow text-left`}
                        >
                          {item.title}

                        </p>
                      </Link>
                    )}
                  </li>
                </div>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="flex flex-col md:flex-row z-0 bg-white h-screen">
          <main
            className={
              router.route !== "/" &&
                router.route !== "/signup" &&
                toggleDrawer &&
                user?.id !== "6450e9bef4d2cc08c2ec0431"
                ? " md:pl-60 md:w-full  md:pt-16"
                : "flex-1"
            }
          >
            {children}
          </main>
        </div>
      </div>}
      {/* || !router.route.includes('myProfile')  */}
      {(mobile || !router.route.includes('myProfile')) && <div>
        <div className=" flex-1 flex-col bg-white relative">
          <div className="!z-50 fixed w-full top-0">
            <div className="bg-black h-[40px] w-full flex justify-center items-center">
              <Marquee className='md:h-[100px]' play='true' speed='50' loop={0}>
                <p className="text-xs font-normal text-white text-center">&nbsp; &nbsp; &nbsp;&nbsp;&nbsp;•&nbsp; &nbsp; &nbsp;&nbsp;&nbsp; UP TO 50% OFF Hacker DAYS &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;•&nbsp; &nbsp; &nbsp;&nbsp;&nbsp; UP TO 50% OFF Hacker DAYS &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;•&nbsp; &nbsp; &nbsp;&nbsp;&nbsp; UP TO 50% OFF Hacker DAYS &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;•&nbsp; &nbsp; &nbsp;&nbsp;&nbsp; UP TO 50% OFF Hacker DAYS &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;•&nbsp; &nbsp; &nbsp;&nbsp;&nbsp; UP TO 50% OFF Hacker DAYS &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;•&nbsp; &nbsp; &nbsp;&nbsp;&nbsp; UP TO 50% OFF Hacker DAYS &nbsp; &nbsp; &nbsp;&nbsp;&nbsp;•&nbsp; &nbsp; &nbsp;&nbsp;&nbsp; UP TO 50% OFF Hacker DAYS</p>
              </Marquee>
            </div>
            <div>
              {
                !router.pathname.includes('/booking/service-detail') &&
                <Navbar
                  user={user}
                  setUser={setUser}
                  loader={loader}
                  toaster={toaster}
                />
              }
            </div>
          </div>
          <div className="z-0 md:pt-24 pt-16 max-w-screen overflow-x-hidden " onScroll={(event) => {
            console.log(event)
          }}>
            {/* md:min-h-screen  */}
            <main className={"flex-1"}>{children}</main>
          </div>
        </div>
        {
          !router.pathname.includes('/booking/service-detail') &&
          <Footer loader={loader} toaster={toaster} />
        }
        {!mobile &&
          <div className="md:hidden flex-1 flex-col relative bg-white ">
            <div className="!z-50 fixed w-full bottom-0">
              {/* <MobileFooter /> */}
            </div>
          </div>}
      </div>}

      <Drawer className='' open={openCart} onClose={closeDrawer} anchor={'right'}>
        <div className='w-[310px] relative'>
          <div className='w-full p-5'>
            <div className='!z-50 top-0 w-full border-b border-[#00000050]'>
              <div className='flex justify-between items-center pb-5 w-full'>
                <p className='text-black text-base font-normal'>Cart • {CartItem}</p>
                <IoCloseCircleOutline className='text-black w-5 h-5' onClick={closeDrawer} />
              </div>
            </div>

            {cartData.map((item, i) => (
              <div className="w-full" key={i}>
                <div className='grid grid-cols-4 w-full gap-2 py-5'>

                  <div className='flex justify-center items-center'>
                    <img className='w-[50px] h-[50px] object-contain' src={item?.selectedColor?.image[0]} />
                  </div>
                  <div className='col-span-2 w-full'>
                    <p className='text-black text-xs font-normal'>{item?.name}</p>
                    <div className="flex justify-start items-center gap-1">
                      <p className='text-[#1A1A1A70] text-xs font-normal mr-2'>Colour:</p>
                      <p className='md:w-[10px] w-[10px] md:h-[10px] h-[10px] rounded-full flex justify-center items-center border border-black' style={{ background: item?.selectedColor?.color }}></p>
                    </div>
                    <div className='flex justify-start items-center border border-black rounded-[20px] h-[25px] w-[100px] mt-5'>
                      <IoRemoveSharp onClick={() => {
                        if (item.qty > 1) {

                          const nextState = produce(cartData, draft => {
                            draft[i].qty = draft[i].qty - 1
                            draft[i].total = (draft[i]?.price * draft[i].qty).toFixed(2)
                          })
                          setCartData(nextState)
                          localStorage.setItem("addCartDetail", JSON.stringify(nextState));
                        }

                      }} className='h-[24px] w-[24px] text-black md:mr-2 mx-2 ' />
                      <p className='text-black text-base font-normal outline-none text-center w-[30px] bg-transparent border-r border-r-black  border-l border-l-black'>{item?.qty}</p>
                      <IoAddSharp className='h-[24px] w-[24px] text-black md:mx-2' onClick={() => {

                        const nextState = produce(cartData, draft => {
                          draft[i].qty = draft[i].qty + 1
                          draft[i].total = (draft[i]?.price * draft[i].qty).toFixed(2)
                        })
                        setCartData(nextState)
                        localStorage.setItem("addCartDetail", JSON.stringify(nextState));
                      }} />
                    </div>
                  </div>
                  <div className='flex flex-col justify-start items-end'>
                    <MdDeleteOutline className='text-black w-5 h-5' onClick={() => { cartClose(item, i) }} />
                    <p className='text-black text-xs font-normal pt-5'>₹{item?.total || item?.price}</p>
                  </div>
                </div>
              </div>
            ))}


            <div className='mt-5 !z-50 fixed bottom-0  flex flex-col justify-start'>
              <div className='flex justify-between items-center pb-5'>
                <p className='text-black text-xl font-normal'>Subtotal</p>
                <p className='text-black text-xl font-normal'>₹{CartTotal.toFixed(2)}</p>
              </div>
              <button onClick={() => {
                if (cartData?.length === 0) {
                  toaster({ type: "warning", message: 'Your cart is empty' });
                  return
                } else {
                  setShowcart(true)
                  setOpenCart(false);
                }

              }} className='bg-custom-blackColor !w-[270px] h-[50px] rounded-[60px] text-white text-lg font-bold flex justify-center items-center mb-5' >Checkout • ₹{CartTotal.toFixed(2)}</button>

            </div>

          </div>

        </div>
      </Drawer>

      {showcart && <div className="fixed top-0 left-0 w-screen h-screen bg-black/30 flex justify-center items-center z-50">
        <div className="relative w-[300px] md:w-[360px] h-auto  bg-white rounded-[15px] m-auto">
          <div className="absolute top-2 right-2 p-1 rounded-full  text-black w-8 h-8 cursor-pointer"
            onClick={() => { setShowcart(false) }}
          >
            <RxCrossCircled className="h-full w-full font-semibold " />
          </div>

          <form className='px-5 py-5' onSubmit={createProductRquest}>

            <p className='text-black font-bold text-2xl mb-5'>Shipping Address</p>

            <div className='w-full'>
              <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="text" placeholder="First Name"
                required
                value={shippingAddressData?.firstName}
                onChange={(text) => {
                  setShippingAddressData({
                    ...shippingAddressData,
                    firstName: text.target.value,
                  });
                }}
              />
            </div>

            <div className='w-full'>
              <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="text" placeholder="Address"
                required
                value={shippingAddressData?.address}
                onChange={(text) => {
                  setShippingAddressData({
                    ...shippingAddressData,
                    address: text.target.value,
                  });
                }}
              />
            </div>

            <div className='w-full'>
              <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="number" placeholder="Pin Code"
                required
                value={shippingAddressData?.pinCode}
                onChange={(text) => {
                  setShippingAddressData({
                    ...shippingAddressData,
                    pinCode: text.target.value,
                  });
                }}
              />
            </div>

            <div className='w-full'>
              <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="number" placeholder="Phone number"
                required
                value={shippingAddressData?.phoneNumber}
                onChange={(text) => {
                  setShippingAddressData({
                    ...shippingAddressData,
                    phoneNumber: text.target.value,
                  });
                }}
              />
            </div>

            <div className='w-full'>
              <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="text" placeholder="City"
                required
                value={shippingAddressData?.city}
                onChange={(text) => {
                  setShippingAddressData({
                    ...shippingAddressData,
                    city: text.target.value,
                  });
                }}
              />
            </div>

            <div className='w-full'>
              <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[10px] border border-custom-newGray font-normal  text-base text-black outline-none mb-5" type="text" placeholder="Country"
                required
                value={shippingAddressData?.country}
                onChange={(text) => {
                  setShippingAddressData({
                    ...shippingAddressData,
                    country: text.target.value,
                  });
                }}
              />
            </div>

            <div className='flex md:justify-start justify-center'>
              <button className='bg-custom-gray w-full md:h-[50px] h-[40px] rounded-[5px] text-white font-normal text-base' type="submit">Place Order</button>
            </div>

          </form>
        </div>
      </div>}

    </>
  );
};

export default Layout;
