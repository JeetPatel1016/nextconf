import { boldonseFont } from "@/app/fonts";
import Card from "@/app/ui/Card";
import { ArrowBigLeft, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <Card>
      <div className="flex flex-col">
        <Image
          src={"/logo.png"}
          alt="logo"
          width={96}
          height={96}
          priority
          className="lg:mb-6 xl:mb-10"
        />
        <div className="flex flex-col lg:gap-3 xl:gap-5">
          <Link
            className={`text-xl hover:text-secondary transition-colors hover:border-secondary border-b border-[#ffffff26] pt-1.5 pb-2.5 uppercase ${boldonseFont.className}`}
            href={"#about"}
          >
            About
          </Link>
          <Link
            className={`text-xl hover:text-secondary transition-colors hover:border-secondary border-b border-[#ffffff26] pt-1.5 pb-2.5 uppercase ${boldonseFont.className}`}
            href={"#events"}
          >
            Events
          </Link>
          <Link
            className={`text-xl hover:text-secondary transition-colors hover:border-secondary border-b border-[#ffffff26] pt-1.5 pb-2.5 uppercase ${boldonseFont.className}`}
            href={"#testimonial"}
          >
            Testimonials
          </Link>
          <Link
            className={`text-xl hover:text-secondary transition-colors hover:border-secondary border-b border-[#ffffff26] pt-1.5 pb-2.5 uppercase ${boldonseFont.className}`}
            href={"#contact"}
          >
            Contact
          </Link>
        </div>
        <Link
          className="flex justify-between items-center px-8 py-4 mt-5 mb-10 text-neutral-900 transition-all hover:text-white hover:bg-black group bg-secondary"
          href="#events"
        >
          <span className={`uppercase ${boldonseFont.className}`}>
            Join Next Meetup
          </span>
          <ArrowUpRight
            size={32}
            className="group-hover:rotate-45 transition-transform"
          />
        </Link>
      </div>
    </Card>
  );
}
