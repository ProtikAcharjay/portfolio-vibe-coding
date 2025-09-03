import { ContactClient } from "@/components/contact/ContactClient";

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Get In Touch</h1>
        <p className="mt-3 text-lg text-muted-foreground sm:mt-4">
          Have a project in mind, a question, or just want to say hi? I&apos;d love to hear from you.
        </p>
      </div>
      <ContactClient />
    </div>
  );
}
