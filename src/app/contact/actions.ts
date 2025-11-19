"use server";

import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10),
});

// This is a mock function. In a real app, this might send an email or save to a CRM.
async function processContactMessage(data: z.infer<typeof contactFormSchema>) {
  console.log("Processing contact message:", data);
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Simulate a potential failure
  if (data.email.includes("fail")) {
    throw new Error("Could not send message. Please try again later.");
  }

  return { success: true };
}

export async function handleContactMessage(data: unknown) {
  const parsedData = contactFormSchema.safeParse(data);

  if (!parsedData.success) {
    console.error("Validation failed:", parsedData.error);
    return { error: "Invalid data provided. Please check the form and try again." };
  }

  try {
    await processContactMessage(parsedData.data);
    return { success: true };
  } catch (error) {
    console.error("Error processing message:", error);
    if (error instanceof Error) {
        return { error: error.message };
    }
    return { error: "An unexpected error occurred. Please try again." };
  }
}
