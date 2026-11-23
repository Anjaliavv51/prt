/* eslint-disable @next/next/no-img-element */
import React from "react";
import { workExperience as defaultExperience } from "@/data";
import { Button } from "@/components/ui/MovingBorders";
import { ExperienceItem } from "@/lib/portfolio-data";

interface ExperienceProps {
  workExperience?: ExperienceItem[];
}

const Experience = ({ workExperience }: ExperienceProps) => {
  const displayExperience =
    workExperience && workExperience.length > 0
      ? workExperience
      : defaultExperience;

  return (
    <section className="py-20 w-full" id="experience">
      <div className="text-center mb-10">
        <h1 className="heading">
          Technical & Research <span className="text-purple">Experience</span>
        </h1>
        <p className="text-white-200 text-sm md:text-base mt-3 max-w-2xl mx-auto">
          Machine intelligence research, open-source maintainership, full-stack engineering, and digital media production.
        </p>
      </div>

      <div className="w-full mt-12 grid lg:grid-cols-2 grid-cols-1 gap-8">
        {displayExperience.map((card) => {
          // Parse impact bullets if separated by semicolons, periods, or bullets
          const rawDesc = card.desc || "";
          const descParts = rawDesc
            .split(/(?:;|\n|•)/)
            .map((s) => s.trim())
            .filter((s) => s.length > 0);

          return (
            <Button
              key={card.id}
              duration={14000}
              borderRadius="1.75rem"
              style={{
                background: "rgb(4,7,29)",
                backgroundColor:
                  "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
                borderRadius: `calc(1.75rem * 0.96)`,
              }}
              className="flex-1 text-black dark:text-white border-neutral-200 dark:border-slate-800 text-left"
            >
              <div className="flex sm:flex-row flex-col sm:items-start p-5 sm:p-7 gap-5 w-full">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 p-2">
                  <img
                    src={card.thumbnail || "/exp1.svg"}
                    alt={card.title || "Experience Icon"}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-lg sm:text-xl font-bold text-white tracking-wide">
                    {card.title}
                  </h2>

                  <ul className="text-neutral-300 mt-3.5 space-y-2 text-xs sm:text-sm">
                    {descParts.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-purple text-base leading-none shrink-0 mt-0.5">
                          ▹
                        </span>
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Button>
          );
        })}
      </div>
    </section>
  );
};

export default Experience;
