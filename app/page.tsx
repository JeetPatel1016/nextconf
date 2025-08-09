import WelcomeCard from "@/app/components/HomePage/WelcomeCard";
import AboutUs from "@/app/components/HomePage/AboutUs";
import Schedule from "@/app/components/HomePage/Schedule";
import Testimonials from "@/app/components/HomePage/Testimonials";
import Contact from "@/app/components/HomePage/Contact";

export default function Home() {
  return (
    <>
      <WelcomeCard />
      <AboutUs />
      <Schedule />
      <Testimonials />
      <Contact />
    </>
  );
}
