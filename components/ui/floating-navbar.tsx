/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { JSX, useState, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { FaFilePdf, FaBars, FaXmark } from "react-icons/fa6";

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
    resumeLink && resumeLink.trim() !== "" ? resumeLink : "/resume.pdf";

  // Filter out any duplicate resume entry
  const filteredNavItems = (navItems || []).filter(
    (item: any) => item && item.name && item.name.toLowerCase() !== "resume"
  );

  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const direction = current! - scrollYProgress.getPrevious()!;

      if (scrollYProgress.get() < 0.05) {
        setVisible(true);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          // Keep visible if mobile menu is open
          if (!mobileMenuOpen) setVisible(false);
        }
      }
    }
  });

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.header
          initial={{
            opacity: 1,
            y: -100,
          }}
          animate={{
            y: visible ? 0 : -100,
            opacity: visible ? 1 : 0,
          }}
          transition={{
            duration: 0.25,
          }}
          className={cn(
            "fixed top-4 sm:top-8 inset-x-0 mx-auto z-40 px-3 sm:px-4 w-[calc(100%-1.5rem)] max-w-4xl flex items-center justify-between",
            className
          )}
        >
          <div className="w-full flex items-center justify-between rounded-full border border-white/[0.15] bg-black-100/90 backdrop-blur-xl px-4 sm:px-6 py-2.5 sm:py-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
            {/* Brand Logo / Name */}
            <Link
              href="/"
              className="text-xs sm:text-sm font-extrabold tracking-wider uppercase text-white hover:text-purple transition-colors truncate max-w-[50%] sm:max-w-none"
            >
              <span className="bg-gradient-to-r from-purple-200 via-pink-200 to-cyan-200 bg-clip-text text-transparent">
                Pavananjali
              </span>
            </Link>

            {/* Desktop Navigation Links (lg+) */}
            <nav className="hidden lg:flex items-center space-x-6">
              {filteredNavItems.map((navItem: any, idx: number) => {
                const isExternal = navItem.link.startsWith("http");
                if (isExternal) {
                  return (
                    <a
                      key={`link=${idx}`}
                      href={navItem.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs xl:text-sm font-medium text-neutral-400 hover:text-purple transition-colors"
                    >
                      {navItem.name}
                    </a>
                  );
                }
                return (
                  <Link
                    key={`link=${idx}`}
                    href={navItem.link}
                    className="text-xs xl:text-sm font-medium text-neutral-400 hover:text-purple transition-colors"
                  >
                    {navItem.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action: Resume + Mobile Hamburger Button */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={targetResume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full border border-purple/40 bg-purple/10 text-white text-xs sm:text-sm font-medium hover:bg-purple/20 transition-all shadow-[0_0_15px_rgba(203,172,249,0.2)] min-h-[44px]"
                title="View Resume PDF"
                aria-label="View Resume PDF"
              >
                <FaFilePdf className="text-purple text-xs" />
                <span>Resume</span>
              </a>

              {/* Hamburger Button (<lg) */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden w-11 h-11 flex items-center justify-center rounded-full bg-white/[0.06] border border-white/10 text-white hover:text-purple hover:bg-white/[0.1] transition-colors cursor-pointer"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <FaXmark className="text-lg" />
                ) : (
                  <FaBars className="text-base" />
                )}
              </button>
            </div>
          </div>
        </motion.header>
      </AnimatePresence>

      {/* Mobile Drawer Menu (<lg) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Drawer Content */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="relative mx-auto mt-20 sm:mt-24 w-[calc(100%-2rem)] max-w-md rounded-3xl bg-[#0c102a] border border-purple/30 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-sm font-bold text-white uppercase tracking-wider">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 rounded-xl bg-white/[0.08] text-white flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <FaXmark className="text-base" />
                </button>
              </div>

              <div className="py-4 space-y-1">
                {filteredNavItems.map((item: any, idx: number) => {
                  const isExternal = item.link.startsWith("http");
                  const linkClass =
                    "flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium text-neutral-300 hover:text-white hover:bg-white/[0.06] transition-colors min-h-[44px]";

                  if (isExternal) {
                    return (
                      <a
                        key={`m-link-${idx}`}
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileMenuOpen(false)}
                        className={linkClass}
                      >
                        <span>{item.name}</span>
                        <span className="text-xs text-neutral-500">↗</span>
                      </a>
                    );
                  }

                  return (
                    <Link
                      key={`m-link-${idx}`}
                      href={item.link}
                      onClick={() => setMobileMenuOpen(false)}
                      className={linkClass}
                    >
                      <span>{item.name}</span>
                      <span className="text-xs text-purple">→</span>
                    </Link>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-white/10">
                <a
                  href={targetResume}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-purple text-black font-semibold text-sm hover:bg-purple/90 transition-all min-h-[44px]"
                >
                  <FaFilePdf className="text-base" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
