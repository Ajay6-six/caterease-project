"use server";

import { z } from "zod";
import { redirect } from 'next/navigation'

const bookingFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  serviceId: z.string(),
  date: z.date(),
  time: z.string(),
  numberOfPeople: z.coerce.number().int().positive(),
});

// This is a mock function. In a real app, this would save to a database.
async function saveBooking(data: z.infer<typeof bookingFormSchema>) {
  console.log("Saving booking:", data);
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Simulate a potential failure
  if (data.email.includes("fail")) {
    throw new Error("Database connection failed. Please try again.");
  }

  // Return a mock booking ID
  return { id: `booking_${Math.random().toString(36).substr(2, 9)}` };
}

export async function handleBooking(data: unknown) {
  const parsedData = bookingFormSchema.safeParse(data);

  if (!parsedData.success) {
    console.error("Validation failed:", parsedData.error);
    return { error: "Invalid data provided. Please check the form and try again." };
  }

  try {
    await saveBooking(parsedData.data);
  } catch (error) {
    console.error("Error saving booking:", error);
    if (error instanceof Error) {
        return { error: error.message };
    }
    return { error: "An unexpected error occurred during booking. Please try again later." };
  }
  
  redirect('/book/success');
}
