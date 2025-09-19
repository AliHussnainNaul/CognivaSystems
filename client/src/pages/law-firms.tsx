import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection, FadeIn } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { 
  ArrowRight, 
  Scale, 
  FolderOpen, 
  Lock, 
  Clock,
  DollarSign,
  Zap,
  FileText,
  Database,
  PenTool,
  Calendar,
  Search,
  Shield
} from "lucide-react";

export default function LawFirms() {
  return (
    <div className="pt-16">
      <Head 
        title="AI Solutions Tailored for Law Firms | Cogniva Legal Tech"
        description="Streamline operations, reduce costs, and stay ahead in the legal industry with AI-driven systems designed for compliance, privacy, and efficiency."
        keywords="Legal AI, Law Firm Automation, Legal Tech, AI for Lawyers, Document Automation, Legal Research AI"
        ogUrl="https://cogniva.com/law-firms"
      />

      {/* Hero Section */}
      <section className="hero-gradient min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <FadeIn className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              AI Solutions Tailored for<br />
              <span className="text-primary">Law Firms</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
              Streamline operations, reduce costs, and stay ahead in the legal industry with AI-driven systems designed for compliance, privacy, and efficiency.
            </p>
            <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold"
                data-testid="button-book-discovery-call"
              >
                Book a Free Discovery Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Pain Points Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                The Challenges Law Firms Face Today
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.2}>
              <Card className="p-8 text-center card-hover">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-red-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <Scale className="w-8 h-8 text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Time-Consuming Admin Work</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Intake forms, client emails, and document drafting drain hours every week.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-8 text-center card-hover">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-orange-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <FolderOpen className="w-8 h-8 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Data Fragmentation</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Case files scattered across SaaS tools, emails, and drives.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <Card className="p-8 text-center card-hover">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <Lock className="w-8 h-8 text-yellow-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Privacy & Compliance Concerns</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Risk of leaks when using generic AI platforms.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Our Solutions Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Our AI-Powered Legal Solutions
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection delay={0.2}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <FileText className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Automated Intake & Summaries</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Clients submit forms → AI extracts details → Lawyers get a concise summary.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <Database className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Centralized AI-Ready Hub</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    All case data, contracts, and notes in one private system. Search & analyze instantly.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <PenTool className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Contract Drafting & Review AI</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Generate first drafts and highlight risky clauses in seconds.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.5}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <Calendar className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Smart Scheduling & CRM</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    AI manages follow-ups, deadlines, and client communication.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <Search className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Knowledge Retrieval</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Ask questions against your internal case files—get answers instantly.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Compliance & Privacy Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-4xl mx-auto text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <Shield className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Your Data, Fully Secure
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Our solutions are privately hosted with no third-party exposure. We maintain complete data ownership, 
                GDPR compliance, and absolute client confidentiality - because your clients' trust is everything.
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Private Hosting</h4>
                  <p className="text-sm text-muted-foreground">Your data never leaves your infrastructure</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">GDPR Compliant</h4>
                  <p className="text-sm text-muted-foreground">Full regulatory compliance built-in</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Client Confidentiality</h4>
                  <p className="text-sm text-muted-foreground">Attorney-client privilege protected</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                The Impact on Your Firm
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.2}>
              <Card className="p-8 text-center bg-blue-500/5 border-blue-500/20">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <Clock className="w-8 h-8 text-blue-500" />
                  </div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">100+</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Hours Saved Monthly</h3>
                  <p className="text-muted-foreground">Eliminate admin work and focus on high-value legal strategy</p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-8 text-center bg-green-500/5 border-green-500/20">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <DollarSign className="w-8 h-8 text-green-500" />
                  </div>
                  <div className="text-4xl font-bold text-green-600 mb-2">30-40%</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Cost Reduction</h3>
                  <p className="text-muted-foreground">Cut costs on SaaS tools through integrated solutions</p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <Card className="p-8 text-center bg-purple-500/5 border-purple-500/20">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-purple-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <Zap className="w-8 h-8 text-purple-500" />
                  </div>
                  <div className="text-4xl font-bold text-purple-600 mb-2">5x</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Faster Response Speed</h3>
                  <p className="text-muted-foreground">Boost client response speed and satisfaction</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <Card className="p-12 bg-primary/5 border-primary/20 text-center">
              <CardContent className="p-0">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Ready to Future-Proof Your Firm with AI?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                  Join forward-thinking law firms that are already transforming their practice with AI. 
                  Book a free discovery call to discuss your specific needs and see how we can help.
                </p>
                <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
                  <Button 
                    size="lg" 
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-4 text-lg font-semibold"
                    data-testid="button-book-discovery-call-bottom"
                  >
                    Book a Free Discovery Call
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </a>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}