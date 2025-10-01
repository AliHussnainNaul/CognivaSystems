import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedSection, FadeIn } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { ArrowRight, Clock, TrendingUp, CheckCircle, Building } from "lucide-react";
import type { CaseStudy } from "@shared/schema";
import lawFirmImg from "@assets/stock_images/professional_law_fir_9edef162.jpg";
import realEstateImg from "@assets/stock_images/modern_real_estate_o_9e27fdd5.jpg";
import healthcareImg from "@assets/stock_images/healthcare_medical_c_7b1aa0d0.jpg";
import financialImg from "@assets/stock_images/financial_services_a_9dfc89d2.jpg";
import manufacturingImg from "@assets/stock_images/manufacturing_wareho_234ea0cb.jpg";

const imageMap: Record<string, string> = {
  'professional_law_fir_9edef162.jpg': lawFirmImg,
  'modern_real_estate_o_9e27fdd5.jpg': realEstateImg,
  'healthcare_medical_c_7b1aa0d0.jpg': healthcareImg,
  'financial_services_a_9dfc89d2.jpg': financialImg,
  'manufacturing_wareho_234ea0cb.jpg': manufacturingImg,
};

export default function CaseStudies() {
  const { data: caseStudies = [], isLoading } = useQuery<CaseStudy[]>({
    queryKey: ["/api/case-studies"],
  });

  if (isLoading) {
    return (
      <div className="pt-16">
        <Head 
          title="Case Studies - Cogniva | Real AI Implementation Success Stories"
          description="Explore real-world AI implementation case studies with measurable results. See how businesses across industries achieved ROI with Cogniva's AI solutions."
          keywords="AI Case Studies, AI Implementation, AI ROI, Business AI Success Stories, AI Transformation"
          ogUrl="https://cogniva.com/case-studies"
        />
        
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Case Studies
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Real results from real businesses
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardHeader>
                    <div className="h-48 bg-muted rounded"></div>
                    <div className="h-6 bg-muted rounded mt-4"></div>
                    <div className="h-4 bg-muted rounded mt-2 w-2/3"></div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-4 bg-muted rounded mb-2"></div>
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-16">
      <Head 
        title="Case Studies - Cogniva | Real AI Implementation Success Stories"
        description="Explore real-world AI implementation case studies with measurable results. See how businesses across industries achieved ROI with Cogniva's AI solutions."
        keywords="AI Case Studies, AI Implementation, AI ROI, Business AI Success Stories, AI Transformation"
        ogUrl="https://cogniva.com/case-studies"
      />
      
      {/* Hero Section */}
      <section className="hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Case Studies
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Real results from real businesses. See how companies across industries have transformed their operations with AI automation and achieved measurable ROI.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {caseStudies.length === 0 ? (
            <div className="text-center">
              <p className="text-muted-foreground text-lg">No case studies available yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8" data-testid="case-studies-grid">
              {caseStudies.map((caseStudy: CaseStudy, index: number) => (
                <AnimatedSection key={caseStudy.id} delay={0.1 * index}>
                  <Card className={`h-full card-hover border group overflow-hidden ${
                    caseStudy.industry === "Legal Services" 
                      ? "border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 dark:from-blue-950/10 dark:to-indigo-950/10" 
                      : "border-green-200 dark:border-green-800 bg-gradient-to-br from-green-50/50 to-emerald-50/50 dark:from-green-950/10 dark:to-emerald-950/10"
                  }`}>
                    <CardHeader className="p-0">
                      <div className={`aspect-video relative ${
                        caseStudy.industry === "Legal Services" 
                          ? "bg-gradient-to-br from-blue-400/20 to-indigo-600/20" 
                          : "bg-gradient-to-br from-green-400/20 to-emerald-600/20"
                      }`}>
                        {caseStudy.imageUrl && imageMap[caseStudy.imageUrl] ? (
                          <img 
                            src={imageMap[caseStudy.imageUrl]} 
                            alt={caseStudy.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <div className="text-center">
                              <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <Building className="w-8 h-8 text-primary" />
                              </div>
                              <span className="text-primary font-medium">{caseStudy.industry}</span>
                            </div>
                          </div>
                        )}
                        {caseStudy.featured && (
                          <div className="absolute top-4 right-4">
                            <Badge variant="default" className="bg-primary">
                              Featured
                            </Badge>
                          </div>
                        )}
                      </div>
                      <div className="p-6 pb-0">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="secondary" className="text-xs" data-testid={`case-study-industry-${caseStudy.id}`}>
                            {caseStudy.industry}
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Clock className="w-3 h-3" />
                            <span>{caseStudy.duration}</span>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors" data-testid={`case-study-title-${caseStudy.id}`}>
                          {caseStudy.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-3" data-testid={`case-study-client-${caseStudy.id}`}>
                          Client: {caseStudy.clientName}
                        </p>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 flex flex-col justify-between flex-grow">
                      <div>
                        <p className="text-muted-foreground mb-4 leading-relaxed" data-testid={`case-study-summary-${caseStudy.id}`}>
                          {caseStudy.summary}
                        </p>

                        {/* Key Results Preview */}
                        <div className="mb-4">
                          <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                            <TrendingUp className="w-4 h-4 text-primary" />
                            Key Results
                          </h4>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className="flex items-center gap-1 text-green-600">
                              <CheckCircle className="w-3 h-3" />
                              <span>Improved Efficiency</span>
                            </div>
                            <div className="flex items-center gap-1 text-green-600">
                              <CheckCircle className="w-3 h-3" />
                              <span>Reduced Costs</span>
                            </div>
                            <div className="flex items-center gap-1 text-green-600">
                              <CheckCircle className="w-3 h-3" />
                              <span>Faster Processing</span>
                            </div>
                            <div className="flex items-center gap-1 text-green-600">
                              <CheckCircle className="w-3 h-3" />
                              <span>Higher Accuracy</span>
                            </div>
                          </div>
                        </div>

                        {/* Technologies */}
                        {caseStudy.technologies && caseStudy.technologies.length > 0 && (
                          <div className="mb-4">
                            <h4 className="text-sm font-semibold text-foreground mb-2">Technologies Used</h4>
                            <div className="flex flex-wrap gap-1">
                              {caseStudy.technologies.slice(0, 3).map((tech) => (
                                <Badge key={tech} variant="outline" className="text-xs">
                                  {tech}
                                </Badge>
                              ))}
                              {caseStudy.technologies.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{caseStudy.technologies.length - 3} more
                                </Badge>
                              )}
                            </div>
                          </div>
                        )}
                      </div>

                      <Link href={`/case-studies/${caseStudy.slug}`}>
                        <Button variant="outline" className="w-full group" data-testid={`case-study-view-details-${caseStudy.id}`}>
                          View Full Case Study
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <Card className="p-12 bg-primary/5 border-primary/20 text-center">
              <CardContent className="p-0">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Ready to Create Your Own Success Story?
                </h2>
                <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
                  Join the growing number of businesses transforming their operations with AI. Let's discuss how we can help you achieve similar results.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg" data-testid="button-discuss-project">
                    Discuss Your Project
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}