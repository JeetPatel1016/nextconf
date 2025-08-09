"use client";
import { boldonseFont } from "@/app/fonts";
import Card from "@/app/ui/Card";
import Carousel, { Slide } from "@/app/ui/Carousel";
import Image from "next/image";

type Testimonial = {
  comment: string;
  author: string;
};

const testimonials: Testimonial[] = [
  {
    comment:
      "I launched my MVP after one session — the energy here is incredible!",
    author: "Youtubers of YoYo! Channel",
  },
  {
    comment:
      "NextConf helped me connect with like-minded entrepreneurs and grow my business",
    author: "TechBro",
  },
  {
    comment: "You get to see new innovation with no-code tools and platforms.",
    author: "James Deen",
  },
];

export default function Testimonials() {
  return (
    <>
      <Card className="bg-white text-neutral-500">
        <div className="flex flex-col md:flex-row -m-8">
          <div className="testimonial-card w-full h-72 md:h-auto bg-top md:bg-center  md:w-2/5 lg:w-1/3" />
          <div className="md:w-3/5 lg:w-2/3 flex flex-col my-8 md:my-24 p-8 gap-8 justify-center text-center md:text-left h-full">
            <p className="uppercase">Testimonial</p>
            <p
              className={`${boldonseFont.className} text-2xl md:text-4xl text-primary uppercase`}
            >
              What members love
            </p>
            <div className="border-b border-neutral-300"></div>
            <CarouselComponent testimonials={testimonials} />
          </div>
        </div>
      </Card>
      <div className="flex flex-col md:flex-row gap-5">
        <div className="flex flex-col w-full lg:w-1/3 gap-5">
          <Card className="bg-white text-neutral-700 flex flex-col items-center gap-2">
            <span className={`${boldonseFont.className} text-primary text-3xl`}>
              100+
            </span>{" "}
            ACTIVE MEMBERS
          </Card>
          <Card className="bg-white text-neutral-700 flex flex-col items-center gap-2">
            <span
              className={`${boldonseFont.className} text-primary text-3xl uppercase text-center`}
            >
              Beginner Pro
            </span>{" "}
            SKILL LEVELS
          </Card>
        </div>
        <Card
          className={`w-full md:w-1/2 lg:w-1/3 ${boldonseFont.className} text-center md:text-left`}
        >
          REAL-TIME DEMOS & CHALLENGE
        </Card>
        <Card
          variant="secondary"
          className={`w-full md:w-1/2 lg:w-1/3 ${boldonseFont.className} text-center md:text-right flex justify-center md:justify-end md:items-end`}
        >
          ACCESS TO EXE-RESOURCES
        </Card>
      </div>
      {/* Image Holder */}
      <Card className="p-0 aspect-video lg:h-96">
        <Image
          className="w-full h-full bg-cover bg-center"
          src={"/conference.png"}
          alt="Conference"
          width={1492}
          height={759}
        />
      </Card>
    </>
  );
}

function CarouselComponent({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <Carousel autoplay autoplaySpeed={3000}>
      {testimonials.map((t, i) => (
        <div key={i} className="flex flex-col gap-5 p-2">
          <p
            className={`${boldonseFont.className} uppercase text-black md:w-2/3`}
          >
            {t.comment}
          </p>
          <p className="text-sm md:text-base text-center md:text-right">
            {" "}
            - {t.author}
          </p>
        </div>
      ))}
    </Carousel>
  );
}
