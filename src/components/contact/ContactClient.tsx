"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { suggestAndCheckFields } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Loader2, Lightbulb, ShieldAlert } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  subject: z.string().min(5, "Subject must be at least 5 characters."),
  message: z.string().min(10, "Message must be at least 10 characters."),
});

const aiHelperSchema = z.object({
  fields: z.string().min(1, "Please enter at least one field name."),
});

type AiHelperOutput = {
  suggestedFields: string[];
  phishingCheckResults: string[];
};

export function ContactClient() {
  const { toast } = useToast();
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AiHelperOutput | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const aiForm = useForm<z.infer<typeof aiHelperSchema>>({
    resolver: zodResolver(aiHelperSchema),
    defaultValues: { fields: "name, email, message" },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Message Sent!",
      description: "Thank you for reaching out. I'll get back to you soon.",
    });
    form.reset();
  }

  async function onAiSubmit(values: z.infer<typeof aiHelperSchema>) {
    setIsAiLoading(true);
    setAiResult(null);
    try {
      const fieldsArray = values.fields.split(",").map((f) => f.trim());
      const result = await suggestAndCheckFields(fieldsArray);
      setAiResult(result);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Analysis Failed",
        description: "Could not get suggestions. Please try again.",
      });
    } finally {
      setIsAiLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <Card>
        <CardHeader>
          <CardTitle>Contact Me</CardTitle>
          <CardDescription>Fill out the form below to send me a message.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField control={form.control} name="name" render={({ field }) => (
                <FormItem><FormLabel>Name</FormLabel><FormControl><Input placeholder="Your Name" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem><FormLabel>Email</FormLabel><FormControl><Input placeholder="your.email@example.com" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="subject" render={({ field }) => (
                <FormItem><FormLabel>Subject</FormLabel><FormControl><Input placeholder="Project Inquiry" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={form.control} name="message" render={({ field }) => (
                <FormItem><FormLabel>Message</FormLabel><FormControl><Textarea placeholder="Your message..." {...field} rows={5} /></FormControl><FormMessage /></FormItem>
              )} />
              <Button type="submit" disabled={form.formState.isSubmitting}>
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Send Message
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>AI Form Field Helper</CardTitle>
          <CardDescription>
            Enter your desired form fields (comma-separated) to get AI-powered suggestions and a phishing check.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...aiForm}>
            <form onSubmit={aiForm.handleSubmit(onAiSubmit)} className="space-y-4">
              <FormField control={aiForm.control} name="fields" render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Form Fields</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., name, email, password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
              <Button type="submit" disabled={isAiLoading}>
                {isAiLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Analyze Fields
              </Button>
            </form>
          </Form>
          {aiResult && (
            <div className="mt-6 space-y-4">
              <div>
                <h4 className="font-semibold flex items-center gap-2 mb-2"><Lightbulb className="h-5 w-5 text-primary" />Suggested Fields</h4>
                {aiResult.suggestedFields.length > 0 ? (
                  <ul className="list-disc list-inside text-sm text-muted-foreground">
                    {aiResult.suggestedFields.map((field, i) => <li key={i}>{field}</li>)}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">No new fields suggested.</p>
                )}
              </div>
              <div>
                <h4 className="font-semibold flex items-center gap-2 mb-2"><ShieldAlert className="h-5 w-5 text-destructive" />Phishing Analysis</h4>
                {aiResult.phishingCheckResults.length > 0 ? (
                   <ul className="list-disc list-inside text-sm text-muted-foreground">
                    {aiResult.phishingCheckResults.map((result, i) => <li key={i}>{result}</li>)}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">No phishing concerns detected.</p>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
