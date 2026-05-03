export default function About() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-4xl font-bold font-serif mb-8 text-center">About GlobalCareer</h1>
      
      <div className="prose prose-slate lg:prose-lg max-w-none prose-headings:font-serif">
        <p className="lead text-xl text-muted-foreground mb-8 text-center">
          We believe talent is evenly distributed globally, but opportunity is not. We're building the infrastructure to fix that.
        </p>

        <section className="mb-12">
          <h2>Our Mission</h2>
          <p>
            GlobalCareer is dedicated to breaking down borders for talented professionals and ambitious students. We simplify the complex web of international job hunting, scholarship applications, and immigration pathways into a single, cohesive platform powered by AI.
          </p>
          <p>
            Whether you're an engineer looking to relocate to Germany, a student seeking a fully-funded PhD in the USA, or a professional navigating Canada's Express Entry, we provide the tools to get you there.
          </p>
        </section>

        <section className="mb-12">
          <h2>What We Do</h2>
          <ul className="space-y-4">
            <li><strong>Curated Opportunities:</strong> We aggregate thousands of visa-sponsored jobs and fully-funded scholarships that are actively seeking international applicants.</li>
            <li><strong>Intelligent Matching:</strong> Our AI doesn't just filter; it reads requirements and assesses your true probability of success.</li>
            <li><strong>Clear Pathways:</strong> Immigration is confusing. We break down the bureaucracy into clear, actionable steps.</li>
          </ul>
        </section>

        <section className="bg-muted/30 p-8 rounded-2xl border">
          <h2 className="mt-0">Contact Us</h2>
          <p>
            If you have any questions about scholarships or website content, you can contact us via:
          </p>
          <p className="font-medium text-lg text-primary">
            Email: <a href="mailto:romanye75@gmail.com" className="underline underline-offset-4 hover:opacity-80 transition-opacity">romanye75@gmail.com</a>
          </p>
        </section>
      </div>
    </div>
  );
}