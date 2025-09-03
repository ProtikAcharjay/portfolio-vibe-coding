import { ProjectCard } from "@/components/projects/ProjectCard";

const allProjects = [
  {
    title: "Project Alpha",
    description: "A full-featured project management tool designed to streamline team collaboration and task tracking.",
    imageUrl: "https://picsum.photos/600/400?random=10",
    imageHint: "dashboard analytics",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Beta",
    description: "An e-commerce platform with a custom checkout experience and real-time inventory management.",
    imageUrl: "https://picsum.photos/600/400?random=11",
    imageHint: "ecommerce website",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Gamma",
    description: "A mobile-first social media application for sharing short-form video content, built with a focus on performance.",
    imageUrl: "https://picsum.photos/600/400?random=12",
    imageHint: "mobile app",
    tags: ["React Native", "Firebase", "Express"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Delta",
    description: "A data visualization dashboard for IoT sensor data, providing real-time analytics and alerts.",
    imageUrl: "https://picsum.photos/600/400?random=13",
    imageHint: "data dashboard",
    tags: ["D3.js", "Python", "Flask", "WebSocket"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Epsilon",
    description: "An AI-powered chatbot for customer service, integrated with multiple messaging platforms.",
    imageUrl: "https://picsum.photos/600/400?random=14",
    imageHint: "chatbot interface",
    tags: ["Genkit", "Dialogflow", "Node.js", "Next.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Project Zeta",
    description: "A CMS-driven blog platform with markdown support and static site generation for optimal performance.",
    imageUrl: "https://picsum.photos/600/400?random=15",
    imageHint: "blog article",
    tags: ["Gatsby", "GraphQL", "Contentful"],
    liveUrl: "#",
    githubUrl: "#",
  },
];

export default function ProjectsPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">My Work & Projects</h1>
        <p className="mt-3 text-lg text-muted-foreground sm:mt-4">
          A collection of projects I&apos;ve built, from personal experiments to client work.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {allProjects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </div>
  );
}
