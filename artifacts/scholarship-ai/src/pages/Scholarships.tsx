import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Heart, MapPin, GraduationCap, Banknote, CalendarClock, Filter, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SCHOLARSHIPS, Scholarship } from "@/data/scholarships";
import { useBookmarks } from "@/hooks/useBookmarks";
import { ScholarshipDetailModal } from "@/components/ScholarshipDetailModal";
import { formatDistanceToNow, parseISO } from "date-fns";

const STATES = ["All India", "Maharashtra", "Tamil Nadu", "Kerala", "Uttar Pradesh", "Rajasthan", "North Eastern Region"];
const ED_LEVELS = ["Any", "Class 9-12", "Undergraduate", "Postgraduate", "PhD"];
const CATEGORIES = ["All", "General", "OBC", "SC", "ST", "Minority", "EWS"];

export default function Scholarships() {
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("All");
  const [edFilter, setEdFilter] = useState("Any");
  const [catFilter, setCatFilter] = useState("All");
  const [sortBy, setSortBy] = useState("latest");
  const [selectedScholarship, setSelectedScholarship] = useState<Scholarship | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const { toggleBookmark, isBookmarked } = useBookmarks();

  const filteredData = useMemo(() => {
    let result = SCHOLARSHIPS;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(s => s.name.toLowerCase().includes(q) || s.provider.toLowerCase().includes(q));
    }
    if (stateFilter !== "All") {
      result = result.filter(s => s.state === "All India" || s.state === stateFilter);
    }
    if (edFilter !== "Any") {
      result = result.filter(s => s.educationLevel.some(lvl => elvlMatch(lvl, edFilter)));
    }
    if (catFilter !== "All") {
      result = result.filter(s => s.category.includes("All") || s.category.includes(catFilter));
    }

    if (sortBy === "deadline") {
      result = [...result].sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime());
    } else if (sortBy === "amountDesc") {
      result = [...result].sort((a, b) => {
        const valA = parseInt(a.amount.replace(/\D/g, '')) || 0;
        const valB = parseInt(b.amount.replace(/\D/g, '')) || 0;
        return valB - valA;
      });
    }

    return result;
  }, [search, stateFilter, edFilter, catFilter, sortBy]);

  function elvlMatch(scholarshipLvl: string, filterLvl: string) {
    if (filterLvl === "Any") return true;
    if (scholarshipLvl.includes(filterLvl)) return true;
    if (filterLvl === "Class 9-12" && (scholarshipLvl.includes("Class 9") || scholarshipLvl.includes("Class 11"))) return true;
    return false;
  }

  function openDetail(scholarship: Scholarship) {
    setSelectedScholarship(scholarship);
    setDetailOpen(true);
  }

  function handleApplyNow(scholarship: Scholarship) {
    const link = scholarship.applyLink && scholarship.applyLink !== "#"
      ? scholarship.applyLink
      : "https://scholarships.gov.in";
    window.open(link, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="mb-10 space-y-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Find Scholarships</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">Browse thousands of verified scholarships for Indian students. Use the filters to find opportunities that match your profile.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 shrink-0 space-y-6 lg:sticky lg:top-24">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search scholarships..."
              className="pl-9 bg-card"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-testid="input-search-scholarships"
            />
          </div>

          <div className="space-y-4 bg-card p-5 rounded-xl border border-border shadow-sm">
            <div className="flex items-center gap-2 font-semibold pb-2 border-b border-border">
              <Filter className="w-4 h-4" /> Filters
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">State</label>
              <Select value={stateFilter} onValueChange={setStateFilter}>
                <SelectTrigger data-testid="select-filter-state"><SelectValue placeholder="All States" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All States</SelectItem>
                  {STATES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Education Level</label>
              <Select value={edFilter} onValueChange={setEdFilter}>
                <SelectTrigger data-testid="select-filter-education"><SelectValue placeholder="Any Level" /></SelectTrigger>
                <SelectContent>
                  {ED_LEVELS.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Category</label>
              <Select value={catFilter} onValueChange={setCatFilter}>
                <SelectTrigger data-testid="select-filter-category"><SelectValue placeholder="All Categories" /></SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <Button variant="ghost" className="w-full mt-2" data-testid="button-clear-filters" onClick={() => {
              setSearch(""); setStateFilter("All"); setEdFilter("Any"); setCatFilter("All");
            }}>
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 w-full space-y-6">
          <div className="flex justify-between items-center bg-card p-2 rounded-lg border border-border px-4">
            <p className="text-sm font-medium text-muted-foreground">Showing {filteredData.length} scholarships</p>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium hidden sm:inline-block">Sort by:</span>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[160px] h-8 bg-background border-border" data-testid="select-sort">
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="latest">Latest</SelectItem>
                  <SelectItem value="deadline">Deadline Closest</SelectItem>
                  <SelectItem value="amountDesc">Highest Amount</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-4">
            {filteredData.map((scholarship, i) => (
              <motion.div
                key={scholarship.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.3) }}
              >
                <Card className="hover:shadow-md transition-all duration-200 border-border/50 bg-card/40 backdrop-blur-sm group">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-1 space-y-3">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{scholarship.name}</h3>
                            <p className="text-sm text-muted-foreground mt-1">{scholarship.provider}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="shrink-0 -mt-2 -mr-2"
                            onClick={() => toggleBookmark(scholarship.id)}
                            data-testid={`button-bookmark-${scholarship.id}`}
                          >
                            <Heart className={`w-5 h-5 transition-colors ${isBookmarked(scholarship.id) ? "fill-primary text-primary" : "text-muted-foreground"}`} />
                          </Button>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2">
                          <Badge variant="secondary" className="bg-primary/10 text-primary border-transparent hover:bg-primary/20 transition-colors">
                            <Banknote className="w-3 h-3 mr-1" /> {scholarship.amount}
                          </Badge>
                          <Badge variant="outline" className="text-muted-foreground">
                            <MapPin className="w-3 h-3 mr-1" /> {scholarship.state}
                          </Badge>
                          <Badge variant="outline" className="text-muted-foreground">
                            <GraduationCap className="w-3 h-3 mr-1" /> {scholarship.educationLevel[0]} {scholarship.educationLevel.length > 1 ? '+' : ''}
                          </Badge>
                          <Badge variant="outline" className="text-muted-foreground border-amber-200 text-amber-700 dark:border-amber-900/50 dark:text-amber-500">
                            <CalendarClock className="w-3 h-3 mr-1" />
                            Ends in {formatDistanceToNow(parseISO(scholarship.deadline))}
                          </Badge>
                        </div>

                        <p className="text-sm text-muted-foreground line-clamp-2 pt-2 leading-relaxed">
                          {scholarship.description}
                        </p>
                      </div>

                      <div className="md:w-48 flex flex-col justify-end gap-3 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-border md:pl-6">
                        <Button
                          className="w-full font-semibold shadow-sm hover:shadow-md transition-shadow"
                          onClick={() => handleApplyNow(scholarship)}
                          data-testid={`button-apply-${scholarship.id}`}
                        >
                          Apply Now <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={() => openDetail(scholarship)}
                          data-testid={`button-details-${scholarship.id}`}
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {filteredData.length === 0 && (
              <div className="text-center py-20 bg-card rounded-xl border border-border">
                <p className="text-lg font-medium text-muted-foreground">No scholarships found matching your criteria.</p>
                <Button variant="link" onClick={() => {
                  setSearch(""); setStateFilter("All"); setEdFilter("Any"); setCatFilter("All");
                }}>Clear filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <ScholarshipDetailModal
        scholarship={selectedScholarship}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </div>
  );
}
