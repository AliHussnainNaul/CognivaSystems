import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedSection, FadeIn } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { ArrowLeft, Clock, Building, Target, Lightbulb, TrendingUp, Quote } from "lucide-react";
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

export default function CaseStudyDetail() {
  const [match, params] = useRoute("/case-studies/:slug");
  const slug = params?.slug;

  const { data: caseStudy, isLoading, error } = useQuery<CaseStudy>({
    queryKey: ["/api/case-studies", slug],
    queryFn: () => fetch(`/api/case-studies/${slug}`).then(res => {
      if (!res.ok) throw new Error('Case study not found');
      return res.json();
    }),
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="pt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded mb-4 w-2/3"></div>
            <div className="h-4 bg-muted rounded mb-2"></div>
            <div className="h-4 bg-muted rounded mb-8 w-1/2"></div>
            <div className="h-64 bg-muted rounded mb-8"></div>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-4 bg-muted rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !caseStudy) {
    return (
      <div className="pt-16">
        <Head 
          title="Case Study Not Found - Cogniva"
          description="The requested case study could not be found."
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Case Study Not Found</h1>
          <p className="text-muted-foreground mb-8">The case study you're looking for doesn't exist or has been removed.</p>
          <Link href="/case-studies">
            <Button data-testid="button-back-to-case-studies">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Case Studies
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      <Head 
        title={caseStudy.seoTitle || `${caseStudy.title} - Cogniva Case Study`}
        description={caseStudy.seoDescription || caseStudy.summary}
        keywords={caseStudy.technologies?.join(', ') || ''}
        ogUrl={`https://cogniva.com/case-studies/${caseStudy.slug}`}
      />

      {/* Case Study Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <FadeIn>
          <div className="mb-8">
            <Link href="/case-studies">
              <span 
                className="inline-flex items-center text-primary hover:text-primary/80 mb-6 cursor-pointer"
                data-testid="link-back-to-case-studies"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Case Studies
              </span>
            </Link>

            <div className="flex items-center gap-2 mb-4">
              <Badge variant="secondary" data-testid="case-study-industry">
                {caseStudy.industry}
              </Badge>
              {caseStudy.featured && (
                <Badge variant="default" className="bg-primary">
                  Featured
                </Badge>
              )}
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{caseStudy.duration}</span>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight" data-testid="case-study-title">
              {caseStudy.title}
            </h1>

            <div className="flex items-center gap-2 text-lg text-muted-foreground mb-6">
              <Building className="w-5 h-5" />
              <span data-testid="case-study-client">{caseStudy.clientName}</span>
            </div>

            <p className="text-xl text-muted-foreground leading-relaxed mb-8" data-testid="case-study-summary">
              {caseStudy.summary}
            </p>

            {caseStudy.technologies && caseStudy.technologies.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-semibold text-foreground mb-3">Technologies Used</h3>
                <div className="flex flex-wrap gap-2">
                  {caseStudy.technologies.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </div>
        </FadeIn>

        {/* Case Study Image */}
        {caseStudy.imageUrl && imageMap[caseStudy.imageUrl] && (
          <AnimatedSection delay={0.2}>
            <div className="mb-12">
              <img 
                src={imageMap[caseStudy.imageUrl]} 
                alt={caseStudy.title}
                className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </AnimatedSection>
        )}

        {/* Case Study Content Sections */}
        <div className="grid gap-8">
          {/* Challenge Section */}
          <AnimatedSection delay={0.3}>
            <Card className="p-8 border-l-4 border-l-red-500">
              <CardContent className="p-0">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center">
                    <Target className="w-5 h-5 text-red-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">The Challenge</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed" data-testid="case-study-challenge">
                  {caseStudy.challenge}
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Solution Section */}
          <AnimatedSection delay={0.4}>
            <Card className="p-8 border-l-4 border-l-blue-500">
              <CardContent className="p-0">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-blue-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Our Solution</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed" data-testid="case-study-solution">
                  {caseStudy.solution}
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Results Section */}
          <AnimatedSection delay={0.5}>
            <Card className="p-8 border-l-4 border-l-green-500">
              <CardContent className="p-0">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground">Results & Impact</h2>
                </div>
                <p className="text-muted-foreground leading-relaxed" data-testid="case-study-results">
                  {caseStudy.results}
                </p>
              </CardContent>
            </Card>
          </AnimatedSection>

          {/* Testimonial Section */}
          {caseStudy.testimonial && (
            <AnimatedSection delay={0.6}>
              <Card className="p-8 bg-primary/5 border-primary/20">
                <CardContent className="p-0">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Quote className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-2xl font-bold text-foreground">Client Testimonial</h2>
                  </div>
                  <blockquote className="text-lg text-muted-foreground leading-relaxed italic" data-testid="case-study-testimonial">
                    "{caseStudy.testimonial}"
                  </blockquote>
                  <p className="text-sm text-muted-foreground mt-4">
                    — {caseStudy.clientName}
                  </p>
                </CardContent>
              </Card>
            </AnimatedSection>
          )}
        </div>

        {/* Call to Action */}
        <AnimatedSection delay={0.7}>
          <Card className="mt-12 p-8 bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
            <CardContent className="p-0 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Want Similar Results for Your Business?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Every business is unique, but the potential for AI transformation is universal. Let's discuss how we can create a custom solution for your specific challenges.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" data-testid="button-start-project">
                    Start Your AI Project
                  </Button>
                </Link>
                <Link href="/case-studies">
                  <Button variant="outline" size="lg" data-testid="button-view-more-cases">
                    View More Case Studies
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </AnimatedSection>
      </article>
    </div>
  );
}