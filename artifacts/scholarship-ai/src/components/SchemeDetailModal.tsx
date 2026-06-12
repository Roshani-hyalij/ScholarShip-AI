import { Scheme } from "@/data/schemes";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Banknote, MapPin, CalendarClock, FileText,
  ExternalLink, BookOpen, CheckCircle2, Heart, ShieldCheck
} from "lucide-react";
import { useBookmarks } from "@/hooks/useBookmarks";

interface Props {
  scheme: Scheme | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SchemeDetailModal({ scheme, open, onOpenChange }: Props) {
  const { toggleBookmark, isBookmarked } = useBookmarks("scheme-bookmarks");

  if (!scheme) return null;

  const portalUrl = "https://scholarships.gov.in";

  const deadlineDays =
    scheme.deadline === "Rolling"
      ? null
      : Math.ceil((new Date(scheme.deadline).getTime() - new Date().getTime()) / (1000 * 3600 * 24));

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="modal-scheme-detail">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4 pr-6">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {scheme.ministry}
                </span>
              </div>
              <DialogTitle className="text-2xl font-bold leading-tight">{scheme.name}</DialogTitle>
              <DialogDescription className="mt-1 text-sm text-muted-foreground">
                {scheme.state} Government Scheme
              </DialogDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="shrink-0"
              onClick={() => toggleBookmark(scheme.id)}
              data-testid="button-bookmark-scheme-detail"
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isBookmarked(scheme.id) ? "fill-primary text-primary" : "text-muted-foreground"
                }`}
              />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-primary/10 rounded-xl p-3 flex flex-col gap-1 sm:col-span-2">
              <div className="flex items-center gap-1.5">
                <Banknote className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Benefits</span>
              </div>
              <span className="text-sm font-bold text-primary">{scheme.benefits}</span>
            </div>
            <div className={`rounded-xl p-3 flex flex-col gap-1 ${
              deadlineDays === null ? "bg-green-50 dark:bg-green-950/30" :
              deadlineDays < 7 ? "bg-red-50 dark:bg-red-950/30" :
              deadlineDays < 30 ? "bg-amber-50 dark:bg-amber-950/30" :
              "bg-muted/60"
            }`}>
              <div className="flex items-center gap-1.5">
                <CalendarClock className={`w-4 h-4 ${
                  deadlineDays === null ? "text-green-600" :
                  deadlineDays < 7 ? "text-red-500" :
                  deadlineDays < 30 ? "text-amber-500" : "text-muted-foreground"
                }`} />
                <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Deadline</span>
              </div>
              <span className={`text-sm font-bold ${
                deadlineDays === null ? "text-green-700 dark:text-green-400" :
                deadlineDays < 7 ? "text-red-600 dark:text-red-400" :
                deadlineDays < 30 ? "text-amber-600 dark:text-amber-400" : "text-foreground"
              }`}>
                {deadlineDays === null ? "Apply Anytime" : `${deadlineDays} days left`}
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" /> About
            </h3>
            <p className="text-sm leading-relaxed">{scheme.description}</p>
          </div>

          <Separator />

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Eligibility Criteria
              </h3>
              <div className="bg-secondary/50 rounded-xl p-4 text-sm leading-relaxed border border-border/50">
                {scheme.eligibility}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="text-muted-foreground">
                <MapPin className="w-3 h-3 mr-1" /> {scheme.state}
              </Badge>
              <Badge variant="outline" className="text-muted-foreground">{scheme.type}</Badge>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground mb-3 flex items-center gap-1.5">
              <FileText className="w-4 h-4" /> Required Documents
            </h3>
            <ul className="space-y-2">
              {scheme.requiredDocs.map((doc, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  {doc}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-100 dark:border-blue-900/50 rounded-xl p-4 text-sm text-blue-800 dark:text-blue-300">
            <p className="font-semibold mb-1">How to Apply</p>
            <p>
              This scheme is accessible through the <strong>National Scholarship Portal</strong>. Visit the official portal, register with your Aadhaar details, and search for this scheme to begin your application.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              className="flex-1 h-11 font-semibold"
              onClick={() => window.open(portalUrl, "_blank", "noopener,noreferrer")}
              data-testid="button-official-portal"
            >
              Go to Official Portal <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
            <Button
              variant="outline"
              className="h-11"
              onClick={() => onOpenChange(false)}
              data-testid="button-close-scheme-detail"
            >
              Close
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
