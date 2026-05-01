import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  useGetDashboardStats,
  useListJobs,
  useListScholarships,
  useListImmigrationPrograms,
  useGetCategoryStats,
  useListBlogPosts,
} from "@workspace/api-client-react";
import {
  ArrowRight,
  Search,
  Building,
  MapPin,
  DollarSign,
  Clock,
  ChevronRight,
  Sparkles,
  GraduationCap,
  Briefcase,
  Globe,
  Bot,
  CheckCircle,
  Calendar,
  Banknote,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

type SearchTab = "jobs" | "scholarships" | "immigration";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchTab, setSearchTab] = useState<SearchTab>("jobs");

  const { data: stats, isLoading: statsLoading } = useGetDashboardStats();
  const { data: featuredJobsData, isLoading: jobsLoading } = useListJobs({ featured: true, limit: 6 });
  const { data: featuredScholarshipsData, isLoading: scholarshipsLoading } = useListScholarships({ limit: 6 });
  const { data: immigrationData, isLoading: immigrationLoading } = useListImmigrationPrograms({ limit: 6 });
  const { data: categoryStats } = useGetCategoryStats();
  const { data: blogsData, isLoading: blogsLoading } = useListBlogPosts({ limit: 3 });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (searchTab === "jobs") {
      setLocation(q ? `/jobs?search=${encodeURIComponent(q)}` : "/jobs");
    } else if (searchTab === "scholarships") {
      setLocation(q ? `/scholarships?search=${encodeURIComponent(q)}` : "/scholarships");
    } else {
      setLocation(q ? `/immigration?search=${encodeURIComponent(q)}` : "/immigration");
    }
  };

  const tabs: { key: SearchTab; label: string; icon: React.ReactNode; placeholder: string }[] = [
    { key: "jobs", label: "Jobs", icon: <Briefcase className="h-4 w-4" />, placeholder: "Search job titles, companies, or skills..." },
    { key: "scholarships", label: "Scholarships", icon: <GraduationCap className="h-4 w-4" />, placeholder: "Search scholarships, universities, or fields..." },
    { key: "immigration", label: "Immigration", icon: <Globe className="h-4 w-4" />, placeholder: "Search visa programs, countries, or types..." },
  ];

  const countries = [
    { name: "USA", flag: "🇺🇸" },
    { name: "Germany", flag: "🇩🇪" },
    { name: "UK", flag: "🇬🇧" },
    { name: "Canada", flag: "🇨🇦" },
    { name: "Australia", flag: "🇦🇺" },
    { name: "Netherlands", flag: "🇳🇱" },
    { name: "Sweden", flag: "🇸🇪" },
    { name: "France", flag: "🇫🇷" },
  ];

  const currentTab = tabs.find((t) => t.key === searchTab)!;

  return (
    <div className="flex flex-col min-h-screen">
      {/* ===== HERO ===== */}
      <section className="bg-primary text-primary-foreground py-16 px-4 md:py-24 relative overflow-hidden">
        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-accent/20 text-accent-foreground border border-accent/30 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
            <Sparkles className="h-4 w-4 text-accent" />
            {(stats?.totalJobs || "Thousands of") } live opportunities worldwide
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5 font-serif leading-tight">
            Your Gateway to<br /> Global Careers & Opportunities
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-3xl mx-auto">
            Find visa-sponsored jobs, fully-funded scholarships, and clear immigration pathways to the USA, Europe, Canada, Australia, and beyond.
          </p>

          {/* Search widget */}
          <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl p-2 border border-white/20 shadow-2xl">
            {/* Tabs */}
            <div className="flex gap-1 mb-2 p-1 bg-white/10 rounded-xl">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setSearchTab(tab.key)}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-all ${
                    searchTab === tab.key
                      ? "bg-white text-primary shadow-sm"
                      : "text-primary-foreground/80 hover:bg-white/10"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
            {/* Search bar */}
            <form onSubmit={handleSearch} className="flex gap-2 p-1">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  type="text"
                  placeholder={currentTab.placeholder}
                  className="w-full pl-12 h-13 text-base bg-background text-foreground rounded-xl border-none shadow-none focus-visible:ring-2 focus-visible:ring-primary h-12"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button type="submit" size="lg" className="h-12 px-8 bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl font-semibold">
                Search
              </Button>
            </form>
          </div>

          {/* Quick links */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <span className="text-primary-foreground/60 text-sm">Popular:</span>
            {["Visa Sponsorship", "Remote", "Germany", "Canada", "Full Funding"].map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  if (tag === "Visa Sponsorship") setLocation("/jobs?visaSponsorship=true");
                  else if (tag === "Remote") setLocation("/jobs?search=Remote");
                  else if (tag === "Full Funding") setLocation("/scholarships?fundingType=Full+Funding");
                  else setLocation(`/jobs?country=${tag}`);
                }}
                className="text-sm text-primary-foreground/80 hover:text-primary-foreground bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0 opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-white blur-[100px]" />
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-8 bg-muted/30 border-b">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {[
              { label: "Live Jobs", value: stats?.totalJobs, icon: <Briefcase className="h-5 w-5 text-primary" />, href: "/jobs" },
              { label: "Scholarships", value: stats?.totalScholarships, icon: <GraduationCap className="h-5 w-5 text-accent" />, href: "/scholarships" },
              { label: "Immigration Programs", value: stats?.totalImmigrationPrograms, icon: <Globe className="h-5 w-5 text-primary" />, href: "/immigration" },
              { label: "Countries", value: stats?.totalCountries, icon: <MapPin className="h-5 w-5 text-accent" />, href: "/map" },
            ].map((stat, i) => (
              <Link key={i} href={stat.href}>
                <div className="text-center p-5 bg-card rounded-xl border shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer group">
                  <div className="flex justify-center mb-2">{stat.icon}</div>
                  {statsLoading ? (
                    <Skeleton className="h-9 w-20 mx-auto mb-1" />
                  ) : (
                    <div className="text-3xl font-bold text-primary mb-1 group-hover:text-primary/80 transition-colors">
                      {stat.value?.toLocaleString() || 0}+
                    </div>
                  )}
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== JOBS SECTION ===== */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Briefcase className="h-6 w-6 text-primary" />
                <h2 className="text-3xl font-bold font-serif">Jobs</h2>
              </div>
              <p className="text-muted-foreground">Visa-sponsored roles at top global companies in tech, healthcare, engineering, and more</p>
            </div>
            <Button variant="outline" asChild className="self-start md:self-auto">
              <Link href="/jobs">
                Browse All Jobs <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Category quick filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {(categoryStats || []).slice(0, 6).map((cat) => (
              <Link key={cat.category} href={`/jobs?category=${encodeURIComponent(cat.category)}`}>
                <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-3 py-1.5 text-sm">
                  {cat.category} ({cat.count})
                </Badge>
              </Link>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {jobsLoading ? (
              Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-56 rounded-xl" />)
            ) : (
              featuredJobsData?.jobs.map((job) => (
                <Card key={job.id} className="flex flex-col hover:shadow-md hover:border-primary/30 transition-all border-l-4 border-l-primary">
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      {job.matchScore && (
                        <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{job.matchScore}% Match</span>
                      )}
                      {job.visaSponsorship && (
                        <Badge className="bg-accent text-accent-foreground text-xs">Visa Sponsored</Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg leading-tight line-clamp-2">{job.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 pb-3">
                    <div className="space-y-1.5 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2"><Building className="h-3.5 w-3.5 shrink-0" />{job.company}</div>
                      <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 shrink-0" />{job.location}, {job.country}</div>
                      {(job.salaryMin || job.salaryMax) && (
                        <div className="flex items-center gap-2 text-foreground font-semibold mt-2">
                          <DollarSign className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          {job.salaryMin?.toLocaleString()}–{job.salaryMax?.toLocaleString()} {job.salaryCurrency}
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0 gap-2">
                    <Button className="flex-1" asChild>
                      <Link href={`/jobs/${job.id}`}>View & Apply</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ===== SCHOLARSHIPS SECTION ===== */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <GraduationCap className="h-6 w-6 text-accent" />
                <h2 className="text-3xl font-bold font-serif">Scholarships</h2>
              </div>
              <p className="text-muted-foreground">Fully-funded programs at top universities — Fulbright, DAAD, Rhodes, Chevening, and more</p>
            </div>
            <Button variant="outline" asChild className="self-start md:self-auto">
              <Link href="/scholarships">
                Browse All Scholarships <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Level quick filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {["Bachelor", "Graduate", "PhD", "Postdoc", "Full Funding"].map((level) => (
              <Link key={level} href={level === "Full Funding" ? "/scholarships?fundingType=Full+Funding" : `/scholarships?level=${encodeURIComponent(level)}`}>
                <Badge variant="secondary" className="cursor-pointer hover:bg-accent hover:text-accent-foreground transition-colors px-3 py-1.5 text-sm">
                  {level}
                </Badge>
              </Link>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {scholarshipsLoading ? (
              Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-56 rounded-xl" />)
            ) : (
              featuredScholarshipsData?.scholarships.map((s) => (
                <Card key={s.id} className="flex flex-col hover:shadow-md hover:border-accent/40 transition-all border-l-4 border-l-accent">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <Badge variant="outline" className="text-xs border-accent/40 text-accent">{s.level}</Badge>
                      {s.fundingType === "Full Funding" && (
                        <Badge className="bg-green-100 text-green-800 text-xs">Full Funding</Badge>
                      )}
                    </div>
                    <CardTitle className="text-lg leading-tight line-clamp-2">{s.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 pb-3">
                    <div className="space-y-1.5 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2"><Building className="h-3.5 w-3.5 shrink-0" />{s.university}</div>
                      <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 shrink-0" />{s.country}</div>
                      {s.fundingAmount && (
                        <div className="flex items-center gap-2 text-foreground font-semibold mt-2">
                          <Banknote className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                          <span className="line-clamp-1">{s.fundingAmount}</span>
                        </div>
                      )}
                      {s.deadline && (
                        <div className="flex items-center gap-2 text-orange-600 font-medium">
                          <Calendar className="h-3.5 w-3.5 shrink-0" />Deadline: {new Date(s.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                        </div>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground" asChild>
                      <Link href={`/scholarships/${s.id}`}>View & Apply</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ===== IMMIGRATION SECTION ===== */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Globe className="h-6 w-6 text-primary" />
                <h2 className="text-3xl font-bold font-serif">Immigration Pathways</h2>
              </div>
              <p className="text-muted-foreground">Work visas, permanent residence programs, and startup visas in the USA, UK, Canada, and more</p>
            </div>
            <Button variant="outline" asChild className="self-start md:self-auto">
              <Link href="/immigration">
                All Programs <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Type quick filters */}
          <div className="flex flex-wrap gap-2 mb-8">
            {["Work Visa", "Permanent Residence", "Skilled Worker", "Entrepreneur", "Job Seeker"].map((type) => (
              <Link key={type} href={`/immigration?type=${encodeURIComponent(type)}`}>
                <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors px-3 py-1.5 text-sm">
                  {type}
                </Badge>
              </Link>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {immigrationLoading ? (
              Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-52 rounded-xl" />)
            ) : (
              immigrationData?.programs.map((p) => (
                <Card key={p.id} className="flex flex-col hover:shadow-md hover:border-primary/30 transition-all">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <Badge variant="outline" className="text-xs">{p.type}</Badge>
                      <span className="text-xs font-semibold text-muted-foreground">{p.country}</span>
                    </div>
                    <CardTitle className="text-lg leading-tight line-clamp-2">{p.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1 pb-3">
                    <p className="text-sm text-muted-foreground line-clamp-3">{p.description.substring(0, 150)}...</p>
                    <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                      {p.processingTime && (
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{p.processingTime}</span>
                      )}
                      {p.fee && (
                        <span className="flex items-center gap-1"><DollarSign className="h-3 w-3" />{p.fee.substring(0, 30)}</span>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0">
                    <Button variant="outline" className="flex-1" asChild>
                      <Link href={`/immigration/${p.id}`}>Learn More</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ===== DESTINATIONS ===== */}
      <section className="py-12 bg-muted/20 border-y">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold font-serif text-center mb-6">Explore by Destination</h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3 max-w-4xl mx-auto">
            {countries.map((country) => (
              <Link key={country.name} href={`/jobs?country=${encodeURIComponent(country.name)}`}>
                <div className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card border hover:border-primary/50 hover:shadow-sm cursor-pointer transition-all group">
                  <span className="text-3xl">{country.flag}</span>
                  <span className="text-xs font-semibold text-center text-muted-foreground group-hover:text-primary transition-colors">{country.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===== AI CAREERBOT CTA ===== */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 text-center md:text-left">
              <div className="inline-flex items-center gap-2 bg-accent/20 px-3 py-1 rounded-full text-sm font-medium text-accent-foreground mb-4">
                <Bot className="h-4 w-4 text-accent" /> AI-Powered
              </div>
              <h2 className="text-3xl md:text-4xl font-bold font-serif mb-4">
                Ask CareerBot Anything
              </h2>
              <p className="text-primary-foreground/80 text-lg mb-6">
                Get instant answers about visa requirements, scholarship eligibility, job markets, salary expectations, and relocation tips — all in one place.
              </p>
              <div className="space-y-2 mb-8">
                {[
                  "How do I get a job in Germany with visa sponsorship?",
                  "What scholarships are available for engineering students?",
                  "How does Canada Express Entry work?",
                ].map((q, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-primary-foreground/80">
                    <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <span>{q}</span>
                  </div>
                ))}
              </div>
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                <Link href="/ai-assistant">
                  Start Chatting with CareerBot <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="hidden md:block w-64 bg-white/10 rounded-2xl p-4 border border-white/20 shrink-0">
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-full bg-accent/30 flex items-center justify-center shrink-0">
                    <Bot className="h-4 w-4 text-accent" />
                  </div>
                  <div className="bg-white/10 rounded-xl rounded-tl-sm px-3 py-2 text-sm text-primary-foreground/90 flex-1">
                    Hello! I can help you find jobs, scholarships, and immigration pathways. What are you looking for?
                  </div>
                </div>
                <div className="flex items-start gap-2 flex-row-reverse">
                  <div className="w-7 h-7 rounded-full bg-primary-foreground/20 flex items-center justify-center shrink-0 text-xs font-bold">
                    U
                  </div>
                  <div className="bg-accent/30 rounded-xl rounded-tr-sm px-3 py-2 text-sm text-primary-foreground/90">
                    Jobs in Germany with visa?
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="w-7 h-7 rounded-full bg-accent/30 flex items-center justify-center shrink-0">
                    <Bot className="h-4 w-4 text-accent" />
                  </div>
                  <div className="bg-white/10 rounded-xl rounded-tl-sm px-3 py-2 text-sm text-primary-foreground/90 flex-1">
                    Germany has the EU Blue Card for skilled workers. You need a job offer with €43,992+ salary...
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== PREMIUM CTA ===== */}
      <section className="py-14 bg-gradient-to-br from-accent/10 to-accent/5 border-y">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <Sparkles className="h-10 w-10 text-accent mx-auto mb-4" />
          <h2 className="text-3xl font-bold font-serif mb-4">Upgrade to Premium</h2>
          <p className="text-muted-foreground text-lg mb-6">
            Get advanced AI matching, exact hiring probability scores, and AI-optimized CV for international employers.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {["Advanced AI Matching", "Hiring Probability Score", "AI CV Optimization"].map((f) => (
              <div key={f} className="flex items-center gap-2 bg-background border rounded-full px-4 py-2 text-sm font-medium shadow-sm">
                <CheckCircle className="h-4 w-4 text-accent" /> {f}
              </div>
            ))}
          </div>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 px-8" asChild>
            <Link href="/premium">See Premium Plans</Link>
          </Button>
        </div>
      </section>

      {/* ===== BLOG ===== */}
      <section className="py-16 container mx-auto px-4">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-bold font-serif mb-2">Career Guides & Insights</h2>
            <p className="text-muted-foreground">Expert guides to help you navigate global opportunities</p>
          </div>
          <Button variant="ghost" className="text-primary" asChild>
            <Link href="/blog">
              Read All <ChevronRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {blogsLoading
            ? Array(3).fill(0).map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)
            : blogsData?.posts.map((post) => (
                <Link key={post.id} href={`/blog/${post.slug}`}>
                  <Card className="overflow-hidden flex flex-col hover:shadow-md cursor-pointer transition-all h-full">
                    <CardHeader>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <Badge variant="secondary" className="capitalize">{post.category}</Badge>
                        <span>•</span>
                        <Clock className="h-3 w-3" />
                        <span>{post.readTime} min read</span>
                      </div>
                      <CardTitle className="hover:text-primary transition-colors line-clamp-2 text-base">
                        {post.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="text-muted-foreground line-clamp-3 text-sm">{post.excerpt}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
        </div>
      </section>
    </div>
  );
}
