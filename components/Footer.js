import React, { useState } from "react";
import { useRouter } from "next/router";
import { Api } from "@/services/service";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import moment from 'moment';
import { FaTiktok } from "react-icons/fa";
import { MdNavigateNext } from "react-icons/md";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Link from 'next/link';


function Footer(props) {
  const router = useRouter();
  const [userDetail, setUserDetail] = useState({
    subscriber: "",
  });

  const addSubscriber = (e) => {
    e.preventDefault();
    const data = {
      email: userDetail?.subscriber,
    }
    props.loader(true);
    Api("post", "add-subscriber", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setUserDetail({
            subscriber: "",
          });
          props.toaster({ type: "success", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
      }
    );
  };

  return (
    <div className="bg-custom-black relative md:py-10 py-5 md:px-0 px-5">
      <div className="md:px-48 px-0 curl   mx-auto h-full">
        <div className="grid md:grid-cols-4 grid-cols-1 gap-5">

          <div className="flex flex-col justify-start items-start">
            <p className="text-custom-lightGray font-normal text-[22px]">Warm hugs,</p>
            <p className="text-[#E6E6E670] text-base font-normal md:pt-5 pt-2">We’ll email you important updates, new launch info
              and the occasional raccoon GIF. And, exclusive sale
              details of course. </p>
            <form className="pt-5 relative w-full" onSubmit={addSubscriber}>
              <input className="bg-transparent text-custom-lightGray text-base font-normal outline-none md:h-[60px] h-[40px] w-full border border-[#E6E6E610] rounded-[8px] px-5" type="email" placeholder="E-mail"
                value={userDetail.subscriber}
                onChange={(text) => {
                  setUserDetail({ ...userDetail, subscriber: text.target.value });
                }}
                required
              />
              <button className="bg-[#E6E6E610] w-[24px] h-[24px] rounded-full flex justify-center items-center absolute md:top-[37px] top-[27px] right-[20px]" type="submit">
                <MdNavigateNext className="text-white w-[15px] h-[24px]" />
              </button>
            </form>
            <div className="flex justify-start items-start md:pt-60 pt-5 gap-3">
              <FaXTwitter className="w-[24px] h-[24px] cursor-pointer" onClick={() => { window.open('https://x.com/hearth_cker?t=MHp24BfO7Yw_OpWkkw6G2A&s=09', '_blank') }} />
              <FaInstagram className="cursor-pointer w-[24px] h-[24px] text-white " onClick={() => { window.open('https://www.instagram.com/hearthckerofficial?igsh=MW9nMmpwdTJpbGcyYg==', '_blank') }} />
              <FaFacebookF className="cursor-pointer w-[24px] h-[24px] text-white" onClick={() => { window.open('https://www.facebook.com/profile.php?id=61566593587869&mibextid=ZbWKwL', '_blank') }} />
              <FaLinkedinIn className="cursor-pointer w-[24px] h-[24px] text-white" onClick={() => { window.open('https://www.linkedin.com/in/hearthckerofficial?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app', '_blank') }} />

            </div>
            <p className="text-[#E6E6E670] text-sm	font-normal pt-5">© {moment().format('YYYY')}, Heart Hacker Lifestyle Private Limited, All rights reserved.</p>
          </div>

          <div className="flex justify-start items-start">
            <p className="text-custom-lightGray text-base font-bold">For Gifting & Corporate orders WhatsApp us at +91 12345 6790 or email <a href="mailto:support@Hearthcker.com">support@Hearthcker.com</a></p>
          </div>
          <div className="flex flex-col justify-start items-start">
            <Link href="/faq">
              <p className="text-[#E6E6E670] text-base font-normal">FAQ</p>
            </Link>


            <Link href="/terms-of-service">
              <p className="text-[#E6E6E670] text-base font-normal pt-2">Terms of Service</p>
              {/*page done  */}
            </Link>
            <Link href="/privacy-policy">
              <p className="text-[#E6E6E670] text-base font-normal pt-2">Privacy Policy</p>
              {/* done  */}
            </Link>
            <Link href="/heartheackerclub-terms">
              <p className="text-[#E6E6E670] text-base font-normal pt-2">Hearthcker Club Terms and Conditions</p>
            </Link>


            <Link href="/claim-warranty">
              <p className="text-[#E6E6E670] text-base font-normal pt-2">Claim My Warranty</p>
            </Link>


            {/* <Link href="/about">
              <p className="text-[#E6E6E670] text-base font-normal pt-2">About US</p>
            </Link> */}

            {/* 
       <Link href="/returns-exchanges">
        <p className="text-[#E6E6E670] text-base font-normal pt-2">Returns & Exchanges</p>
      </Link>
      <Link href="/return-refund-policy">
        <p className="text-[#E6E6E670] text-base font-normal pt-2">Return & Refund Policy</p>
      </Link>
      <Link href="/warranty-registration">
        <p className="text-[#E6E6E670] text-base font-normal pt-2">Warranty Registration</p>
      </Link>  */}

          </div>

          <div className="flex flex-col justify-start items-start">
            <p className="text-custom-lightGray text-base font-bold">#GoingPlaces</p>
            <p className="text-[#E6E6E670] text-base font-normal md:pt-5 pt-2">We believe humans are like sharks. They have to keep moving to thrive. To grow. To feel alive.</p>
            <p className="text-[#E6E6E670] text-base font-normal md:pt-5 pt-2">As long as they have a destination in mind - whether it’s a life goal, career aim or even a trip - they have a purpose in life. They’re #GoingPlaces.</p>
            <p className="text-[#E6E6E670] text-base font-normal md:pt-5 pt-2">We’re on a mission To help folks who are #GoingPlaces, travel with ease & get there looking sharp. We believe every trip starts the minute you have a destination in mind, not when you get there. You should be focused on your destination, not fretting over how to get there.</p>
          </div>
        </div>
      </div>

      {/* <div className="md:px-48 px-0 curl  mx-auto h-full md:pb-0 pb-20"></div> */}
    </div>
  );
}

export default Footer;
