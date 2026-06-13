import { useState } from "react";
import { motion } from "framer-motion";
import { useBookmarks } from "@/hooks/useBookmarks";
import { SCHOLARSHIPS } from "@/data/scholarships";
import { SCHEMES } from "@/data/schemes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CalendarClock, ExternalLink, Bookmark, CheckCircle2, Clock, FileText, BellRing, Settings, GraduationCap } from "lucide-react";
import { EditProfileModal, getStoredProfile } from "@/components/EditProfileModal";

export default function Dashboard() {
  const { bookmarks: schBookmarks, toggleBookmark: toggleSchBookmark } = useBookmarks("scholarship-bookmarks");
  const { bookmarks: schemeBookmarks, toggleBookmark: toggleSchemeBookmark } = useBookmarks("scheme-bookmarks");
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [profile, setProfile] = useState(getStoredProfile);

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.35, delay: i * 0.08, ease: "easeOut" } }),
  };

  const savedScholarships = SCHOLARSHIPS.filter(s => schBookmarks.includes(s.id));
  const savedSchemes = SCHEMES.filter(s => schemeBookmarks.includes(s.id));

  const applications = [
    { id: 1, name: "National Merit Scholarship", type: "Scholarship", status: "Under Review", date: "2024-05-15", provider: "Ministry of Education" },
    { id: 2, name: "Pragati Scholarship for Girls", type: "Scheme", status: "Selected", date: "2024-04-10", provider: "AICTE" },
    { id: 3, name: "State Govt Merit Scholarship", type: "Scholarship", status: "Applied", date: "2024-06-01", provider: "State Board" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Selected": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-500 border-green-200 dark:border-green-800";
      case "Under Review": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-500 border-blue-200 dark:border-blue-800";
      default: return "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-500 border-amber-200 dark:border-amber-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Selected": return <CheckCircle2 className="w-3 h-3 mr-1" />;
      case "Under Review": return <Clock className="w-3 h-3 mr-1" />;
      default: return <FileText className="w-3 h-3 mr-1" />;
    }
  };

  const deadlines = [...savedScholarships.map(s => ({ ...s, type: 'Scholarship' })), ...savedSchemes.map(s => ({ ...s, type: 'Scheme' }))]
    .filter(item => item.deadline !== "Rolling")
    .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
    .slice(0, 5);

  const initials = profile.name
    .split(" ")
    .map(w => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Student Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage your saved items and track your applications.</p>
        </div>
        <Button
          variant="outline"
          onClick={() => setEditProfileOpen(true)}
          data-testid="button-edit-profile"
        >
          <Settings className="w-4 h-4 mr-2" /> Edit Profile
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">

          {/* Applications Tracker */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
          <Card>
            <CardHeader className="pb-3 border-b border-border/50">
              <CardTitle className="text-lg">Application Tracker</CardTitle>
              <CardDescription>Track the status of your submitted applications</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {applications.map(app => (
                  <div key={app.id} className="p-4 sm:px-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-muted/50 transition-colors">
                    <div>
                      <h4 className="font-semibold text-base">{app.name}</h4>
                      <p className="text-sm text-muted-foreground">{app.provider} • Applied {app.date}</p>
                    </div>
                    <Badge variant="outline" className={`shrink-0 ${getStatusColor(app.status)}`}>
                      {getStatusIcon(app.status)} {app.status}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          </motion.div>

          {/* Saved Scholarships */}
          <motion.div custom={1} variants={cardVariants} initial="hidden" animate="visible">
          <Card>
            <CardHeader className="pb-3 border-b border-border/50 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Saved Scholarships</CardTitle>
                <CardDescription>You have {savedScholarships.length} saved scholarships</CardDescription>
              </div>
              <Bookmark className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="p-0">
              {savedScholarships.length > 0 ? (
                <div className="divide-y divide-border">
                  {savedScholarships.map(s => (
                    <div key={s.id} className="p-4 sm:px-6 flex flex-col sm:flex-row gap-4 justify-between hover:bg-muted/50 transition-colors group">
                      <div className="space-y-1.5">
                        <h4 className="font-semibold text-base group-hover:text-primary transition-colors">{s.name}</h4>
                        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground">{s.amount}</span>
                          <span>•</span>
                          <span>{s.provider}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button size="sm" variant="outline" onClick={() => toggleSchBookmark(s.id)} data-testid={`button-remove-sch-${s.id}`}>Remove</Button>
                        <Button
                          size="sm"
                          onClick={() => window.open(s.applyLink && s.applyLink !== "#" ? s.applyLink : "https://scholarships.gov.in", "_blank", "noopener,noreferrer")}
                          data-testid={`button-apply-saved-${s.id}`}
                        >
                          Apply <ExternalLink className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  <Bookmark className="w-8 h-8 mx-auto mb-3 opacity-20" />
                  <p>No saved scholarships yet.</p>
                  <Button variant="link" asChild className="mt-2"><Link href="/scholarships">Browse Scholarships</Link></Button>
                </div>
              )}
            </CardContent>
          </Card>
          </motion.div>

          {/* Saved Schemes */}
          <motion.div custom={2} variants={cardVariants} initial="hidden" animate="visible">
          <Card>
            <CardHeader className="pb-3 border-b border-border/50 flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-lg">Saved Government Schemes</CardTitle>
                <CardDescription>You have {savedSchemes.length} saved schemes</CardDescription>
              </div>
              <Bookmark className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent className="p-0">
              {savedSchemes.length > 0 ? (
                <div className="divide-y divide-border">
                  {savedSchemes.map(s => (
                    <div key={s.id} className="p-4 sm:px-6 flex flex-col sm:flex-row gap-4 justify-between hover:bg-muted/50 transition-colors group">
                      <div className="space-y-1.5">
                        <h4 className="font-semibold text-base group-hover:text-primary transition-colors">{s.name}</h4>
                        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                          <span className="font-medium text-foreground truncate max-w-[200px]">{s.benefits}</span>
                          <span>•</span>
                          <span>{s.ministry}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button size="sm" variant="outline" onClick={() => toggleSchemeBookmark(s.id)} data-testid={`button-remove-scheme-${s.id}`}>Remove</Button>
                        <Button
                          size="sm"
                          onClick={() => window.open("https://scholarships.gov.in", "_blank", "noopener,noreferrer")}
                          data-testid={`button-apply-saved-scheme-${s.id}`}
                        >
                          Apply <ExternalLink className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 text-center text-muted-foreground">
                  <Bookmark className="w-8 h-8 mx-auto mb-3 opacity-20" />
                  <p>No saved schemes yet.</p>
                  <Button variant="link" asChild className="mt-2"><Link href="/schemes">Browse Schemes</Link></Button>
                </div>
              )}
            </CardContent>
          </Card>
          </motion.div>

        </div>

        {/* Right Column - Widgets */}
        <div className="space-y-6">

          {/* Profile Summary */}
          <motion.div custom={1} variants={cardVariants} initial="hidden" animate="visible">
          <Card className="bg-primary text-primary-foreground border-transparent overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <GraduationCap className="w-32 h-32" />
            </div>
            <CardContent className="p-6 relative z-10">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-xl font-bold mb-4 backdrop-blur-sm">
                {initials}
              </div>
              <h3 className="text-2xl font-bold mb-1">{profile.name}</h3>
              <p className="text-primary-foreground/80 text-sm mb-6">
                {profile.courseType} • {profile.state}
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
                <div>
                  <p className="text-xs text-primary-foreground/70 uppercase tracking-wider font-semibold">Category</p>
                  <p className="font-medium">{profile.category}</p>
                </div>
                <div>
                  <p className="text-xs text-primary-foreground/70 uppercase tracking-wider font-semibold">Education</p>
                  <p className="font-medium">{profile.educationLevel}</p>
                </div>
                <div>
                  <p className="text-xs text-primary-foreground/70 uppercase tracking-wider font-semibold">Income Range</p>
                  <p className="font-medium text-sm">₹{profile.incomeRange}</p>
                </div>
                <div>
                  <p className="text-xs text-primary-foreground/70 uppercase tracking-wider font-semibold">Gender</p>
                  <p className="font-medium">{profile.gender}</p>
                </div>
              </div>

              <Button
                variant="secondary"
                size="sm"
                className="mt-5 w-full bg-white/15 hover:bg-white/25 text-primary-foreground border-transparent"
                onClick={() => setEditProfileOpen(true)}
                data-testid="button-edit-profile-card"
              >
                <Settings className="w-3.5 h-3.5 mr-1.5" /> Edit Profile
              </Button>
            </CardContent>
          </Card>
          </motion.div>

          {/* Upcoming Deadlines */}
          <motion.div custom={2} variants={cardVariants} initial="hidden" animate="visible">
          <Card>
            <CardHeader className="pb-3 border-b border-border/50 flex flex-row items-center justify-between">
              <CardTitle className="text-base">Upcoming Deadlines</CardTitle>
              <BellRing className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent className="p-0">
              {deadlines.length > 0 ? (
                <div className="divide-y divide-border">
                  {deadlines.map((item, i) => {
                    const days = Math.ceil((new Date(item.deadline).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
                    let urgencyColor = "text-green-600 dark:text-green-500 bg-green-50 dark:bg-green-900/20";
                    if (days < 7) urgencyColor = "text-red-600 dark:text-red-500 bg-red-50 dark:bg-red-900/20 font-semibold";
                    else if (days < 30) urgencyColor = "text-amber-600 dark:text-amber-500 bg-amber-50 dark:bg-amber-900/20";

                    return (
                      <div key={item.id + i} className="p-4 flex gap-4 items-start hover:bg-muted/50 transition-colors">
                        <div className={`p-2 rounded-lg text-center shrink-0 min-w-[3.5rem] border border-border/50 ${urgencyColor}`}>
                          <p className="text-xs uppercase font-medium opacity-80">In</p>
                          <p className="text-lg leading-none">{days}d</p>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm line-clamp-2 leading-snug">{item.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                            <span className="px-1.5 py-0.5 rounded-sm bg-secondary text-secondary-foreground inline-block">{item.type}</span>
                            • {item.deadline}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 text-center text-muted-foreground text-sm">
                  <CalendarClock className="w-8 h-8 mx-auto mb-2 opacity-20" />
                  No upcoming deadlines from your saved items.
                </div>
              )}
            </CardContent>
          </Card>
          </motion.div>

        </div>
      </div>

      <EditProfileModal
        open={editProfileOpen}
        onOpenChange={setEditProfileOpen}
        onSave={setProfile}
      />
    </div>
  );
}
