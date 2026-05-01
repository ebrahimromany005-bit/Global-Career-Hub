import { useGetCountryStats } from "@workspace/api-client-react";
import { Globe, MapPin, Briefcase, GraduationCap, Plane, Search } from "lucide-react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function MapPage() {
  const { data: stats, isLoading } = useGetCountryStats();

  return (
    <div className="container mx-auto px-4 py-10 max-w-7xl">
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <Globe className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight">Global Opportunity Map</h1>
        <p className="text-xl text-muted-foreground">Explore careers, education, and immigration pathways worldwide.</p>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array(8).fill(0).map((_, i) => <Skeleton key={i} className="h-48 rounded-xl" />)}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {stats?.map((stat) => (
            <Link key={stat.country} href={`/jobs?country=${encodeURIComponent(stat.country)}`}>
              <Card className="hover-elevate cursor-pointer transition-all border overflow-hidden group h-full">
                <div className="h-2 w-full bg-primary/20 group-hover:bg-primary transition-colors" />
                <CardHeader className="pb-2">
                  <CardTitle className="text-xl flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-primary" />
                      {stat.country}
                    </span>
                    <span className="text-xs font-normal text-muted-foreground bg-muted px-2 py-1 rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                      {stat.jobCount + stat.scholarshipCount + stat.immigrationCount} Total
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="grid grid-cols-3 gap-2 text-center divide-x">
                    <div className="space-y-1">
                      <div className="flex justify-center text-muted-foreground"><Briefcase className="h-4 w-4" /></div>
                      <div className="font-bold text-lg">{stat.jobCount}</div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Jobs</div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-center text-muted-foreground"><GraduationCap className="h-4 w-4" /></div>
                      <div className="font-bold text-lg">{stat.scholarshipCount}</div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Scholars</div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-center text-muted-foreground"><Plane className="h-4 w-4" /></div>
                      <div className="font-bold text-lg">{stat.immigrationCount}</div>
                      <div className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">Visas</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
      
      {!isLoading && stats?.length === 0 && (
        <div className="text-center py-20 bg-muted/20 border rounded-xl border-dashed">
          <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-medium mb-2">No data available</h3>
          <p className="text-muted-foreground">Country statistics are currently unavailable.</p>
        </div>
      )}
    </div>
  );
}