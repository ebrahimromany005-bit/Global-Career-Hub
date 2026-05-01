export default function Privacy() {
  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl">
      <h1 className="text-3xl font-bold font-serif mb-8">Privacy Policy</h1>
      
      <div className="prose prose-slate max-w-none text-muted-foreground">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2 className="text-foreground">1. Information We Collect</h2>
        <p>We collect information you provide directly to us, including:</p>
        <ul>
          <li>Profile information (skills, experience, education)</li>
          <li>Usage data and preferences</li>
          <li>Information shared with our AI Assistant (CareerBot)</li>
        </ul>

        <h2 className="text-foreground">2. How We Use Your Information</h2>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Provide, maintain, and improve our services</li>
          <li>Match you with relevant jobs, scholarships, and immigration programs</li>
          <li>Train and improve our AI models (anonymized)</li>
          <li>Communicate with you about products, services, and opportunities</li>
        </ul>

        <h2 className="text-foreground">3. Information Sharing</h2>
        <p>We do not sell your personal information. We may share your information:</p>
        <ul>
          <li>With employers or institutions only when you explicitly apply</li>
          <li>With vendors and service providers who need access to such information to carry out work on our behalf</li>
          <li>In response to a request for information if we believe disclosure is in accordance with any applicable law</li>
        </ul>

        <h2 className="text-foreground">4. Data Security</h2>
        <p>We use reasonable measures to help protect information about you from loss, theft, misuse and unauthorized access, disclosure, alteration and destruction.</p>

        <h2 className="text-foreground">5. Contact Us</h2>
        <p>If you have any questions about this Privacy Policy, please contact us at: <a href="mailto:minabwyhffj@gmail.com" className="text-primary">minabwyhffj@gmail.com</a></p>
      </div>
    </div>
  );
}