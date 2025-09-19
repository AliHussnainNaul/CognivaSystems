import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection, FadeIn } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { 
  ArrowRight, 
  Clock, 
  TrendingDown, 
  FileText, 
  Mail,
  Building,
  Calendar,
  PenTool,
  Search,
  Shield,
  TrendingUp,
  MessageCircle,
  Timer
} from "lucide-react";

export default function RealEstate() {
  return (
    <div className="pt-16">
      <Head 
        title="AI Solutions for Real Estate Professionals | Cogniva PropTech"
        description="Close deals faster, manage leads seamlessly, and build stronger client relationships with AI-driven automation tailored for the real estate industry."
        keywords="Real Estate AI, PropTech, Lead Management, Property AI, Real Estate Automation, CRM for Real Estate"
        ogUrl="https://cogniva.com/real-estate"
      />

      {/* Hero Section */}
      <section className="hero-gradient min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <FadeIn className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              AI Solutions for<br />
              <span className="text-primary">Real Estate Professionals</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">
              Close deals faster, manage leads seamlessly, and build stronger client relationships with AI-driven automation tailored for the real estate industry.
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
                The Challenges Real Estate Agents Face
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.2}>
              <Card className="p-8 text-center card-hover">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-red-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <Clock className="w-8 h-8 text-red-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Missed Follow-Ups</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Potential buyers and sellers slip away because of slow responses.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-8 text-center card-hover">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-orange-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <TrendingDown className="w-8 h-8 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Leads Wasted</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Paying for lead generation but failing to nurture effectively.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <Card className="p-8 text-center card-hover">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <FileText className="w-8 h-8 text-yellow-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Overwhelming Admin</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Property listings, contracts, and emails take up valuable selling time.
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
                Our AI-Powered Real Estate Solutions
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection delay={0.2}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-green-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors">
                    <Mail className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Automated Lead Follow-Up</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Every new lead gets instant AI-powered replies via email/text — no more cold leads.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                    <Building className="w-8 h-8 text-blue-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Smart CRM & Client Tracking</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Centralized hub to track buyers, sellers, and property interactions.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                    <Calendar className="w-8 h-8 text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">AI-Powered Appointment Scheduling</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Auto-book property viewings and reminders synced with your calendar.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.5}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-indigo-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-indigo-500/20 transition-colors">
                    <PenTool className="w-8 h-8 text-indigo-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">AI Contract & Document Assistant</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Generate agreements, contracts, and property descriptions in minutes.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-teal-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-teal-500/20 transition-colors">
                    <Search className="w-8 h-8 text-teal-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Property Knowledge Assistant</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Ask AI about listings, comps, or market trends and get instant insights.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Compliance & Reliability Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-4xl mx-auto text-center">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <Shield className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Data Security You Can Trust
              </h2>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Client data stays private and compliant with housing regulations. Seamlessly integrates with MLS and 
                your existing tools without disruption to your current workflow.
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-center">
                <div>
                  <h4 className="font-semibold text-foreground mb-2">MLS Integration</h4>
                  <p className="text-sm text-muted-foreground">Works with your existing MLS system</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Housing Compliant</h4>
                  <p className="text-sm text-muted-foreground">Meets all real estate regulations</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-2">Secure & Private</h4>
                  <p className="text-sm text-muted-foreground">Client information fully protected</p>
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
                The Impact on Your Real Estate Business
              </h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.2}>
              <Card className="p-8 text-center bg-green-500/5 border-green-500/20">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <TrendingUp className="w-8 h-8 text-green-500" />
                  </div>
                  <div className="text-4xl font-bold text-green-600 mb-2">20-40%</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Deal Closure Increase</h3>
                  <p className="text-muted-foreground">Higher conversion rates through better lead management</p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-8 text-center bg-blue-500/5 border-blue-500/20">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <Timer className="w-8 h-8 text-blue-500" />
                  </div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Hours Saved Weekly</h3>
                  <p className="text-muted-foreground">More time for selling, less time on admin tasks</p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <Card className="p-8 text-center bg-purple-500/5 border-purple-500/20">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-purple-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <MessageCircle className="w-8 h-8 text-purple-500" />
                  </div>
                  <div className="text-4xl font-bold text-purple-600 mb-2">100%</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Instant Lead Response</h3>
                  <p className="text-muted-foreground">AI never sleeps - respond to every lead immediately</p>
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
                  Ready to Supercharge Your Real Estate Business with AI?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                  Join top-performing real estate professionals who are already transforming their business with AI automation. 
                  Book a free discovery call to see how we can help you close more deals and save time.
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