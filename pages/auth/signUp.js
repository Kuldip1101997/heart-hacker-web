import React, { useState } from 'react'
import { useRouter } from "next/router";
import { Api } from '@/services/service';
import { IoEyeOffOutline } from "react-icons/io5";
import { IoEyeOutline } from "react-icons/io5";
import Head from 'next/head';
import ReachOutToUs from '@/components/ReachOutToUs';
// import ReCAPTCHA from "react-google-recaptcha";


function signUp(props) {
    const router = useRouter();
    const [error, setError] = useState('');

    const [userDetail, setUserDetail] = useState({
        name: "",
        email: "",
        // company: "",
        phoneNumber: "",
        password: "",
        // recaptcha: ""
    });
    const [eyeIcon, setEyeIcon] = useState(false);

    // const recaptchaRef = React.createRef();

    const onChange = () => {
        const recaptchaValue = recaptchaRef.current.getValue();
        console.log(recaptchaValue)
        if (recaptchaValue) {
            setUserDetail({ ...userDetail, recaptcha: recaptchaValue })
            setError(''); // Clear the error when captcha is solved

        }
        // this.props.onSubmit(recaptchaValue);
    }
    const submit = (e) => {
        e.preventDefault();
        // if (!userDetail.recaptcha) {
        //     setError('Please complete the reCAPTCHA');
        //     return;
        // }
        props.loader(true);
        const data = {
            email: userDetail.email.toLowerCase(),
            username: userDetail.name,
            // company: '',
            password: userDetail.password,
            number: userDetail.phoneNumber,
            type: "USER",
        };
        Api("post", "signUp", data, router).then(
            (res) => {
                console.log("res================>", res);
                props.loader(false);

                if (res?.success) {
                    router.push("/auth/signIn");
                    setUserDetail({
                        name: "",
                        email: "",
                        // company: "",
                        phoneNumber: "",
                        password: "",
                    });
                    props.toaster({ type: "success", message: 'Register successfully' });
                } else {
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
    };

    return (
        <>
            {/* <Head>
                <title>sign up</title>
                <meta
                    name="description"
                    content="sign up"
                />
                <link
                    rel="canonical"
                    href={`${process.env.NEXT_PUBLIC_STRIPE_API_PORT}/auth/signUp`}
                />
            </Head> */}

            <div className="bg-white w-full pt-[40px]">
                <section className="bg-white w-full relative flex flex-col justify-center items-center md:h-[514px]">
                    <div className="md:px-48 px-0 curl  mx-auto md:w-1/2 w-full md:px-0 px-5 md:pt-10 pt-5">
                        {/* md:pb-10 pb-5 */}
                        <div className="bg-white w-full">
                            <form className="" onSubmit={submit}>
                                <div className="flex flex-col justify-center">
                                    <p className="md:text-3xl text-2xl text-black font-bold pb-5 text-center">Sign up</p>
                                    <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[5px] border border-custom-darkGray font-normal md:text-lg text-base text-black outline-none mb-5" type="text" placeholder="Name"
                                        required
                                        value={userDetail.name}
                                        onChange={(text) => {
                                            setUserDetail({
                                                ...userDetail,
                                                name: text.target.value,
                                            });
                                        }} />


                                    <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[5px] border border-custom-darkGray font-normal md:text-lg text-base text-black outline-none mb-5" type="text" placeholder="Email"
                                        required
                                        value={userDetail.email}
                                        onChange={(text) => {
                                            setUserDetail({
                                                ...userDetail,
                                                email: text.target.value,
                                            });
                                        }} />

                                    {/* <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[5px] border border-custom-darkGray font-normal md:text-lg text-base text-black outline-none mb-5" type="text" placeholder="Company"
                                        required
                                        value={userDetail.company}
                                        onChange={(text) => {
                                            setUserDetail({
                                                ...userDetail,
                                                company: text.target.value,
                                            });
                                        }} /> */}


                                    <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[5px] border border-custom-darkGray font-normal md:text-lg text-base text-black outline-none mb-5" type="number" placeholder="Phone Number"
                                        required
                                        value={userDetail.phoneNumber}
                                        onChange={(text) => {
                                            setUserDetail({
                                                ...userDetail,
                                                phoneNumber: text.target.value,
                                            });
                                        }} />
                                    <div className='relative'>
                                        <input className="bg-white w-full md:h-[50px] h-[40px] px-5 rounded-[5px] border border-custom-darkGray font-normal md:text-lg text-base text-black outline-none" placeholder="*********"
                                            required
                                            type={!eyeIcon ? "password" : "text"}
                                            value={userDetail.password}
                                            onChange={(text) => {
                                                setUserDetail({
                                                    ...userDetail,
                                                    password: text.target.value,
                                                });
                                            }} />
                                        <div className='absolute top-[10px] right-[12px]'>
                                            {!eyeIcon && <IoEyeOffOutline className='w-[20px] h-[20px] text-custom-darkGray' onClick={() => { setEyeIcon(true); }} />}
                                            {eyeIcon && <IoEyeOutline className='w-[20px] h-[20px] text-custom-darkGray' onClick={() => { setEyeIcon(false); }} />}
                                        </div>
                                    </div>

                                    <button className="bg-custom-blackColor md:h-[50px] h-[40px] w-full rounded-[10px] font-bold md:text-xl text-base text-white md:mt-10 mt-5 md:mb-10 mb-5" type="submit">Sign up</button>
                                    <p className="md:text-lg text-base text-custom-darkGray font-normal">
                                        Already have an account <span className="font-bold text-black cursor-pointer" onClick={() => {
                                            router.push("/auth/signIn");
                                        }}>sign in</span>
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

export default signUp
