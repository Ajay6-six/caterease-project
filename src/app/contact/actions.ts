"use server";

import { z } from "zod";
import { initializeFirebase } from "@/firebase";
import { addDoc, collection } from "firebase/firestore";

const contactFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  subject: z.string().min(3),
  message: z.string().min(10),
});

async function processContactMessage(data: z.infer<typeof contactFormSchema>) {
  const { firestore } = initializeFirebase();
  const messagesCollection = collection(firestore, 'messages');

  try {
    await addDoc(messagesCollection, {
      ...data,
      createdAt: new Date().toISOString(),
    });
    return { success: true };
  } catch (error) {
    console.error("Firebase error:", error);
    if (error instanceof Error && error.message.includes("permission-denied")) {
        throw new Error("You do not have permission to perform this action.");
    }
    throw new Error("An error occurred while sending your message.");
  }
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
