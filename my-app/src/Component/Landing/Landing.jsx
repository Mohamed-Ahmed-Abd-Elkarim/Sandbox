import { Link } from "react-router-dom";
import landingImg from "../../imgs/hero-section.png";
import { FaApple, FaGooglePlay } from "react-icons/fa";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
//
export default function Landing() {
  return (
    <>
      <section className="landing flex items-center justify-center bg-[#1c2230]">
        <div className="container flex items-center justify-around flex-col md:flex-row ">
          <div className="image max-w-full md:w-1/2 z-[2]">
            <motion.img
              initial={{ opacity: 0, x: -200 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
              viewport={{ once: true }}
              src={landingImg}
              alt=""
            />
          </div>
          <div className="text md:w-1/2 z-[2]">
            <motion.h1
              initial={{ opacity: 0, y: -200 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-white text-3xl lg:text-5xl mt-0 sm:mt-[30px]"
            >
              Get all of your steps, exercise, sleep and meds in one place.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: -200 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-[#cdcdcd] max-w-[350px] mt-[15px]"
            >
              Sandbox is now available to download from both the App Store and
              Google Play Store.
            </motion.p>
            <ul className="links mt-[30px]! flex flex-wrap gap-3">
              <Link to="">
                <motion.li
                  initial={{ opacity: 0, y: -200 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.4 }}
                  viewport={{ once: true }}
                  className="flex items-center text-white px-6 rounded-[3px] font-medium py-3 bg-secondColor"
                >
                  <FaApple className="mr-2" /> App Store
                </motion.li>
              </Link>
              <Link to="">
                <motion.li
                  initial={{ opacity: 0, y: -200 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.5 }}
                  viewport={{ once: true }}
                  className="text-white px-6 rounded-[3px] flex items-center font-medium py-3 bg-mainColor"
                >
                  <FaGooglePlay className="mr-2" /> Google Play
                </motion.li>
              </Link>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
