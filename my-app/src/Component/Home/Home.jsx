import Features from "../Features/Features";
import GetStarted from "../GetStarted/GetStarted";
import Landing from "../Landing/Landing";
import OurApp from "../OurApp/OurApp";
import Testimonials from "../Testimonials/Testimonials";

export default function Home() {
  return (
    <>
      <Landing />
      <Features />
      <OurApp />
      <Testimonials />
      <GetStarted />
    </>
  );
}
