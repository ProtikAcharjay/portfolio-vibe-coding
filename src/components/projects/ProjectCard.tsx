import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

type ProjectCardProps = {
  title: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
};

export function ProjectCard({
  title,
  description,
  imageUrl,
  imageHint,
  tags,
  liveUrl,
  githubUrl,
}: ProjectCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden border border-border/20 shadow-sm hover:shadow-primary/20 transition-shadow duration-300 group">
       <div className="aspect-video overflow-hidden relative">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            data-ai-hint={imageHint}
          />
        </div>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground text-sm mb-4 text-balance">{description}</p>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        {githubUrl && (
          <Button variant="outline" size="icon" asChild>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`${title} Github repository`}>
              <Github className="h-4 w-4" />
            </a>
          </Button>
        )}
        {liveUrl && (
          <Button variant="default" asChild>
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`${title} live demo`}>
              Live Demo <ExternalLink className="h-4 w-4 ml-2" />
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
