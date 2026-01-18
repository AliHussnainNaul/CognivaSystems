import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection, FadeIn } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import TestimonialsSectionWrapper from "@/components/testimonials";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Counter } from "@/components/ui/counter";
import PricingCards from "@/components/ui/pricing-component";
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
  FileText,
  Brain,
  Workflow,
  MessageSquare,
  Database,
  Settings
} from "lucide-react";

export default function Home() {
  return (
    <div className="pt-16">
      <DottedSurface />
      <Head 
        title="Cogniva Systems - AI Solutions for Law Firms | Legal Technology Consulting"
        description="Transform your law firm with AI. We help attorneys and legal practices automate workflows, streamline case management, and deliver better client outcomes through intelligent technology."
        keywords="Legal AI, Law Firm AI, Legal Technology, AI for Lawyers, Legal Automation, Case Management AI, Legal Document Automation"
        ogUrl="https://cognivasystems.com/"
      />
      
      {/* Hero Section */}
      <section className="hero-gradient min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <FadeIn className="text-center">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight">
              AI Solutions for<br />
              <span className="text-primary text-glow">Lawyers & Law Firms</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
              Empower your practice with AI-powered training and automation, designed specifically for legal professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
                <span 
                  className="inline-flex items-center justify-center rounded-lg text-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 cursor-pointer button-hover glow-hover"
                  data-testid="button-hero-cta"
                >
                  Book Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </span>
              </a>
              <Link href="/services/training">
                <span 
                  className="inline-flex items-center justify-center rounded-lg text-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 px-8 py-4 cursor-pointer"
                  data-testid="button-hero-secondary"
                >
                  View Training Programs
                </span>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Two Core Services Overview */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Two Ways We Help Law Firms
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Whether you need to upskill your team or automate your practice, we have you covered.
              </p>
            </div>
          </AnimatedSection>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* AI Training for Lawyers */}
            <AnimatedSection delay={0.2}>
              <Card className="p-8 card-hover border-2 !border-blue-500/40 bg-gradient-to-br from-blue-500/5 to-transparent h-full shadow-md">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="w-16 h-16 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6">
                    <Users className="w-8 h-8 text-blue-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">AI Training for Lawyers</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Master ChatGPT, legal research tools, drafting assistance, and ethical use of AI. Our courses are designed specifically for legal professionals.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      Generative AI fundamentals for attorneys
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      Legal drafting & review with AI tools
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      Ethics, privacy & confidentiality compliance
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      Hands-on workshops & CPD credits
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <Link href="/services/training">
                      <span className="inline-flex items-center text-blue-500 font-medium hover:text-blue-600 cursor-pointer">
                        Explore Training Programs
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </span>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Law Firm Automation */}
            <AnimatedSection delay={0.3}>
              <Card className="p-8 card-hover border-2 !border-purple-500/40 bg-gradient-to-br from-purple-500/5 to-transparent h-full shadow-md">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="w-16 h-16 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6">
                    <Settings className="w-8 h-8 text-purple-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Law Firm Automation</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Custom AI systems for your firm—knowledge bases, document automation, intake chatbots, contract analysis and case management integrations.
                  </p>
                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                      Private GPT trained on your firm's documents
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                      Document drafting & review automation
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                      Client intake & scheduling chatbots
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                      Case & compliance dashboards
                    </li>
                  </ul>
                  <div className="mt-auto">
                    <Link href="/services/automation">
                      <span className="inline-flex items-center text-purple-500 font-medium hover:text-purple-600 cursor-pointer">
                        Explore Automation Solutions
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </span>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <TestimonialsSectionWrapper />

      {/* Our Services - Three-Step Core Offer */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Our Three-Step Process
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A proven methodology to transform your law firm with AI—from analysis to deployment.
              </p>
            </div>
          </AnimatedSection>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1: AI Audit */}
            <AnimatedSection delay={0.2}>
              <Card className="p-8 card-hover border-2 !border-primary/40 bg-gradient-to-br from-primary/5 to-transparent h-full shadow-md">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <Target className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-sm font-bold text-primary mb-2">STEP 1</div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Legal Practice Audit</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    We analyze your firm's workflows, identify inefficiencies in case management, assess AI readiness, and highlight automation opportunities.
                  </p>
                  <ul className="space-y-2 mt-auto">
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Case workflow analysis
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Billing & admin bottlenecks
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Legal tech readiness
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Automation opportunities
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>
            
            {/* Step 2: AI Solution Blueprint */}
            <AnimatedSection delay={0.4}>
              <Card className="p-8 card-hover border-2 !border-primary/40 bg-gradient-to-br from-primary/5 to-transparent h-full shadow-md">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <FileText className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-sm font-bold text-primary mb-2">STEP 2</div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Legal AI Blueprint</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Receive a comprehensive roadmap of AI solutions, practice management integrations, and recommendations tailored to your firm.
                  </p>
                  <ul className="space-y-2 mt-auto">
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Custom legal AI roadmap
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Practice management integration
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Billable hours ROI analysis
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Implementation timeline
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>
            
            {/* Step 3: Implementation & Change Management */}
            <AnimatedSection delay={0.6}>
              <Card className="p-8 card-hover border-2 !border-primary/40 bg-gradient-to-br from-primary/5 to-transparent h-full shadow-md">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                    <Rocket className="w-8 h-8 text-primary" />
                  </div>
                  <div className="text-sm font-bold text-primary mb-2">STEP 3</div>
                  <h3 className="text-2xl font-bold text-foreground mb-4">Implementation & Training</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Deploy legal AI systems, train attorneys and staff, and ensure seamless adoption across your practice areas.
                  </p>
                  <ul className="space-y-2 mt-auto">
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Legal workflow deployment
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Secure AI system setup
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Attorney & staff training
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                      Adoption monitoring
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Legal AI Redesign Use Cases */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Transform Every Aspect of Your Practice
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                From client intake to case research, AI can redesign how your law firm operates.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatedSection delay={0.2}>
              <Card className="p-6 card-hover border border-border group h-full">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-500/20 transition-colors">
                    <Workflow className="w-6 h-6 text-blue-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Client Intake Automation</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Automate new client onboarding, conflict checks, and initial case assessments—saving hours per matter.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <Card className="p-6 card-hover border border-border group h-full">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-500/20 transition-colors">
                    <Users className="w-6 h-6 text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">AI Client Portals</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Give clients 24/7 access to case status, document requests, and instant answers through secure portals.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-6 card-hover border border-border group h-full">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500/20 transition-colors">
                    <BarChart3 className="w-6 h-6 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Case Outcome Analytics</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Analyze case precedents, predict outcomes, and make data-driven litigation strategies.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.5}>
              <Card className="p-6 card-hover border border-border group h-full">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-500/20 transition-colors">
                    <Database className="w-6 h-6 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Legal Research Assistants</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Deploy AI assistants that instantly retrieve case law, statutes, and firm precedents.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.6}>
              <Card className="p-6 card-hover border border-border group h-full">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-cyan-500/20 transition-colors">
                    <FileText className="w-6 h-6 text-cyan-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Contract & Document Review</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Automatically review contracts, extract key clauses, and flag risks—accelerating due diligence.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.7}>
              <Card className="p-6 card-hover border border-border group h-full">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-pink-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-pink-500/20 transition-colors">
                    <MessageSquare className="w-6 h-6 text-pink-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Legal Drafting Assistant</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Auto-generate legal documents, client updates, and court filings in your firm's style.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Proven AI Transformation Section */}
      <section className="py-24 bg-muted relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6">
                Proven Results for Law Firms
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Law firms using our AI solutions see measurable gains that redefine how legal work gets done.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1: Time Saved */}
            <AnimatedSection delay={0.2}>
              <div className="relative group h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
                <div className="relative p-8 bg-slate-900/90 backdrop-blur-xl border border-blue-500/20 rounded-2xl text-center hover:border-blue-500/40 transition-all duration-300 h-full flex flex-col">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/50">
                    <Clock className="w-10 h-10 text-white" />
                  </div>
                  <Counter 
                    end={500} 
                    suffix="+" 
                    className="text-5xl font-extrabold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-3" 
                  />
                  <h3 className="text-lg font-bold text-white mb-2">Hours Saved Annually</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Law firms cut hundreds of hours of repetitive legal work with AI-driven systems.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Card 2: Admin Time Reduced */}
            <AnimatedSection delay={0.3}>
              <div className="relative group h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
                <div className="relative p-8 bg-slate-900/90 backdrop-blur-xl border border-green-500/20 rounded-2xl text-center hover:border-green-500/40 transition-all duration-300 h-full flex flex-col">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-500/50">
                    <TrendingUp className="w-10 h-10 text-white" />
                  </div>
                  <Counter 
                    end={40} 
                    suffix="%" 
                    className="text-5xl font-extrabold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent mb-3" 
                  />
                  <h3 className="text-lg font-bold text-white mb-2">Less Admin Work</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Administrative overhead slashed — attorneys focus on billable work, not paperwork.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Card 3: Faster Processing */}
            <AnimatedSection delay={0.4}>
              <div className="relative group h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-violet-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
                <div className="relative p-8 bg-slate-900/90 backdrop-blur-xl border border-purple-500/20 rounded-2xl text-center hover:border-purple-500/40 transition-all duration-300 h-full flex flex-col">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-violet-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-purple-500/50">
                    <Zap className="w-10 h-10 text-white" />
                  </div>
                  <Counter 
                    end={3} 
                    suffix="x" 
                    className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent mb-3" 
                  />
                  <h3 className="text-lg font-bold text-white mb-2">Faster Document Review</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Contracts, discovery, and case documents reviewed three times faster with AI.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* Card 4: Client Satisfaction */}
            <AnimatedSection delay={0.5}>
              <div className="relative group h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500" />
                <div className="relative p-8 bg-slate-900/90 backdrop-blur-xl border border-orange-500/20 rounded-2xl text-center hover:border-orange-500/40 transition-all duration-300 h-full flex flex-col">
                  <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-orange-500/50">
                    <Star className="w-10 h-10 text-white" />
                  </div>
                  <Counter 
                    end={98} 
                    suffix="%" 
                    className="text-5xl font-extrabold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent mb-3" 
                  />
                  <h3 className="text-lg font-bold text-white mb-2">Client Satisfaction</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Law firms report higher client satisfaction with faster responses and better communication.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Why Law Firms Trust Cogniva Section */}
      <section className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden">
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6">
                Why Law Firms Trust Cogniva Systems
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mt-8">
                We combine legal industry expertise, technical execution, and security-first delivery to help your firm thrive in the AI era.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
            {/* Card 1: Accessible Expertise */}
            <AnimatedSection delay={0.1}>
              <div className="relative group h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
                <div className="relative p-8 bg-white dark:bg-slate-900 border-2 border-blue-500/30 rounded-2xl h-full hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-blue-500/50">
                    <Brain className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Legal AI Made Simple</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    We translate AI into clear value for law firms. From partners to paralegals, we ensure every team member understands how AI improves their daily work.
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 italic font-medium">Specializing in legal practices of all sizes</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Card 2: Enterprise-Grade Security */}
            <AnimatedSection delay={0.2}>
              <div className="relative group h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-500 to-violet-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
                <div className="relative p-8 bg-white dark:bg-slate-900 border-2 border-purple-500/30 rounded-2xl h-full hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-purple-500/50">
                    <Shield className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Attorney-Client Privilege Protected</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    Private deployments and encrypted pipelines protect privileged communications. We design systems that meet bar association ethics requirements and data security standards.
                  </p>
                  <p className="text-xs text-purple-600 dark:text-purple-400 italic font-medium">Compliant with ABA ethics rules and state bar requirements</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Card 3: Rapid Implementation */}
            <AnimatedSection delay={0.3}>
              <div className="relative group h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
                <div className="relative p-8 bg-white dark:bg-slate-900 border-2 border-green-500/30 rounded-2xl h-full hover:border-green-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-green-500/50">
                    <Zap className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Results in Weeks, Not Years</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    Our proven framework delivers measurable quick wins within 30–45 days, while laying the foundation for long-term AI adoption.
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400 italic font-medium">40% average admin reduction within 90 days</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Card 4: Tailored Strategy */}
            <AnimatedSection delay={0.4}>
              <div className="relative group h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
                <div className="relative p-8 bg-white dark:bg-slate-900 border-2 border-orange-500/30 rounded-2xl h-full hover:border-orange-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-orange-500/50">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Tailored to Your Practice</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    We design AI solutions for your specific practice areas—litigation, corporate, family law, immigration, or any specialty. Every solution fits your firm's unique workflows.
                  </p>
                  <p className="text-xs text-orange-600 dark:text-orange-400 italic font-medium">80% of firms expand AI across practice areas</p>
                </div>
              </div>
            </AnimatedSection>

            {/* Card 5: End-to-End Partnership */}
            <AnimatedSection delay={0.5}>
              <div className="relative group h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500" />
                <div className="relative p-8 bg-white dark:bg-slate-900 border-2 border-teal-500/30 rounded-2xl h-full hover:border-teal-500/50 transition-all duration-300 hover:-translate-y-1 shadow-lg">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-teal-500/50">
                    <Rocket className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">From Audit to Evolution</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    We don't just deliver a report and disappear. From paid AI audits to redesign, build, and managed services, we're your long-term partner in navigating AI's evolution.
                  </p>
                  <p className="text-xs text-teal-600 dark:text-teal-400 italic font-medium">95% client retention on ongoing retainers</p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* CTA Button */}
          <AnimatedSection delay={0.6}>
            <div className="text-center">
              <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
                <span 
                  className="inline-flex items-center justify-center rounded-lg text-lg font-semibold transition-all duration-300 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-10 py-4 cursor-pointer shadow-lg shadow-blue-500/50 hover:shadow-blue-500/70 hover:-translate-y-1"
                  data-testid="button-why-partner-cta"
                >
                  Book a Legal AI Audit
                  <ArrowRight className="ml-2 h-5 w-5" />
                </span>
              </a>
              <p className="text-sm text-slate-400 mt-4">Discover how AI can transform your law firm</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-6">
                Start with a Free Discovery Call
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Book a 30-minute consultation to explore AI opportunities for your law firm. No commitment required.
              </p>
            </div>
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <PricingCards />
          </AnimatedSection>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 gradient-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <Card className="p-12 bg-primary/5 border-primary/20 text-center">
              <CardContent className="p-0">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                  Ready to Modernize Your Law Firm?
                </h2>
                <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto">
                  Join forward-thinking law firms that are already transforming their practice for the AI era. 
                  Start with a comprehensive legal AI audit.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
                    <span 
                      className="inline-flex items-center justify-center rounded-lg text-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 text-primary-foreground px-12 py-4 cursor-pointer button-hover glow-hover"
                      data-testid="button-final-cta"
                    >
                      Book Legal AI Audit
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </span>
                  </a>
                  <Link href="/services/training">
                    <span 
                      className="inline-flex items-center justify-center rounded-lg text-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-secondary text-secondary-foreground hover:bg-secondary/80 px-8 py-4 cursor-pointer"
                      data-testid="button-secondary-cta"
                    >
                      Explore Training Programs
                      <ArrowRight className="ml-2 h-5 w-5" />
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
