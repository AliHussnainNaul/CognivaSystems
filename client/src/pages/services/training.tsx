import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection, FadeIn } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { 
  ArrowRight, 
  CheckCircle,
  Users,
  BookOpen,
  Shield,
  Award,
  Clock,
  Lightbulb,
  Target,
  GraduationCap
} from "lucide-react";

export default function TrainingServices() {
  return (
    <div className="pt-16">
      <Head 
        title="AI Training for Lawyers | Legal AI Education | Cogniva Systems"
        description="Master AI tools for legal practice. Our training programs cover ChatGPT, legal research, drafting assistance, and ethical AI use for attorneys and law firms."
        keywords="AI Training for Lawyers, Legal AI Education, ChatGPT for Attorneys, Legal Technology Training, AI Ethics for Lawyers"
        ogUrl="https://cognivasystems.com/services/training"
      />
      
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <GraduationCap className="w-4 h-4" />
              Professional Development
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              AI Training for Lawyers
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
              Master ChatGPT, legal research tools, drafting assistance, and ethical use of AI. 
              Our courses are designed specifically for legal professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
                <span className="inline-flex items-center justify-center rounded-lg text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 cursor-pointer transition-colors">
                  Book Training Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </span>
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Why AI Training Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Why AI Literacy Matters for Legal Practice
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                AI is transforming law—attorneys who master these tools will outperform those who don't.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <Card className="p-6 h-full">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                    <Clock className="w-6 h-6 text-blue-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Save Hours Daily</h3>
                  <p className="text-muted-foreground">
                    Reduce time spent on research, drafting, and document review by up to 50% with AI-assisted workflows.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <Card className="p-6 h-full">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
                    <Target className="w-6 h-6 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Competitive Advantage</h3>
                  <p className="text-muted-foreground">
                    Firms using AI effectively are winning more clients by delivering faster, more accurate results.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <Card className="p-6 h-full">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Stay Compliant</h3>
                  <p className="text-muted-foreground">
                    Understand how to use AI ethically while protecting client confidentiality and meeting bar requirements.
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Course Curriculum Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Training Curriculum
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive modules covering everything attorneys need to know about AI.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            <AnimatedSection delay={0.1}>
              <Card className="p-6 h-full">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">1</div>
                    <h3 className="text-xl font-bold text-foreground">Introduction to Generative AI</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Understand how large language models work, their capabilities and limitations for legal work.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />How ChatGPT and legal AI tools work</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />Prompt engineering fundamentals</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />Understanding AI hallucinations and risks</li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <Card className="p-6 h-full">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">2</div>
                    <h3 className="text-xl font-bold text-foreground">AI-Assisted Drafting & Review</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Use AI to draft contracts, pleadings, letters, and review documents more efficiently.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />Contract drafting with AI assistance</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />Document review workflows</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />Quality control and verification</li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <Card className="p-6 h-full">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">3</div>
                    <h3 className="text-xl font-bold text-foreground">Legal Research Automation</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Speed up legal research with AI tools that find relevant cases, statutes, and precedents.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />AI-powered legal research tools</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />Case law analysis techniques</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />Citation verification methods</li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <Card className="p-6 h-full">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold">4</div>
                    <h3 className="text-xl font-bold text-foreground">Ethics, Privacy & Confidentiality</h3>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    Navigate the ethical considerations of AI use in legal practice while protecting client data.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />ABA and state bar AI guidelines</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />Protecting attorney-client privilege</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />Data privacy and security best practices</li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Course Formats Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                Training Formats
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Flexible options to fit your schedule and learning style.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            <AnimatedSection delay={0.1}>
              <Card className="p-8 h-full border-2 border-blue-500/30 bg-gradient-to-br from-blue-500/5 to-transparent">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                    <BookOpen className="w-6 h-6 text-blue-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Self-Paced Online</h3>
                  <p className="text-muted-foreground mb-4">
                    Learn at your own pace with video lessons, exercises, and resources available 24/7.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground mt-auto">
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />On-demand video content</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />Practical exercises</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-blue-500 mr-2 mt-0.5 flex-shrink-0" />Certificate upon completion</li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <Card className="p-8 h-full border-2 border-purple-500/30 bg-gradient-to-br from-purple-500/5 to-transparent">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                    <Users className="w-6 h-6 text-purple-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Live Workshops</h3>
                  <p className="text-muted-foreground mb-4">
                    Interactive sessions with hands-on labs and real-time Q&A with our instructors.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground mt-auto">
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />Small group sessions</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />Live Q&A with experts</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-purple-500 mr-2 mt-0.5 flex-shrink-0" />CPD credits available</li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <Card className="p-8 h-full border-2 border-green-500/30 bg-gradient-to-br from-green-500/5 to-transparent">
                <CardContent className="p-0 flex flex-col h-full">
                  <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center mb-4">
                    <Award className="w-6 h-6 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Firm-Wide Training</h3>
                  <p className="text-muted-foreground mb-4">
                    Customized training programs for your entire firm, tailored to your practice areas.
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground mt-auto">
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />Customized curriculum</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />On-site or virtual delivery</li>
                    <li className="flex items-start"><CheckCircle className="w-4 h-4 text-green-500 mr-2 mt-0.5 flex-shrink-0" />Ongoing support included</li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Learning Outcomes Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                What You'll Achieve
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                After completing our training, you'll be equipped to leverage AI in your daily practice.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatedSection delay={0.1}>
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-8 h-8 text-blue-500" />
                </div>
                <h3 className="font-bold text-foreground mb-2">Write Effective Prompts</h3>
                <p className="text-sm text-muted-foreground">Master the art of prompt engineering for legal tasks</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-green-500" />
                </div>
                <h3 className="font-bold text-foreground mb-2">Evaluate AI Output</h3>
                <p className="text-sm text-muted-foreground">Know when to trust AI and when to verify</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-purple-500" />
                </div>
                <h3 className="font-bold text-foreground mb-2">Integrate AI Daily</h3>
                <p className="text-sm text-muted-foreground">Seamlessly incorporate AI into your workflow</p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.4}>
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-orange-500" />
                </div>
                <h3 className="font-bold text-foreground mb-2">Stay Ethically Compliant</h3>
                <p className="text-sm text-muted-foreground">Use AI while meeting all ethical obligations</p>
              </div>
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
                  Ready to Master Legal AI?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                  Book a free consultation to discuss training options for you or your firm.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="https://calendly.com/alihussnain16132/30min" target="_blank" rel="noopener noreferrer">
                    <span className="inline-flex items-center justify-center rounded-lg text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 cursor-pointer transition-colors">
                      Book Training Consultation
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </span>
                  </a>
                  <Link href="/services/automation">
                    <span className="inline-flex items-center justify-center rounded-lg text-lg font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 px-8 py-4 cursor-pointer transition-colors">
                      Explore Automation Solutions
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
