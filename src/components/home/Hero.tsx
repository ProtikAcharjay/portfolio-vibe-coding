"use client";

import { Button } from "@/components/ui/button";
import { ArrowDown, Download } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const Grid = () => {
  return (
    <div className="absolute top-0 left-0 w-full h-full -z-10">
      <div className="absolute w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>
       <div className="absolute inset-0 bg-gradient-to-b from-background to-transparent" />
    </div>
  );
};


export function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center py-20 md:py-32">
       <Grid />
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="text-center"
        >
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-balance">
                Hi, I'm Alex Doe, a{" "}
                <span className="bg-gradient-to-r from-primary via-purple-500 to-blue-500 bg-clip-text text-transparent">
                    Full-Stack Developer
                </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
                I build beautiful, high-performance web applications from concept to deployment. Passionate about clean code and delightful user experiences.
            </p>
        </motion.div>
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeInOut" }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-8"
        >
            <Button asChild size="lg">
                <Link href="#about">
                    About Me <ArrowDown className="ml-2 h-5 w-5" />
                </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
                <a href="/resume.pdf" download>
                    Download CV <Download className="ml-2 h-5 w-5" />
                </a>
            </Button>
        </motion.div>
    </section>
  );
}
