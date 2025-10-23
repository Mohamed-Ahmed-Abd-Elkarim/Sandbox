import { Link } from "react-router-dom";
import logo from "../../imgs/logo.png";
import { useEffect, useRef } from "react";

export default function Navbar() {
  let headerRef = useRef();
  useEffect(() => {
    window.onscroll = function () {
      // console.log(this.scrollY);
      if (window.scrollY > 0) {
        headerRef.current.style.background = "#0c1524";
        headerRef.current.style.padding = "25px 0";
      } else {
        headerRef.current.style.background = "#1c2230";
        headerRef.current.style.padding = "35px 0";
      }
    };
  }, []);
  return (
    <>
      <header
        ref={headerRef}
        className="pt-[35px] fixed w-full top-0 z-50 transition-all duration-200 bg-[#1c2230]"
      >
        <div className="container flex items-center justify-between gap-[20px] sm:gap-0 flex-col sm:flex-row ">
          <Link to="">
            <img className="w-[170px]" src={logo} alt="" />
          </Link>
          <nav>
            <ul className="flex gap-6 text-white cursor-pointer">
              <li className="hover:underline transition-all duration-200 hover:text-mainColor text-[17px]">
                <Link to="">Home</Link>
              </li>
              <li className="hover:underline transition-all duration-200 hover:text-mainColor text-[17px]">
                <Link to="">About</Link>
              </li>
              <li className="hover:underline transition-all duration-200 hover:text-mainColor text-[17px]">
                <Link to="">Services</Link>
              </li>
              <li className="hover:underline transition-all duration-200 hover:text-mainColor text-[17px]">
                <Link to="">Contact</Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </>
  );
}
