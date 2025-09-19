import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { AnimatedSection, SlideInLeft, SlideInRight, FloatIn, ScaleIn } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function Industries() {
  const industries = [
    {
      title: "Law Firms",
      description: "Streamline intake, case management, and client follow-ups with AI. Automate document review, contract analysis, and research tasks while maintaining the highest standards of confidentiality and compliance.",
      features: [
        "Automated client intake and document processing",
        "AI-powered legal research and case analysis",
        "Smart scheduling and client communication"
      ],
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      imageAlt: "Professional law firm consultation"
    },
    {
      title: "Real Estate",
      description: "Automated lead nurturing, property matching, and agent productivity tools. Transform how you connect buyers with properties and streamline the entire sales process.",
      features: [
        "Intelligent lead scoring and nurturing",
        "AI-powered property matching algorithms",
        "Automated market analysis and reporting"
      ],
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600",
      imageAlt: "Modern real estate office"
    }
  ];

  return (
    <div className="pt-16">
      <Head 
        title="Industries - AI Solutions for Law Firms & Real Estate | Cogniva"
        description="Specialized AI solutions for law firms and real estate agencies. Streamline operations, automate workflows, and boost efficiency with industry-specific AI consulting."
        keywords="AI for Law Firms, Real Estate AI Automation, Legal Tech, Property Management AI"
        ogTitle="Industry-Specific AI Solutions | Cogniva"
        ogUrl="https://cogniva.com/industries"
      />
      <section className="hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Industry-Specific AI Solutions
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We specialize in delivering tailored AI solutions for specific industries, understanding unique challenges and opportunities.
              </p>
            </div>
          </AnimatedSection>
          
          <div className="space-y-16">
            {industries.map((industry, index) => (
              <div key={industry.title} className={`grid lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}>
                {/* Image Column - alternating slide animations */}
                <div className={index % 2 === 1 ? "lg:order-1" : "lg:order-2"}>
                  {index % 2 === 0 ? (
                    <SlideInLeft delay={0.3}>
                      <FloatIn delay={0.5}>
                        <div className={`p-1 rounded-xl bg-gradient-to-br ${
                          industry.title === "Law Firms" 
                            ? "from-blue-400 to-indigo-600" 
                            : "from-green-400 to-emerald-600"
                        }`}>
                          <img 
                            src={industry.image} 
                            alt={industry.imageAlt} 
                            className="rounded-lg shadow-lg w-full h-auto" 
                          />
                        </div>
                      </FloatIn>
                    </SlideInLeft>
                  ) : (
                    <SlideInRight delay={0.3}>
                      <ScaleIn delay={0.5}>
                        <div className={`p-1 rounded-xl bg-gradient-to-br ${
                          industry.title === "Law Firms" 
                            ? "from-blue-400 to-indigo-600" 
                            : "from-green-400 to-emerald-600"
                        }`}>
                          <img 
                            src={industry.image} 
                            alt={industry.imageAlt} 
                            className="rounded-lg shadow-lg w-full h-auto" 
                          />
                        </div>
                      </ScaleIn>
                    </SlideInRight>
                  )}
                </div>

                {/* Content Column - alternating slide animations */}
                <div className={index % 2 === 1 ? "lg:order-2" : "lg:order-1"}>
                  {index % 2 === 0 ? (
                    <SlideInRight delay={0.2}>
                      <div className={`p-8 rounded-xl ${
                        industry.title === "Law Firms" 
                          ? "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20" 
                          : "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20"
                      }`}>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                          {industry.title}
                        </h2>
                        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                          {industry.description}
                        </p>
                        <ul className="space-y-3 mb-8">
                          {industry.features.map((feature, featureIndex) => (
                            <AnimatedSection key={featureIndex} delay={featureIndex * 0.1}>
                              <li className="flex items-center text-muted-foreground">
                                <CheckCircle className={`w-5 h-5 mr-3 flex-shrink-0 ${
                                  industry.title === "Law Firms" ? "text-blue-500" : "text-green-500"
                                }`} />
                                {feature}
                              </li>
                            </AnimatedSection>
                          ))}
                        </ul>
                        <ScaleIn delay={0.8}>
                          <Link href={
                            industry.title === "Law Firms" ? "/law-firms" : 
                            industry.title === "Real Estate" ? "/real-estate" : 
                            "/contact"
                          }>
                            <span 
                              className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-6 py-2 cursor-pointer ${
                                industry.title === "Law Firms" 
                                  ? "bg-blue-500 hover:bg-blue-600 text-white" 
                                  : "bg-green-500 hover:bg-green-600 text-white"
                              }`}
                              data-testid={`button-see-solutions-${industry.title.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                              See Solutions
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </span>
                          </Link>
                        </ScaleIn>
                      </div>
                    </SlideInRight>
                  ) : (
                    <SlideInLeft delay={0.2}>
                      <div className={`p-8 rounded-xl ${
                        industry.title === "Law Firms" 
                          ? "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20" 
                          : "bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20"
                      }`}>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                          {industry.title}
                        </h2>
                        <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                          {industry.description}
                        </p>
                        <ul className="space-y-3 mb-8">
                          {industry.features.map((feature, featureIndex) => (
                            <AnimatedSection key={featureIndex} delay={featureIndex * 0.1}>
                              <li className="flex items-center text-muted-foreground">
                                <CheckCircle className={`w-5 h-5 mr-3 flex-shrink-0 ${
                                  industry.title === "Law Firms" ? "text-blue-500" : "text-green-500"
                                }`} />
                                {feature}
                              </li>
                            </AnimatedSection>
                          ))}
                        </ul>
                        <ScaleIn delay={0.8}>
                          <Link href={
                            industry.title === "Law Firms" ? "/law-firms" : 
                            industry.title === "Real Estate" ? "/real-estate" : 
                            "/contact"
                          }>
                            <span 
                              className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 h-10 px-6 py-2 cursor-pointer ${
                                industry.title === "Law Firms" 
                                  ? "bg-blue-500 hover:bg-blue-600 text-white" 
                                  : "bg-green-500 hover:bg-green-600 text-white"
                              }`}
                              data-testid={`button-see-solutions-${industry.title.toLowerCase().replace(/\s+/g, '-')}`}
                            >
                              See Solutions
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </span>
                          </Link>
                        </ScaleIn>
                      </div>
                    </SlideInLeft>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
