import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { ArrowRight, UtensilsCrossed, CalendarCheck, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/lib/data";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const serviceImage1 = PlaceHolderImages.find(p => p.id === 'service1');
  const serviceImage2 = PlaceHolderImages.find(p => p.id === 'service2');
  const serviceImage3 = PlaceHolderImages.find(p => p.id === 'service3');
  const testimonialAvatar = PlaceHolderImages.find(p => p.id === 'testimonial-avatar');

  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative w-full h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 p-4 md:p-6 space-y-4 md:space-y-6">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Effortless Elegance, Unforgettable Events
          </h1>
          <p className="max-w-[700px] mx-auto text-lg md:text-xl text-primary-foreground/90">
            CaterEase offers premium catering and venue solutions tailored to make your special occasions perfect.
          </p>
          <Link href="/book">
            <Button size="lg" className="transition-transform duration-300 hover:scale-105">
              Book Now <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">Our Services</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">What We Offer</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                From intimate gatherings to grand celebrations, we provide exceptional food, professional staff, and stunning venues.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-12">
            <div className="grid gap-1 text-center">
              <UtensilsCrossed className="h-10 w-10 mx-auto text-primary" />
              <h3 className="text-xl font-bold font-headline">Gourmet Catering</h3>
              <p className="text-muted-foreground">Exquisite menus crafted from the freshest ingredients to delight your guests.</p>
            </div>
            <div className="grid gap-1 text-center">
              <CalendarCheck className="h-10 w-10 mx-auto text-primary" />
              <h3 className="text-xl font-bold font-headline">Elegant Auditoriums</h3>
              <p className="text-muted-foreground">Versatile and beautiful spaces perfect for any event, from weddings to conferences.</p>
            </div>
            <div className="grid gap-1 text-center">
              <Users className="h-10 w-10 mx-auto text-primary" />
              <h3 className="text-xl font-bold font-headline">Professional Staff</h3>
              <p className="text-muted-foreground">Our experienced team ensures your event runs smoothly from start to finish.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Featured Options</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore some of our most popular catering and venue packages.
            </p>
          </div>
          <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-12">
            {services.slice(0, 3).map((service, index) => {
              const image = [serviceImage1, serviceImage2, serviceImage3][index];
              return (
                <Card key={service.id} className="overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 flex flex-col">
                  {image && 
                    <div className="relative h-56 w-full">
                      <Image src={image.imageUrl} alt={service.name} fill className="object-cover" data-ai-hint={image.imageHint} />
                    </div>
                  }
                  <CardHeader>
                    <CardTitle className="font-headline">{service.name}</CardTitle>
                    <CardDescription>{service.type}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p>{service.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Link href="/services" className="w-full">
                      <Button variant="secondary" className="w-full">
                        Learn More
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-background">
        <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">What Our Clients Say</h2>
            <blockquote className="max-w-3xl mx-auto text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              "CaterEase made our wedding day absolutely perfect. The food was incredible, and the staff was so attentive. We couldn't have asked for a better experience. Highly recommended!"
            </blockquote>
          </div>
          <div className="flex justify-center items-center space-x-4">
            {testimonialAvatar && 
                <Image src={testimonialAvatar.imageUrl} width={60} height={60} alt="Testimonial Avatar" className="rounded-full" data-ai-hint={testimonialAvatar.imageHint} />
            }
            <div>
              <p className="font-semibold">Jane & John Doe</p>
              <p className="text-sm text-muted-foreground">Wedding, June 2023</p>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 flex flex-col items-center text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Ready to Plan Your Perfect Event?</h2>
          <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl my-4">
            Let us handle the details so you can enjoy the moment. Get in touch with our team today.
          </p>
          <Link href="/book">
            <Button size="lg" variant="secondary" className="transition-transform duration-300 hover:scale-105">
              Book Your Service Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
