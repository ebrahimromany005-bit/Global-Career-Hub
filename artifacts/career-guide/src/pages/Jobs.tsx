import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useListJobs } from "@workspace/api-client-react";
import { Search, MapPin, Building, DollarSign, Filter, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";

export default function Jobs() {
  const [location] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  
  const initialSearch = searchParams.get("search") || "";
  const initialCountry = searchParams.get("country") || "";
  const initialCategory = searchParams.get("category") || "";

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState(initialSearch);
  const [country, setCountry] = useState<string>(initialCountry);
  const [category, setCategory] = useState<string>(initialCategory);
  const [visaSponsorship, setVisaSponsorship] = useState(
    new URLSearchParams(window.location.search).get("visaSponsorship") === "true"
  );
  const [salaryMin, setSalaryMin] = useState<number>(0);

  const { data, isLoading } = useListJobs({
    page,
    limit: 12,
    search: search || undefined,
    country: country && country !== "all" ? country : undefined,
    category: category && category !== "all" ? category : undefined,
    visaSponsorship: visaSponsorship || undefined,
    salaryMin: salaryMin > 0 ? salaryMin : undefined,
  });

  const countries = ["USA", "Germany", "UK", "France", "Netherlands", "Sweden", "Canada", "Australia", "Switzerland", "Ireland", "Denmark", "Singapore", "Saudi Arabia", "Israel"];
  const categories = ["Technology", "Business", "Healthcare", "Engineering", "Finance", "Design"];

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 shrink-0 space-y-8">
          <div className="bg-card border rounded-xl p-5 shadow-sm space-y-6">
            <div className="flex items-center gap-2 font-bold text-lg border-b pb-4">
              <Filter className="h-5 w-5" /> Filters
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold">Country</Label>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger>
                  <SelectValue placeholder="All Countries" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Countries</SelectItem>
                  {countries.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3 pt-2 border-t">
              <div className="flex items-center justify-between">
                <Label htmlFor="visa-sponsor" className="text-sm font-semibold cursor-pointer">Visa Sponsorship</Label>
                <Switch id="visa-sponsor" checked={visaSponsorship} onCheckedChange={setVisaSponsorship} />
              </div>
              <p className="text-xs text-muted-foreground">Only show roles with relocation support</p>
            </div>

            <div className="space-y-4 pt-2 border-t">
              <div className="flex justify-between items-center">
                <Label className="text-sm font-semibold">Min Salary</Label>
                <span className="text-sm text-primary font-medium">
                  {salaryMin > 0 ? `$${salaryMin.toLocaleString()}` : "Any"}
                </span>
              </div>
              <Slider 
                value={[salaryMin]} 
                onValueChange={(val) => setSalaryMin(val[0])} 
                max={200000} 
                step={10000} 
              />
            </div>
            
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => {
                setSearch("");
                setCountry("");
                setCategory("");
                setVisaSponsorship(false);
                setSalaryMin(0);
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
              placeholder="Search job titles, skills, or companies..."
              className="pl-10 h-12 text-lg bg-card"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </div>

          <div className="mb-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold font-serif">
              {isLoading ? "Loading..." : `${data?.total || 0} Opportunities Found`}
            </h1>
          </div>

          {isLoading ? (
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-[280px] rounded-xl" />)}
            </div>
          ) : data?.jobs.length === 0 ? (
            <div className="text-center py-20 bg-muted/20 border rounded-xl border-dashed">
              <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-xl font-medium mb-2">No jobs found</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Try adjusting your filters or searching with different keywords to find more opportunities.
              </p>
              <Button 
                variant="outline" 
                className="mt-6"
                onClick={() => {
                  setSearch("");
                  setCountry("");
                  setCategory("");
                  setVisaSponsorship(false);
                  setSalaryMin(0);
                }}
              >
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-4">
              {data?.jobs.map((job) => (
                <Card key={job.id} className="flex flex-col hover-elevate transition-all overflow-hidden border">
                  <div className="h-1 w-full bg-primary/20"></div>
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <div className="flex-1 flex flex-wrap gap-2">
                        {job.matchScore && (
                          <Badge variant="secondary" className="bg-primary/10 text-primary font-semibold">
                            {job.matchScore}% Match
                          </Badge>
                        )}
                        {job.visaSponsorship && (
                          <Badge className="bg-accent text-accent-foreground whitespace-nowrap">Visa Sponsored</Badge>
                        )}
                      </div>
                    </div>
                    <CardTitle className="text-xl font-bold line-clamp-2 leading-tight">
                      <Link href={`/jobs/${job.id}`} className="hover:text-primary transition-colors">
                        {job.title}
                      </Link>
                    </CardTitle>
                    <div className="text-primary font-medium text-sm mt-1">{job.company}</div>
                  </CardHeader>
                  <CardContent className="flex-1 pb-4">
                    <div className="grid grid-cols-2 gap-y-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2 col-span-2">
                        <MapPin className="h-4 w-4 shrink-0 text-primary/70" />
                        <span className="truncate">{job.location}, {job.country}</span>
                      </div>
                      
                      {job.salaryMin && (
                        <div className="flex items-center gap-2 col-span-2">
                          <DollarSign className="h-4 w-4 shrink-0 text-primary/70" />
                          <span className="font-medium text-foreground">
                            {job.salaryMin.toLocaleString()} - {job.salaryMax?.toLocaleString()} {job.salaryCurrency}
                          </span>
                        </div>
                      )}
                    </div>
                    
                    <p className="mt-4 text-sm text-muted-foreground line-clamp-2">
                      {job.description.replace(/<[^>]*>?/gm, '')}
                    </p>
                  </CardContent>
                  <CardFooter className="pt-0 bg-muted/10 border-t p-4 mt-auto">
                    <Button className="w-full shadow-sm" asChild>
                      <Link href={`/jobs/${job.id}`}>View & Apply</Link>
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