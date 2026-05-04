import { useState } from "react";
import { Link } from "wouter";
import { useListImmigrationPrograms } from "@workspace/api-client-react";
import { MapPin, Plane, Clock, DollarSign, Filter, FileText, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SmartSearchBar } from "@/components/SmartSearchBar";
import { SuggestionsPanel } from "@/components/SuggestionsPanel";
import { useSmartSearch } from "@/hooks/useSmartSearch";

export default function Immigration() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState<string>("");
  const [type, setType] = useState<string>("");

  const { data, isLoading } = useListImmigrationPrograms({
    page,
    limit: 12,
    search: search || undefined,
    country: country && country !== "all" ? country : undefined,
    type: type && type !== "all" ? type : undefined,
  });

  const noResults = !isLoading && (data?.programs.length ?? 0) === 0;
  const { suggestions } = useSmartSearch(noResults && search ? search : "");

  const countries = ["USA", "Canada", "UK", "Australia", "Germany", "Netherlands", "Sweden", "France", "Ireland", "New Zealand", "Singapore", "Denmark", "Norway", "Switzerland"];
  const types = ["Work Visa", "Skilled Worker", "Permanent Residence", "Entrepreneur", "Job Seeker", "Student Visa", "Digital Nomad", "Family Sponsorship"];

  const resetAll = () => {
    setSearch("");
    setCountry("");
    setType("");
    setPage(1);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-10 text-center max-w-3xl mx-auto space-y-4">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <Plane className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-bold font-serif tracking-tight">Immigration Pathways</h1>
        <p className="text-lg text-muted-foreground">Find the right visa or permanent residency program for your global move.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters */}
        <aside className="w-full md:w-64 shrink-0 space-y-6">
          <div className="bg-card border rounded-xl p-5 shadow-sm space-y-6">
            <div className="flex items-center gap-2 font-bold text-lg border-b pb-4">
              <Filter className="h-5 w-5" /> Filter Pathways
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold">Destination Country</Label>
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
              <Label className="text-sm font-semibold">Visa Type</Label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger>
                  <SelectValue placeholder="Any Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any Type</SelectItem>
                  {types.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>

            <Button variant="outline" className="w-full" onClick={resetAll}>
              Reset Filters
            </Button>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1 flex flex-col min-w-0">
          <div className="mb-6">
            <SmartSearchBar
              placeholder="Search programs e.g. Express Entry, digital nomad, H-1B…"
              defaultValue={search}
              filterType="immigration"
              onSearch={(q) => { setSearch(q); setPage(1); }}
            />
          </div>

          {isLoading ? (
            <div className="grid lg:grid-cols-2 gap-4">
              {Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-[240px] rounded-xl" />)}
            </div>
          ) : noResults ? (
            <SuggestionsPanel
              suggestions={suggestions}
              query={search || (country ? `${country} programs` : type || "immigration")}
              onClear={resetAll}
            />
          ) : (
            <div className="grid lg:grid-cols-2 gap-4">
              {data?.programs.map((program) => (
                <Card key={program.id} className="flex flex-col hover-elevate transition-all border-l-4 border-l-secondary">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2 gap-2">
                      <Badge variant="outline" className="font-normal text-muted-foreground border-border">
                        {program.type}
                      </Badge>
                      <div className="flex items-center gap-1 font-bold text-primary bg-primary/10 px-2 py-0.5 rounded text-sm">
                        <MapPin className="h-3.5 w-3.5" />
                        {program.country}
                      </div>
                    </div>
                    <CardTitle className="text-xl font-bold line-clamp-2 leading-tight">
                      <Link href={`/immigration/${program.id}`} className="hover:text-primary transition-colors">
                        {program.title}
                      </Link>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 pb-4">
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {program.description.replace(/<[^>]*>?/gm, '')}
                    </p>
                    <div className="flex gap-4 text-sm font-medium text-foreground">
                      {program.processingTime && (
                        <div className="flex items-center gap-1.5 bg-muted px-2.5 py-1 rounded-md">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{program.processingTime}</span>
                        </div>
                      )}
                      {program.fee && (
                        <div className="flex items-center gap-1.5 bg-muted px-2.5 py-1 rounded-md">
                          <DollarSign className="h-4 w-4 text-muted-foreground" />
                          <span>{program.fee}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0 border-t mt-auto p-4 bg-muted/10">
                    <Button variant="ghost" className="w-full text-primary hover:text-primary hover:bg-primary/10" asChild>
                      <Link href={`/immigration/${program.id}`}>
                        Read Requirements <ChevronRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
