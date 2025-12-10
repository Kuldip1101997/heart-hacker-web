import React, { useContext, useState } from 'react'
import { useRouter } from "next/router";
import { Api } from '@/services/service';
import { IoEyeOffOutline } from "react-icons/io5";
import { IoEyeOutline } from "react-icons/io5";
import { userContext } from '../_app';
import Head from 'next/head';
import ReachOutToUs from '@/components/ReachOutToUs';

function signIn(props) {
    const router = useRouter();
    const [userDetail, setUserDetail] = useState({
        email: "",
        password: "",
    });
    const [user, setUser] = useContext(userContext);
    const [eyeIcon, setEyeIcon] = useState(false);

    const submit = (e) => {
        e.preventDefault();
        const data = {
            username: userDetail.email.toLowerCase(),
            password: userDetail.password,
        };
        props.loader(true);
        Api("post", "login", data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.status) {
                    router.push("/");
                    localStorage.setItem("userDetail", JSON.stringify(res.data));
                    localStorage.setItem("token", res.data.token);
                    setUser(res.data)
                    setUserDetail({
                        email: "",
                        password: "",
                    });
                    props.toaster({ type: "success", message: 'You are successfully logged in' });

                } else {
                    console.log(res?.data?.message);
                    props.toaster({ type: "error", message: res?.data?.message });
                }
            },
            (err) => {
                props.loader(false);
                console.log(err);
                props.toaster({ type: "error", message: err?.data?.message });
                props.toaster({ type: "error", message: err?.message });
            }
        );
    };

    return (
        <>
            {/* <Head>
                <title>sign in</title>
                <meta
                    name="description"
                    content="sign in"
                />
                <link
                    rel="canonical"
                    href={`${process.env.NEXT_PUBLIC_STRIPE_API_PORT}/auth/signIn`}
                />
            </Head> */}

            <div className="bg-white w-full pt-[40px]">
                <section className="bg-white w-full  relative flex flex-col justify-center items-center md:h-[514px]">
                    <div className="md:px-48 px-0 curl  mx-auto md:w-1/2 w-full md:px-0 px-5 md:pt-10 pt-5">
                        {/* md:pb-10 pb-5 */}
                        <div className="bg-white w-full ">
                            <form className="" onSubmit={submit}>
                                <div className="flex flex-col justify-center">
                                    <p className="md:text-3xl text-2xl text-black font-bold pb-5 text-center">Sign in</p>
                                    <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[5px] border border-custom-darkGray Lato font-normal md:text-lg text-base text-black outline-none mb-5" type="text" placeholder="Email"
                                        required
                                        value={userDetail.email}
                                        onChange={(text) => {
                                            setUserDetail({
                                                ...userDetail,
                                                email: text.target.value,
                                            });
                                        }} />
                                    <div className='relative'>
                                        <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[5px] border border-custom-darkGray Lato font-normal md:text-lg text-base text-black outline-none mb-2" placeholder="*********"
                                            required
                                            type={!eyeIcon ? "password" : "text"}
                                            value={userDetail.password}
                                            onChange={(text) => {
                                                setUserDetail({
                                                    ...userDetail,
                                                    password: text.target.value,
                                                });
                                            }} />
                                        <div className='absolute top-[14px] right-[12px]'>
                                            {!eyeIcon && <IoEyeOffOutline className='w-[20px] h-[20px] text-custom-darkGray' onClick={() => { setEyeIcon(true); }} />}
                                            {eyeIcon && <IoEyeOutline className='w-[20px] h-[20px] text-custom-darkGray' onClick={() => { setEyeIcon(false); }} />}
                                        </div>
                                    </div>
                                    <div className="flex justify-end items-end">
                                        <p className="md:text-lg text-base text-custom-darkGray font-bold Lato cursor-pointer md:mb-10 mb-5"
                                            onClick={() => {
                                                router.push("/auth/forgotPassword");
                                            }}>
                                            Forgot Password?
                                        </p>
                                    </div>
                                    <button className="bg-custom-blackColor md:h-[50px] h-[40px] w-full rounded-[10px] font-bold md:text-xl text-base text-white md:mb-10 mb-5" type="submit">Sign in</button>
                                    <p className="md:text-lg text-base text-custom-darkGray font-normal">
                                        Didn’t have an account  <span className="font-bold text-black cursor-pointer" onClick={() => {
                                            router.push("/auth/signUp");
                                        }}>sign up?</span>
                                    </p>
                                </div>

                            </form>
                        </div>
                    </div>
                </section>

                <section className='md:py-10 py-5 md:px-0 px-5'>
                    <ReachOutToUs />
                </section>
            </div>
        </>
    )
}

export default signIn
