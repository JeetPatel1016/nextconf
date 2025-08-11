"use client";

import { boldonseFont } from "@/app/fonts";
import { motion } from "motion/react";
import Card from "@/app/ui/Card";
import Image from "next/image";

export default function AboutUs() {
  return (
    <div className="mt-16">
      <p className="text-secondary uppercase px-4 text-xl mb-5 text-center lg:text-left">
        About Us
      </p>
      <div className="flex flex-col lg:flex-row justify-between px-4  gap-4 items-center mb-8">
        <h1
          className={`${boldonseFont.className} uppercase text-center lg:text-left text-xl md:text-3xl md:w-[75%] lg:w-[65%] leading-7 md:leading-10`}
        >
          The no code movement local & personal
        </h1>
        <p className="text-center lg:text-right md:w-[65%] lg:w-[38%] text-sm lg:text-lg">
          No-code tools have opened doors to creators everywhere. But building
          is better together.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <Card className="bg-white lg:text-right flex flex-col lg:items-end">
            <Image
              src={"/learn.png"}
              alt="Learn by Doing"
              className="mb-12"
              width={100}
              height={100}
            />
            <h3
              className={`${boldonseFont.className} text-xl uppercase text-black mb-5`}
            >
              Learn by Doing
            </h3>
            <p className="text-neutral-500 w-[78%] leading-5">
              This value encourages action, experimentation, and learning from
              real-world practice rather than relying solely on theory.
            </p>
          </Card>
        </motion.div>
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <Card className="bg-white lg:text-right flex flex-col lg:items-end">
            <Image
              src={"/build.png"}
              alt="Learn by Doing"
              className="mb-12"
              width={100}
              height={100}
            />
            <h3
              className={`${boldonseFont.className} text-xl uppercase text-black mb-5`}
            >
              Build with Others
            </h3>
            <p className="text-neutral-500 w-[78%] leading-5">
              This value encourages action, experimentation, and learning from
              real-world practice rather than relying solely on theory.
            </p>
          </Card>
        </motion.div>
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <Card className="bg-white lg:text-right flex flex-col lg:items-end">
            <Image
              src={"/share.png"}
              alt="Learn by Doing"
              className="mb-12"
              width={100}
              height={100}
            />
            <h3
              className={`${boldonseFont.className} text-xl uppercase text-black mb-5`}
            >
              Sharing Knowledge
            </h3>
            <p className="text-neutral-500 w-[78%] leading-5">
              This value encourages action, experimentation, and learning from
              real-world practice rather than relying solely on theory.
            </p>
          </Card>
        </motion.div>
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
        >
          <Card className="bg-white lg:text-right flex flex-col lg:items-end">
            <Image
              src={"/celebrate.png"}
              alt="Learn by Doing"
              className="mb-12"
              width={100}
              height={100}
            />
            <h3
              className={`${boldonseFont.className} text-xl uppercase text-black mb-5`}
            >
              Celebrate Together
            </h3>
            <p className="text-neutral-500 w-[78%] leading-5">
              This value encourages action, experimentation, and learning from
              real-world practice rather than relying solely on theory.
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
