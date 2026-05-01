import { useParams, Link } from "wouter";
import { useGetImmigrationProgram, getGetImmigrationProgramQueryKey } from "@workspace/api-client-react";
import { MapPin, Plane, Clock, DollarSign, FileText, Globe, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ImmigrationDetail() {
  const { id } = useParams<{ id: string }>();
  const programId = parseInt(id || "0", 10);
  
  const { data: program, isLoading, error } = useGetImmigrationProgram(programId, { 
    query: { 
      enabled: !!programId, 
      queryKey: getGetImmigrationProgramQueryKey(programId) 
    } 
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl space-y-8">
        <Skeleton className="h-[150px] w-full rounded-2xl" />
        <Skeleton className="h-[400px] w-full rounded-xl" />
      </div>
    );
  }

  if (error || !program) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Program Not Found</h1>
        <Button asChild>
          <Link href="/immigration">Browse Programs</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button variant="ghost" size="sm" className="mb-6 -ml-4 text-muted-foreground" asChild>
        <Link href="/immigration">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Pathways
        </Link>
      </Button>
      
      {/* Header */}
      <div className="bg-card border rounded-2xl p-8 shadow-sm mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-bl-full -z-10" />
        
        <div className="flex flex-wrap gap-2 items-center mb-4">
          <Badge variant="outline" className="bg-background">
            {program.type}
          </Badge>
          <Badge className="bg-secondary text-secondary-foreground flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {program.country}
          </Badge>
        </div>
        
        <h1 className="text-3xl md:text-4xl font-bold font-serif leading-tight text-foreground mb-6 max-w-2xl">
          {program.title}
        </h1>

        <div className="flex flex-wrap gap-4 text-sm font-medium">
          {program.processingTime && (
            <div className="flex items-center gap-2 bg-muted/50 border px-3 py-2 rounded-lg">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">Est. Processing</div>
                <div>{program.processingTime}</div>
              </div>
            </div>
          )}
          {program.fee && (
            <div className="flex items-center gap-2 bg-muted/50 border px-3 py-2 rounded-lg">
              <DollarSign className="h-5 w-5 text-primary" />
              <div>
                <div className="text-xs text-muted-foreground">Application Fee</div>
                <div>{program.fee}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-bold font-serif mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> Program Details
            </h2>
            <div 
              className="prose prose-slate max-w-none bg-card border rounded-xl p-6 shadow-sm"
              dangerouslySetInnerHTML={{ __html: program.description }}
            />
          </section>

          {program.requirements && (
            <section>
              <h2 className="text-2xl font-bold font-serif mb-4 text-foreground">Eligibility Requirements</h2>
              <div 
                className="prose prose-slate max-w-none bg-card border rounded-xl p-6 shadow-sm border-l-4 border-l-accent"
                dangerouslySetInnerHTML={{ __html: program.requirements }}
              />
            </section>
          )}
        </div>

        {/* Sidebar Action */}
        <div className="space-y-6">
          <Card className="shadow-sm sticky top-24 border-primary/20">
            <CardHeader className="bg-primary/5 pb-4 border-b">
              <CardTitle className="text-lg">Ready to Apply?</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <p className="text-sm text-muted-foreground">
                Visit the official government portal for the most up-to-date forms, fees, and application procedures.
              </p>
              <Button size="lg" className="w-full" asChild>
                <a href={program.applyUrl} target="_blank" rel="noopener noreferrer">
                  Official Portal <Globe className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <div className="text-xs text-center text-muted-foreground mt-4">
                Opens external government site
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}