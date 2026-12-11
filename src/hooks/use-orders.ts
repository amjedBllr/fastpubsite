import { useMutation } from "@tanstack/react-query";
import { z } from "zod";

export const insertOrderSchema = z.object({
  fullName: z.string().min(2, "Your name is required"),
  email: z.string().email("Valid email is required"),
  company: z.string().optional(),
  phone: z.string().optional(),
  projectType: z.enum(["web", "design", "ai", "other"]),
  brief: z.string().min(10, "Please add a little more detail about the project"),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  notes: z.string().optional(),
});

export type OrderInput = z.infer<typeof insertOrderSchema>;

export function useCreateOrder() {
  return useMutation({
    mutationFn: async (data: OrderInput) => {
      // Validate
      const validated = insertOrderSchema.parse(data);
      
      // Mock API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      console.log("[Demo only] Project inquiry preview:", validated);
      
      return {
        id: Math.floor(Math.random() * 10000),
        ...validated,
        status: "pending",
        createdAt: new Date().toISOString()
      };
    },
  });
}
