import styles from "../style";
import { footerLinks, socialMedia } from "../constants";

const Footer = () => (
  <section className={`flex-col py-10 px-2 items-center justify-between font-poppins`} id="contact">
    <div className={`${styles.flexStart} md:flex-row flex-col mb-8 w-full`}>
      <div className="flex-[1] flex flex-col justify-start mr-10">
        <h1 className="text-2xl font-semibold">BONS Restaurant</h1>
        <p className={`text-md mt-4 max-w-[312px] text-justify`}>
          Delight in every bite at our cozy restaurant, where great food and warm hospitality come together for unforgettable moments.
        </p>

        <div className="flex flex-row md:mt-3 mt-6">
        {socialMedia.map((social, index) => (
          <img
            key={social.id}
            src={social.icon}
            alt={social.id}
            className={`w-[21px] h-[21px] object-contain cursor-pointer ${
              index !== socialMedia.length - 1 ? "mr-6" : "mr-0"
            }`}
            onClick={() => window.open(social.link)}
          />
        ))}
      </div>
      </div>

      <div className="flex-1 flex flex-row justify-between flex-wrap md:mt-0 mt-10">
        {/* {footerLinks.map((footerlink) => (
          <div key={footerlink.title} className={`flex flex-col ss:my-0 my-4 min-w-[150px]`}>
            <h4 className="font-poppins font-medium text-[18px] leading-[27px] ">
              {footerlink.title}
            </h4>
            <ul className="list-none mt-4 border">
             
            </ul>
          </div>
        ))} */}

        <div className="">
          <h1 className="text-xl font-semibold mb-4">Open Hours</h1>
          <p className="text-sm leading-6 font-extralight">Monday 8:00AM - 10:00PM</p>
          <p className="text-sm leading-6 font-extralight">Tuesday 8:00AM - 10:00PM</p>
          <p className="text-sm leading-6 font-extralight">Wednesday 8:00AM - 10:00PM</p>
          <p className="text-sm leading-6 font-extralight">Thursday 8:00AM - 10:00PM</p>
          <p className="text-sm leading-6 font-extralight">Friday 8:00AM - 10:00PM</p>
          <p className="text-sm leading-6 font-extralight">Saturday 8:00AM - 10:00PM</p>
          <p className="text-sm leading-6 font-extralight">Sunday 8:00AM - 10:00PM</p>
        </div>


      </div>
    </div>

    <div className="w-full flex justify-between items-center md:flex-row flex-col pt-6 border-t-[1px] border-t-[#3F3E45]">
      <p className="font-poppins font-normal text-center text-[18px] leading-[27px] ">
        Copyright Ⓒ 2025 BONS Restaurant. All Rights Reserved.
      </p>

      
    </div>
  </section>
);

export default Footer;
