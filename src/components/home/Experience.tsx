"use client";
import { Briefcase } from "lucide-react";
import { motion } from "framer-motion";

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

export function Experience() {
  return (
    <section id="experience" className="container mx-auto px-4 md:px-6 py-12 md:py-20 scroll-mt-20">
      <h2 className="text-3xl font-bold text-center mb-12">Work Experience</h2>
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-1/2 top-0 h-full w-0.5 bg-border -translate-x-1/2" />
        {experiences.map((experience, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center justify-center mb-4 md:mb-0">
              <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                <div className="bg-card p-6 rounded-lg shadow-lg border border-transparent hover:border-primary/50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-primary">{experience.role}</h3>
                    <p className="text-sm text-muted-foreground">{experience.duration}</p>
                  </div>
                  <p className="font-semibold mb-3">{experience.company}</p>
                  <p className="text-muted-foreground">{experience.description}</p>
                </div>
              </div>
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-2 border-primary">
                <Briefcase className="h-6 w-6 text-primary" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
