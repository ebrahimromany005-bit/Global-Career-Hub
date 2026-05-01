import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useListScholarships } from "@workspace/api-client-react";
import { Search, MapPin, GraduationCap, DollarSign, Filter, ChevronLeft, ChevronRight, School, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Scholarships() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [country, setCountry] = useState<string>("");
  const [level, setLevel] = useState<string>("");
  const [field, setField] = useState<string>("");
  const [fundingType, setFundingType] = useState<string>("");

  const { data, isLoading } = useListScholarships({
    page,
    limit: 12,
    search: search || undefined,
    country: country && country !== "all" ? country : undefined,
    level: level && level !== "all" ? level : undefined,
    field: field && field !== "all" ? field : undefined,
    fundingType: fundingType && fundingType !== "all" ? fundingType : undefined,
  });

  const countries = ["USA", "UK", "Germany", "Canada", "Australia", "Netherlands", "Sweden", "France", "Switzerland"];
  const levels = ["Bachelor", "Master", "PhD", "Postdoc", "Short Course"];
  const fields = ["All Fields", "Technology", "Business", "Medicine", "Engineering", "Arts", "Science"];
  const fundingTypes = ["Full Funding", "Partial Funding", "Tuition Fee Waiver", "Monthly Stipend"];

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-10 text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="outline" className="text-primary border-primary">Global Education</Badge>
        <h1 className="text-4xl font-bold font-serif tracking-tight">Discover Scholarships & Grants</h1>
        <p className="text-lg text-muted-foreground">Find fully funded opportunities at top universities worldwide.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 shrink-0 space-y-6">
          <div className="bg-card border rounded-xl p-5 shadow-sm space-y-6">
            <div className="flex items-center gap-2 font-bold text-lg border-b pb-4">
              <Filter className="h-5 w-5" /> Filters
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold">Study Level</Label>
              <Select value={level} onValueChange={setLevel}>
                <SelectTrigger>
                  <SelectValue placeholder="Any Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Level</SelectItem>
                  {levels.map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold">Study Destination</Label>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger>
                  <SelectValue placeholder="Any Country" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Country</SelectItem>
                  {countries.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold">Field of Study</Label>
              <Select value={field} onValueChange={setField}>
                <SelectTrigger>
                  <SelectValue placeholder="Any Field" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Field</SelectItem>
                  {fields.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold">Funding Type</Label>
              <Select value={fundingType} onValueChange={setFundingType}>
                <SelectTrigger>
                  <SelectValue placeholder="Any Funding" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Funding</SelectItem>
                  {fundingTypes.map(ft => <SelectItem key={ft} value={ft}>{ft}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => {
                setSearch("");
                setCountry("");
                setLevel("");
                setField("");
                setFundingType("");
                setPage(1);
              }}
            >
              Reset Filters
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="mb-6 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              placeholder="Search by scholarship name, university, or subject..."
              className="pl-10 h-12 text-lg bg-card"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <div className="mb-4">
            <h2 className="text-xl font-bold font-serif">
              {isLoading ? "Loading..." : `${data?.total || 0} Scholarships Found`}
            </h2>
          </div>

          {isLoading ? (
            <div className="grid lg:grid-cols-2 gap-4">
              {Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-[280px] rounded-xl" />)}
            </div>
          ) : data?.scholarships.length === 0 ? (
            <div className="text-center py-20 bg-muted/20 border rounded-xl border-dashed">
              <GraduationCap className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-medium mb-2">No scholarships found</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Try adjusting your filters or searching with different keywords to find more opportunities.
              </p>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-4">
              {data?.scholarships.map((scholarship) => (
                <Card key={scholarship.id} className="flex flex-col hover-elevate transition-all border-t-4 border-t-accent">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <Badge variant="outline" className="bg-background text-muted-foreground border-border font-normal">
                        {scholarship.level}
                      </Badge>
                      {scholarship.fundingType.includes("Full") && (
                        <Badge className="bg-accent text-accent-foreground font-semibold">Fully Funded</Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl font-bold line-clamp-2 leading-tight">
                      <Link href={`/scholarships/${scholarship.id}`} className="hover:text-primary transition-colors">
                        {scholarship.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 pb-4">
                    <div className="space-y-3 text-sm text-muted-foreground">
                      <div className="flex items-start gap-2">
                        <School className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                        <span className="font-medium text-foreground">{scholarship.university}</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-x-4 gap-y-2">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" />
                          <span>{scholarship.country}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <GraduationCap className="h-4 w-4 shrink-0 text-muted-foreground" />
                          <span className="truncate max-w-[120px]">{scholarship.field}</span>
                        </div>
                      </div>

                      {(scholarship.fundingAmount || scholarship.fundingType) && (
                        <div className="flex items-center gap-2 mt-2 pt-2 border-t">
                          <DollarSign className="h-4 w-4 shrink-0 text-green-600" />
                          <span className="font-medium text-foreground">
                            {scholarship.fundingAmount || scholarship.fundingType}
                          </span>
                        </div>
                      )}
                      
                      {scholarship.deadline && (
                        <div className="flex items-center gap-2 text-destructive/80 font-medium">
                          <Calendar className="h-4 w-4 shrink-0" />
                          <span>Deadline: {new Date(scholarship.deadline).toLocaleDateString(undefined, {month: 'short', day: 'numeric', year: 'numeric'})}</span>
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

          {/* Pagination */}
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
              
              <div className="text-sm font-medium">
                Page {page} of {data.totalPages}
              </div>
              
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
      </div>
    </div>
  );
}