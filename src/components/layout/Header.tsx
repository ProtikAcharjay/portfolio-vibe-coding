"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
];

const MotionLink = motion(Link);

export default function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="font-bold text-lg">
          FolioForge
        </Link>
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative transition-colors hover:text-primary",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.label}
              {pathname === link.href && (
                <motion.span
                  layoutId="underline"
                  className="absolute left-0 top-full block h-[2px] w-full bg-primary"
                />
              )}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
           <Button asChild size="sm" className="hidden sm:flex">
            <Link href="/contact">Hire Me</Link>
          </Button>
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="absolute top-0 left-0 w-full bg-background/95 backdrop-blur-sm md:hidden z-40"
          >
            <div className="container flex h-16 items-center justify-between">
               <Link href="/" className="font-bold text-lg">
                FolioForge
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <nav className="flex flex-col items-center space-y-6 py-8">
              {navLinks.map((link) => (
                <MotionLink
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg transition-colors hover:text-primary",
                    pathname === link.href ? "text-primary font-bold" : "text-muted-foreground"
                  )}
                >
                  {link.label}
                </MotionLink>
              ))}
                <Button asChild size="sm" onClick={() => setIsOpen(false)}>
                    <Link href="/contact">Hire Me</Link>
                </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
