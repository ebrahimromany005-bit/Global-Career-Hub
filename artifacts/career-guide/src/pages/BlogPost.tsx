import { useParams, Link } from "wouter";
import { useGetBlogPost, getGetBlogPostQueryKey } from "@workspace/api-client-react";
import { Clock, Calendar, ArrowLeft, User, Share2, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  
  const { data: post, isLoading, error } = useGetBlogPost(slug || "", { 
    query: { 
      enabled: !!slug, 
      queryKey: getGetBlogPostQueryKey(slug || "") 
    } 
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 max-w-3xl space-y-8">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-16 w-full" />
        <div className="flex gap-4">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-6 w-32" />
        </div>
        <Skeleton className="h-[400px] w-full mt-10" />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
        <p className="text-muted-foreground mb-8">The post you're looking for doesn't exist.</p>
        <Button asChild>
          <Link href="/blog">Back to Blog</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 max-w-3xl">
      <Button variant="ghost" size="sm" className="mb-8 -ml-4 text-muted-foreground" asChild>
        <Link href="/blog">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to all articles
        </Link>
      </Button>

      <article>
        <header className="mb-10 space-y-6">
          <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
            {post.category}
          </Badge>
          
          <h1 className="text-4xl md:text-5xl font-bold font-serif leading-tight text-foreground">
            {post.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-muted-foreground text-sm font-medium pt-2">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{new Date(post.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              <span>{post.readTime} min read</span>
            </div>
          </div>
          
          <div className="flex gap-3 pt-4 pb-2">
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" /> Share
            </Button>
            <Button variant="outline" size="sm">
              <Bookmark className="h-4 w-4 mr-2" /> Save
            </Button>
          </div>
        </header>

        <Separator className="mb-10" />

        <div 
          className="prose prose-slate lg:prose-lg max-w-none prose-headings:font-serif prose-a:text-primary hover:prose-a:text-primary/80"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        
        <Separator className="my-12" />
        
        <div className="bg-muted/30 rounded-xl p-8 text-center space-y-4">
          <h3 className="text-2xl font-bold font-serif">Ready to take the next step?</h3>
          <p className="text-muted-foreground">Apply these insights to your global career journey.</p>
          <div className="flex justify-center gap-4 pt-2">
            <Button asChild>
              <Link href="/jobs">Browse Jobs</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/ai-assistant">Ask CareerBot</Link>
            </Button>
          </div>
        </div>
      </article>
    </div>
  );
}