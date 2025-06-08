import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertContactSchema, type InsertContact } from "@shared/schema";
import { Mail, MessageCircle, Send } from "lucide-react";

export function ContactSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertContact>({
    resolver: zodResolver(insertContactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const contactMutation = useMutation({
    mutationFn: async (data: InsertContact) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. We'll get back to you soon.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/contacts"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to send message",
        description: error.message || "Please try again later",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContact) => {
    contactMutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "hello@satssolvshelter.org"
    },
    {
      icon: MessageCircle,
      title: "Social Media",
      content: "@satssolvshelter"
    },
    {
      icon: Send,
      title: "Telegram", 
      content: "t.me/satssolvshelter"
    }
  ];

  return (
    <section id="contact" className="section-padding gradient-dark">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="mb-6">
            <span className="inline-flex items-center px-6 py-3 rounded-full text-sm font-medium dark-card text-indigo-400 border slick-border neon-glow">
              Get In Touch
            </span>
          </div>
          <h2 className="font-bold text-white mb-6">Contact Us</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Have questions? Want to learn more about our mission? We'd love to hear from you and discuss how you can get involved.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Enhanced Contact Info */}
          <div className="space-y-10">
            <div className="mb-10">
              <h3 className="text-3xl font-bold text-white mb-6">Let's Connect</h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                Whether you're interested in volunteering, partnering with us, or simply want to learn more about our Bitcoin-powered approach to solving homelessness, we're here to help.
              </p>
            </div>
            
            {contactInfo.map((info, index) => (
              <div key={index} className="group">
                <div className="flex items-start space-x-6 p-8 rounded-3xl transition-all duration-300 group-hover:bg-white/5 dark-card slick-border neon-glow">
                  <div className="w-20 h-20 gradient-primary rounded-3xl flex items-center justify-center flex-shrink-0 neon-glow">
                    <info.icon className="text-white h-8 w-8" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-white mb-3">{info.title}</h4>
                    <p className="text-gray-300 text-lg">{info.content}</p>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="dark-card rounded-3xl p-10 slick-border neon-glow mt-10">
              <h4 className="font-bold text-white mb-4 text-xl">Quick Response Promise</h4>
              <p className="text-gray-300 leading-relaxed">We typically respond to all inquiries within 24 hours. For urgent matters, please reach out via Telegram for faster response times.</p>
            </div>
          </div>
          
          {/* Enhanced Contact Form */}
          <div className="dark-card rounded-3xl p-12 neon-glow slick-border">
            <div className="mb-10">
              <h3 className="text-3xl font-bold text-white mb-4">Send us a Message</h3>
              <p className="text-gray-300 text-lg">Fill out the form below and we'll get back to you soon.</p>
            </div>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div>
                <Label htmlFor="name" className="block text-sm font-bold text-white mb-4">
                  Full Name
                </Label>
                <Input
                  id="name"
                  {...form.register("name")}
                  className="w-full h-14 rounded-2xl border-2 slick-border bg-black/50 text-white placeholder:text-gray-400 focus:border-bitcoin transition-colors duration-200"
                  placeholder="Enter your full name"
                />
                {form.formState.errors.name && (
                  <p className="text-red-400 text-sm mt-3">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="email" className="block text-sm font-bold text-white mb-4">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...form.register("email")}
                  className="w-full h-14 rounded-2xl border-2 slick-border bg-black/50 text-white placeholder:text-gray-400 focus:border-bitcoin transition-colors duration-200"
                  placeholder="Enter your email address"
                />
                {form.formState.errors.email && (
                  <p className="text-red-400 text-sm mt-3">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="message" className="block text-sm font-bold text-white mb-4">
                  Message
                </Label>
                <Textarea
                  id="message"
                  rows={6}
                  {...form.register("message")}
                  className="w-full rounded-2xl border-2 slick-border bg-black/50 text-white placeholder:text-gray-400 focus:border-bitcoin transition-colors duration-200 resize-none"
                  placeholder="Tell us about your interest in our mission..."
                />
                {form.formState.errors.message && (
                  <p className="text-red-400 text-sm mt-3">
                    {form.formState.errors.message.message}
                  </p>
                )}
              </div>
              
              <Button 
                type="submit" 
                disabled={contactMutation.isPending}
                className="w-full gradient-primary text-white font-bold py-5 rounded-2xl neon-glow hover:scale-105 transition-all duration-300 group text-lg"
              >
                <span className="flex items-center justify-center">
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                  {!contactMutation.isPending && (
                    <Send className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
                  )}
                </span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
