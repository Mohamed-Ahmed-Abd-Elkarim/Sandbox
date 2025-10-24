/* eslint-disable no-unused-vars */
import { useState } from "react"
import { FaStar } from "react-icons/fa";
import quotes from "../../imgs/bg-quotes.png";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion"
import {SlidLeft} from "../../Component/variants"
import testi1  from "../../imgs/testimonilas-1.jpg"
import testi2  from "../../imgs/testimonilas-2.jpg"
import testi3  from "../../imgs/testimonilas-3.jpg"
//
export default function Testimonials() {
const [testiData , setTestiData] =  useState([
    {
        id:1,
        image:testi1,
        name:"Nikolas Brooten",
        position:"Sales Manager",
        pra:"Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.",
        star:<FaStar />,
        delay:0.3,
    },
    {
        id:2,
        image:testi2,
        name:"Cory Zamora",
        position:"Marketing Specialist",
        pra:"Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.",
        star:<FaStar />,
        delay:0.5,
    },
    {
        id:3,
        image:testi3,
        name:"Jackie Sanders",
        position:"Investment Planner",
        pra:"Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.",
        star:<FaStar />,
        delay:0.7,
    }
])
  return <>
  <section className="testimonials py-[80px]">
    <div className="container">
        <div className="heading text-center mb-[80px]">
        <p className="text-[#ddd] mb-[10px]">Happy Customers</p>
        <h1 className="text-2xl md:text-4xl text-white font-bold w-[600px] max-w-full mx-auto">Don't take our word for it. See what customers are saying about us.</h1>
        </div>
        <div className="holder grid md:grid-cols-2 lg:grid-cols-3 gap-[25px] relative">
        {testiData.map((item)=> 
        <motion.div
        variants={SlidLeft(item.delay)}
        initial="hidden"
        whileInView={"visible"}
        viewport={{ once: true }}
        className="box z-10 bg-[#21293c] p-[30px] shadow-lg group" key={item.id}>
        <img className="rounded-full w-[90px] mb-3" src={item.image} alt="" />
        <h1 className="text-white text-[22px] group-hover:text-mainColor transition-all duration-100" >{item.name}</h1>
        <p className="mt-2 text-[#777] ">{item.position}</p>
        <p className="font-[300] mt-3 mb-4 max-w-[300px] text-[#ddd]" >{item.pra}</p>
        <div className="stars flex gap-[5px] text-[#fcc032] text-[14px]">
            <span>{item.star}</span>
            <span>{item.star}</span>
            <span>{item.star}</span>
            <span>{item.star}</span>
            <span>{item.star}</span>
        </div>
        </motion.div> )}
        <div className="image absolute left-[10px]  top-[-35px] z-1">
            <img className=""  src={quotes} alt="" />
        </div>
    </div>
    </div>
  </section>
  
  </>
}
