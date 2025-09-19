import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection, FadeIn } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { TestimonialsSection } from "@/components/testimonials";
import { 
  ArrowRight, 
  DollarSign, 
  RefreshCw, 
  TrendingUp, 
  CheckCircle,
  Target,
  Users,
  Zap,
  Shield,
  Lightbulb,
  Rocket,
  BarChart3,
  Clock,
  Star,
  Building,
  Scale,
  Briefcase,
  PenTool,
  MessageSquare,
  Award
} from "lucide-react";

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
            <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
              <span 
                className="inline-flex items-center justify-center rounded-md text-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 cursor-pointer"
                data-testid="button-hero-cta"
              >
                Book a Free AI Discovery Call
                <ArrowRight className="ml-2 h-5 w-5" />
              </span>
            </a>
          </FadeIn>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSection />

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
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-green-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-green-500/20 transition-colors">
                    <DollarSign className="w-8 h-8 text-green-500" />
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
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                    <RefreshCw className="w-8 h-8 text-blue-500" />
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
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors">
                    <TrendingUp className="w-8 h-8 text-purple-500" />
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

      {/* How We Work Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                How We Transform Your Business
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our proven methodology ensures successful AI implementation from discovery to deployment.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-4 gap-8">
            <AnimatedSection delay={0.2}>
              <div className="text-center">
                <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="w-10 h-10 text-blue-500" />
                </div>
                <div className="text-3xl font-bold text-blue-500 mb-2">01</div>
                <h3 className="text-xl font-bold text-foreground mb-4">Discovery</h3>
                <p className="text-muted-foreground">
                  We analyze your current processes to identify the best AI automation opportunities.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="text-center">
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Lightbulb className="w-10 h-10 text-green-500" />
                </div>
                <div className="text-3xl font-bold text-green-500 mb-2">02</div>
                <h3 className="text-xl font-bold text-foreground mb-4">Strategy</h3>
                <p className="text-muted-foreground">
                  We create a custom AI roadmap tailored to your industry and business goals.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <div className="text-center">
                <div className="w-20 h-20 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Rocket className="w-10 h-10 text-purple-500" />
                </div>
                <div className="text-3xl font-bold text-purple-500 mb-2">03</div>
                <h3 className="text-xl font-bold text-foreground mb-4">Implementation</h3>
                <p className="text-muted-foreground">
                  Our experts build and deploy AI solutions with minimal disruption to your operations.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.8}>
              <div className="text-center">
                <div className="w-20 h-20 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <BarChart3 className="w-10 h-10 text-orange-500" />
                </div>
                <div className="text-3xl font-bold text-orange-500 mb-2">04</div>
                <h3 className="text-xl font-bold text-foreground mb-4">Optimization</h3>
                <p className="text-muted-foreground">
                  Continuous monitoring and improvement to maximize your AI investment returns.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Industry Solutions Preview */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Industry-Specific AI Solutions
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We specialize in delivering tailored AI automation for specific industries with unique challenges.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-12">
            <AnimatedSection delay={0.2}>
              <Card className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800 card-hover">
                <CardContent className="p-0">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mr-4">
                      <Scale className="w-8 h-8 text-blue-500" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">Law Firms</h3>
                      <p className="text-blue-600 dark:text-blue-400 font-medium">Legal Technology</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Automate document processing, client intake, contract analysis, and legal research while maintaining strict compliance and confidentiality.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      Automated client intake & case summaries
                    </li>
                    <li className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      AI-powered contract drafting & review
                    </li>
                    <li className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      Secure knowledge retrieval system
                    </li>
                  </ul>
                  <Link href="/law-firms">
                    <span className="inline-flex items-center text-blue-600 dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer" data-testid="link-law-firms">
                      Learn More About Legal AI
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </span>
                  </Link>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800 card-hover">
                <CardContent className="p-0">
                  <div className="flex items-center mb-6">
                    <div className="w-16 h-16 bg-green-500/10 rounded-lg flex items-center justify-center mr-4">
                      <Building className="w-8 h-8 text-green-500" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">Real Estate</h3>
                      <p className="text-green-600 dark:text-green-400 font-medium">Property Technology</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Transform lead management, property analysis, and client relationships with AI that never sleeps and always follows up.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      Instant automated lead follow-up
                    </li>
                    <li className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      Smart CRM & appointment scheduling
                    </li>
                    <li className="flex items-center text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                      AI contract & document generation
                    </li>
                  </ul>
                  <Link href="/real-estate">
                    <span className="inline-flex items-center text-green-600 dark:text-green-400 font-medium hover:text-green-700 dark:hover:text-green-300 transition-colors cursor-pointer" data-testid="link-real-estate">
                      Explore Real Estate AI
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </span>
                  </Link>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Results & Impact Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Proven Results Across Industries
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Our AI solutions deliver measurable impact that transforms business operations and drives growth.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-4 gap-8">
            <AnimatedSection delay={0.2}>
              <Card className="p-8 text-center bg-gradient-to-br from-blue-500/5 to-cyan-500/5 border-blue-500/20">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <Clock className="w-8 h-8 text-blue-500" />
                  </div>
                  <div className="text-4xl font-bold text-blue-600 mb-2">80%</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Time Savings</h3>
                  <p className="text-muted-foreground text-sm">Average reduction in manual task completion time</p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-8 text-center bg-gradient-to-br from-green-500/5 to-emerald-500/5 border-green-500/20">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <DollarSign className="w-8 h-8 text-green-500" />
                  </div>
                  <div className="text-4xl font-bold text-green-600 mb-2">60%</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Cost Reduction</h3>
                  <p className="text-muted-foreground text-sm">Operational expense savings through automation</p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <Card className="p-8 text-center bg-gradient-to-br from-purple-500/5 to-violet-500/5 border-purple-500/20">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-purple-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <TrendingUp className="w-8 h-8 text-purple-500" />
                  </div>
                  <div className="text-4xl font-bold text-purple-600 mb-2">3x</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Productivity Boost</h3>
                  <p className="text-muted-foreground text-sm">Increase in team output and efficiency</p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.8}>
              <Card className="p-8 text-center bg-gradient-to-br from-orange-500/5 to-red-500/5 border-orange-500/20">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-orange-500/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                    <Star className="w-8 h-8 text-orange-500" />
                  </div>
                  <div className="text-4xl font-bold text-orange-600 mb-2">95%</div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">Client Satisfaction</h3>
                  <p className="text-muted-foreground text-sm">Customer satisfaction rate with our AI solutions</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Choose Cogniva Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Why Leading Businesses Choose Cogniva
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We combine deep industry expertise with cutting-edge AI technology to deliver solutions that work.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.2}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-indigo-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-indigo-500/20 transition-colors">
                    <Shield className="w-8 h-8 text-indigo-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Enterprise-Grade Security</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Private hosting, GDPR compliance, and industry-specific regulatory adherence ensure your data stays secure and confidential.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-teal-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-teal-500/20 transition-colors">
                    <Users className="w-8 h-8 text-teal-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Industry Expertise</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Our team combines legal knowledge with technical expertise, understanding both compliance requirements and business needs.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <Card className="p-8 card-hover border border-border group">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-rose-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-rose-500/20 transition-colors">
                    <Zap className="w-8 h-8 text-rose-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Rapid Implementation</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    From discovery to deployment in weeks, not months. Our proven methodology ensures quick time-to-value for your investment.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <Card className="p-12 bg-primary/5 border-primary/20 text-center">
              <CardContent className="p-0">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Ready to Transform Your Business with AI?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                  Join the growing number of businesses that are already using AI to cut costs, boost efficiency, and stay ahead of the competition. 
                  Book your free discovery call today.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
                    <span 
                      className="inline-flex items-center justify-center rounded-md text-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-4 cursor-pointer"
                      data-testid="button-final-cta"
                    >
                      Book Free Discovery Call
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </span>
                  </a>
                  <Link href="/case-studies">
                    <span 
                      className="inline-flex items-center justify-center rounded-md text-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 px-8 py-4 cursor-pointer"
                      data-testid="button-view-case-studies"
                    >
                      View Case Studies
                    </span>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
