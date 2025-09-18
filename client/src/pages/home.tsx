import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection, FadeIn } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { ArrowRight, DollarSign, RefreshCw, TrendingUp, CheckCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="pt-16">
      <Head 
        title="Cogniva - Future-Proof Your Business with AI | AI Consulting & Automation"
        description="Cogniva helps businesses cut costs, boost efficiency, and scale with AI automation & infrastructure. Expert AI consulting for law firms, real estate, and retail."
        keywords="AI Consulting, AI Automation, Business AI Solutions, AI Infrastructure, Workflow Automation, Custom AI Agents"
        ogUrl="https://cogniva.com/"
      />
      {/* Hero Section */}
      <section className="hero-gradient min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <FadeIn className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              Future-Proof Your<br />
              <span className="text-primary">Business with AI</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Cogniva helps businesses cut costs, boost efficiency, and scale with AI automation & infrastructure.
            </p>
            <Link href="/contact">
              <span 
                className="inline-flex items-center justify-center rounded-md text-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 cursor-pointer"
                data-testid="button-hero-cta"
              >
                Book a Free AI Discovery Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </span>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Client Logos Section */}
      <section className="bg-muted py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <p className="text-muted-foreground text-lg">Trusted by forward-thinking businesses</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <Card key={i} className="w-full h-20 flex items-center justify-center shadow-sm">
                  <CardContent className="p-0">
                    <span className="text-muted-foreground font-medium">Client Logo</span>
                  </CardContent>
                </Card>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Core Value Cards */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Transform Your Business with AI
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We help businesses leverage artificial intelligence to reduce costs, automate workflows, and scale operations intelligently.
              </p>
            </div>
          </AnimatedSection>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Save Costs Card */}
            <AnimatedSection delay={0.2}>
              <Card className="p-8 card-hover border border-border">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <DollarSign className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Save Costs</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Reduce operational expenses by up to 60% through intelligent automation of repetitive tasks and process optimization.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
            
            {/* Automate Workflows Card */}
            <AnimatedSection delay={0.4}>
              <Card className="p-8 card-hover border border-border">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <RefreshCw className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Automate Workflows</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Streamline complex business processes with AI-powered automation that works 24/7 without human intervention.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
            
            {/* Scale Smarter Card */}
            <AnimatedSection delay={0.6}>
              <Card className="p-8 card-hover border border-border">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <TrendingUp className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Scale Smarter</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Build scalable AI infrastructure that grows with your business and adapts to changing market demands.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Legal & Technical Expertise Combined
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                Cogniva uniquely combines deep legal industry knowledge with cutting-edge AI technical expertise. 
                Our team understands both the regulatory challenges and the transformational opportunities that AI presents to modern businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/solutions">
                  <span 
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 text-primary-foreground h-10 px-4 py-2 cursor-pointer"
                    data-testid="button-explore-solutions"
                  >
                    Explore Solutions
                  </span>
                </Link>
                <Link href="/about">
                  <span 
                    className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-4 py-2 cursor-pointer"
                    data-testid="button-learn-story"
                  >
                    Learn Our Story
                  </span>
                </Link>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
