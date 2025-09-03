import { About } from "@/components/home/About";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="container mx-auto px-4 md:px-6">
      <div className="flex flex-col gap-16 md:gap-24 py-12 md:py-20">
        <Hero />
        <About />
        <Experience />
        <Separator />
        <ProjectsPreview />
      </div>
    </div>
  );
}
