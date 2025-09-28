import { useState, useEffect } from "react";

import { close, menu } from "../assets";
import { navLinks } from "../constants";

const Navbar = () => {
  const [active, setActive] = useState("Home");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight; // approximate Hero height = full screen

      if (window.scrollY > 300) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      if (window.scrollY > heroHeight - 100) { // slight offset to trigger a bit earlier
        setPastHero(true);
      } else {
        setPastHero(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed w-full transition-all duration-500 px-10 ${
        scrolled ? "bg-black/80 backdrop-blur-md shadow-lg" : "bg-black/50"
      } ${pastHero ? "-translate-y-10" : "translate-y-0"} transform ease-out`}
    >
      {/* Top bar */}
      <div className="justify-between py-2 px-4 flex-wrap hidden xs:flex text-white">
        <p className="text-sm font-light">+63 921 739 9277</p>
        <p className="text-sm font-light">bonsrestaurant@gmail.com</p>
        <p className="text-sm font-light">Open hours: Monday - Sunday 8:00AM - 10:00PM</p>
      </div>

      {/* Navbar */}
      <nav className="w-full flex px-4 py-6 justify-between items-center">
        <h1 className="text-2xl font-semibold text-white">BONS Restaurant</h1>

        <ul className="list-none sm:flex hidden justify-end items-center">
          {navLinks.map((nav, index) => (
            <li
              key={nav.id}
              className={`font-medium font-poppins cursor-pointer text-[16px] ${
                active === nav.title ? "text-orange-500" : "text-white"
              } ${index === navLinks.length - 1 ? "mr-0" : "mr-10"}`}
              onClick={() => setActive(nav.title)}
            >
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
        </ul>

        <a href="#reserve">
          <div className="px-4 py-2 bg-orange-500 cursor-pointer hidden ss:flex">
            <h2 className="text-white text-md font-medium">Book Now</h2>
          </div>
        </a>

        {/* Mobile menu */}
        <div className="sm:hidden flex flex-1 justify-end items-center">
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="w-[28px] h-[28px] object-contain"
            onClick={() => setToggle(!toggle)}
          />

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 bg-black absolute top-20 right-0 mx-4 my-2 min-w-[140px] rounded-xl sidebar`}
          >
            <ul className="list-none flex justify-end items-start flex-1 flex-col">
              {navLinks.map((nav, index) => (
                <li
                  key={nav.id}
                  className={`font-poppins font-medium cursor-pointer text-[16px] ${
                    active === nav.title ? "text-white" : "text-dimWhite"
                  } ${index === navLinks.length - 1 ? "mb-0" : "mb-4"}`}
                  onClick={() => setActive(nav.title)}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
