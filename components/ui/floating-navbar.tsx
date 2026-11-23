/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { JSX, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { FaFilePdf } from "react-icons/fa6";

export const FloatingNav = ({
  navItems,
  className,
  resumeLink,
}: {
  navItems: {
    name: string;
    link: string;
    icon?: JSX.Element;
  }[];
  className?: string;
  resumeLink?: string;
}) => {
  const targetResume =
    resumeLink && resumeLink.trim() !== ""
      ? resumeLink
      : "/resume.pdf";

  // Prevent duplicate resume item in the link list
  const filteredNavItems = (navItems || []).filter(
    (item: any) => item && item.name && item.name.toLowerCase() !== "resume"
  );

  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const direction = current! - scrollYProgress.getPrevious()!;

      if (scrollYProgress.get() < 0.05) {
        setVisible(false);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
    }
  });

  return (
    <AnimatePresence mode="wait">
      <motion.div
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: 0.2,
        }}
        className={cn(
          "flex max-w-fit fixed top-10 inset-x-0 mx-auto border dark:border-white/[0.2] rounded-full dark:bg-black shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)] z-[5000] px-6 sm:px-10 py-3 sm:py-4 items-center justify-center space-x-3 sm:space-x-4 border-white/[0.2] bg-black-100/90 backdrop-blur-md",
          className
        )}
      >
        {filteredNavItems.map((navItem: any, idx: number) => (
          <Link
            key={`link=${idx}`}
            href={navItem.link}
            className={cn(
              "relative dark:text-neutral-50 items-center flex space-x-1 text-neutral-400 dark:hover:text-purple hover:text-purple transition-colors text-xs sm:text-sm font-medium"
            )}
          >
            <span className="block sm:hidden">{navItem.icon || navItem.name[0]}</span>
            <span className="hidden sm:block">{navItem.name}</span>
          </Link>
        ))}
        <a
          href={targetResume}
          target="_blank"
          rel="noopener noreferrer"
          className="border text-xs sm:text-sm font-semibold relative border-purple/40 hover:border-purple text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full hover:bg-purple/10 transition-all shadow-[0_0_15px_rgba(203,172,249,0.25)] flex items-center gap-1.5 cursor-pointer ml-2"
          title="View Resume / CV (PDF)"
        >
          <FaFilePdf className="text-purple text-xs" />
          <span>Resume</span>
          <span className="absolute inset-x-0 w-1/2 mx-auto -bottom-px bg-gradient-to-r from-transparent via-purple to-transparent h-px" />
        </a>
      </motion.div>
    </AnimatePresence>
  );
};
