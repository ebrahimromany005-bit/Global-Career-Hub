import { useState } from "react";
import { Link } from "wouter";
import { CheckCircle2, Sparkles, X, Target, FileText, BarChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function Premium() {
  const [yearly, setYearly] = useState(true);

  const price = yearly ? 149 : 19;
  const period = yearly ? "year" : "month";

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
        <Badge />
        <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-accent/20 text-accent-foreground font-medium text-sm mb-4">
          <Sparkles className="h-4 w-4 mr-2" /> GlobalCareer Premium
        </div>
        <h1 className="text-4xl md:text-5xl font-bold font-serif tracking-tight text-foreground">
          Land your global dream job faster.
        </h1>
        <p className="text-xl text-muted-foreground">
          Unlock AI-powered insights, CV optimization, and exact hiring probabilities.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <Card className="border-none shadow-sm bg-muted/30">
          <CardHeader>
            <Target className="h-10 w-10 text-primary mb-4" />
            <CardTitle className="text-xl font-serif">Advanced AI Matching</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Go beyond basic filters. Our AI reads your profile and finds jobs where you have an unfair advantage based on subtle requirements.
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm bg-muted/30">
          <CardHeader>
            <BarChart className="h-10 w-10 text-accent mb-4" />
            <CardTitle className="text-xl font-serif">Hiring Probability</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Don't waste time on roles you won't get. See your exact match percentage and step-by-step instructions on what skills to add to reach 90%+.
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-muted/30">
          <CardHeader>
            <FileText className="h-10 w-10 text-primary mb-4" />
            <CardTitle className="text-xl font-serif">AI CV Optimization</CardTitle>
          </CardHeader>
          <CardContent className="text-muted-foreground">
            Instantly tailor your CV for specific countries and ATS systems. A US resume looks completely different from a German CV.
          </CardContent>
        </Card>
      </div>

      <div className="max-w-4xl mx-auto mb-20">
        <div className="flex justify-center items-center gap-4 mb-8">
          <Label htmlFor="billing-toggle" className={`text-lg ${!yearly ? 'font-bold' : 'text-muted-foreground'}`}>Monthly</Label>
          <Switch 
            id="billing-toggle" 
            checked={yearly} 
            onCheckedChange={setYearly}
            className="data-[state=checked]:bg-primary" 
          />
          <Label htmlFor="billing-toggle" className={`text-lg flex items-center gap-2 ${yearly ? 'font-bold' : 'text-muted-foreground'}`}>
            Yearly <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded-full font-bold">Save 35%</span>
          </Label>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          <Card className="border shadow-sm flex flex-col">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Free</CardTitle>
              <div className="text-3xl font-bold mt-4">$0<span className="text-base text-muted-foreground font-normal">/forever</span></div>
              <p className="text-sm text-muted-foreground mt-2">"We found 100 jobs for you"</p>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" /> <span>Browse all jobs & scholarships</span></div>
              <div className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" /> <span>Track unlimited applications</span></div>
              <div className="flex gap-2"><CheckCircle2 className="h-5 w-5 text-green-500 shrink-0" /> <span>Basic CareerBot access</span></div>
              <div className="flex gap-2 text-muted-foreground"><X className="h-5 w-5 shrink-0" /> <span>Basic match scores</span></div>
              <div className="flex gap-2 text-muted-foreground"><X className="h-5 w-5 shrink-0" /> <span>Hiring probability</span></div>
              <div className="flex gap-2 text-muted-foreground"><X className="h-5 w-5 shrink-0" /> <span>CV Optimization</span></div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <Link href="/jobs">Start Browsing</Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="border-2 border-primary shadow-md flex flex-col relative overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-1 bg-accent" />
            <CardHeader>
              <CardTitle className="text-2xl font-serif text-primary">Premium</CardTitle>
              <div className="text-3xl font-bold mt-4">${price}<span className="text-base text-muted-foreground font-normal">/{period}</span></div>
              <p className="text-sm font-medium text-accent mt-2">"Your top 10 perfect matches"</p>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div className="flex gap-2 font-medium"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /> <span>Everything in Free</span></div>
              <div className="flex gap-2 font-medium"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /> <span>Advanced AI Matching</span></div>
              <div className="flex gap-2 font-medium"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /> <span>Hiring Probability & Action Plans</span></div>
              <div className="flex gap-2 font-medium"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /> <span>Unlimited AI CV Optimization</span></div>
              <div className="flex gap-2 font-medium"><CheckCircle2 className="h-5 w-5 text-primary shrink-0" /> <span>Priority CareerBot responses</span></div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-primary hover:bg-primary/90 text-lg py-6 shadow-sm">
                Upgrade Now
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Just to keep imports happy if using Badge component missing above
function Badge() { return null; }