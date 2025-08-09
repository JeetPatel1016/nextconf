import { boldonseFont } from "@/app/fonts";
import Card from "@/app/ui/Card";
import Link from "next/link";

export default function Footer() {
  return (
    <Card className="flex flex-col gap-2 uppercase lg:h-[450px]">
      <h1 className={`text-2xl ${boldonseFont.className} mt-5`}>Legal</h1>
      <div className="mt-8 mb-10 flex flex-col">
        <Link
          className={
            "border-b border-[#ffffff26] hover:border-secondary hover:text-secondary text-xl pt-5 pb-2"
          }
          href="#"
        >
          License
        </Link>
        <Link
          className={
            "border-b border-[#ffffff26] hover:border-secondary hover:text-secondary text-xl pt-5 pb-2"
          }
          href="#"
        >
          ChangeLog
        </Link>
        <Link
          className={
            "border-b border-[#ffffff26] hover:border-secondary hover:text-secondary text-xl pt-5 pb-2"
          }
          href="#"
        >
          404 page
        </Link>
      </div>
      <p className="text-white/60">&copy; NextConf Inc.</p>
    </Card>
  );
}
