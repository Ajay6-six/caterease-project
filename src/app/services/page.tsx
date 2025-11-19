import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { services } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { CheckCircle, Users, Utensils } from "lucide-react";

export default function ServicesPage() {
  const cateringServices = services.filter((s) => s.type === "Catering");
  const auditoriumServices = services.filter((s) => s.type === "Auditorium");

  return (
    <div className="bg-background">
      <section className="py-12 md:py-20 lg:py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline">
              Our Premier Services
            </h1>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl">
              Discover the perfect solution for your next event. We offer a
              range of catering and venue options to suit any occasion.
            </p>
          </div>
        </div>
      </section>

      <section id="catering" className="py-12 md:py-20 bg-secondary/50">
        <div className="container px-4 md:px-6">
          <div className="flex items-center gap-4 mb-10">
            <Utensils className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold tracking-tight font-headline">
              Catering Services
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cateringServices.map((service) => {
              const image = PlaceHolderImages.find(
                (p) => p.id === service.imageId
              );
              return (
                <Card key={service.id} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  {image && (
                    <div className="relative h-60 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={service.name}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline">{service.name}</CardTitle>
                    <CardDescription>{service.price}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-4">
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                    <Link href="/book" className="w-full">
                      <Button className="w-full">Book This Service</Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section id="auditoriums" className="py-12 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="flex items-center gap-4 mb-10">
            <Users className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold tracking-tight font-headline">
              Auditorium Rentals
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {auditoriumServices.map((service) => {
              const image = PlaceHolderImages.find(
                (p) => p.id === service.imageId
              );
              return (
                <Card key={service.id} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                   {image && (
                    <div className="relative h-60 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={service.name}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="font-headline">{service.name}</CardTitle>
                        <CardDescription>{service.price}</CardDescription>
                      </div>
                      <Badge variant="outline">{service.capacity}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow space-y-4">
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                    {service.features && (
                      <div className="space-y-2">
                        <h4 className="font-semibold">Key Features:</h4>
                        <ul className="space-y-1">
                          {service.features.map((feature, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle className="h-4 w-4 text-accent" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                     <Link href="/book" className="w-full">
                      <Button className="w-full mt-4">Book This Venue</Button>
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
