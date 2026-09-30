import { AboutSection } from "@/components/profile/about-section";
import { ExperienceSection } from "@/components/profile/experience-section";
import { ProjectsSection } from "@/components/profile/projects-section";
import { ResumeSection } from "@/components/profile/resume-section";
import { EducationSection } from "@/components/profile/education-section";
import { SkillsSection } from "@/components/profile/skills-section";
import { GithubSection } from "@/components/profile/github-section";
import { Footer } from "@/components/layout/footer";

export default function SinglePagePortfolio() {
  return (
    <div className="flex flex-col w-full flex-1">
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <GithubSection />
      <ResumeSection />
      <EducationSection />
      <SkillsSection />
      <Footer />
    </div>
  );
}
