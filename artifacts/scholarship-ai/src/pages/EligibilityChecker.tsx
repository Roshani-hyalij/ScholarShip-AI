import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { CheckCircle2, ChevronRight, GraduationCap, Building, AlertCircle, XCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { SCHOLARSHIPS } from "@/data/scholarships";
import { SCHEMES } from "@/data/schemes";

const STATES = [
  "All India", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", 
  "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", 
  "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", 
  "Uttar Pradesh", "Uttarakhand", "West Bengal", "Central", "North Eastern Region"
];

const formSchema = z.object({
  state: z.string().min(1, "Please select a state"),
  age: z.coerce.number().min(15).max(35, "Age must be between 15 and 35"),
  gender: z.enum(["Male", "Female", "Other"], { required_error: "Please select gender" }),
  category: z.enum(["General", "OBC", "SC", "ST", "EWS", "Minority"], { required_error: "Please select category" }),
  income: z.enum(["Below 1L", "1-2.5L", "2.5-5L", "5-8L", "Above 8L"], { required_error: "Please select income range" }),
  education: z.enum(["Class 9-10", "Class 11-12", "Undergraduate", "Postgraduate", "PhD"], { required_error: "Please select education level" }),
  course: z.enum(["Engineering", "Medical", "Arts", "Science", "Commerce", "Law", "Other"], { required_error: "Please select course" }),
});

type FormValues = z.infer<typeof formSchema>;

export default function EligibilityChecker() {
  const [step, setStep] = useState(1);
  const [results, setResults] = useState<{
    eligible: any[];
    partial: any[];
    notEligible: any[];
  } | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      state: "",
      age: 18,
    },
  });

  const totalSteps = 7;
  const progress = (step / totalSteps) * 100;

  const nextStep = async () => {
    const fields = getFieldsForStep(step);
    const isValid = await form.trigger(fields as any);
    if (isValid) {
      setStep((s) => Math.min(s + 1, totalSteps));
    }
  };

  const prevStep = () => {
    setStep((s) => Math.max(s - 1, 1));
  };

  const getFieldsForStep = (stepNumber: number) => {
    switch (stepNumber) {
      case 1: return ["state"];
      case 2: return ["age"];
      case 3: return ["gender"];
      case 4: return ["category"];
      case 5: return ["income"];
      case 6: return ["education"];
      case 7: return ["course"];
      default: return [];
    }
  };

  const getIncomeValue = (range: string) => {
    switch(range) {
      case "Below 1L": return 1;
      case "1-2.5L": return 2.5;
      case "2.5-5L": return 5;
      case "5-8L": return 8;
      case "Above 8L": return 10;
      default: return 99;
    }
  };

  const getReqIncomeValue = (reqStr: string) => {
    if (reqStr.includes("No Limit")) return 99;
    const match = reqStr.match(/₹([\d.]+) Lakh/);
    if (match) return parseFloat(match[1]);
    return 99;
  };

  const calculateMatch = (item: any, data: FormValues, isScholarship: boolean) => {
    let matchScore = 0;
    let totalCriteria = 4;
    let reasons: string[] = [];

    // State Match
    const itemState = item.state;
    if (itemState === "All India" || itemState === "Central" || itemState === data.state || (itemState === "North Eastern Region" && ["Assam", "Meghalaya", "Mizoram", "Tripura", "Arunachal Pradesh", "Manipur", "Nagaland", "Sikkim"].includes(data.state))) {
      matchScore++;
    } else {
      reasons.push("State mismatch");
    }

    // Category Match
    if (isScholarship) {
      if (item.category.includes("All") || item.category.includes(data.category)) {
        matchScore++;
      } else {
        reasons.push(`Requires ${item.category.join("/")} category`);
      }
    } else {
      matchScore++; // simplified for schemes
    }

    // Income Match
    const userIncome = getIncomeValue(data.income);
    const reqIncome = isScholarship ? getReqIncomeValue(item.familyIncome) : 99;
    if (userIncome <= reqIncome) {
      matchScore++;
    } else {
      reasons.push(`Income must be ${item.familyIncome}`);
    }

    // Education/Course Match
    if (isScholarship) {
      const edMatch = item.educationLevel.some((el: string) => el.includes(data.education) || data.education.includes(el));
      const courseMatch = item.courseType.includes("Any") || item.courseType.includes(data.course);
      if (edMatch && courseMatch) {
        matchScore++;
      } else {
        if (!edMatch) reasons.push("Education level mismatch");
        if (!courseMatch) reasons.push("Course type mismatch");
      }
    } else {
      matchScore++; // simplified
    }

    const percentage = Math.round((matchScore / totalCriteria) * 100);
    return { item, percentage, reasons, isScholarship };
  };

  const onSubmit = (data: FormValues) => {
    setIsCalculating(true);
    setTimeout(() => {
      const evaluatedScholarships = SCHOLARSHIPS.map(s => calculateMatch(s, data, true));
      const evaluatedSchemes = SCHEMES.map(s => calculateMatch(s, data, false));

      const allEvaluated = [...evaluatedScholarships, ...evaluatedSchemes].sort((a, b) => b.percentage - a.percentage);

      const eligible = allEvaluated.filter(e => e.percentage === 100);
      const partial = allEvaluated.filter(e => e.percentage >= 50 && e.percentage < 100);
      const notEligible = allEvaluated.filter(e => e.percentage < 50);

      setIsCalculating(false);
      setResults({ eligible, partial, notEligible });
    }, 900);
  };

  return (
    <div className="container max-w-4xl mx-auto px-4 py-12 md:py-20">
      <motion.div
        className="text-center max-w-2xl mx-auto mb-12"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Eligibility Checker</h1>
        <p className="text-lg text-muted-foreground">Answer a few quick questions and let our AI engine match you with the perfect scholarships and government schemes.</p>
      </motion.div>

      {isCalculating ? (
        <motion.div
          className="flex flex-col items-center justify-center py-24 space-y-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative w-20 h-20">
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-primary/20"
            />
            <motion.div
              className="absolute inset-0 rounded-full border-4 border-primary border-t-transparent"
              animate={{ rotate: 360 }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <div className="text-center space-y-2">
            <p className="text-xl font-semibold">Analyzing your profile...</p>
            <p className="text-muted-foreground text-sm">Matching across 15,000+ scholarships and 500+ government schemes</p>
          </div>
          <div className="flex gap-1.5">
            {[0, 1, 2].map(i => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full bg-primary"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.25 }}
              />
            ))}
          </div>
        </motion.div>
      ) : !results ? (
        <Card className="border-none shadow-xl bg-card/50 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-muted">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <CardHeader>
            <CardTitle>Step {step} of {totalSteps}</CardTitle>
            <CardDescription>We use this information to find relevant opportunities for you.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.2 }}
                  >
                    {step === 1 && (
                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg">What is your domicile state?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12 text-lg">
                                  <SelectValue placeholder="Select a state" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {STATES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    {step === 2 && (
                      <FormField
                        control={form.control}
                        name="age"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg">How old are you?</FormLabel>
                            <FormControl>
                              <Input type="number" {...field} className="h-12 text-lg max-w-[200px]" />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    {step === 3 && (
                      <FormField
                        control={form.control}
                        name="gender"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg">What is your gender?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12 text-lg">
                                  <SelectValue placeholder="Select gender" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="Male">Male</SelectItem>
                                <SelectItem value="Female">Female</SelectItem>
                                <SelectItem value="Other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    {step === 4 && (
                      <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg">What is your category?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12 text-lg">
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {["General", "OBC", "SC", "ST", "EWS", "Minority"].map(c => (
                                  <SelectItem key={c} value={c}>{c}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    {step === 5 && (
                      <FormField
                        control={form.control}
                        name="income"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg">What is your annual family income?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12 text-lg">
                                  <SelectValue placeholder="Select income range" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {["Below 1L", "1-2.5L", "2.5-5L", "5-8L", "Above 8L"].map(i => (
                                  <SelectItem key={i} value={i}>{i}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    {step === 6 && (
                      <FormField
                        control={form.control}
                        name="education"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg">What is your current education level?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12 text-lg">
                                  <SelectValue placeholder="Select education level" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {["Class 9-10", "Class 11-12", "Undergraduate", "Postgraduate", "PhD"].map(e => (
                                  <SelectItem key={e} value={e}>{e}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}

                    {step === 7 && (
                      <FormField
                        control={form.control}
                        name="course"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-lg">What type of course are you pursuing/planning?</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger className="h-12 text-lg">
                                  <SelectValue placeholder="Select course type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {["Engineering", "Medical", "Arts", "Science", "Commerce", "Law", "Other"].map(c => (
                                  <SelectItem key={c} value={c}>{c}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="flex justify-between pt-6">
                  <Button type="button" variant="outline" onClick={prevStep} disabled={step === 1}>
                    Back
                  </Button>
                  {step < totalSteps ? (
                    <Button type="button" onClick={nextStep}>
                      Next <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  ) : (
                    <Button type="submit">
                      Find My Matches
                    </Button>
                  )}
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      ) : (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
          
          <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-card p-6 rounded-xl border border-border shadow-sm">
            <div>
              <h2 className="text-2xl font-bold">Your Results</h2>
              <p className="text-muted-foreground">Based on your profile, we found {results.eligible.length + results.partial.length} potential matches.</p>
            </div>
            <Button variant="outline" onClick={() => setResults(null)}>Recalculate</Button>
          </div>

          <section>
            <div className="flex items-center gap-2 mb-6 text-green-600 dark:text-green-500">
              <CheckCircle2 className="w-6 h-6" />
              <h3 className="text-xl font-semibold">Perfect Matches ({results.eligible.length})</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {results.eligible.length > 0 ? results.eligible.map((res: any) => (
                <ResultCard key={res.item.id} result={res} />
              )) : (
                <p className="text-muted-foreground">No perfect matches found. Check the partial matches below.</p>
              )}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-2 mb-6 text-amber-500">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-xl font-semibold">Partial Matches ({results.partial.length})</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">You meet most criteria for these programs. Review the missing criteria to see if you can qualify.</p>
            <div className="grid md:grid-cols-2 gap-4">
              {results.partial.length > 0 ? results.partial.map((res: any) => (
                <ResultCard key={res.item.id} result={res} />
              )) : (
                <p className="text-muted-foreground">No partial matches found.</p>
              )}
            </div>
          </section>

          <section>
            <div className="flex items-center gap-2 mb-6 text-red-500">
              <XCircle className="w-6 h-6" />
              <h3 className="text-xl font-semibold">Not Eligible ({Math.min(results.notEligible.length, 4)} of {results.notEligible.length})</h3>
            </div>
            <div className="grid md:grid-cols-2 gap-4 opacity-75">
              {results.notEligible.slice(0, 4).map((res: any) => (
                <ResultCard key={res.item.id} result={res} />
              ))}
            </div>
          </section>

        </motion.div>
      )}
    </div>
  );
}

function ResultCard({ result }: { result: any }) {
  const { item, percentage, reasons, isScholarship } = result;
  
  return (
    <Card className="flex flex-col h-full hover:shadow-md transition-all">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
            {isScholarship ? "Scholarship" : "Government Scheme"}
          </span>
          <div className="flex items-center gap-2 text-sm font-medium">
            <span className={percentage === 100 ? "text-green-600 dark:text-green-500" : percentage >= 50 ? "text-amber-500" : "text-red-500"}>
              {percentage}% Match
            </span>
          </div>
        </div>
        <CardTitle className="text-lg leading-tight">{item.name}</CardTitle>
        <CardDescription>{item.provider || item.ministry}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
        <p className="text-sm font-semibold text-primary mb-3">
          {item.amount || item.benefits}
        </p>
        
        {reasons.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-xs font-medium text-muted-foreground">Missing criteria:</p>
            <ul className="text-xs text-amber-600 dark:text-amber-500 space-y-1">
              {reasons.map((r: string, i: number) => (
                <li key={i} className="flex gap-1 items-start">
                  <span className="mt-0.5">•</span> {r}
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
      <CardFooter className="pt-0">
        <Button className="w-full" asChild variant={percentage === 100 ? "default" : "outline"}>
          <Link href={isScholarship ? "/scholarships" : "/schemes"}>
            View Details
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
