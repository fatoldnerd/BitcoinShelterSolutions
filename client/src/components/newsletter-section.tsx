import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { insertNewsletterSchema, type InsertNewsletter } from "@shared/schema";

export function NewsletterSection() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertNewsletter>({
    resolver: zodResolver(insertNewsletterSchema),
    defaultValues: {
      email: "",
    },
  });

  const newsletterMutation = useMutation({
    mutationFn: async (data: InsertNewsletter) => {
      const response = await apiRequest("POST", "/api/newsletter", data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've been subscribed to our newsletter.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/newsletters"] });
    },
    onError: (error: any) => {
      toast({
        title: "Subscription failed",
        description: error.message || "Failed to subscribe to newsletter",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertNewsletter) => {
    newsletterMutation.mutate(data);
  };

  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 via-charcoal to-gray-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-32 h-32 bg-bitcoin rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <div className="mb-8">
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-white/10 text-white border border-white/20 mb-6">
            <span className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></span>
            Monthly Updates
          </span>
          <h3 className="text-4xl lg:text-5xl font-bold text-white mb-6">Stay Updated</h3>
          <p className="text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Get exclusive monthly insights on our progress, treasury performance, housing milestones, and impact stories directly in your inbox.
          </p>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-2xl max-w-lg mx-auto">
          <form 
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-4"
          >
            <div className="relative">
              <Input
                type="email" 
                placeholder="Enter your email address" 
                className="w-full h-14 rounded-xl bg-white text-charcoal placeholder:text-gray-500 border-0 focus:ring-2 focus:ring-bitcoin text-lg px-6"
                {...form.register("email")}
              />
            </div>
            
            <Button 
              type="submit"
              disabled={newsletterMutation.isPending}
              className="w-full gradient-primary text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 text-lg"
            >
              {newsletterMutation.isPending ? "Subscribing..." : "Subscribe to Updates"}
            </Button>
            
            {form.formState.errors.email && (
              <p className="text-red-400 text-sm mt-3">
                {form.formState.errors.email.message}
              </p>
            )}
          </form>
          
          <div className="mt-6 flex items-center justify-center space-x-6 text-white/80 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Monthly updates</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              <span>No spam</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
              <span>Unsubscribe anytime</span>
            </div>
          </div>
        </div>
        
        {/* Stats preview */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
          <div className="text-center text-white">
            <div className="text-2xl font-bold mb-1">1,200+</div>
            <div className="text-white/80 text-sm">Subscribers</div>
          </div>
          <div className="text-center text-white">
            <div className="text-2xl font-bold mb-1">Monthly</div>
            <div className="text-white/80 text-sm">Reports</div>
          </div>
          <div className="text-center text-white">
            <div className="text-2xl font-bold mb-1">100%</div>
            <div className="text-white/80 text-sm">Transparent</div>
          </div>
        </div>
      </div>
    </section>
  );
}
