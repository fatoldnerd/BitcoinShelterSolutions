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
    <section className="py-16 bg-gradient-to-r from-gray-800 to-charcoal">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-3xl font-bold text-white mb-4">Stay Updated</h3>
        <p className="text-xl text-gray-300 mb-8">
          Get monthly updates on our progress, treasury performance, and housing milestones
        </p>
        <form 
          onSubmit={form.handleSubmit(onSubmit)}
          className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
        >
          <Input
            type="email" 
            placeholder="Enter your email" 
            className="flex-1 text-charcoal"
            {...form.register("email")}
          />
          <Button 
            type="submit"
            disabled={newsletterMutation.isPending}
            className="bg-bitcoin hover:bg-bitcoin-dark text-white px-6 py-3"
          >
            {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
          </Button>
        </form>
        {form.formState.errors.email && (
          <p className="text-red-400 text-sm mt-2">
            {form.formState.errors.email.message}
          </p>
        )}
      </div>
    </section>
  );
}
