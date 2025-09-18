import { AnimatedSection } from "@/components/ui/animated-section";
import { Card, CardContent } from "@/components/ui/card";
import { Head } from "@/components/Head";
import { CheckCircle, Shield, TrendingUp, User } from "lucide-react";

export default function About() {
  const values = [
    {
      icon: CheckCircle,
      title: "Practical",
      description: "Solutions that work in real business environments"
    },
    {
      icon: Shield,
      title: "Compliant",
      description: "Meeting all regulatory and security requirements"
    },
    {
      icon: TrendingUp,
      title: "Transformational",
      description: "Driving measurable business growth and efficiency"
    }
  ];

  return (
    <div className="pt-16">
      <Head 
        title="About Cogniva - AI Consulting Founded by Legal & Tech Expert"
        description="Learn about Cogniva's unique approach to AI consulting, founded by a lawyer turned AI consultant. Bridging business expertise and cutting-edge AI technology for practical, compliant solutions."
        keywords="About Cogniva, AI Consulting Company, Legal Tech Expert, AI Business Solutions"
        ogTitle="About Cogniva - AI Consulting Experts"
        ogUrl="https://cogniva.com/about"
      />
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                About Cogniva
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Bridging the gap between business expertise and cutting-edge AI technology.
              </p>
            </div>
          </AnimatedSection>
          
          {/* Company Story */}
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <AnimatedSection>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Story</h2>
                <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                  <p>
                    Founded by a lawyer turned AI consultant, Cogniva bridges business and technology in ways that traditional consultancies cannot. 
                    Our unique perspective comes from understanding both the regulatory complexities and operational challenges that businesses face.
                  </p>
                  <p>
                    We recognized that while AI technology was advancing rapidly, there was a significant gap between what was possible 
                    and what businesses could actually implement and use effectively.
                  </p>
                  <p>
                    Today, Cogniva specializes in making AI accessible, compliant, and profitable for businesses across multiple industries, 
                    with a particular focus on professional services where our legal background provides invaluable insight.
                  </p>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div>
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                  alt="Modern AI technology workspace" 
                  className="rounded-xl shadow-lg w-full h-auto" 
                />
              </div>
            </AnimatedSection>
          </div>
          
          {/* Mission Statement */}
          <AnimatedSection>
            <Card className="bg-primary/5 p-12 mb-20">
              <CardContent className="p-0">
                <div className="text-center max-w-4xl mx-auto">
                  <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                    "Helping businesses stay competitive in the AI era by delivering practical, 
                    compliant, and transformational AI solutions that drive real results."
                  </p>
                  <div className="grid md:grid-cols-3 gap-8">
                    {values.map((value, index) => (
                      <div key={value.title} className="text-center">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                          <value.icon className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="font-semibold text-foreground mb-2">{value.title}</h3>
                        <p className="text-muted-foreground text-sm">{value.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>
          
          {/* Founder Profile */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimatedSection>
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Meet Our Founder</h2>
                <div className="space-y-4 text-lg text-muted-foreground leading-relaxed mb-6">
                  <p>
                    <span className="font-semibold text-foreground">John Smith</span> brings a unique combination of legal expertise 
                    and technical innovation to AI consulting. With over 10 years in legal practice and 5 years in AI development, 
                    he understands the challenges businesses face when implementing new technologies.
                  </p>
                  <p>
                    His background in law provides critical insight into compliance, risk management, and regulatory considerations 
                    that are often overlooked by purely technical AI consultants.
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div>
                    <p className="font-semibold text-foreground">John Smith</p>
                    <p className="text-muted-foreground">Founder & CEO</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div>
                <Card className="bg-gradient-to-br from-primary/10 to-primary/5 p-8 text-center">
                  <CardContent className="p-0">
                    <div className="w-48 h-48 bg-primary/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <User className="w-20 h-20 text-primary/60" />
                    </div>
                    <p className="text-muted-foreground">Professional headshot placeholder</p>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}
