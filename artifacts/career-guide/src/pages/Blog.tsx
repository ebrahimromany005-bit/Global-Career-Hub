import { useState } from "react";
import { Link } from "wouter";
import { useListBlogPosts } from "@workspace/api-client-react";
import { Search, Clock, ChevronRight, BookOpen, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Blog() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");

  const { data, isLoading } = useListBlogPosts({
    page,
    limit: 12,
    search: search || undefined,
    category: category !== "all" ? category : undefined,
  });

  const categories = ["all", "Career Advice", "Immigration", "Scholarships", "Interview Prep", "Visa Guides"];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-foreground">Global Career Insights</h1>
        <p className="text-xl text-muted-foreground">Expert advice on international jobs, studying abroad, and immigration pathways.</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <Tabs value={category} onValueChange={(val) => { setCategory(val); setPage(1); }} className="w-full md:w-auto overflow-x-auto">
          <TabsList className="bg-muted/50 p-1">
            {categories.map((c) => (
              <TabsTrigger key={c} value={c} className="capitalize px-4">
                {c === "all" ? "All Topics" : c}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search articles..."
            className="pl-9 h-10 bg-card"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array(6).fill(0).map((_, i) => <Skeleton key={i} className="h-[300px] rounded-xl" />)}
        </div>
      ) : data?.posts.length === 0 ? (
        <div className="text-center py-20 bg-muted/20 border rounded-xl border-dashed">
          <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-medium mb-2">No articles found</h3>
          <p className="text-muted-foreground">Try adjusting your search or category filter.</p>
          <Button variant="outline" className="mt-4" onClick={() => { setSearch(""); setCategory("all"); }}>
            Clear Filters
          </Button>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.posts.map((post) => (
            <Card key={post.id} className="flex flex-col hover-elevate transition-all overflow-hidden border-transparent hover:border-border group">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3 font-medium">
                  <Badge variant="secondary" className="rounded-sm font-normal text-primary bg-primary/10">
                    {post.category}
                  </Badge>
                  <span>•</span>
                  <Clock className="h-3 w-3" />
                  <span>{post.readTime} min read</span>
                </div>
                <CardTitle className="text-xl font-bold line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                  <Link href={`/blog/${post.slug}`}>
                    {post.title}
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1 pb-4">
                <p className="text-muted-foreground line-clamp-3 text-sm">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  <span>{new Date(post.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}