import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function BookingSuccessPage() {
    const confirmationImage = PlaceHolderImages.find(p => p.id === 'booking-confirmation');

    return (
        <div className="container py-12 md:py-24 lg:py-32 flex items-center justify-center">
            <Card className="max-w-2xl w-full text-center shadow-lg">
                <CardHeader>
                    {confirmationImage && 
                        <div className="relative h-64 w-full mb-6">
                            <Image 
                                src={confirmationImage.imageUrl} 
                                alt={confirmationImage.description}
                                fill
                                className="object-cover rounded-t-lg"
                                data-ai-hint={confirmationImage.imageHint}
                            />
                        </div>
                    }
                    <div className="flex justify-center items-center gap-2">
                        <CheckCircle className="h-10 w-10 text-green-500"/>
                        <CardTitle className="text-3xl font-bold font-headline">Booking Request Received!</CardTitle>
                    </div>
                    <CardDescription className="text-lg pt-2">Thank you for choosing CaterEase.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <p className="text-muted-foreground">
                        We have received your booking request and our team will get back to you shortly to confirm the details. A confirmation email has been sent to the address you provided.
                    </p>
                    <p className="font-semibold">
                        If you have any immediate questions, please don't hesitate to <Link href="/contact" className="text-primary underline hover:no-underline">contact us</Link>.
                    </p>
                    <Button asChild size="lg">
                        <Link href="/">Return to Home</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
