"use server";

import { z } from "zod";
import { redirect } from 'next/navigation';
import { initializeFirebase } from "@/firebase";
import { addDoc, collection } from "firebase/firestore";

const bookingFormSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  serviceId: z.string(),
  date: z.date(),
  time: z.string(),
  numberOfPeople: z.coerce.number().int().positive(),
});

async function saveBooking(data: z.infer<typeof bookingFormSchema>) {
  const { firestore } = initializeFirebase();
  const bookingsCollection = collection(firestore, 'bookings');
  
  try {
    const docRef = await addDoc(bookingsCollection, {
      ...data,
      date: data.date.toISOString(), // Store date as ISO string
      createdAt: new Date().toISOString(),
      status: 'pending'
    });
    return { id: docRef.id };
  } catch (error) {
    console.error("Firebase error:", error);
    if (error instanceof Error && error.message.includes("permission-denied")) {
        throw new Error("You do not have permission to perform this action.");
    }
    throw new Error("An error occurred while saving the booking to the database.");
  }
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
