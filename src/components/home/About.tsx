"use client";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Code, Database, Server, Cloud, BrainCircuit, Paintbrush } from "lucide-react";

const skills = [
  { icon: Code, name: "Frontend", list: "React, Next.js, TypeScript, Tailwind CSS, Redux" },
  { icon: Server, name: "Backend", list: "Node.js, Express, Python, Django, REST APIs" },
  { icon: Database, name: "Databases", list: "PostgreSQL, MongoDB, Firebase, Redis" },
  { icon: Cloud, name: "DevOps", list: "Docker, Kubernetes, AWS, Vercel, CI/CD" },
  { icon: BrainCircuit, name: "AI/ML", list: "Genkit, TensorFlow, PyTorch, LangChain" },
  { icon: Paintbrush, name: "Soft Skills", list: "Problem Solving, Communication, Teamwork" },
];

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 100,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 * index,
    },
  }),
};

export function About() {
  return (
    <section id="about" className="container mx-auto px-4 md:px-6 py-12 md:py-20 scroll-mt-20">
      <h2 className="text-3xl font-bold text-center mb-2">About Me & Skills</h2>
      <p className="text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
        A passionate developer with a knack for building robust and scalable applications. Here&apos;s a snapshot of the technologies and skills I command.
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {skills.map((skill, index) => (
          <motion.li
            key={index}
            className="bg-card p-6 rounded-lg border border-transparent hover:border-primary/50 transition-colors duration-300"
            variants={fadeInAnimationVariants}
            initial="initial"
            whileInView="animate"
            viewport={{
              once: true,
            }}
            custom={index}
          >
            <div className="flex items-center gap-4 mb-4">
              <skill.icon className="h-8 w-8 text-primary" />
              <h3 className="text-xl font-bold">{skill.name}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skill.list.split(', ').map((item) => (
                 <Badge key={item} variant="secondary" className="text-sm">{item}</Badge>
              ))}
            </div>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
