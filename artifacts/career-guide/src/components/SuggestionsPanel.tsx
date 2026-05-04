import { Link } from "wouter";
import { Briefcase, GraduationCap, Plane, Lightbulb } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type SearchIndexItem, type SearchItemType } from "@/hooks/useSmartSearch";

const TYPE_ICONS: Record<SearchItemType, typeof Briefcase> = {
  job: Briefcase,
  scholarship: GraduationCap,
  immigration: Plane,
};

const TYPE_LABELS: Record<SearchItemType, string> = {
  job: "Job",
  scholarship: "Scholarship",
  immigration: "Visa Program",
};

const TYPE_COLORS: Record<SearchItemType, string> = {
  job: "text-blue-600 bg-blue-50",
  scholarship: "text-amber-600 bg-amber-50",
  immigration: "text-green-600 bg-green-50",
};

interface SuggestionsPanelProps {
  suggestions: SearchIndexItem[];
  query: string;
  onClear: () => void;
}

export function SuggestionsPanel({ suggestions, query, onClear }: SuggestionsPanelProps) {
  if (suggestions.length === 0) return null;

  return (
    <div className="mt-4">
      <div className="text-center py-8 bg-muted/20 border rounded-xl border-dashed mb-6">
        <Lightbulb className="h-10 w-10 text-amber-500 mx-auto mb-3" />
        <h3 className="text-xl font-semibold mb-1">No exact matches for "{query}"</h3>
        <p className="text-muted-foreground text-sm max-w-sm mx-auto">
          Here are some suggestions you might find helpful.
        </p>
        <Button variant="outline" size="sm" className="mt-4" onClick={onClear}>
          Clear search
        </Button>
      </div>

      <div className="mb-4 flex items-center gap-2">
        <Lightbulb className="h-4 w-4 text-amber-500" />
        <h2 className="font-semibold text-base">Suggestions for you</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {suggestions.map((item) => {
          const Icon = TYPE_ICONS[item.type];
          return (
            <Card key={`${item.type}-${item.id}`} className="flex flex-col hover-elevate transition-all border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between mb-2">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full ${TYPE_COLORS[item.type]}`}>
                    <Icon className="h-3.5 w-3.5" />
                    {TYPE_LABELS[item.type]}
                  </span>
                  {item.badge && (
                    <Badge className="text-[10px] px-1.5 py-0 bg-accent text-accent-foreground">
                      {item.badge}
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-base font-bold line-clamp-2 leading-tight">
                  <Link href={item.href} className="hover:text-primary transition-colors">
                    {item.title}
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 pb-4">
                <div className="text-sm text-muted-foreground space-y-1">
                  {item.subtitle && <p className="font-medium text-foreground truncate">{item.subtitle}</p>}
                  <p className="text-xs">{item.country}</p>
                  {item.description && (
                    <p className="line-clamp-2 text-xs mt-2">{item.description.replace(/<[^>]*>?/gm, "")}</p>
                  )}
                </div>
              </CardContent>
              <div className="px-6 pb-4 mt-auto">
                <Button size="sm" variant="outline" className="w-full" asChild>
                  <Link href={item.href}>View Details</Link>
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
