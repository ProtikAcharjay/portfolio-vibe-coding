import { Briefcase } from "lucide-react";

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
    <section id="experience" className="scroll-mt-20">
      <h2 className="text-3xl font-bold text-center mb-12">Work Experience</h2>
      <div className="relative">
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-border -translate-x-1/2"></div>
        {experiences.map((exp, index) => (
          <div key={index} className="mb-12 flex items-center w-full">
            <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
              <div className={`p-6 rounded-lg shadow-md bg-card border hover:shadow-xl transition-shadow ${index % 2 === 0 ? 'text-left' : ''}`}>
                <h3 className="font-bold text-xl text-primary">{exp.role}</h3>
                <p className="font-semibold mb-1">{exp.company}</p>
                <p className="text-sm text-muted-foreground mb-3">{exp.duration}</p>
                <p className="text-sm">{exp.description}</p>
              </div>
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 bg-background p-2 rounded-full border-2 border-primary">
              <Briefcase className="h-6 w-6 text-primary" />
            </div>
            <div className={`w-1/2 ${index % 2 === 0 ? 'pl-8' : 'pr-8'}`}></div>
          </div>
        ))}
      </div>
    </section>
  );
}
