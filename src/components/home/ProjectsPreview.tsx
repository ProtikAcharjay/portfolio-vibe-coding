import Link from "next/link";
import { ProjectCard } from "../projects/ProjectCard";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

const previewProjects = [
  {
    title: "Project Alpha",
    description: "A full-featured project management tool designed to streamline team collaboration and task tracking.",
    imageUrl: "https://picsum.photos/600/400",
    imageHint: "dashboard analytics",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Beta",
    description: "An e-commerce platform with a custom checkout experience and real-time inventory management.",
    imageUrl: "https://picsum.photos/600/400?random=1",
    imageHint: "ecommerce website",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Gamma",
    description: "A mobile-first social media application for sharing short-form video content, built with a focus on performance.",
    imageUrl: "https://picsum.photos/600/400?random=2",
    imageHint: "mobile app",
    tags: ["React Native", "Firebase", "Express"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export function ProjectsPreview() {
  return (
    <section id="projects-preview">
      <h2 className="text-3xl font-bold text-center mb-8">Featured Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {previewProjects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
      <div className="text-center">
        <Button asChild variant="outline" size="lg">
          <Link href="/projects">
            View All Projects <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
