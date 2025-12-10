import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { TiArrowSortedUp } from "react-icons/ti";
import { useContext } from "react";
import { openCartContext, userContext } from "@/pages/_app";
import Swal from "sweetalert2";
// import * as rdd from "react-device-detect";
import { LuLogIn } from "react-icons/lu";
import { Api } from "@/services/service";
import { FaSortUp } from "react-icons/fa";
import { FaSortDown } from "react-icons/fa";
import { MdNavigateNext } from "react-icons/md";
import { FaAngleDown } from "react-icons/fa6";
import { Drawer, Typography, IconButton, Button } from '@mui/material';
import ProductCard from "./ProductCard";

const Navbar = (props) => {
  console.log(props)
  const [navbar, setNavbar] = useState(false);
  const [showHover, setShowHover] = useState(true);
  const [showSub, setShowSub] = useState("");
  const router = useRouter();
  const [user, setUser] = useContext(userContext);
  console.log(user)
  const [services, setServices] = useState([]);
  const [openCart, setOpenCart] = useContext(openCartContext);
  const [list, setList] = useState([
    { href: "/profile", title: "Profile" },
    { href: "/history", title: "History" },
  ]);
  const [currentCity, setCurrentCity] = useState('');
  // const [commonCity, setCommonCity] = useContext(cityContext)
  // const [initial, setInitial] = useContext(Context)
  // const [mobile, setMobile] = useState(false);

  // useEffect(() => {
  //   setMobile(rdd.isMobile);
  //   if (rdd.isBrowser) {
  //     setToggleDrawer(true);
  //   }
  // }, [mobile]);

  const [showCategory, setShowCategory] = useState(false);
  const inputRef1 = useRef(null);
  const inputRef2 = useRef(null);
  const [serchData, setSearchData] = useState('')
  const [productsList, setProductsList] = useState([]);

  const closeDrawer = async () => {
    inputRef1.current.blur();
    setTimeout(() => {
      setShowCategory(false);
    }, 500);
  }

  const getproductByCategory = async (text) => {
    let parmas = {}
    let url = `productsearch?key=${text}`

    Api("get", url, "", router, parmas).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        setProductsList(res.data)
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  useEffect(() => {
    getCategory()
  }, [])

  const getCategory = async () => {
    props.loader(true);
    Api("get", "getCategory", "", router).then(
      (res) => {
        props.loader(false);
        console.log("res================>", res);
        const d = []
        res.data.forEach(element => {
          d.push({
            href: `/categories/${element._id}`, title: element?.name
          })
        });
        // d.push(
        //   {
        //     href: "/store-locator",
        //     title: "Store Locator",
        //     sub: false,
        //   },
        //   {
        //     href: "/about-us",
        //     title: "About Us",
        //     sub: false,
        //   }
        // )
        setServices(d);
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  const menuItems = [
    // {
    //   href: `/`,
    //   title: "Luggage",
    //   sub: false,
    // },
    {
      href: "/",
      title: "Luggage",
      sub: true,
      list: services,
    },
    {
      href: "/",
      title: "Backpacks",
      sub: true,
      list: services,
    },
    {
      href: "/",
      title: "Kids",
      sub: true,
      list: services,
    },
    {
      href: "/totes-handbags",
      title: "Totes & Handbags",
      sub: false,
    },
    // {
    //   title: "Services",
    //   sub: true,
    //   list: services,
    // },
    {
      href: "/",
      title: "Briefcases & Duffles",
      sub: false,
    },
    // {
    //   href: "/store-locator",
    //   title: "Store Locator",
    //   sub: false,
    // },
    {
      href: "/about-us",
      title: "About Us",
      sub: false,
    }
    // {
    //   title: "Account",
    //   sub: true,
    //   list: [
    //     { href: "/myProfile/profile", title: "Profile" },
    //     { href: "/myProfile/history", title: "My Booking" },
    //     { href: "/myProfile/changePassword", title: "Change Password" },
    //     { href: "/", title: "Signout" },
    //   ],
    // },
  ];
  useEffect(() => { }, [user])
  console.log(props?.user);
  return (
    <nav className="flex justify-center  md:h-24 min-h-max h-auto drop-shadow-md bg-custom-blue w-full z-50 md:p-0 p-3">
      <div className="flex  md:px-48 px-0 curl   mx-auto w-full justify-between items-center ">
        <div className="w-full flex md:flex-nowrap  flex-wrap items-center justify-between mx-auto ">

          <div className="flex justify-center items-center lg:order-2 order-1 ">
            <div className={`flex justify-center items-center `}>
              <Link href={"/"}>
                <img
                  className="md:h-[80px] h-[40px] object-contain"
                  src="/logo.png"
                  alt=""
                />
              </Link>
            </div>
          </div>

          <div className="lg:hidden flex order-2">
            <button
              onClick={() => setNavbar(!navbar)}
              data-collapse-toggle="navbar-sticky"
              type="button"
              className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg lg:hidden  focus:outline-none focus:ring-2"
              aria-controls="navbar-sticky"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="w-6 h-6 bg-black"
                aria-hidden="true"
                fill="white"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div>

          <div className="flex justify-between md:w-auto  w-full  lg:order-2 order-3 ">
            <div
              className={`flex-1 justify-self-center w-full justify-between  lg:block pb-0 lg:mt-0 ${navbar ? "block" : "hidden"
                }`}
            >

              <ul className="flex w-full lg:items-center flex-col items-start p-2 mt-1  rounded-lg bg-custom-blue lg:flex-row lg:space-x-12 lg:mt-0 lg:text-sm lg:font-medium lg:border-0  lg:pl-0 pl-3">
                {services.map((menu, i) => (
                  <li key={i}>
                    {menu?.sub ? (
                      <div className="group relative">
                        <div
                          className="flex font-bold py-1  pl-0 text-white text-base  md:text-center   relative group items-center Lapidary"
                          onClick={() => {
                            if (showSub === menu?.title) {
                              setShowSub("");
                            } else {
                              setShowSub(menu.title);
                            }
                          }}
                          aria-current="page"
                        >
                          {menu.title === "Account" ? (
                            <>
                              {props?.user?.token !== undefined && (
                                <div className="flex justify-center items-center h-10 w-10 bg-black rounded-full mr-5 ">
                                  <p className="text-white">
                                    {props?.user?.username
                                      ?.charAt(0)
                                      .toUpperCase()}
                                  </p>
                                </div>
                              )}
                            </>
                          ) : (
                            menu.title
                          )}
                          {<FaAngleDown className="text-white ml-2 " />}
                        </div>
                        {menu?.sub && showHover && (
                          <div>
                            <div
                              className={`lg:absolute top-5 left-0 lg:min-w-[300px] group-hover:text-black   hidden group-hover:lg:block hover:lg:block z-50 ${showSub === menu?.title
                                ? "group-hover:block hover:block"
                                : "group-hover:hidden hover:hidden"
                                }`}
                            >
                              <div className="bg-black py-0 lg:shadow-inner z-10 rounded-md lg:mt-8">
                                {menu.title === 'Account' && <ul>
                                  {menu?.list?.map((item) => (
                                    <li key={item?.title}>
                                      {item?.title === "Signout" ? (
                                        <div
                                          onClick={() => {
                                            Swal.fire({
                                              title: "Are you sure?",
                                              text: "Do you want to signout?",
                                              icon: "warning",
                                              showCancelButton: true,
                                              cancelButtonColor: "#d33",
                                              confirmButtonText: "Yes",
                                              cancelButtonText: "No",
                                            }).then(function (result) {
                                              if (result.isConfirmed) {
                                                setNavbar(!navbar);
                                                props.setUser({});
                                                setShowHover(false);
                                                setTimeout(() => {
                                                  setShowHover(true);
                                                }, 1000);
                                                localStorage.removeItem(
                                                  "userDetail"
                                                );
                                                localStorage.removeItem("token");
                                                router.push('/')
                                              }
                                            })
                                          }}
                                          className="block font-nunito font-semibold hover:font-bold md:text-md cursor-pointer  text-lg py-1  pl-0  text-black   text-left "
                                        >
                                          {item.title}
                                        </div>
                                      ) : (
                                        <Link
                                          href={item?.href}
                                          onClick={() => {
                                            setNavbar(!navbar);
                                            setShowHover(false);
                                            setTimeout(() => {
                                              setShowHover(true);
                                            }, 1000);
                                          }}
                                          className="block font-nunito font-semibold hover:font-bold md:text-md  text-lg py-1  pl-0  text-black   text-left"
                                          aria-current="page"
                                        >
                                          {item.title}
                                        </Link>
                                      )}
                                    </li>
                                  ))}
                                </ul>}
                                {menu.title === 'Categories' && <ul>
                                  {menu?.list?.map((item) => (
                                    <li key={item?.title} className="border-b-2 border-white px-5">
                                      <Link
                                        href={item?.href}
                                        onClick={() => {
                                          setNavbar(!navbar);
                                          setShowHover(false);
                                          setTimeout(() => {
                                            setShowHover(true);
                                          }, 1000);
                                        }}
                                        className="block font-nunito font-semibold hover:font-bold md:text-md  text-base md:py-3 py-1  pl-0  text-white   text-left"
                                        aria-current="page"
                                      >
                                        {item.title}

                                      </Link>

                                    </li>
                                  ))}
                                </ul>}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        href={menu.href}
                        onClick={() => setNavbar(!navbar)}
                        className="block text-md font-nunito font-bold text-base py-1  pl-0  text-white   md:text-center Lapidary"
                        aria-current="page"
                      >
                        {menu.title}
                      </Link>
                    )}
                  </li>
                ))}


                {/* {list.map((menu, i) => (
                  <li key={i} className="md:hidden block">
                    {menu?.sub ? (
                      <div className="group relative">
                        <div
                          className="flex md:text-md  font-nunito font-semibold hover:font-bold  xl:text-lg py-1  pl-0 text-white  hover:text-[#92C0E9] md:text-center   relative group items-center"
                          onClick={() => {
                            if (showSub === menu?.title) {
                              setShowSub("");
                            } else {
                              setShowSub(menu.title);
                            }
                          }}
                          aria-current="page"
                        >

                          {menu.title}


                        </div>

                      </div>
                    ) : (
                      <Link
                        href={menu.href}
                        onClick={() => setNavbar(!navbar)}
                        className="block text-md font-nunito font-semibold hover:font-bold xl:text-lg py-1  pl-0  text-black   md:text-center   inter"
                        aria-current="page"
                      >
                        {menu.title}
                      </Link>
                    )}
                  </li>

                ))}
                <li className="feature1  md:hidden block">
                  <div
                    onClick={() => {
                      Swal.fire({
                        title: "Are you sure?",
                        text: "Do you want to signout?",
                        icon: "warning",
                        showCancelButton: true,
                        cancelButtonColor: "#d33",
                        confirmButtonText: "Yes",
                        cancelButtonText: "No",
                      }).then(function (result) {
                        if (result.isConfirmed) {
                          setNavbar(!navbar);
                          setUser({})
                          setShowHover(false);
                          localStorage.removeItem(
                            "userDetail"
                          );
                          localStorage.removeItem("token");
                          router.push('/auth/signIn')
                        }
                      })
                    }}

                    className="block px-5  py-1 pl-0  text-black text-left font-semibold text-base"
                    aria-current="page"
                  >
                    {("Sign Out")}
                  </div>
                </li> */}



                <div className="flex flex-col md:justify-center justify-start md:items-center items-start md:hidden">
                  <div className="flex flex-col md:justify-center justify-start md:items-center items-start md:gap-5">
                    <Link
                      href={'/about-us'}
                      onClick={() => setNavbar(!navbar)}
                      className="block text-md font-nunito font-bold text-base py-1  pl-0  text-white   md:text-center Lapidary"
                      aria-current="page"
                    >
                      About Us
                    </Link>
                    {/* <Link
                      href={'/store-locator'}
                      onClick={() => setNavbar(!navbar)}
                      className="block text-md font-nunito font-bold text-base py-1  pl-0  text-white   md:text-center Lapidary"
                      aria-current="page"
                    >
                      Store Locator
                    </Link> */}
                    <Link
                      href={'/orders'}
                      onClick={() => setNavbar(!navbar)}
                      className="block text-md font-nunito font-bold text-base py-1  pl-0  text-white   md:text-center Lapidary"
                      aria-current="page"
                    >
                      My orders
                    </Link>
                    <div className="flex justify-start items-center"
                      onClick={() => {
                        setShowCategory(true)
                        setTimeout(() => {
                          inputRef2.current.focus();
                        }, 200);
                        setNavbar(!navbar)
                      }}>
                      {/* <img className="w-[22px] h-[22px]" src="/searchIcon.png" /> */}
                      <p className="text-white font-bold text-base py-1 Lapidary">Search for products...</p>
                      {/* <p type="text" ref={inputRef1}
                        className="flex justify-start items-center"
                      > {serchData || 'Search for products...'}</p> */}
                    </div>

                    <div
                      onClick={() => { setOpenCart(true); setNavbar(!navbar) }}
                      className="block text-md font-nunito font-bold text-base py-1  pl-0  text-white   md:text-center Lapidary"
                      aria-current="page"
                    >
                      Cart
                    </div>
                    {!user?.token && <Link
                      href={'/auth/signIn'}
                      onClick={() => setNavbar(!navbar)}
                      className="block text-md font-nunito font-bold text-base py-1  pl-0  text-white   md:text-center Lapidary"
                      aria-current="page"
                    >
                      Sign in
                    </Link>}
                    {user?.token && <p
                      onClick={() => {
                        Swal.fire({
                          title: "Are you sure?",
                          text: "Do you want to signout?",
                          icon: "warning",
                          showCancelButton: true,
                          cancelButtonColor: "#d33",
                          confirmButtonText: "Yes",
                          cancelButtonText: "No",
                        }).then(function (result) {
                          if (result.isConfirmed) {
                            setUser({})
                            setShowHover(false);
                            localStorage.removeItem(
                              "userDetail"
                            );
                            localStorage.removeItem("token");
                            router.push('/auth/signIn');
                            setNavbar(!navbar);
                          }
                        })
                      }}
                      className="block text-md font-nunito font-bold text-base py-1  pl-0  text-white   md:text-center Lapidary"
                      aria-current="page"
                    >
                      Sign out
                    </p>}
                  </div>
                  <div className="md:flex justify-center items-center mt-2 hidden">
                    {/* <div className="flex justify-start items-center"
                      onClick={() => {
                        setShowCategory(true)
                        setTimeout(() => {
                          inputRef2.current.focus();
                        }, 200);
                        setNavbar(!navbar)
                      }}>
                      <img className="w-[22px] h-[22px]" src="/searchIcon.png" />
                      <p type="text" ref={inputRef1}
                        className="flex justify-start items-center"
                      > {serchData}</p>
                    </div> */}
                    <img className="w-[22px] h-[22px]" src="/searchIcon.png" />
                    <img className="w-[22px] h-[22px] mx-5" src="/userIcon.png" onClick={() => { router.push('/auth/signIn'); setNavbar(!navbar) }} />
                    <img className="w-[22px] h-[22px]" src="/cartIcon.png" onClick={() => { setOpenCart(true); setNavbar(!navbar) }} />
                  </div>

                </div>
              </ul>
            </div>
          </div>


          <div className=" flex-col justify-center items-center order-3 md:flex hidden">
            <div className="flex justify-center items-center gap-5">
              <Link
                href={'/about-us'}
                onClick={() => setNavbar(!navbar)}
                className="block text-md font-nunito font-bold text-base py-1  pl-0  text-white   md:text-center Lapidary"
                aria-current="page"
              >
                About Us
              </Link>
              {/* <Link
                href={'/store-locator'}
                onClick={() => setNavbar(!navbar)}
                className="block text-md font-nunito font-bold text-base py-1  pl-0  text-white   md:text-center Lapidary"
                aria-current="page"
              >
                Store Locator
              </Link> */}
            </div>
            {/* <div className="flex justify-center items-center mt-2">
              <img className="w-[22px] h-[22px]" src="/searchIcon.png" />
              <img className="w-[22px] h-[22px] mx-5" src="/userIcon.png" onClick={() => { router.push('/auth/signIn') }} />
              <img className="w-[22px] h-[22px]" src="/cartIcon.png" onClick={() => { setOpenCart(true) }} />
            </div> */}

            <div className="justify-center items-center md:flex hidden">
              <div className="flex justify-start items-center"
                onClick={() => {
                  setShowCategory(true)
                  setTimeout(() => {
                    inputRef2.current.focus();
                  }, 200);
                }}>
                <img className="w-[25px] h-[25px] cursor-pointer" src="/searchIcon.png" />
                <p type="text" ref={inputRef1}
                  className="flex justify-start items-center"
                > {serchData}</p>
              </div>

              {user?.token && <div className="bg-custom-newYellow text-black  h-[25px] w-[25px] rounded-full  items-center justify-center md:justify-self-end cursor-pointer md:flex hidden relative group mx-5"
                onClick={() => { setShowHover(true) }}
              >
                <p className="font-bold text-white text-base	text-center capitalize">
                  {user?.username
                    ?.charAt(0)
                    .toUpperCase()}
                </p>
                {showHover && (

                  <div
                    className={` lg:absolute top-4 right-0 lg:min-w-[250px] group-hover:text-black   hidden group-hover:lg:block hover:lg:block md:z-40`}
                  >
                    <div className="bg-custom-newYellow lg:shadow-inner z-10 rounded-md lg:mt-8 shadow-inner">
                      <TiArrowSortedUp
                        className={`group-hover:lg:block lg:hidden h-5 w-5 text-custom-newYellow  absolute top-5 right-0`}
                      />
                      <ul>
                        <li className="px-5 py-2 shadow-inner feature1 border-b-2 border-white">
                          <Link
                            href={"/orders"}
                            onClick={() => {
                              setShowHover(false);
                            }}
                            className="block px-5  py-1  pl-0  text-white text-left font-semibold text-base"
                            aria-current="page"
                          >
                            {("My orders")}
                          </Link>
                        </li>

                        <li className="px-5 shadow-inner feature1  py-2">
                          <div
                            onClick={() => {
                              Swal.fire({
                                title: "Are you sure?",
                                text: "Do you want to signout?",
                                icon: "warning",
                                showCancelButton: true,
                                cancelButtonColor: "#d33",
                                confirmButtonText: "Yes",
                                cancelButtonText: "No",
                              }).then(function (result) {
                                if (result.isConfirmed) {
                                  setUser({})
                                  setShowHover(false);
                                  localStorage.removeItem(
                                    "userDetail"
                                  );
                                  localStorage.removeItem("token");
                                  router.push('/auth/signIn')
                                }
                              })
                            }}

                            className="block px-5 py-1  pl-0 text-white text-left font-semibold text-base"
                            aria-current="page"
                          >
                            {("Sign out")}
                          </div>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

              </div>
              }
              {!user?.token &&
                // <div className="bg-black text-white  h-[40px] w-[40px] rounded-full md:flex justify-center items-center hidden ml-5" onClick={() => { router.push("/auth/signIn") }}>
                //   <LuLogIn className="text-white text-xl" />
                // </div>
                <img className="w-[25px] h-[25px] mx-5 cursor-pointer" src="/userIcon.png" onClick={() => { router.push('/auth/signIn') }} />
              }
              <img className="w-[25px] h-[25px] cursor-pointer" src="/cartIcon.png" onClick={() => { setOpenCart(true) }} />
            </div>

            <Drawer open={showCategory} anchor="right" onClose={closeDrawer} >
              <div className=' md:px-48 px-0 curl   mx-auto md:w-[600px] w-full relative'>
                <div className="flex items-center justify-between border-b border-custom-newLightGray p-5 gap-5">
                  {/* <p className='text-black text-2xl font-normal AbrilFatface'>Filters</p> */}
                  <input type="text"
                    ref={inputRef2}
                    value={serchData}
                    onChange={(text) => {
                      setSearchData(text.target.value);
                      if (text.target.value) {
                        getproductByCategory(text.target.value)
                      } else {
                        setProductsList([])
                      }
                    }}
                    placeholder="Search for products..."
                    className="bg-custom-lightGray px-5 h-10 w-full rounded-[62px] outline-none  text-black" />
                  <IconButton variant="text" color="blue-gray" onClick={() => { setShowCategory(false); setSearchData('') }}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="h-5 w-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </IconButton>

                </div>
                <div>
                  <section className="w-full ">
                    <div className="md:px-48 px-0 curl  mx-auto w-full md:px-0 px-5 md:py-5 py-5">
                      <p className="md:text-[48px] text-2xl text-black font-normal text-center">Products</p>
                      <div className="md:py-10 py-5 grid md:grid-cols-2 grid-cols-1 gap-5 w-full">
                        {productsList.map((item, i) => (
                          <div onClick={() => { setShowCategory(false); setSearchData('') }}>
                            <ProductCard item={item} i={i} url={`/product-details/${item?._id}`
                            } />
                          </div>
                        ))}
                      </div>

                    </div>
                  </section>
                </div>


              </div>

            </Drawer>

          </div>

        </div>

      </div>
    </nav >
  );
};

export default Navbar;
