import getImage from "../../imgs/App-2.png";
import { Link } from "react-router-dom";
import { FaApple, FaGooglePlay } from "react-icons/fa";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { SlidUp } from "../../Component/variants";
//

export default function GetStarted() {
  return (
    <>
      <section className="getstarted bg-[#1c2230] py-[80px]">
        <div className="container  grid lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 150, delay: 0.2 }}
            viewport={{ once: true }}
            className="image"
          >
            <img src={getImage} alt="" />
          </motion.div>
          <div className="text">
            <motion.h1
              variants={SlidUp(0.3)}
              initial="hidden"
              whileInView={"visible"}
              viewport={{ once: true }}
              className="text-white text-3xl md:text-5xl mt-0 sm:mt-[30px]"
            >
              Get all of your steps, exercise, sleep and meds in one place.
            </motion.h1>
            <motion.p
              variants={SlidUp(0.4)}
              initial="hidden"
              whileInView={"visible"}
              viewport={{ once: true }}
              className="text-[#cdcdcd] max-w-[350px] mt-[15px]"
            >
              Sandbox is now available to download from both the App Store and
              Google Play Store.
            </motion.p>
            <ul className="links mt-[30px]! flex flex-wrap gap-3">
              <Link to="">
                <motion.li
                  variants={SlidUp(0.5)}
                  initial="hidden"
                  whileInView={"visible"}
                  viewport={{ once: true }}
                  className="flex items-center text-white px-6 rounded-[3px] font-medium py-3 bg-secondColor"
                >
                  <FaApple className="mr-2" /> App Store
                </motion.li>
              </Link>
              <Link to="">
                <motion.li
                  variants={SlidUp(0.6)}
                  initial="hidden"
                  whileInView={"visible"}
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
