import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { Server, RefreshCw, Lightbulb, CheckCircle, Calendar } from "lucide-react";

export default function Solutions() {
  const solutions = [
    {
      icon: Server,
      title: "AI Infrastructure Setup",
      description: "Build a robust AI foundation with integrated CRM systems and centralized data hubs that scale with your business growth.",
      features: [
        "Custom CRM integration",
        "Centralized data management",
        "Scalable cloud architecture"
      ],
      price: "Starting at $2,500",
      subtitle: "One-time setup + monthly maintenance"
    },
    {
      icon: RefreshCw,
      title: "Workflow Automation",
      description: "Streamline sales, operations, and client handling with intelligent automation that works around the clock.",
      features: [
        "Sales process automation",
        "Client communication flows",
        "Operational task management"
      ],
      price: "Starting at $1,800",
      subtitle: "Per workflow + ongoing optimization"
    },
    {
      icon: Lightbulb,
      title: "Custom AI Agents",
      description: "Specialized AI assistants including chatbots, research assistants, and intake bots tailored to your specific needs.",
      features: [
        "Intelligent chatbots",
        "Research assistants",
        "Custom intake systems"
      ],
      price: "Starting at $3,200",
      subtitle: "Per agent + training & maintenance"
    }
  ];

  return (
    <div className="pt-16">
      <Head 
        title="AI Solutions & Services - Infrastructure, Automation & Custom Agents | Cogniva"
        description="Comprehensive AI solutions including infrastructure setup, workflow automation, and custom AI agents. Transform your business operations with expert AI consulting services."
        keywords="AI Infrastructure, Workflow Automation, Custom AI Agents, AI Solutions, Business Automation"
        ogTitle="AI Solutions & Services | Cogniva"
        ogUrl="https://cogniva.com/solutions"
      />
      <section className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Our Core Solutions
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive AI solutions designed to transform your business operations and drive measurable results.
              </p>
            </div>
          </AnimatedSection>
          
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {solutions.map((solution, index) => (
              <AnimatedSection key={solution.title} delay={index * 0.2}>
                <Card className="p-8 card-hover border border-border h-full">
                  <CardContent className="p-0 flex flex-col h-full">
                    <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                      <solution.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">{solution.title}</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed flex-grow">
                      {solution.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {solution.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start text-sm text-muted-foreground">
                          <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto">
                      <div className="text-2xl font-bold text-primary mb-2">{solution.price}</div>
                      <p className="text-sm text-muted-foreground">{solution.subtitle}</p>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
          
          <AnimatedSection>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-4">Ready to Transform Your Business?</h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Schedule a free consultation to discuss which solutions are right for your business and get a custom implementation plan.
              </p>
              <Link href="/contact">
                <span 
                  className="inline-flex items-center justify-center rounded-md text-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 cursor-pointer"
                  data-testid="button-book-consultation"
                >
                  Book a Consultation
                  <Calendar className="w-5 h-5 ml-2" />
                </span>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
