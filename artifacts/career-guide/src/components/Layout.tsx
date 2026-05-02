import React from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Globe, Sparkles, FileText, Map, Briefcase, GraduationCap, Plane, Bot, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  const navigation = [
    { name: "Jobs", href: "/jobs", icon: Briefcase },
    { name: "Scholarships", href: "/scholarships", icon: GraduationCap },
    { name: "Immigration", href: "/immigration", icon: Plane },
    { name: "Blog", href: "/blog", icon: FileText },
    { name: "Map", href: "/map", icon: Map },
    { name: "Applications", href: "/applications", icon: LayoutDashboard },
  ];

  const isOnAI = location.startsWith("/ai-assistant");

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 shrink-0">
            <Link href="/" className="flex items-center gap-2 text-primary hover:text-primary/90 transition-colors">
              <Globe className="h-6 w-6" />
              <span className="font-bold text-xl tracking-tight hidden sm:inline-block">GlobalCareer</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 flex-1 justify-center">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.startsWith(item.href) ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Right-side CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="default"
              size="sm"
              className="hidden sm:flex bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
              asChild
            >
              <Link href="/premium">
                <Sparkles className="mr-1.5 h-4 w-4" />
                Premium
              </Link>
            </Button>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-16 z-40 bg-background border-t overflow-y-auto">
          <nav className="flex flex-col p-4 gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-colors ${
                  location.startsWith(item.href)
                    ? "bg-primary/10 text-primary"
                    : "hover:bg-muted text-muted-foreground"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            ))}
            <Link
              href="/premium"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 mt-3 rounded-md text-sm font-semibold bg-accent text-accent-foreground"
            >
              <Sparkles className="h-5 w-5" />
              Upgrade to Premium
            </Link>
          </nav>
        </div>
      )}

      <main className="flex-1 flex flex-col">
        {children}
      </main>

      <footer className="border-t bg-muted/40 py-12 mt-auto">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-primary">
            <Globe className="h-6 w-6" />
            <span className="font-bold text-xl tracking-tight">GlobalCareer</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/about" className="hover:text-primary transition-colors">About</Link>
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
            <a href="mailto:minabwyhffj@gmail.com" className="hover:text-primary transition-colors">Contact</a>
          </div>
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} GlobalCareer. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Floating CareerBot AI button — always external to page content */}
      {!isOnAI && (
        <Link href="/ai-assistant">
          <button
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-primary text-primary-foreground px-4 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 font-semibold text-sm"
            aria-label="Open CareerBot AI"
          >
            <Bot className="h-5 w-5" />
            <span className="hidden sm:inline">CareerBot AI</span>
          </button>
        </Link>
      )}
    </div>
  );
}
