/* eslint-disable @next/next/no-img-element */
"use client";

import { FaArrowUpRightFromSquare, FaGithub, FaArrowRight } from "react-icons/fa6";
import { projects as defaultProjects } from "@/data/projects";
import { PinContainer } from "@/components/3d-pin";
import { ProjectItem } from "@/lib/portfolio-data";

interface RecentProjectsProps {
  projects?: (ProjectItem | Record<string, unknown>)[];
}

interface NormalizedProject {
  id: number;
  title: string;
  summary: string;
  image: string;
  tags?: string[];
  iconLists?: string[];
  github: string;
  live?: string;
  sourceLabel?: string;
}

const RecentProjects = ({ projects }: RecentProjectsProps) => {
  const sourceProjects =
    projects && projects.length > 0 ? projects : defaultProjects;

  const displayProjects: NormalizedProject[] = sourceProjects.map((raw, idx) => {
    const item = raw as Record<string, unknown>;
    const id = typeof item.id === "number" ? item.id : idx + 1;
    const title = (item.title as string) || "Project";
    const summary =
      (item.summary as string) ||
      (item.des as string) ||
      "Interactive technical project";
    const image = (item.image as string) || (item.img as string) || "/p1.svg";
    const github =
      (item.github as string) ||
      (item.link as string) ||
      "";
    const live =
      typeof item.live === "string" && item.live.trim() !== ""
        ? (item.live as string)
        : undefined;
    const tags = Array.isArray(item.tags)
      ? (item.tags as string[])
      : undefined;
    const iconLists = Array.isArray(item.iconLists)
      ? (item.iconLists as string[])
      : undefined;

    return {
      id,
      title,
      summary,
      image,
      tags,
      iconLists,
      github,
      live,
      sourceLabel: typeof item.sourceLabel === "string" ? item.sourceLabel : undefined,
    };
  });

  return (
    <section className="py-20" id="projects">
      <h1 className="heading">
        Featured <span className="text-purple">Research & Projects</span>
      </h1>
      <p className="text-center text-white-200 text-sm md:text-base mt-3 max-w-2xl mx-auto">
        Deep learning models, Brain-Computer Interface architectures, interactive visualization tools, and open-source contributions.
      </p>

      <div className="flex flex-wrap items-center justify-center p-4 gap-16 mt-10">
        {displayProjects.map((item) => {
          const primaryLink = item.live || item.github;
          const displayDomain = primaryLink
            ? primaryLink.replace(/^https?:\/\//, "").replace(/\/$/, "")
            : (item.sourceLabel || "Project preview");

          return (
            <div
              className="lg:min-h-[35rem] h-[28rem] flex items-center justify-center sm:w-96 w-[88vw] max-w-sm"
              key={item.id}
            >
              <PinContainer
                title={displayDomain}
                href={primaryLink || undefined}
              >
                <div className="relative flex items-center justify-center sm:w-96 w-[82vw] max-w-xs sm:max-w-none overflow-hidden h-[20vh] lg:h-[26vh] mb-6 rounded-2xl">
                  <div
                    className="relative w-full h-full overflow-hidden lg:rounded-2xl"
                    style={{ backgroundColor: "#13162D" }}
                  >
                    <img src="/bg.png" alt="background pattern" className="w-full h-full object-cover opacity-60" />
                  </div>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="z-10 absolute bottom-0 object-contain max-h-[85%] px-4"
                  />
                </div>

                <h2 className="font-bold lg:text-xl md:text-lg text-base line-clamp-1 text-white">
                  {item.title}
                </h2>

                <p
                  className="lg:text-sm font-normal text-xs line-clamp-3 mt-2 leading-relaxed"
                  style={{
                    color: "#BEC1DD",
                  }}
                >
                  {item.summary}
                </p>

                {/* Tech Tags / Icons */}
                <div className="flex items-center justify-between mt-5 mb-3 flex-wrap gap-2">
                  <div className="flex items-center flex-wrap gap-1">
                    {item.tags && item.tags.length > 0 ? (
                      item.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] uppercase font-semibold px-2 py-0.5 rounded-full bg-white/[0.06] text-purple border border-purple/20"
                        >
                          {tag}
                        </span>
                      ))
                    ) : item.iconLists && item.iconLists.length > 0 ? (
                      item.iconLists.map((icon, index) => (
                        <div
                          key={index}
                          className="border border-white/[.2] rounded-full bg-black lg:w-8 lg:h-8 w-7 h-7 flex justify-center items-center"
                          style={{
                            transform: `translateX(-${4 * index}px)`,
                          }}
                        >
                          <img src={icon} alt="tech icon" className="p-1.5" />
                        </div>
                      ))
                    ) : null}
                  </div>
                </div>

                {/* Action Buttons: Honest labels */}
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/[0.08] mt-2">
                  {item.live ? (
                    <>
                      <a
                        href={item.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View live deployed site for ${item.title}`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple/20 hover:bg-purple/30 text-purple text-xs font-semibold border border-purple/40 transition-colors"
                      >
                        <span>Live Site</span>
                        <FaArrowUpRightFromSquare className="text-[10px]" />
                      </a>
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.sourceLabel ? `${item.sourceLabel}: ${item.title}` : `View source code of ${item.title} on GitHub`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white text-xs font-medium border border-white/10 transition-colors"
                      >
                        <FaGithub className="text-xs" />
                        <span>GitHub</span>
                      </a>
                    </>
                  ) : item.github ? (
                    <a
                      href={item.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.sourceLabel ? `${item.sourceLabel}: ${item.title}` : `View source code of ${item.title} on GitHub`}
                      className="w-full inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] text-white text-xs font-semibold border border-white/15 transition-colors"
                    >
                      <FaGithub className="text-sm text-purple" />
                      <span>{item.sourceLabel || "View on GitHub"}</span>
                    </a>
                  ) : (
                    <span className="w-full inline-flex items-center justify-center gap-2 px-3 py-1.5 rounded-xl bg-white/[0.05] text-neutral-400 text-xs font-medium border border-white/15">
                      {item.sourceLabel || "Project overview"}
                    </span>
                  )}
                </div>
              </PinContainer>
            </div>
          );
        })}
      </div>

      {/* GitHub Repository All Projects Callout */}
      <div className="mt-16 text-center">
        <a
          href="https://github.com/Anjaliavv51?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View all repositories on GitHub"
          className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#0c102a] hover:bg-[#151c42] border border-purple/40 text-sm font-semibold text-white shadow-[0_0_20px_rgba(203,172,249,0.25)] transition-all hover:scale-105"
        >
          <FaGithub className="text-base text-purple" />
          <span>View all repositories on GitHub</span>
          <FaArrowRight className="text-xs text-neutral-400" />
        </a>
      </div>
    </section>
  );
};

export default RecentProjects;
