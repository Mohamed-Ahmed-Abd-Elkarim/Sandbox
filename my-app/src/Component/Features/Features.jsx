import { FiCheckCircle } from "react-icons/fi";
import { GoGoal } from "react-icons/go";
import { LuMedal } from "react-icons/lu";
import { TfiAlarmClock } from "react-icons/tfi";
import { RiHomeHeartLine } from "react-icons/ri";
import { FaSlideshare } from "react-icons/fa";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { SlidRight } from "../../Component/variants";

export default function Features() {
  let dataofFeatures = [
    {
      icon: <GoGoal />,
      title: "Fitness Goal",
      pra: "Duis mollis gravida commodo id luctus erat porttitor ligula, eget lacinia odio sem aget elit nullam quis risus eget.",
      delay: 0.3,
    },
    {
      icon: <LuMedal />,
      title: "Activity Tracking",
      pra: "Duis mollis gravida commodo id luctus erat porttitor ligula, eget lacinia odio sem aget elit nullam quis risus eget.",
      delay: 0.5,
    },
    {
      icon: <TfiAlarmClock />,
      title: "Sleep Analysis",
      pra: "Duis mollis gravida commodo id luctus erat porttitor ligula, eget lacinia odio sem aget elit nullam quis risus eget.",
      delay: 0.7,
    },
    {
      icon: <FiCheckCircle />,
      title: "Workout Report",
      pra: "Duis mollis gravida commodo id luctus erat porttitor ligula, eget lacinia odio sem aget elit nullam quis risus eget.",
      delay: 0.9,
    },
    {
      icon: <RiHomeHeartLine />,
      title: "Nutritional Analysis",
      pra: "Duis mollis gravida commodo id luctus erat porttitor ligula, eget lacinia odio sem aget elit nullam quis risus eget.",
      delay: 1.1,
    },
    {
      icon: <FaSlideshare />,
      title: "Activity Sharing",
      pra: "Duis mollis gravida commodo id luctus erat porttitor ligula, eget lacinia odio sem aget elit nullam quis risus eget.",
      delay: 1.3,
    },
  ];
  return (
    <>
      <section className="features py-[80px]">
        <div className="container">
          <div className="heading text-center mb-[80px]">
            <p className="text-[#ddd] mb-[10px]">App Features</p>
            <h1 className="text-2xl md:text-4xl text-white font-bold w-[600px] max-w-full mx-auto">
              Sandbox is the only app you need to track your goals for better
              health.
            </h1>
          </div>
          <div className="holder grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[60px]">
            {dataofFeatures.map((items, index) => (
              <motion.div
                variants={SlidRight(items.delay)}
                initial="hidden"
                whileInView={"visible"}
                viewport={{ once: true }}
                className="box text-white"
                key={index}
              >
                <div className="icon text-[50px] text-mainColor ">
                  {items.icon}
                </div>
                <h1 className="title text-2xl mt-5 mb-2">{items.title}</h1>
                <p className="font-[300] max-w-[290px]">{items.pra}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
