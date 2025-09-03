"use client"
import Link from "next/link";
import { ProjectCard } from "../projects/ProjectCard";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";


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

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function ProjectsPreview() {
  return (
    <motion.section 
        id="projects-preview" 
        className="py-20 md:py-32"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
    >
      <motion.h2 
        className="text-3xl md:text-4xl font-bold text-center mb-12"
        variants={itemVariants}
    >
        Featured Projects
    </motion.h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {previewProjects.map((project, i) => (
          <motion.div key={project.title} variants={itemVariants}>
            <ProjectCard {...project} />
          </motion.div>
        ))}
      </div>
      <motion.div className="text-center" variants={itemVariants}>
        <Button asChild variant="outline" size="lg">
          <Link href="/projects">
            View All Projects <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </motion.div>
    </motion.section>
  );
}
