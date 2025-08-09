import Footer from "./Footer";
import JoinCard from "./JoinCard";
import Navbar from "./Navbar";
import ScheduleCard from "./ScheduleCard";

export default function SideSection() {
  return (
    <div className="hidden lg:flex flex-col gap-5 sticky top-5  w-full lg:w-1/3">
      <Navbar />
      <ScheduleCard />
      <JoinCard />
      <Footer />
    </div>
  );
}
