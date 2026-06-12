import { Scholarship } from "@/data/scholarships";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Banknote, MapPin, GraduationCap, Users, CalendarClock,
  FileText, ExternalLink, BookOpen, CheckCircle2, Heart
} from "lucide-react";
import { formatDistanceToNow, parseISO } from "date-fns";
import { useBookmarks } from "@/hooks/useBookmarks";

interface Props {
  scholarship: Scholarship | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ScholarshipDetailModal({ scholarship, open, onOpenChange }: Props) {
  const { toggleBookmark, isBookmarked } = useBookmarks();

  if (!scholarship) return null;

  const hasRealLink = scholarship.applyLink && scholarship.applyLink !== "#";
  const applyUrl = hasRealLink ? scholarship.applyLink : "https://scholarships.gov.in";

  const deadlineDays = Math.ceil(
    (new Date(scholarship.deadline).getTime() - new Date().getTime()) / (1000 * 3600 * 24)
  );
  const deadlineUrgency =
    deadlineDays < 7 ? "destructive" :
    deadlineDays < 30 ? "secondary" :
    "outline";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="modal-scholarship-detail">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4 pr-6">
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold leading-tight">
                {scholarship.name}
              </DialogTitle>
              <DialogDescription className="mt-1 text-sm text-muted-foreground">
                Offered by {scholarship.provider}
              </DialogDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0"
              onClick={() => toggleBookmark(scholarship.id)}
              data-testid="button-bookmark-detail"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isBookmarked(scholarship.id) ? "fill-primary text-primary" : "text-muted-foreground"
                }`}
              />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6 pt-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-primary/10 rounded-xl p-3 flex flex-col items-center text-center gap-1">
              <Banknote className="w-5 h-5 text-primary" />
              <span className="text-xs text-muted-foreground font-medium">Amount</span>
              <span className="text-sm font-bold text-primary leading-tight">{scholarship.amount}</span>
            </div>
            <div className="bg-muted/60 rounded-xl p-3 flex flex-col items-center text-center gap-1">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground font-medium">State</span>
              <span className="text-sm font-semibold leading-tight">{scholarship.state}</span>
            </div>
            <div className="bg-muted/60 rounded-xl p-3 flex flex-col items-center text-center gap-1">
              <Users className="w-5 h-5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground font-medium">Gender</span>
              <span className="text-sm font-semibold leading-tight">{scholarship.gender}</span>
            </div>
            <div className={`rounded-xl p-3 flex flex-col items-center text-center gap-1 ${
              deadlineDays < 7 ? "bg-red-50 dark:bg-red-950/30" :
              deadlineDays < 30 ? "bg-amber-50 dark:bg-amber-950/30" :
              "bg-green-50 dark:bg-green-950/30"
            }`}>
              <CalendarClock className={`w-5 h-5 ${
                deadlineDays < 7 ? "text-red-500" :
                deadlineDays < 30 ? "text-amber-500" :
                "text-green-600"
              }`} />
              <span className="text-xs text-muted-foreground font-medium">Deadline</span>
              <span className={`text-sm font-bold leading-tight ${
                deadlineDays < 7 ? "text-red-600 dark:text-red-400" :
                deadlineDays < 30 ? "text-amber-600 dark:text-amber-400" :
                "text-green-700 dark:text-green-400"
              }`}>
                {deadlineDays}d left
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" /> About
            </h3>
            <p className="text-sm leading-relaxed text-foreground">{scholarship.description}</p>
          </div>

          <Separator />

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4" /> Education Level
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {scholarship.educationLevel.map(lvl => (
                  <Badge key={lvl} variant="secondary">{lvl}</Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                <Users className="w-4 h-4" /> Category
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {scholarship.category.map(cat => (
                  <Badge key={cat} variant="secondary">{cat}</Badge>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-2">
                Family Income
              </h3>
              <p className="text-sm font-medium">{scholarship.familyIncome}</p>
            </div>
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-2">
                Course Type
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {scholarship.courseType.map(ct => (
                  <Badge key={ct} variant="outline">{ct}</Badge>
                ))}
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
              <FileText className="w-4 h-4" /> Required Documents
            </h3>
            <ul className="space-y-2">
              {scholarship.requiredDocs.map((doc, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  {doc}
                </li>
              ))}
            </ul>
          </div>

          {!hasRealLink && (
            <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 rounded-xl p-4 text-sm text-blue-800 dark:text-blue-300">
              <p className="font-semibold mb-1">How to Apply</p>
              <p>This scholarship is available on the <strong>National Scholarship Portal (NSP)</strong>. Click the button below to visit the portal, create an account or log in, and search for this scholarship by name.</p>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <Button
              className="flex-1 h-11 font-semibold"
              onClick={() => window.open(applyUrl, "_blank", "noopener,noreferrer")}
              data-testid="button-apply-now-detail"
            >
              Apply Now <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              className="h-11"
              onClick={() => onOpenChange(false)}
              data-testid="button-close-detail"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
