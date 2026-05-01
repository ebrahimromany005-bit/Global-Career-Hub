import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Layout } from "@/components/Layout";
import Home from "@/pages/Home";
import Jobs from "@/pages/Jobs";
import JobDetail from "@/pages/JobDetail";
import Scholarships from "@/pages/Scholarships";
import ScholarshipDetail from "@/pages/ScholarshipDetail";
import Immigration from "@/pages/Immigration";
import ImmigrationDetail from "@/pages/ImmigrationDetail";
import Applications from "@/pages/Applications";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import MapPage from "@/pages/Map";
import AIAssistant from "@/pages/AIAssistant";
import Premium from "@/pages/Premium";
import About from "@/pages/About";
import Privacy from "@/pages/Privacy";
import Terms from "@/pages/Terms";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        
        <Route path="/jobs" component={Jobs} />
        <Route path="/jobs/:id" component={JobDetail} />
        
        <Route path="/scholarships" component={Scholarships} />
        <Route path="/scholarships/:id" component={ScholarshipDetail} />
        
        <Route path="/immigration" component={Immigration} />
        <Route path="/immigration/:id" component={ImmigrationDetail} />
        
        <Route path="/applications" component={Applications} />
        
        <Route path="/blog" component={Blog} />
        <Route path="/blog/:slug" component={BlogPost} />
        
        <Route path="/map" component={MapPage} />
        <Route path="/ai-assistant" component={AIAssistant} />
        <Route path="/premium" component={Premium} />
        
        <Route path="/about" component={About} />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;