import { FaPhoneAlt } from "react-icons/fa";
import { NavLink } from "../../constant/Navlink";
import {  Logo } from "../../../image";
import Darkmode from "./Darkmode";
import ResponsiveMenu from "./ResponsiveMenu";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { CiMenuBurger } from "react-icons/ci";

const Navbar = () => {

  const [showMenu , setMenu] = useState(false)
  const handelMenuToggle = () => setMenu(!showMenu)
  return (
    <div className="sticky top-0 z-50">
      <div className="bg-primary">
        <div className=" container hidden md:flex item-center justify-between">
        <div className="flex item-center gap-5">
          <p>
            {" "}
            <FaPhoneAlt />
          </p>
          <p>985451211</p>
        </div>
        <p> Free Shipping on Orders Above Rs. 2000</p>
      </div>
      </div>

      <div className="bg-white dark:bg-black dark:text-white">
        <div className=" container flex justify-between">
          <img src={Logo} alt="images" className="w-20"></img>
          <div>
            <ul className="hidden md:flex items-center h-full gap-8 ">
              {NavLink.map((item) => (
                <li
                  key={item.id}
                  className="font-semibold text-lg hover:text-yellow-500"
                  duration-500
                >
                  <a href={item.path}> {item.name}</a>
                </li>
              ))}

              <button className="bg-primary text-lg font-semibold px-5 py-1 rounded-lg">
                shop now
              </button>
              <Darkmode />
            </ul>
          </div>

          <div className="flex md:hidden items-center gap-3 px-3">
            <Darkmode/>

            {showMenu ? (
              <IoMdClose onClick={handelMenuToggle}/>
            ) : (
              <CiMenuBurger onClick={handelMenuToggle}/>
            )}
          </div>
        </div>
      </div>
      
      <ResponsiveMenu showMenu= {showMenu}/>
    </div>
  );
};

export default Navbar;
