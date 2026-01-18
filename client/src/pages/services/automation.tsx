import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection, FadeIn } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { 
  ArrowRight, 
  CheckCircle,
  Settings,
  FileText,
  Database,
  MessageSquare,
  BarChart3,
  Shield,
  Zap,
  Target,
  Clock,
  Bot
} from "lucide-react";

export default function AutomationServices() {
  return (
    <div className="pt-16">
      <Head 
        title="Law Firm Automation Solutions | Legal AI Systems | Cogniva Systems"
        description="Custom AI systems for law firms. Document automation, private GPT assistants, client intake chatbots, and case management integrations built for legal practices."
        keywords="Law Firm Automation, Legal AI Systems, Document Automation, Legal Chatbot, Private GPT for Law Firms"
        ogUrl="https://cognivasystems.com/services/automation"
      />
      
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center">
            <div className="inline-flex items-center gap-2 bg-purple-500/10 text-purple-600 dark:text-purple-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Bot className="w-4 h-4" />
              Custom AI Solutions
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Law Firm Automation Solutions
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
              Custom AI systems built for your firm—knowledge bases, document automation, intake chatbots, 
              and case management integrations that protect privilege and boost efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
                <span className="inline-flex items-center justify-center rounded-lg text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 cursor-pointer transition-colors">
                  Request a Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </span>
              </a>
              <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
                <span className="inline-flex items-center justify-center rounded-lg text-lg font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 px-8 py-4 cursor-pointer transition-colors">
                  Schedule Consultation
                </span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Problems We Solve Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Problems We Solve
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Common pain points that our AI automation addresses for law firms.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatedSection delay={0.1}>
              <Card className="p-6 h-full border-l-4 border-l-red-500">
                <CardContent className="p-0">
                  <h3 className="font-bold text-foreground mb-2">Manual Document Creation</h3>
                  <p className="text-sm text-muted-foreground">
                    Hours spent drafting repetitive contracts, pleadings, and legal letters from scratch.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <Card className="p-6 h-full border-l-4 border-l-orange-500">
                <CardContent className="p-0">
                  <h3 className="font-bold text-foreground mb-2">Large Volumes of Case Data</h3>
                  <p className="text-sm text-muted-foreground">
                    Difficulty finding relevant information across thousands of documents and emails.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <Card className="p-6 h-full border-l-4 border-l-yellow-500">
                <CardContent className="p-0">
                  <h3 className="font-bold text-foreground mb-2">Inconsistent Client Intake</h3>
                  <p className="text-sm text-muted-foreground">
                    Lost leads and inefficient onboarding due to manual intake processes.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-6 h-full border-l-4 border-l-blue-500">
                <CardContent className="p-0">
                  <h3 className="font-bold text-foreground mb-2">Research Bottlenecks</h3>
                  <p className="text-sm text-muted-foreground">
                    Attorneys spending excessive time on legal research instead of client work.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Solution Modules Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Our Automation Solutions
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Modular AI systems that can be deployed individually or combined for maximum impact.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Document Automation */}
            <AnimatedSection delay={0.1}>
              <Card className="p-8 h-full border-2 border-blue-500/30 bg-gradient-to-br from-blue-500/5 to-transparent">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-blue-500/10 rounded-lg flex items-center justify-center">
                      <FileText className="w-7 h-7 text-blue-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Document Automation</h3>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    AI-assisted drafting of contracts, pleadings, and legal letters with integration to your templates and review workflows.
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      Auto-generate documents from client data
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      Template integration with your existing forms
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      Review workflow with attorney approval
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
                      Version control and audit trails
                    </li>
                  </ul>
                  <div className="mt-auto pt-4 border-t border-border">
                    <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">
                      Typical result: 60% reduction in drafting time
                    </p>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Knowledge Base / Legal Chatbot */}
            <AnimatedSection delay={0.2}>
              <Card className="p-8 h-full border-2 border-purple-500/30 bg-gradient-to-br from-purple-500/5 to-transparent">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-purple-500/10 rounded-lg flex items-center justify-center">
                      <Database className="w-7 h-7 text-purple-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Knowledge Base / Legal Chatbot</h3>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    Private GPT-style assistant trained on your firm's internal documents, statutes, and case law to answer staff questions instantly.
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                      Trained on your firm's documents securely
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                      Instant answers with source citations
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                      Attorney-client privilege protected
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />
                      Continuous learning from new documents
                    </li>
                  </ul>
                  <div className="mt-auto pt-4 border-t border-border">
                    <p className="text-sm text-purple-600 dark:text-purple-400 font-medium">
                      Typical result: 70% faster internal research
                    </p>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Client Intake & Scheduling */}
            <AnimatedSection delay={0.3}>
              <Card className="p-8 h-full border-2 border-green-500/30 bg-gradient-to-br from-green-500/5 to-transparent">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-green-500/10 rounded-lg flex items-center justify-center">
                      <MessageSquare className="w-7 h-7 text-green-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Client Intake & Scheduling</h3>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    AI chatbots that collect client information, schedule consultations, and triage inquiries 24/7 on your website.
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      24/7 lead capture on your website
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Automated consultation scheduling
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      Intelligent case triage by practice area
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                      CRM integration for lead tracking
                    </li>
                  </ul>
                  <div className="mt-auto pt-4 border-t border-border">
                    <p className="text-sm text-green-600 dark:text-green-400 font-medium">
                      Typical result: 40% more qualified leads
                    </p>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Case & Compliance Dashboards */}
            <AnimatedSection delay={0.4}>
              <Card className="p-8 h-full border-2 border-orange-500/30 bg-gradient-to-br from-orange-500/5 to-transparent">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 bg-orange-500/10 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-7 h-7 text-orange-500" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">Case & Compliance Dashboards</h3>
                  </div>
                  <p className="text-muted-foreground mb-6">
                    AI-powered tools to monitor deadlines, tasks, and compliance requirements across your entire caseload.
                  </p>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                      Automated deadline tracking and alerts
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                      Task prioritization with AI recommendations
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                      Compliance monitoring and reporting
                    </li>
                    <li className="flex items-start text-sm text-muted-foreground">
                      <CheckCircle className="w-4 h-4 text-orange-500 mr-2 mt-0.5 flex-shrink-0" />
                      Integration with practice management software
                    </li>
                  </ul>
                  <div className="mt-auto pt-4 border-t border-border">
                    <p className="text-sm text-orange-600 dark:text-orange-400 font-medium">
                      Typical result: 90% fewer missed deadlines
                    </p>
                  </div>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Implementation Process Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Implementation Process
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                A proven methodology adapted for law firms with legal-specific considerations.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-4 gap-6">
            <AnimatedSection delay={0.1}>
              <div className="text-center">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">1</div>
                <h3 className="font-bold text-foreground mb-2">Discovery</h3>
                <p className="text-sm text-muted-foreground">
                  Requirements gathering with partners, workflow analysis, data privacy assessment
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="text-center">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">2</div>
                <h3 className="font-bold text-foreground mb-2">Prototype</h3>
                <p className="text-sm text-muted-foreground">
                  Build initial solution, test with sample data, attorney review of outputs
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="text-center">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">3</div>
                <h3 className="font-bold text-foreground mb-2">Deployment</h3>
                <p className="text-sm text-muted-foreground">
                  Production rollout, staff training, integration with existing systems
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="text-center">
                <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">4</div>
                <h3 className="font-bold text-foreground mb-2">Support</h3>
                <p className="text-sm text-muted-foreground">
                  Ongoing maintenance, continuous improvement, scaling as needed
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Expected Results
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Measurable outcomes that law firms typically achieve with our automation solutions.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedSection delay={0.1}>
              <Card className="p-6 text-center">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Clock className="w-6 h-6 text-blue-500" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">40%</div>
                  <p className="text-sm text-muted-foreground">Reduction in admin time within 90 days</p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <Card className="p-6 text-center">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-6 h-6 text-green-500" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">3x</div>
                  <p className="text-sm text-muted-foreground">Faster document processing speed</p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <Card className="p-6 text-center">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="w-6 h-6 text-purple-500" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">80%</div>
                  <p className="text-sm text-muted-foreground">Reduction in document errors</p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-6 text-center">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-6 h-6 text-orange-500" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">100%</div>
                  <p className="text-sm text-muted-foreground">Attorney-client privilege protected</p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <Card className="p-12 bg-primary/5 border-primary/20 text-center">
              <CardContent className="p-0">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Ready to Automate Your Law Firm?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                  Schedule a consultation to discuss which automation solutions would work best for your practice.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
                    <span className="inline-flex items-center justify-center rounded-lg text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 cursor-pointer transition-colors">
                      Schedule Consultation
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </span>
                  </a>
                  <Link href="/services/training">
                    <span className="inline-flex items-center justify-center rounded-lg text-lg font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 px-8 py-4 cursor-pointer transition-colors">
                      Explore Training Programs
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
