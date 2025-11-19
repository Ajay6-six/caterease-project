import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Leaf, Award, HeartHandshake } from "lucide-react";

export default function AboutPage() {
  const teamImage = PlaceHolderImages.find(p => p.id === 'about-team');
  
  return (
    <div className="bg-background">
      <section className="py-12 md:py-20 lg:py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
              About CaterEase
            </h1>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
              Crafting unforgettable experiences with passion and precision since 2010.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 lg:py-24 bg-secondary/50">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">Our Mission</div>
              <h2 className="text-3xl font-bold tracking-tighter font-headline">Bringing Your Vision to Life</h2>
              <p className="text-muted-foreground">
                At CaterEase, our mission is simple: to provide exceptional catering and event services that exceed our clients' expectations. We believe every event is unique and deserves a personalized touch. From the initial planning stages to the final execution, our team is dedicated to creating seamless, stress-free, and memorable occasions.
              </p>
              <p className="text-muted-foreground">
                We are committed to using the freshest, locally-sourced ingredients, and our culinary team continuously innovates to create delicious and inspiring menus. Your satisfaction is our top priority, and we pride ourselves on our attention to detail, professionalism, and passion for hospitality.
              </p>
            </div>
            {teamImage && (
              <div className="relative h-80 md:h-96 w-full rounded-lg overflow-hidden shadow-lg">
                <Image
                  src={teamImage.imageUrl}
                  alt={teamImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={teamImage.imageHint}
                />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 lg:py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Our Core Values</h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
              The principles that guide every event we cater.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center space-y-3">
              <div className="p-4 bg-accent rounded-full">
                <Award className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold font-headline">Excellence</h3>
              <p className="text-muted-foreground">We strive for perfection in every dish we serve and every event we manage.</p>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <div className="p-4 bg-accent rounded-full">
                <HeartHandshake className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold font-headline">Hospitality</h3>
              <p className="text-muted-foreground">We treat every client and guest with warmth, respect, and unparalleled service.</p>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <div className="p-4 bg-accent rounded-full">
                <Leaf className="h-8 w-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold font-headline">Sustainability</h3>
              <p className="text-muted-foreground">We are committed to responsible sourcing and minimizing our environmental impact.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 lg:py-24 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Let's Create Something Special Together</h2>
          <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl my-4">
            Ready to start planning? Our team is excited to hear your ideas.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="secondary">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
