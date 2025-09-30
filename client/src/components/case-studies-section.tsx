import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Link } from "wouter";
import { ArrowRight, Building2 } from "lucide-react";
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

export function CaseStudiesSection() {
  const { data: caseStudies = [], isLoading } = useQuery<CaseStudy[]>({
    queryKey: ["/api/case-studies/featured"],
  });

  if (isLoading) {
    return (
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Client Success Stories
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="overflow-hidden animate-pulse">
                <div className="h-48 bg-muted"></div>
                <CardContent className="p-6">
                  <div className="h-6 bg-muted rounded mb-4"></div>
                  <div className="h-4 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!caseStudies.length) {
    return null;
  }

  return (
    <section className="py-20 bg-background" data-testid="section-case-studies">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Client Success Stories
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real businesses achieving extraordinary results with AI transformation
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((caseStudy: CaseStudy, index: number) => {
            const imageUrl = caseStudy.imageUrl ? imageMap[caseStudy.imageUrl] : null;
            
            return (
              <AnimatedSection key={caseStudy.id} delay={0.1 * index}>
                <Card className="overflow-hidden card-hover group h-full flex flex-col" data-testid={`case-study-card-${caseStudy.slug}`}>
                  {imageUrl && (
                    <div className="relative h-56 overflow-hidden">
                      <img 
                        src={imageUrl} 
                        alt={caseStudy.clientName}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="flex items-center gap-2 text-white/90 text-sm mb-2">
                          <Building2 className="w-4 h-4" />
                          <span>{caseStudy.industry}</span>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <CardContent className="p-6 flex-grow flex flex-col">
                    <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                      {caseStudy.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 flex-grow line-clamp-3">
                      {caseStudy.summary}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <span className="text-sm text-muted-foreground">
                        {caseStudy.clientName}
                      </span>
                      <Link href={`/case-studies/${caseStudy.slug}`}>
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="group/btn"
                          data-testid={`button-view-case-study-${caseStudy.slug}`}
                        >
                          View Full Case Study
                          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
