"use client";

import { boldonseFont } from "@/app/fonts";
import useIsMobile from "@/app/hooks/useIsMobile";
import Card from "@/app/ui/Card";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#events", label: "Events" },
    { href: "#testimonial", label: "Testimonials" },
    { href: "#contact", label: "Contact" },
  ];
  const isMobile = useIsMobile();

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-full"
    >
      <Card>
        <div className="flex flex-col">
          {/* Top bar */}
          <div className="flex justify-between items-center">
            <Image
              src={"/logo.png"}
              alt="logo"
              width={96}
              height={96}
              priority
              className="w-12 h-12 md:w-20 md:h-20 lg:mb-6 xl:mb-10"
            />

            {/* Hamburger only for mobile */}
            <button
              className="lg:hidden"
              onClick={() => setIsOpen((state) => !state)}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X size={isMobile ? 36 : 48} />
              ) : (
                <Menu size={isMobile ? 36 : 48} />
              )}
            </button>
          </div>

          {/* Desktop nav links */}
          <div className="hidden lg:flex flex-col gap-6 mt-5">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                className={`text-xl hover:text-secondary transition-colors hover:border-secondary border-b border-[#ffffff26] pt-1.5 pb-2.5 uppercase ${boldonseFont.className}`}
                href={href}
              >
                {label}
              </Link>
            ))}
            <Link
              className="flex justify-between items-center px-8 py-4 text-neutral-900 transition-all hover:text-white hover:bg-black group bg-secondary"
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

          {/* Mobile dropdown */}
          {isOpen && (
            <div className="flex flex-col mt-5">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  className={`text-xl hover:text-secondary transition-colors hover:border-secondary border-b border-[#ffffff26] pt-1.5 pb-2.5 uppercase ${boldonseFont.className}`}
                  href={href}
                  onClick={() => setIsOpen(false)}
                >
                  {label}
                </Link>
              ))}

              <Link
                className="flex justify-between items-center px-8 py-4 mt-5 mb-5 text-neutral-900 transition-all hover:text-white hover:bg-black group bg-secondary"
                href="#events"
                onClick={() => setIsOpen(false)}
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
          )}
        </div>
      </Card>
    </motion.div>
  );
}
