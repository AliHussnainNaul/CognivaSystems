import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { Clock, ArrowRight, Calendar } from "lucide-react";
import type { BlogPost } from "@shared/schema";

export default function Blog() {
  const { data: blogPosts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
  });

  if (isLoading) {
    return (
      <div className="pt-16">
        <Head 
          title="Insights & Blog - Cogniva | AI Industry Trends & Best Practices"
          description="Stay ahead with the latest AI trends, industry insights, and best practices from Cogniva's team of AI experts. Learn how to implement AI solutions successfully."
          keywords="AI Blog, AI Insights, AI Trends, Machine Learning, Business AI, AI Best Practices"
          ogUrl="https://cogniva.com/blog"
        />
        
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                AI Insights & Blog
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Stay ahead with the latest AI trends and implementation strategies
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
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
        title="Insights & Blog - Cogniva | AI Industry Trends & Best Practices"
        description="Stay ahead with the latest AI trends, industry insights, and best practices from Cogniva's team of AI experts. Learn how to implement AI solutions successfully."
        keywords="AI Blog, AI Insights, AI Trends, Machine Learning, Business AI, AI Best Practices"
        ogUrl="https://cogniva.com/blog"
      />
      
      {/* Hero Section */}
      <section className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                AI Insights & Blog
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Stay ahead with the latest AI trends, industry insights, and implementation strategies from our team of experts
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {blogPosts.length === 0 ? (
            <div className="text-center">
              <p className="text-muted-foreground text-lg">No blog posts available yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-testid="blog-posts-grid">
              {blogPosts.map((post: BlogPost, index: number) => (
                <AnimatedSection key={post.id} delay={0.1 * index}>
                  <Card className="h-full card-hover border border-border group">
                    <CardHeader className="p-0">
                      <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary/5 rounded-t-lg flex items-center justify-center">
                        {post.imageUrl ? (
                          <img 
                            src={post.imageUrl} 
                            alt={post.title}
                            className="w-full h-full object-cover rounded-t-lg"
                          />
                        ) : (
                          <div className="text-center p-8">
                            <div className="w-16 h-16 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-4">
                              <ArrowRight className="w-8 h-8 text-primary" />
                            </div>
                            <span className="text-primary font-medium">Featured Article</span>
                          </div>
                        )}
                      </div>
                      <div className="p-6 pb-0">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge variant="secondary" className="text-xs" data-testid={`blog-category-${post.id}`}>
                            {post.category}
                          </Badge>
                          {post.featured && (
                            <Badge variant="default" className="text-xs bg-primary">
                              Featured
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors" data-testid={`blog-title-${post.id}`}>
                          {post.title}
                        </h3>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 flex flex-col justify-between flex-grow">
                      <div>
                        <p className="text-muted-foreground mb-4 leading-relaxed" data-testid={`blog-excerpt-${post.id}`}>
                          {post.excerpt}
                        </p>
                        
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{post.readTimeMinutes} min read</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                          </div>
                        </div>

                        {post.tags && post.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.slice(0, 3).map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>

                      <Link href={`/blog/${post.slug}`}>
                        <span 
                          className="inline-flex items-center text-primary hover:text-primary/80 font-medium cursor-pointer group"
                          data-testid={`blog-read-more-${post.id}`}
                        >
                          Read Full Article
                          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </Link>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}