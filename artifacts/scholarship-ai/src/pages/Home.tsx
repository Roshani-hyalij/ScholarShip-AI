import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, Building2, CheckCircle, FileText, Bookmark, Users, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import heroImage from "@/assets/hero-illustration.png";
import student1 from "@/assets/student-1.png";
import student2 from "@/assets/student-2.png";
import student3 from "@/assets/student-3.png";
import student4 from "@/assets/student-4.png";

function Counter({ end, suffix = "", duration = 2000 }: { end: number, suffix?: string, duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <span className="text-3xl font-bold tracking-tighter">{count}{suffix}</span>;
}

export default function Home() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  const features = [
    { title: "Scholarship Finder", desc: "Browse 15,000+ verified scholarships across India.", icon: <GraduationCap className="w-6 h-6" />, link: "/scholarships" },
    { title: "Government Schemes", desc: "Discover state and central educational schemes.", icon: <Building2 className="w-6 h-6" />, link: "/schemes" },
    { title: "Eligibility Checker", desc: "Answer 7 simple questions to find your perfect match.", icon: <CheckCircle className="w-6 h-6" />, link: "/eligibility" },
    { title: "Application Guide", desc: "Step-by-step guides, document checklists, and tips.", icon: <FileText className="w-6 h-6" />, link: "/resources" },
  ];

  const testimonials = [
    { name: "Rahul S.", state: "Maharashtra", text: "ScholarShip AI helped me find the PM Scholarship Scheme. I had no idea I was eligible! The process was so simple.", image: student1 },
    { name: "Priya M.", state: "Tamil Nadu", text: "As a single girl child, finding the right PG scholarship was tough. This platform guided me step by step.", image: student2 },
    { name: "Amit K.", state: "Delhi", text: "The eligibility checker saved me weeks of research. It accurately matched me with a science fellowship.", image: student3 },
    { name: "Sneha R.", state: "Karnataka", text: "I love the dashboard feature. Keeping track of deadlines has never been this easy.", image: student4 },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background pt-16 md:pt-24 lg:pt-32 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background -z-10" />
        <div className="container px-4 md:px-8 max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-secondary text-secondary-foreground">
              Empowering Indian Students
            </div>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
              Find Scholarships & Government Schemes in Seconds
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Get personalized scholarship recommendations powered by AI — tailored to your state, category, and academic profile. Stop searching, start applying.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Button size="lg" className="h-12 px-8 text-base" asChild>
                <Link href="/scholarships">Find My Scholarship <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 text-base bg-background/50 backdrop-blur-sm" asChild>
                <Link href="/schemes">Explore Schemes</Link>
              </Button>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground pt-4">
              <div className="flex items-center gap-1"><ShieldCheck className="w-4 h-4 text-primary" /> Verified Data</div>
              <div className="flex items-center gap-1"><Users className="w-4 h-4 text-primary" /> Free for Students</div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:ml-auto w-full max-w-lg"
          >
            <div className="aspect-[4/3] md:aspect-[16/9] lg:aspect-square relative rounded-2xl overflow-hidden shadow-2xl border border-border bg-muted/20">
              <img src={heroImage} alt="AI Education Abstract" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-border bg-muted/30">
        <div className="container px-4 md:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { end: 10000, suffix: "+", label: "Scholarships" },
              { end: 500, suffix: "+", label: "Govt Schemes" },
              { end: 1, suffix: "M+", label: "Students Supported" },
              { end: 28, suffix: "", label: "States Covered" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                className="space-y-2"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.09 }}
              >
                <Counter end={stat.end} suffix={stat.suffix} />
                <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32">
        <div className="container px-4 md:px-8 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Everything you need to fund your education</h2>
            <p className="text-muted-foreground text-lg">We've built a comprehensive suite of tools to help you find and win financial aid.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link href={feature.link}>
                  <Card className="h-full bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer border-border/50">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                        {feature.icon}
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">{feature.desc}</CardDescription>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-primary text-primary-foreground overflow-hidden">
        <div className="container px-4 md:px-8 max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-center mb-12 text-white">Trusted by students across India</h2>
          
          <div className="embla" ref={emblaRef}>
            <div className="embla__container flex">
              {testimonials.map((t, idx) => (
                <div className="embla__slide flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] px-4" key={idx}>
                  <Card className="bg-white/10 border-white/20 backdrop-blur-md h-full">
                    <CardContent className="p-6 space-y-6">
                      <p className="text-lg text-white/90 leading-relaxed italic">"{t.text}"</p>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-white/20">
                          <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="font-semibold text-white">{t.name}</p>
                          <p className="text-sm text-white/70">{t.state}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32">
        <div className="container px-4 md:px-8 max-w-3xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-3xl font-bold tracking-tight mb-4">Frequently Asked Questions</h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-lg font-medium">How do scholarships work?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Scholarships are financial aid awards designed to help students pay for an undergraduate degree. Sometimes a scholarship is a one-time check. Other school scholarships are renewable and provide money for students each semester or school year. These awards differ from student loans in that they don't have to be repaid.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-lg font-medium">Who can apply?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Any student currently studying in India can apply. Scholarships are available for school students (Class 9-12), undergraduates, postgraduates, and PhD scholars. There are specific scholarships based on merit, financial need, category (SC/ST/OBC/Minority), and gender.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-lg font-medium">What documents are required?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Commonly required documents include: Aadhaar Card, Income Certificate, Caste Certificate (if applicable), previous marksheets, bank passbook copy, and a fee receipt from your current educational institution.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-lg font-medium">How do government schemes help students?</AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                Government schemes provide direct financial assistance through Direct Benefit Transfer (DBT) to a student's bank account. They also offer subsidized education loans, fee waivers, and free coaching for competitive exams depending on the scheme.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
