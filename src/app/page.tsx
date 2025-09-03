import { About } from "@/components/home/About";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";

export default function Home() {
  return (
    <div className="container max-w-screen-2xl">
        <Hero />
        <About />
        <Experience />
        <ProjectsPreview />
    </div>
  );
}
