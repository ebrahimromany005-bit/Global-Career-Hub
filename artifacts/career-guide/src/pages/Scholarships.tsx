import { useState } from "react";
import { Link } from "wouter";
import { useListScholarships } from "@workspace/api-client-react";
import { Search, MapPin, GraduationCap, DollarSign, ChevronLeft, ChevronRight, School, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function Scholarships() {
  const searchParams = new URLSearchParams(window.location.search);

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState(searchParams.get("search") || "");

  const { data, isLoading } = useListScholarships({
    page,
    limit: 12,
    search: search || undefined,
  });

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="mb-10 text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="outline" className="text-primary border-primary">Global Education</Badge>
        <h1 className="text-4xl font-bold font-serif tracking-tight">Discover Scholarships & Grants</h1>
        <p className="text-lg text-muted-foreground">
          Find fully funded opportunities at top universities worldwide.
        </p>
      </div>

      {/* Search bar — full width, centered */}
      <div className="max-w-2xl mx-auto mb-8 relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
        <Input
          placeholder="Search by scholarship name, university, country, or field..."
          className="pl-12 h-13 text-base bg-card rounded-xl shadow-sm"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
      </div>

      <div className="mb-5">
        <p className="text-sm text-muted-foreground font-medium">
          {isLoading ? "Loading..." : `${data?.total ?? 0} scholarships found`}
        </p>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-[280px] rounded-xl" />)}
        </div>
      ) : data?.scholarships.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 border rounded-xl border-dashed">
          <GraduationCap className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-medium mb-2">No scholarships found</h3>
          <p className="text-muted-foreground max-w-md mx-auto">
            Try different keywords — search by name, university, country, or field of study.
          </p>
          <Button variant="outline" className="mt-6" onClick={() => setSearch("")}>
            Clear search
          </Button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data?.scholarships.map((scholarship) => (
            <Card key={scholarship.id} className="flex flex-col hover-elevate transition-all border-t-4 border-t-accent">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2 gap-2">
                  <Badge variant="outline" className="bg-background text-muted-foreground border-border font-normal text-xs">
                    {scholarship.level}
                  </Badge>
                  {scholarship.fundingType.includes("Full") && (
                    <Badge className="bg-accent text-accent-foreground font-semibold text-xs">Fully Funded</Badge>
                  )}
                </div>
                <CardTitle className="text-lg font-bold line-clamp-2 leading-tight">
                  <Link href={`/scholarships/${scholarship.id}`} className="hover:text-primary transition-colors">
                    {scholarship.title}
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 pb-4">
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <School className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                    <span className="font-medium text-foreground line-clamp-1">{scholarship.university}</span>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span>{scholarship.country}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <GraduationCap className="h-4 w-4 shrink-0" />
                      <span className="truncate max-w-[120px]">{scholarship.field}</span>
                    </div>
                  </div>
                  {(scholarship.fundingAmount || scholarship.fundingType) && (
                    <div className="flex items-center gap-2 pt-2 border-t">
                      <DollarSign className="h-4 w-4 shrink-0 text-green-600" />
                      <span className="font-medium text-foreground text-xs">
                        {scholarship.fundingAmount || scholarship.fundingType}
                      </span>
                    </div>
                  )}
                  {scholarship.deadline && (
                    <div className="flex items-center gap-2 text-destructive/80 font-medium">
                      <Calendar className="h-4 w-4 shrink-0" />
                      <span className="text-xs">
                        Deadline: {new Date(scholarship.deadline).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
                      </span>
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter className="pt-0 mt-auto">
                <Button variant="outline" className="w-full hover:bg-primary hover:text-primary-foreground transition-colors" asChild>
                  <Link href={`/scholarships/${scholarship.id}`}>View Details</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 mt-10">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-1" /> Prev
          </Button>
          <div className="text-sm font-medium">Page {page} of {data.totalPages}</div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPage(p => Math.min(data.totalPages, p + 1))}
            disabled={page === data.totalPages}
          >
            Next <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      )}
    </div>
  );
}
