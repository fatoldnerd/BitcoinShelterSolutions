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
    <section id="contact" className="section-padding surface">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="mb-4">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">
              Get In Touch
            </span>
          </div>
          <h2 className="font-bold text-charcoal mb-6">Contact Us</h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto leading-relaxed">
            Have questions? Want to learn more about our mission? We'd love to hear from you and discuss how you can get involved.
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-charcoal mb-4">Let's Connect</h3>
              <p className="text-text-light leading-relaxed">
                Whether you're interested in volunteering, partnering with us, or simply want to learn more about our Bitcoin-powered approach to solving homelessness, we're here to help.
              </p>
            </div>
            
            {contactInfo.map((info, index) => (
              <div key={index} className="group">
                <div className="flex items-start space-x-6 p-6 rounded-2xl transition-all duration-300 group-hover:bg-white group-hover:shadow-lg">
                  <div className="w-16 h-16 gradient-primary rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <info.icon className="text-white h-7 w-7" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-charcoal mb-2">{info.title}</h4>
                    <p className="text-text-light text-lg">{info.content}</p>
                  </div>
                </div>
              </div>
            ))}
            
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mt-8">
              <h4 className="font-bold text-charcoal mb-4">Quick Response Promise</h4>
              <p className="text-text-light">We typically respond to all inquiries within 24 hours. For urgent matters, please reach out via Telegram for faster response times.</p>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-charcoal mb-2">Send us a Message</h3>
              <p className="text-text-light">Fill out the form below and we'll get back to you soon.</p>
            </div>
            
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <Label htmlFor="name" className="block text-sm font-semibold text-charcoal mb-3">
                  Full Name
                </Label>
                <Input
                  id="name"
                  {...form.register("name")}
                  className="w-full h-12 rounded-xl border-2 border-gray-200 focus:border-bitcoin transition-colors duration-200"
                  placeholder="Enter your full name"
                />
                {form.formState.errors.name && (
                  <p className="text-red-500 text-sm mt-2">
                    {form.formState.errors.name.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="email" className="block text-sm font-semibold text-charcoal mb-3">
                  Email Address
                </Label>
                <Input
                  id="email"
                  type="email"
                  {...form.register("email")}
                  className="w-full h-12 rounded-xl border-2 border-gray-200 focus:border-bitcoin transition-colors duration-200"
                  placeholder="Enter your email address"
                />
                {form.formState.errors.email && (
                  <p className="text-red-500 text-sm mt-2">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>
              
              <div>
                <Label htmlFor="message" className="block text-sm font-semibold text-charcoal mb-3">
                  Message
                </Label>
                <Textarea
                  id="message"
                  rows={5}
                  {...form.register("message")}
                  className="w-full rounded-xl border-2 border-gray-200 focus:border-bitcoin transition-colors duration-200 resize-none"
                  placeholder="Tell us about your interest in our mission..."
                />
                {form.formState.errors.message && (
                  <p className="text-red-500 text-sm mt-2">
                    {form.formState.errors.message.message}
                  </p>
                )}
              </div>
              
              <Button 
                type="submit" 
                disabled={contactMutation.isPending}
                className="w-full gradient-primary text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
              >
                <span className="flex items-center justify-center">
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                  {!contactMutation.isPending && (
                    <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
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
