import { EducationCard } from "@/components/education/EducationCard";

const educationHistory = [
  {
    institution: "University of Technology",
    degree: "Master of Science in Computer Science",
    duration: "2016 - 2018",
    description: "Thesis on 'Scalable Machine Learning Algorithms'. Graduated with distinction.",
  },
  {
    institution: "State University",
    degree: "Bachelor of Science in Software Engineering",
    duration: "2012 - 2016",
    description: "Focused on software architecture and design patterns. Captain of the university coding club.",
  },
  {
    institution: "Pro Coder Bootcamp",
    degree: "Advanced Full-Stack Web Development Certificate",
    duration: "2018",
    description: "Intensive 12-week program covering modern web technologies including React, Node.js, and advanced database concepts.",
  },
  {
    institution: "Cloud Guru Certifications",
    degree: "AWS Certified Solutions Architect - Associate",
    duration: "2021",
    description: "Validated technical expertise in designing and deploying scalable, highly available, and fault-tolerant systems on AWS.",
  },
];

export default function EducationPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Education & Certifications</h1>
        <p className="mt-3 text-lg text-muted-foreground sm:mt-4">
          My academic background and professional qualifications.
        </p>
      </div>
      <div className="max-w-3xl mx-auto space-y-8">
        {educationHistory.map((edu, index) => (
          <EducationCard key={index} {...edu} />
        ))}
      </div>
    </div>
  );
}
