"use client";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Code, Database, Server, Cloud, BrainCircuit, Paintbrush } from "lucide-react";

const skills = [
  { icon: Code, name: "Frontend", list: "React, Next.js, TypeScript, Tailwind CSS" },
  { icon: Server, name: "Backend", list: "Node.js, Express, Python, Django, REST APIs" },
  { icon: Database, name: "Databases", list: "PostgreSQL, MongoDB, Firebase, Redis" },
  { icon: Cloud, name: "DevOps & Deployment", list: "Docker, Kubernetes, AWS, Vercel, CI/CD" },
  { icon: BrainCircuit, name: "AI/ML", list: "Genkit, TensorFlow, PyTorch, LangChain" },
  { icon: Paintbrush, name: "Soft Skills", list: "Problem Solving, Communication, Teamwork" },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function About() {
  return (
    <motion.section 
      id="about" 
      className="py-20 md:py-32 scroll-mt-16"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <motion.h2 
        className="text-3xl md:text-4xl font-bold text-center mb-4"
        variants={itemVariants}
      >
        Skills & Expertise
      </motion.h2>
      <motion.p 
        className="text-muted-foreground text-center mb-12 max-w-3xl mx-auto text-balance"
        variants={itemVariants}
      >
        A passionate developer with a knack for building robust and scalable applications. Here&apos;s a snapshot of the technologies I command.
      </motion.p>
      <motion.ul 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        variants={sectionVariants}
      >
        {skills.map((skill) => (
          <motion.li
            key={skill.name}
            className="bg-card p-6 rounded-lg border border-border/20 shadow-sm hover:shadow-primary/20 hover:border-primary/30 transition-all duration-300"
            variants={itemVariants}
          >
            <div className="flex items-center gap-4 mb-4">
              <skill.icon className="h-8 w-8 text-primary" />
              <h3 className="text-xl font-bold text-card-foreground">{skill.name}</h3>
            </div>
            <p className="text-muted-foreground">{skill.list}</p>
          </motion.li>
        ))}
      </motion.ul>
    </motion.section>
  );
}
