import { Button } from "@/components/ui/button";
import { ArrowRight, FileDown } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100vh-10rem)] items-center">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem] dark:bg-zinc-950 dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)]"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col gap-4 text-center md:text-left">
          <Badge variant="outline" className="w-fit mx-auto md:mx-0">
            Available for freelance work
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
            Hi, I&apos;m Alex Doe, a <span className="text-primary">Full-Stack</span> Developer
          </h1>
          <p className="text-lg text-muted-foreground">
            I craft elegant, high-performance web applications from concept to deployment. Passionate about clean code and delightful user experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 justify-center md:justify-start">
            <Button asChild size="lg">
              <Link href="/contact">
                Get In Touch <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="/resume.pdf" download>
                Download CV <FileDown className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
        <div className="relative w-full max-w-sm mx-auto">
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl"></div>
          <Image
            src="https://picsum.photos/500/500"
            alt="Alex Doe"
            width={500}
            height={500}
            data-ai-hint="professional headshot"
            className="rounded-full object-cover border-4 border-card relative z-10"
          />
        </div>
      </div>
    </section>
  );
}
