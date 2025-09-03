import { GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type EducationCardProps = {
  institution: string;
  degree: string;
  duration: string;
  description: string;
};

export function EducationCard({ institution, degree, duration, description }: EducationCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow duration-300">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle className="text-xl">{degree}</CardTitle>
            <p className="font-semibold text-primary">{institution}</p>
          </div>
          <div className="text-right flex-shrink-0 ml-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <GraduationCap className="h-5 w-5" />
              <span className="text-sm font-medium">{duration}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
