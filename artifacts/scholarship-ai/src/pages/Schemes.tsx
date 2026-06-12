import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Heart, MapPin, Landmark, Banknote, CalendarClock, Filter, ShieldCheck, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SCHEMES, Scheme } from "@/data/schemes";
import { useBookmarks } from "@/hooks/useBookmarks";
import { SchemeDetailModal } from "@/components/SchemeDetailModal";
import { formatDistanceToNow, parseISO } from "date-fns";

const STATES = ["Central", "Madhya Pradesh", "West Bengal", "Gujarat", "Jharkhand"];
const TYPES = ["All", "Financial Aid", "Education", "Scholarship", "Fellowship"];

export default function Schemes() {
  const [search, setSearch] = useState("");
  const [stateFilter, setStateFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);

  const { toggleBookmark, isBookmarked } = useBookmarks("scheme-bookmarks");

  const filteredData = useMemo(() => {
    let result = SCHEMES;

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(s => s.name.toLowerCase().includes(q) || s.ministry.toLowerCase().includes(q));
    }
    if (stateFilter !== "All") {
      result = result.filter(s => s.state === stateFilter);
    }
    if (typeFilter !== "All") {
      result = result.filter(s => s.type === typeFilter);
    }

    return result;
  }, [search, stateFilter, typeFilter]);

  function openDetail(scheme: Scheme) {
    setSelectedScheme(scheme);
    setDetailOpen(true);
  }

  function handleOfficialPortal(e: React.MouseEvent) {
    e.stopPropagation();
    window.open("https://scholarships.gov.in", "_blank", "noopener,noreferrer");
  }

  return (
    <div className="container max-w-7xl mx-auto px-4 py-8 md:py-12">
      <div className="mb-10 space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 text-sm font-medium border border-blue-100 dark:border-blue-800">
          <ShieldCheck className="w-4 h-4" /> Government Verified
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Government Schemes</h1>
        <p className="text-muted-foreground text-lg max-w-2xl">Access official state and central government educational support schemes, fellowships, and financial aid programs.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Sidebar Filters */}
        <div className="w-full lg:w-64 shrink-0 space-y-6 lg:sticky lg:top-24">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search schemes..."
              className="pl-9 bg-card"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-testid="input-search-schemes"
            />
          </div>

          <div className="space-y-4 bg-card p-5 rounded-xl border border-border shadow-sm">
            <div className="flex items-center gap-2 font-semibold pb-2 border-b border-border">
              <Filter className="w-4 h-4" /> Filters
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">State / Central</label>
              <Select value={stateFilter} onValueChange={setStateFilter}>
                <SelectTrigger data-testid="select-schemes-state"><SelectValue placeholder="All Jurisdictions" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="All">All Jurisdictions</SelectItem>
                  {STATES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Scheme Type</label>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger data-testid="select-schemes-type"><SelectValue placeholder="All Types" /></SelectTrigger>
                <SelectContent>
                  {TYPES.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <Button variant="ghost" className="w-full mt-2" data-testid="button-clear-scheme-filters" onClick={() => {
              setSearch(""); setStateFilter("All"); setTypeFilter("All");
            }}>
              Clear Filters
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 w-full space-y-6">
          <div className="grid gap-4">
            {filteredData.map((scheme, i) => (
              <motion.div
                key={scheme.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.3) }}
              >
                <Card className="hover:shadow-md transition-all duration-200 border-border/50 bg-card/40 backdrop-blur-sm group overflow-hidden">
                  <div className="w-1 h-full bg-primary absolute left-0 top-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-1 space-y-4">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Landmark className="w-4 h-4 text-primary" />
                              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{scheme.ministry}</span>
                            </div>
                            <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{scheme.name}</h3>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="shrink-0 -mt-2 -mr-2 hover:bg-transparent"
                            onClick={() => toggleBookmark(scheme.id)}
                            data-testid={`button-bookmark-scheme-${scheme.id}`}
                          >
                            <Heart className={`w-5 h-5 transition-colors ${isBookmarked(scheme.id) ? "fill-primary text-primary" : "text-muted-foreground hover:text-primary"}`} />
                          </Button>
                        </div>

                        <div className="p-3 bg-secondary/50 rounded-lg border border-border/50 flex items-start gap-3">
                          <Banknote className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <div>
                            <p className="text-sm font-semibold text-foreground">Benefits</p>
                            <p className="text-sm text-muted-foreground">{scheme.benefits}</p>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline" className="text-muted-foreground bg-background">
                            <MapPin className="w-3 h-3 mr-1" /> {scheme.state}
                          </Badge>
                          <Badge variant="outline" className="text-muted-foreground bg-background">
                            {scheme.type}
                          </Badge>
                          {scheme.deadline !== "Rolling" && (
                            <Badge variant="outline" className="text-muted-foreground border-amber-200 text-amber-700 dark:border-amber-900/50 dark:text-amber-500 bg-amber-50 dark:bg-amber-950/20">
                              <CalendarClock className="w-3 h-3 mr-1" />
                              Ends in {formatDistanceToNow(parseISO(scheme.deadline))}
                            </Badge>
                          )}
                          {scheme.deadline === "Rolling" && (
                            <Badge variant="outline" className="text-muted-foreground border-green-200 text-green-700 dark:border-green-900/50 dark:text-green-500 bg-green-50 dark:bg-green-950/20">
                              Apply Anytime
                            </Badge>
                          )}
                        </div>

                        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                          {scheme.description}
                        </p>
                      </div>

                      <div className="md:w-48 flex flex-col justify-end gap-3 shrink-0 pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-border md:pl-6">
                        <Button
                          className="w-full font-semibold shadow-sm group/btn"
                          onClick={handleOfficialPortal}
                          data-testid={`button-portal-${scheme.id}`}
                        >
                          Official Portal <ExternalLink className="w-4 h-4 ml-2 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={() => openDetail(scheme)}
                          data-testid={`button-eligibility-${scheme.id}`}
                        >
                          Eligibility Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {filteredData.length === 0 && (
              <div className="text-center py-20 bg-card rounded-xl border border-border">
                <p className="text-lg font-medium text-muted-foreground">No schemes found matching your criteria.</p>
                <Button variant="link" onClick={() => {
                  setSearch(""); setStateFilter("All"); setTypeFilter("All");
                }}>Clear filters</Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <SchemeDetailModal
        scheme={selectedScheme}
        open={detailOpen}
        onOpenChange={setDetailOpen}
      />
    </div>
  );
}
