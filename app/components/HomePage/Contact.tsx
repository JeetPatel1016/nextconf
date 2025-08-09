import { boldonseFont } from "@/app/fonts";
import Card from "@/app/ui/Card";
import Link from "next/link";

export default function Contact() {
  return (
    <div className="flex flex-col md:flex-row gap-5">
      {/* Socials */}
      <Card className="flex flex-col gap-2 uppercase lg:h-[450px]">
        <h1 className={`text-2xl ${boldonseFont.className} mt-5`}>
          Get in touch
        </h1>
        <div className="mt-8 mb-10 flex flex-col">
          <Link
            className={
              "border-b border-[#ffffff26] hover:border-secondary hover:text-secondary text-xl pt-5 pb-2"
            }
            href="#"
          >
            Facebook
          </Link>
          <Link
            className={
              "border-b border-[#ffffff26] hover:border-secondary hover:text-secondary text-xl pt-5 pb-2"
            }
            href="#"
          >
            X
          </Link>
          <Link
            className={
              "border-b border-[#ffffff26] hover:border-secondary hover:text-secondary text-xl pt-5 pb-2"
            }
            href="#"
          >
            Instagram
          </Link>
          <Link
            className={
              "border-b border-[#ffffff26] hover:border-secondary hover:text-secondary text-xl pt-5 pb-2"
            }
            href="#"
          >
            Reddit
          </Link>
        </div>
      </Card>
      {/* Next Events */}
      <Card variant="secondary" className="flex flex-col gap-2 uppercase">
        <h1 className={`text-2xl ${boldonseFont.className} mt-5`}>
          Next Event
        </h1>
        <div className="mt-8 mb-10 flex flex-col">
          <Link
            className={
              "border-b border-[#ffffff26] hover:border-primary hover:text-primary text-xl pt-5 pb-2"
            }
            href="#"
          >
            UX Research
          </Link>
          <Link
            className={
              "border-b border-[#ffffff26] hover:border-primary hover:text-primary text-xl pt-5 pb-2"
            }
            href="#"
          >
            Content Creator
          </Link>
          <Link
            className={
              "border-b border-[#ffffff26] hover:border-primary hover:text-primary text-xl pt-5 pb-2"
            }
            href="#"
          >
            Motion Designer
          </Link>
          <Link
            className={
              "border-b border-[#ffffff26] hover:border-primary hover:text-primary text-xl pt-5 pb-2"
            }
            href="#"
          >
            UI Designer
          </Link>
        </div>
      </Card>
    </div>
  );
}
