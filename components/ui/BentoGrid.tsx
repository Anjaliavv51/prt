/* eslint-disable @next/next/no-img-element */
"use client";
import { useState } from "react";
import { IoCopyOutline } from "react-icons/io5";
import { cn } from "@/lib/utils";
import { BackgroundGradientAnimation } from "./Gradientbg";
import MagicButton from "@/components/MagicButton";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  id,
  title,
  description,
  img,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  className?: string;
  id: number;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
  resumeLink?: string;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const text = "plpanjali05@gmail.com";
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  const techStack = {
    languages: ["Python", "TypeScript", "JavaScript", "Java", "C/C++", "SQL"],
    aiml: ["PyTorch", "TensorFlow", "Scikit-Learn", "Transformers", "Hugging Face", "OpenCV"],
    web: ["Next.js", "React", "Tailwind CSS", "Node.js", "Three.js"],
    tools: ["Git & GitHub", "Docker", "Linux", "Vercel", "GCP"],
  };

  return (
    <div
      className={cn(
        "row-span-1 relative overflow-hidden rounded-3xl border border-white/[0.1] group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none justify-between flex flex-col space-y-4",
        className
      )}
      style={{
        background: "rgb(4,7,29)",
        backgroundColor:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >
      <div className={`${id === 6 && "flex justify-center"} h-full`}>
        <div className="w-full h-full absolute">
          {img && (
            <img
              src={img}
              alt="bento background"
              className={cn(imgClassName, "object-cover object-center")}
            />
          )}
        </div>
        <div
          className={`absolute right-0 -bottom-5 ${
            id === 5 && "w-full opacity-80"
          } `}
        >
          {spareImg && (
            <img
              src={spareImg}
              alt="bento decoration"
              className="object-cover object-center w-full h-full"
            />
          )}
        </div>
        {id === 6 && (
          <BackgroundGradientAnimation>
            <div className="absolute z-50 inset-0 flex items-center justify-center text-white font-bold px-4 pointer-events-none text-3xl text-center md:text-4xl lg:text-7xl"></div>
          </BackgroundGradientAnimation>
        )}

        <div
          className={cn(
            titleClassName,
            "group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-8"
          )}
        >
          <div className="font-sans font-extralight md:max-w-40 md:text-xs lg:text-sm text-xs text-[#C1C2D3] z-10">
            {description}
          </div>

          <div
            className={`font-sans text-lg lg:text-2xl max-w-96 font-bold z-10 text-white`}
          >
            {title}
          </div>

          {/* Item 3: Categorized Tech Stack with visible accessible text labels */}
          {id === 3 && (
            <div className="z-10 mt-3 flex flex-col gap-2.5">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-purple">
                  Languages
                </span>
                <div className="flex flex-wrap gap-1">
                  {techStack.languages.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-white/[0.08] text-neutral-200 border border-white/10"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-pink-400">
                  ML / AI
                </span>
                <div className="flex flex-wrap gap-1">
                  {techStack.aiml.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-pink-500/10 text-pink-200 border border-pink-500/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-400">
                  Web & Frameworks
                </span>
                <div className="flex flex-wrap gap-1">
                  {techStack.web.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-cyan-500/10 text-cyan-200 border border-cyan-500/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                  Tools & Platforms
                </span>
                <div className="flex flex-wrap gap-1">
                  {techStack.tools.map((item) => (
                    <span
                      key={item}
                      className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-200 border border-emerald-500/20"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {id === 6 && (
            <div className="mt-5 relative">
              <MagicButton
                title={copied ? "Email is Copied!" : "Copy my email address"}
                icon={<IoCopyOutline />}
                position="left"
                handleClick={handleCopy}
                otherClasses="!bg-[#161A31]"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
