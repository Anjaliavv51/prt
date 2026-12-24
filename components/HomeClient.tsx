"use client";

import Hero from "@/components/Hero";
import { FloatingNav } from "@/components/ui/floating-navbar";
import BentoGrid from "@/components/Grid";
import RecentProjects from "@/components/RecentProjects";
import ResearchSection from "@/components/ResearchSection";
import CertificateHighlights from "@/components/CertificateHighlights";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import { PortfolioContent } from "@/lib/portfolio-data";
import { useLivePortfolioContent } from "@/lib/client-content-sync";

interface HomeClientProps {
  initialContent: PortfolioContent;
}

export default function HomeClient({ initialContent }: HomeClientProps) {
  const content = useLivePortfolioContent(initialContent);

  return (
    <main className="relative bg-black-100 flex justify-center items-center flex-col overflow-hidden min-h-dvh w-full">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FloatingNav
          navItems={content.navItems}
          resumeLink={content.profile.resumeLink || "/resume.pdf"}
        />
        <Hero data={content.profile} />
        <BentoGrid
          gridItems={content.gridItems}
          resumeLink={content.profile.resumeLink || "/resume.pdf"}
        />
        <RecentProjects projects={content.projects} />
        <ResearchSection certificates={content.certificates} projects={content.projects} />
        <CertificateHighlights certificates={content.certificates} />
        <Experience workExperience={content.workExperience} />
        <Footer
          email={content.profile.email}
          socialMedia={content.socialMedia}
        />
      </div>
    </main>
  );
}
