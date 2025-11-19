import Link from "next/link";
import { Utensils, Facebook, Twitter, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center space-x-2 mb-2">
              <Utensils className="h-7 w-7 text-primary" />
              <span className="font-bold font-headline text-xl">CaterEase</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-xs">
              Your partner for exceptional catering and venue booking.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 md:col-span-2">
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary">Home</Link></li>
                <li><Link href="/services" className="text-sm text-muted-foreground hover:text-primary">Services</Link></li>
                <li><Link href="/book" className="text-sm text-muted-foreground hover:text-primary">Book Now</Link></li>
                <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
                <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Services</h3>
              <ul className="space-y-2">
                <li><p className="text-sm text-muted-foreground">Corporate Catering</p></li>
                <li><p className="text-sm text-muted-foreground">Wedding Catering</p></li>
                <li><p className="text-sm text-muted-foreground">Private Parties</p></li>
                <li><p className="text-sm text-muted-foreground">Auditorium Rental</p></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-4">
                <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5 text-muted-foreground hover:text-primary" /></Link>
                <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5 text-muted-foreground hover:text-primary" /></Link>
                <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5 text-muted-foreground hover:text-primary" /></Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CaterEase. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
