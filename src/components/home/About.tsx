import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Database, Server, Cloud, BrainCircuit, Paintbrush } from "lucide-react";

const skills = [
  { icon: Code, name: "Frontend", list: "React, Next.js, TypeScript, Tailwind CSS, Redux" },
  { icon: Server, name: "Backend", list: "Node.js, Express, Python, Django, REST APIs" },
  { icon: Database, name: "Databases", list: "PostgreSQL, MongoDB, Firebase, Redis" },
  { icon: Cloud, name: "DevOps", list: "Docker, Kubernetes, AWS, Vercel, CI/CD" },
  { icon: BrainCircuit, name: "AI/ML", list: "Genkit, TensorFlow, PyTorch, LangChain" },
  { icon: Paintbrush, name: "Soft Skills", list: "Problem Solving, Communication, Teamwork" },
];

export function About() {
  return (
    <section id="about" className="scroll-mt-20">
      <h2 className="text-3xl font-bold text-center mb-2">About Me & Skills</h2>
      <p className="text-muted-foreground text-center mb-8 max-w-2xl mx-auto">
        A passionate developer with a knack for building robust and scalable applications. Here&apos;s a look at the technologies I work with.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map((skill, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">{skill.name}</CardTitle>
              <skill.icon className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {skill.list.split(', ').map((item) => (
                   <Badge key={item} variant="secondary">{item}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
