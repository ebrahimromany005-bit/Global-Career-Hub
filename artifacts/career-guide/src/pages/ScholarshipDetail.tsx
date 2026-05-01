import { useState } from "react";
import { useParams } from "wouter";
import { useGetScholarship, useCreateApplication, getGetScholarshipQueryKey } from "@workspace/api-client-react";
import { School, MapPin, DollarSign, GraduationCap, Calendar, Globe, Bookmark, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getSessionId } from "@/lib/session";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function ScholarshipDetail() {
  const { id } = useParams<{ id: string }>();
  const scholarshipId = parseInt(id || "0", 10);
  const { toast } = useToast();
  
  const { data: scholarship, isLoading, error } = useGetScholarship(scholarshipId, { 
    query: { 
      enabled: !!scholarshipId, 
      queryKey: getGetScholarshipQueryKey(scholarshipId) 
    } 
  });

  const createApplication = useCreateApplication();
  const [isTracking, setIsTracking] = useState(false);

  const handleTrackApplication = () => {
    if (!scholarship) return;
    
    setIsTracking(true);
    createApplication.mutate({
      data: {
        sessionId: getSessionId(),
        opportunityType: "scholarship",
        opportunityId: scholarship.id,
        opportunityTitle: scholarship.title,
        opportunityCompany: scholarship.university,
        opportunityCountry: scholarship.country,
      }
    }, {
      onSuccess: () => {
        toast({
          title: "Scholarship Tracked",
          description: "Added to your applications dashboard.",
        });
        setIsTracking(false);
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to track scholarship. Please try again.",
          variant: "destructive",
        });
        setIsTracking(false);
      }
    });
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-5xl space-y-8">
        <Skeleton className="h-[200px] w-full rounded-2xl" />
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <Skeleton className="h-[400px] w-full rounded-xl" />
          </div>
          <Skeleton className="h-[300px] w-full rounded-xl" />
        </div>
      </div>
    );
  }

  if (error || !scholarship) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Scholarship Not Found</h1>
        <p className="text-muted-foreground mb-8">This scholarship doesn't exist or has expired.</p>
        <Button asChild>
          <Link href="/scholarships">Browse All Scholarships</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-muted/10 min-h-screen pb-20">
      {/* Header */}
      <div className="bg-card border-b border-t-4 border-t-accent">
        <div className="container mx-auto px-4 py-8 max-w-5xl">
          <div className="flex flex-col md:flex-row gap-6 justify-between items-start">
            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap gap-2 items-center">
                <Badge variant="outline" className="border-primary text-primary">
                  {scholarship.level}
                </Badge>
                <Badge className="bg-secondary text-secondary-foreground border-none">
                  {scholarship.field}
                </Badge>
                {scholarship.fundingType.includes("Full") && (
                  <Badge className="bg-accent text-accent-foreground border-none">
                    Fully Funded
                  </Badge>
                )}
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold font-serif leading-tight text-foreground">
                {scholarship.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground font-medium">
                <div className="flex items-center gap-2 text-primary">
                  <School className="h-5 w-5" />
                  <span className="text-lg">{scholarship.university}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span>{scholarship.country}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
              <Button size="lg" className="flex-1 md:w-full bg-primary hover:bg-primary/90" asChild>
                <a href={scholarship.applyUrl} target="_blank" rel="noopener noreferrer">
                  Apply Now <Globe className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="flex-1 md:w-full"
                onClick={handleTrackApplication}
                disabled={isTracking}
              >
                {isTracking ? "Tracking..." : "Track Application"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="md:col-span-2 space-y-8">
            <Card className="border-none shadow-sm">
              <CardContent className="p-6 md:p-8">
                <h2 className="text-2xl font-bold font-serif mb-6">Program Description</h2>
                <div 
                  className="prose prose-slate max-w-none prose-headings:font-serif prose-a:text-primary"
                  dangerouslySetInnerHTML={{ __html: scholarship.description }}
                />
                
                {scholarship.requirements && (
                  <>
                    <Separator className="my-8" />
                    <h2 className="text-2xl font-bold font-serif mb-6">Eligibility & Requirements</h2>
                    <div 
                      className="prose prose-slate max-w-none"
                      dangerouslySetInnerHTML={{ __html: scholarship.requirements }}
                    />
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Details Card */}
            <Card className="shadow-sm border-t-2 border-t-primary">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">Scholarship Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-md text-primary shrink-0">
                    <DollarSign className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Funding</div>
                    <div className="font-semibold">{scholarship.fundingType}</div>
                    {scholarship.fundingAmount && (
                      <div className="text-sm text-green-600 font-medium mt-1">{scholarship.fundingAmount}</div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-md text-primary shrink-0">
                    <GraduationCap className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Study Level</div>
                    <div className="font-semibold">{scholarship.level}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-md text-primary shrink-0">
                    <School className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Institution</div>
                    <div className="font-semibold">{scholarship.university}</div>
                    <div className="text-sm">{scholarship.country}</div>
                  </div>
                </div>

                {scholarship.deadline && (
                  <div className="flex items-start gap-3 bg-red-50 p-3 rounded-lg mt-2">
                    <div className="text-destructive shrink-0">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-destructive">Application Deadline</div>
                      <div className="font-semibold text-destructive/90">
                        {new Date(scholarship.deadline).toLocaleDateString(undefined, { 
                          year: 'numeric', month: 'long', day: 'numeric' 
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Match Card */}
            {scholarship.matchScore && (
              <Card className="shadow-sm border border-accent/30 bg-accent/5">
                <CardContent className="p-5 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Profile Match</div>
                    <div className="text-2xl font-bold text-foreground">{scholarship.matchScore}%</div>
                  </div>
                  <div className="h-12 w-12 rounded-full border-4 border-accent flex items-center justify-center text-accent font-bold">
                    ✓
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                toast({ title: "Link copied" });
              }}>
                <Share2 className="mr-2 h-4 w-4" /> Share
              </Button>
              <Button variant="outline" className="flex-1">
                <Bookmark className="mr-2 h-4 w-4" /> Save
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}