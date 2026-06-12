import { Link } from "wouter";
import { GraduationCap, Mail, Phone, MapPin, Linkedin } from "lucide-react";
import { SiX, SiInstagram, SiYoutube } from "react-icons/si";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-auto">
      <div className="container max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <GraduationCap className="h-7 w-7 text-primary" />
              <span className="font-bold text-xl">ScholarShip AI</span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your trusted companion to finding the right scholarships and government schemes. Empowering Indian students to achieve their educational dreams.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <SiX className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <SiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <SiYoutube className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/scholarships" className="hover:text-primary transition-colors">Find Scholarships</Link></li>
              <li><Link href="/schemes" className="hover:text-primary transition-colors">Government Schemes</Link></li>
              <li><Link href="/eligibility" className="hover:text-primary transition-colors">Eligibility Checker</Link></li>
              <li><Link href="/resources" className="hover:text-primary transition-colors">Resources & Hub</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                <span>Connaught Place, New Delhi, 110001, India</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary shrink-0" />
                <span>+91-11-2345-6789</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>support@scholarshipai.in</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} ScholarShip AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
