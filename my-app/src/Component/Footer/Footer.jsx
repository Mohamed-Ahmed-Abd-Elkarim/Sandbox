import { Link } from "react-router-dom";
import logo from "../../imgs/logo.png";
import { FaFacebookF , FaInstagram , FaDribbble  } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";

export default function Footer() {
  return <>
  
  <footer className="py-[80px]" >
    <div className="container">
      <div className="holder flex flex-wrap  flex-col md:flex-row  justify-between gap-[40px]">
        <div className="box">
          <img className="w-[160px] mb-4" src={logo} alt="" />
          <p className="text-[#ddd] md:max-w-[180px] mb-6" >© 2026 Sandbox. All rights reserved.</p>
          <ul className="social grid grid-cols-4 gap-[15px] w-fit">
            <li className="text-[#1877f2] text-[19px]" ><Link to="" ><FaFacebookF /></Link></li>
            <li className="text-[#657786] text-[19px]" ><Link to="" ><FaSquareXTwitter /></Link></li>
            <li className="text-[#e1306c] text-[19px]"><Link to="" ><FaInstagram /></Link></li>
            <li className="text-[#ea4c89] text-[19px]"><Link to="" ><FaDribbble /></Link></li>
          </ul>
        </div>
        <div className="box">
          <h1 className="text-white mt-[-11px] text-[30px] font-[500] mb-3" >Get in Touch</h1>
          <p className="text-[#ddd] mb-6 font-[400] md:max-w-[180px] " >Moonshine St. 14/05 Light City, London, United Kingdom</p>
          <p className="text-[#ddd]" >info@email.com <br /> 00 (123) 456 78 90</p>
        </div>
        <div className="box">
          <h1 className="text-white mt-[-11px] text-[30px] font-[500] mb-3" >Learn More</h1>
          <ul className="links text-[#ddd]  grid gap-[8px]">
            <li className="cursor-pointer w-fit" >About Us</li>
            <li className="cursor-pointer w-fit" >Our Story</li>
            <li className="cursor-pointer w-fit" >Projects</li>
            <li className="cursor-pointer w-fit" >Terms of Use</li>
            <li className="cursor-pointer w-fit" >Privacy Policy</li>
          </ul>
        </div>
        <div className="box">
          <h1 className="text-white mt-[-11px] text-[30px] font-[500] mb-3" >Our Newsletter</h1>
          <p className="text-[#ddd] md:max-w-[220px]" >Subscribe to our newsletter to get our news & deals delivered to you.</p>
        </div>
      </div>
    </div>
  </footer>
  
  </>
}
