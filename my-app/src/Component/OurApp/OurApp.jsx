import appImage from "../../imgs/App.png";
import { VscCloudDownload } from "react-icons/vsc";
import { TbChecklist } from "react-icons/tb";
import { BsRocketFill } from "react-icons/bs";
import { HiMiniArrowRightCircle } from "react-icons/hi2";
import { Link } from "react-router-dom";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { SlidLeft } from "../../Component/variants";
import { SlidRight } from "../../Component/variants";
//
export default function OurApp() {
  return (
    <>
      <section className="Our-App py-[50px] bg-[#1c2230]">
        <div className="container flex flex-col lg:flex-row">
          <motion.div
            variants={SlidRight(0.6)}
            initial="hidden"
            whileInView={"visible"}
            viewport={{ once: true }}
            className="image mx-auto max-w-full w-[500px] lg:w-1/2"
          >
            <img className="w-full" src={appImage} alt="" />
          </motion.div>
          <motion.div
            variants={SlidLeft(0.6)}
            initial="hidden"
            whileInView={"visible"}
            viewport={{ once: true }}
            className="info w-full lg:w-1/2 lg:pt-[90px] text-white"
          >
            <p className="text-[#ddd]">How It Works</p>
            <h1 className="text-3xl md:text-5xl pt-5 pb-8">
              Download the app, create your profile and voilà, you're all set!
            </h1>
            <p className="font-[300]">
              Donec ullamcorper nulla non metus auctor fringilla. Cras mattis
              consectetur purus sit amet fermentum. Integer posuere erat a ante
              venenatis dapibus posuere velit aliquet. Nulla vitae elit libero.
              Etiam porta sem malesuada magna mollis euismod. Fusce dapibus,
              tellus ac cursus commodo.
            </p>
            <div className="main-box grid grid-cols-1 md:grid-cols-3 gap-[30px] mt-15">
              <div className="box">
                <VscCloudDownload className="text-mainColor text-[50px]" />
                <h3 className="text-[23px] mt-2 ">1. Download</h3>
                <p className="font-[300] mt-2">
                  Nulla vitae elit libero elit non porta eget.
                </p>
              </div>
              <div className="box">
                <TbChecklist className="text-mainColor text-[50px]" />
                <h3 className="text-[23px] mt-2 ">2. Set Profile</h3>
                <p className="font-[300] mt-2">
                  Nulla vitae elit libero elit non porta eget.
                </p>
              </div>
              <div className="box">
                <BsRocketFill className="text-mainColor text-[50px]" />
                <h3 className="text-[23px] mt-2 ">3. Start</h3>
                <p className="font-[300] mt-2">
                  Nulla vitae elit libero elit non porta eget.
                </p>
              </div>
            </div>
            <Link className="link flex items-center gap-[10px] pb-2 mt-15 border-b-2 border-mainColor w-fit ">
              See How It Works{" "}
              <HiMiniArrowRightCircle className="mt-1 text-mainColor animate-moveRight" />{" "}
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
