import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useGetDashboardStats, useListJobs, useListScholarships, useGetCategoryStats, useListBlogPosts } from "@workspace/api-client-react";
import { ArrowRight, Search, TrendingUp, Building, MapPin, DollarSign, Clock, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: featuredJobsData, isLoading: jobsLoading } = useListJobs({ featured: true, limit: 6 });
  const { data: featuredScholarshipsData, isLoading: scholarshipsLoading } = useListScholarships({ limit: 4 });
  const { data: categoryStats, isLoading: categoriesLoading } = useGetCategoryStats();
  const { data: blogsData, isLoading: blogsLoading } = useListBlogPosts({ limit: 3 });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/jobs?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const countries = [
    { name: "USA", code: "US" },
    { name: "Germany", code: "DE" },
    { name: "UK", code: "GB" },
    { name: "Canada", code: "CA" },
    { name: "Australia", code: "AU" },
    { name: "Netherlands", code: "NL" },
    { name: "Sweden", code: "SE" },
    { name: "France", code: "FR" }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20 px-4 md:py-32 relative overflow-hidden">
        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <Badge className="bg-accent text-accent-foreground mb-6 hover:bg-accent/90 px-3 py-1 text-sm font-medium">
            New Pathways Available
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 font-serif">
            Your Gateway to Global Careers & Opportunities
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/80 mb-10 max-w-3xl mx-auto">
            Find sponsored jobs, fully-funded scholarships, and clear immigration pathways to your dream destination.
          </p>
          
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                type="text"
                placeholder="Search jobs, skills, or countries..."
                className="w-full pl-10 h-14 text-lg bg-background text-foreground rounded-lg border-none shadow-lg focus-visible:ring-2 focus-visible:ring-accent"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button type="submit" size="lg" className="h-14 px-8 text-lg bg-accent text-accent-foreground hover:bg-accent/90">
              Search
            </Button>
          </form>
        </div>
        
        {/* Background decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0 opacity-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-white blur-[100px]" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/30 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { label: "Live Jobs", value: stats?.totalJobs, loading: statsLoading },
              { label: "Scholarships", value: stats?.totalScholarships, loading: statsLoading },
              { label: "Immigration Programs", value: stats?.totalImmigrationPrograms, loading: statsLoading },
              { label: "Countries Covered", value: stats?.totalCountries, loading: statsLoading },
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 bg-card rounded-xl border shadow-sm">
                {stat.loading ? (
                  <Skeleton className="h-10 w-24 mx-auto mb-2" />
                ) : (
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value?.toLocaleString() || 0}</div>
                )}
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold font-serif mb-2">Explore by Category</h2>
            <p className="text-muted-foreground">Find opportunities in your professional field</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoriesLoading ? (
            Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)
          ) : (
            categoryStats?.map((cat) => (
              <Link key={cat.category} href={`/jobs?category=${encodeURIComponent(cat.category)}`}>
                <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full hover-elevate">
                  <CardContent className="p-4 flex flex-col items-center justify-center text-center h-full gap-2">
                    <span className="font-semibold text-foreground">{cat.category}</span>
                    <Badge variant="secondary">{cat.count} jobs</Badge>
                  </CardContent>
                </Card>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold font-serif mb-2">Featured Visa-Sponsored Jobs</h2>
              <p className="text-muted-foreground">Top opportunities with relocation support</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/jobs">
                View All Jobs <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobsLoading ? (
              Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-[280px] rounded-xl" />)
            ) : (
              featuredJobsData?.jobs.map((job) => (
                <Card key={job.id} className="flex flex-col hover-elevate transition-all border-l-4 border-l-primary">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start mb-2">
                      <Badge variant="outline" className="bg-primary/5 text-primary">
                        {job.matchScore ? `${job.matchScore}% Match` : "Featured"}
                      </Badge>
                      {job.visaSponsorship && (
                        <Badge className="bg-accent text-accent-foreground">Visa Sponsorship</Badge>
                      )}
                    </div>
                    <CardTitle className="line-clamp-2 text-xl">{job.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 pb-4">
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Building className="h-4 w-4 shrink-0" />
                        <span className="truncate">{job.company}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 shrink-0" />
                        <span className="truncate">{job.location}, {job.country}</span>
                      </div>
                      {(job.salaryMin || job.salaryMax) && (
                        <div className="flex items-center gap-2 text-foreground font-medium mt-3">
                          <DollarSign className="h-4 w-4 shrink-0 text-muted-foreground" />
                          <span>
                            {job.salaryMin?.toLocaleString() || 0} - {job.salaryMax?.toLocaleString() || 0} {job.salaryCurrency}
                          </span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button className="w-full" asChild>
                      <Link href={`/jobs/${job.id}`}>View Details</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section className="py-20 container mx-auto px-4">
        <h2 className="text-3xl font-bold font-serif mb-10 text-center">Top Destinations</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {countries.map((country) => (
            <Link key={country.name} href={`/jobs?country=${encodeURIComponent(country.name)}`}>
              <div className="group relative rounded-xl overflow-hidden aspect-video bg-muted border flex items-center justify-center cursor-pointer hover-elevate transition-all">
                <div className="absolute inset-0 bg-primary/80 group-hover:bg-primary transition-colors z-0" />
                <span className="relative z-10 font-bold text-xl text-primary-foreground">
                  {country.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Premium CTA */}
      <section className="py-24 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <Sparkles className="h-12 w-12 text-accent mx-auto mb-6" />
          <h2 className="text-4xl font-bold font-serif mb-6">Supercharge Your Global Search</h2>
          <p className="text-xl text-primary-foreground/80 mb-10">
            Unlock advanced AI matching, precise hiring probabilities, and CV optimization tailored for international employers.
          </p>
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 text-lg px-8 h-14" asChild>
            <Link href="/premium">Explore Premium Features</Link>
          </Button>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-20 container mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold font-serif mb-2">Latest Insights</h2>
            <p className="text-muted-foreground">Guides and news for global careers</p>
          </div>
          <Button variant="ghost" className="text-primary" asChild>
            <Link href="/blog">
              Read Blog <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogsLoading ? (
            Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)
          ) : (
            blogsData?.posts.map((post) => (
              <Card key={post.id} className="overflow-hidden flex flex-col hover-elevate group cursor-pointer border-transparent hover:border-border transition-all bg-muted/20">
                <CardHeader>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <Badge variant="secondary" className="rounded-sm font-normal">{post.category}</Badge>
                    <span>•</span>
                    <Clock className="h-3 w-3" />
                    <span>{post.readTime} min read</span>
                  </div>
                  <CardTitle className="group-hover:text-primary transition-colors line-clamp-2">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-muted-foreground line-clamp-3 text-sm">
                    {post.excerpt}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </section>
    </div>
  );
}