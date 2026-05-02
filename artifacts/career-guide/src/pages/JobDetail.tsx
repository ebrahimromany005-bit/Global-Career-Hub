import { useState } from "react";
import { useParams } from "wouter";
import { useGetJob, useCreateApplication, useListJobs, getGetJobQueryKey, getListJobsQueryKey } from "@workspace/api-client-react";
import { Building, MapPin, DollarSign, Briefcase, Calendar, Globe, Sparkles, AlertCircle, Share2, Bookmark, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { getSessionId } from "@/lib/session";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function JobDetail() {
  const { id } = useParams<{ id: string }>();
  const jobId = parseInt(id || "0", 10);
  const { toast } = useToast();
  
  const { data: job, isLoading, error } = useGetJob(jobId, { 
    query: { 
      enabled: !!jobId, 
      queryKey: getGetJobQueryKey(jobId) 
    } 
  });

  const { data: relatedJobsData } = useListJobs({ 
    category: job?.category, 
    limit: 3 
  }, { 
    query: { enabled: !!job?.category, queryKey: getListJobsQueryKey({ category: job?.category, limit: 3 }) } 
  });

  const createApplication = useCreateApplication();
  const [isTracking, setIsTracking] = useState(false);

  const handleTrackApplication = () => {
    if (!job) return;
    
    setIsTracking(true);
    createApplication.mutate({
      data: {
        sessionId: getSessionId(),
        opportunityType: "job",
        opportunityId: job.id,
        opportunityTitle: job.title,
        opportunityCompany: job.company,
        opportunityCountry: job.country,
      }
    }, {
      onSuccess: () => {
        toast({
          title: "Application Tracked",
          description: "Added to your applications dashboard.",
        });
        setIsTracking(false);
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to track application. Please try again.",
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

  if (error || !job) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Job Not Found</h1>
        <p className="text-muted-foreground mb-8">The job you're looking for doesn't exist or has been removed.</p>
        <Button asChild>
          <Link href="/jobs">Browse All Jobs</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-muted/10 min-h-screen pb-20">
      {/* Job Header */}
      <div className="bg-card border-b">
        <div className="container mx-auto px-4 py-8 max-w-5xl">
          <div className="flex flex-col md:flex-row gap-6 justify-between items-start">
            <div className="flex-1 space-y-4">
              <div className="flex flex-wrap gap-2 items-center">
                <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
                  {job.category}
                </Badge>
                {job.visaSponsorship && (
                  <Badge className="bg-accent text-accent-foreground border-none">
                    Visa Sponsorship Available
                  </Badge>
                )}
                {job.isFeatured && (
                  <Badge variant="outline" className="border-accent text-accent">Featured</Badge>
                )}
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold font-serif leading-tight text-foreground">
                {job.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground font-medium">
                <div className="flex items-center gap-2 text-primary">
                  <Building className="h-5 w-5" />
                  <span className="text-lg">{job.company}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span>{job.location}, {job.state ? `${job.state}, ` : ''}{job.country}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
              <Button size="lg" className="flex-1 md:w-full" asChild>
                <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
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
                <h2 className="text-2xl font-bold font-serif mb-6">About the Role</h2>
                <div 
                  className="prose prose-slate max-w-none prose-headings:font-serif prose-a:text-primary hover:prose-a:text-primary/80"
                  dangerouslySetInnerHTML={{ __html: job.description }}
                />
                
                {job.requirements && (
                  <>
                    <Separator className="my-8" />
                    <h2 className="text-2xl font-bold font-serif mb-6">Requirements</h2>
                    <div 
                      className="prose prose-slate max-w-none"
                      dangerouslySetInnerHTML={{ __html: job.requirements }}
                    />
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Match Score Card */}
            <Card className="border-primary/20 shadow-sm bg-primary/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10" />
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Your Match Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end gap-3 mb-4">
                  <span className="text-5xl font-bold text-primary tracking-tighter">
                    {job.matchScore || 72}%
                  </span>
                  <span className="text-muted-foreground font-medium pb-1">match</span>
                </div>
                
                <div className="w-full bg-background rounded-full h-2.5 mb-4 border">
                  <div 
                    className="bg-primary h-2.5 rounded-full" 
                    style={{ width: `${job.matchScore || 72}%` }}
                  ></div>
                </div>
                
                <Alert className="bg-background border-none shadow-sm text-sm p-3">
                  <AlertCircle className="h-4 w-4 text-accent" />
                  <AlertDescription className="ml-2 text-muted-foreground">
                    <Link href="/premium" className="text-foreground font-semibold underline decoration-accent/50 underline-offset-2">Premium:</Link> See exactly what skills to add to reach 90%+
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>

            {/* Job Details Card */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Job Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {job.salaryMin && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-muted rounded-md text-primary shrink-0">
                      <DollarSign className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Salary</div>
                      <div className="font-semibold">
                        {job.salaryMin.toLocaleString()} - {job.salaryMax?.toLocaleString() || ''} {job.salaryCurrency}
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-md text-primary shrink-0">
                    <Briefcase className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Job Type</div>
                    <div className="font-semibold capitalize">{job.jobType.replace('-', ' ')}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-muted rounded-md text-primary shrink-0">
                    <Globe className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Visa Status</div>
                    <div className="font-semibold">
                      {job.visaSponsorship ? "Sponsorship Available" : "No Sponsorship"}
                    </div>
                  </div>
                </div>

                {job.deadline && (
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-muted rounded-md text-primary shrink-0">
                      <Calendar className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-muted-foreground">Apply Before</div>
                      <div className="font-semibold">
                        {new Date(job.deadline).toLocaleDateString(undefined, { 
                          year: 'numeric', month: 'long', day: 'numeric' 
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                toast({ title: "Link copied to clipboard" });
              }}>
                <Share2 className="mr-2 h-4 w-4" /> Share
              </Button>
              <Button variant="outline" className="flex-1">
                <Bookmark className="mr-2 h-4 w-4" /> Save
              </Button>
            </div>
          </div>
        </div>
        
        {/* Related Jobs */}
        {relatedJobsData && relatedJobsData.jobs.length > 0 && (
          <div className="mt-16">
            <h3 className="text-2xl font-bold font-serif mb-6">Similar Roles in {job.category}</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedJobsData.jobs.filter(j => j.id !== job.id).slice(0, 3).map(relatedJob => (
                <Link key={relatedJob.id} href={`/jobs/${relatedJob.id}`}>
                  <Card className="h-full hover-elevate cursor-pointer transition-all hover:border-primary/50">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg line-clamp-1">{relatedJob.title}</CardTitle>
                      <div className="text-primary font-medium text-sm">{relatedJob.company}</div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span className="truncate">{relatedJob.location}, {relatedJob.country}</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}