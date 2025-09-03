"use client";
import { Briefcase } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "../ui/badge";
import { cn } from "@/lib/utils";

const experiences = [
  {
    role: "Senior Full-Stack Engineer",
    company: "Innovate Inc.",
    duration: "2021 - Present",
    description: "Led the development of a new SaaS platform, improving performance by 30%. Mentored junior developers and implemented a new CI/CD pipeline.",
  },
  {
    role: "Software Engineer",
    company: "Tech Solutions Co.",
    duration: "2019 - 2021",
    description: "Developed and maintained features for a large-scale e-commerce application. Worked across the stack with React, Node.js, and PostgreSQL.",
  },
  {
    role: "Junior Developer",
    company: "Code Crafters",
    duration: "2018 - 2019",
    description: "Assisted in building client websites using WordPress and JavaScript. Gained foundational experience in web development and version control.",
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
    },
  },
};

export function Experience() {
  return (
    <motion.section 
      id="experience" 
      className="py-20 md:py-32 scroll-mt-16"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Work Experience</h2>
      <div className="relative max-w-3xl mx-auto">
        <div 
          className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2"
          aria-hidden="true"
        />
        <div className="space-y-16">
          {experiences.map((experience, index) => (
            <motion.div
              key={index}
              custom={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="relative flex items-center"
            >
                <div className="hidden md:block absolute left-1/2 -translate-x-1/2">
                    <div className="bg-background p-2 rounded-full border-2 border-primary">
                        <Briefcase className="h-6 w-6 text-primary" />
                    </div>
                </div>

              <div className={cn(
                  "w-full md:w-1/2 p-6 bg-card rounded-lg border border-border/20 shadow-sm hover:shadow-primary/20 transition-shadow duration-300",
                  index % 2 === 0 ? "md:pr-16" : "md:ml-auto md:pl-16 md:text-right"
              )}>
                <p className="text-sm text-muted-foreground mb-1">{experience.duration}</p>
                <h3 className="text-xl font-bold text-card-foreground">{experience.role}</h3>
                <p className="font-semibold text-primary mb-3">{experience.company}</p>
                <p className="text-muted-foreground text-sm text-balance">{experience.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
