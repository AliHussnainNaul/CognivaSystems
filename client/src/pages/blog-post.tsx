import { useQuery } from "@tanstack/react-query";
import { useRoute, Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimatedSection, FadeIn } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { Clock, Calendar, ArrowLeft, Share2, BookOpen } from "lucide-react";
import type { BlogPost } from "@shared/schema";

export default function BlogPostPage() {
  const [match, params] = useRoute("/blog/:slug");
  const slug = params?.slug;

  const { data: post, isLoading, error } = useQuery<BlogPost>({
    queryKey: ["/api/blog", slug],
    queryFn: () => fetch(`/api/blog/${slug}`).then(res => {
      if (!res.ok) throw new Error('Post not found');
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

  if (error || !post) {
    return (
      <div className="pt-16">
        <Head 
          title="Blog Post Not Found - Cogniva"
          description="The requested blog post could not be found."
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Post Not Found</h1>
          <p className="text-muted-foreground mb-8">The blog post you're looking for doesn't exist or has been removed.</p>
          <Link href="/blog">
            <Button data-testid="button-back-to-blog">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const formattedContent = post.content.split('\n').map((paragraph, index) => {
    if (paragraph.startsWith('## ')) {
      return (
        <h2 key={index} className="text-2xl font-bold text-foreground mt-8 mb-4">
          {paragraph.replace('## ', '')}
        </h2>
      );
    }
    if (paragraph.startsWith('# ')) {
      return (
        <h1 key={index} className="text-3xl font-bold text-foreground mt-8 mb-4">
          {paragraph.replace('# ', '')}
        </h1>
      );
    }
    if (paragraph.startsWith('- ')) {
      return (
        <li key={index} className="text-muted-foreground leading-relaxed ml-4 mb-2">
          {paragraph.replace('- ', '')}
        </li>
      );
    }
    if (paragraph.trim() === '') {
      return <br key={index} />;
    }
    return (
      <p key={index} className="text-muted-foreground leading-relaxed mb-4">
        {paragraph}
      </p>
    );
  });

  return (
    <div className="pt-16">
      <Head 
        title={post.seoTitle || `${post.title} - Cogniva Blog`}
        description={post.seoDescription || post.excerpt}
        keywords={post.tags?.join(', ') || ''}
        ogUrl={`https://cogniva.com/blog/${post.slug}`}
      />

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <FadeIn>
          <div className="mb-8">
            <Link href="/blog">
              <span 
                className="inline-flex items-center text-primary hover:text-primary/80 mb-6 cursor-pointer"
                data-testid="link-back-to-blog"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </span>
            </Link>

            <div className="flex items-center gap-2 mb-4">
              <Badge variant="secondary" data-testid="blog-post-category">
                {post.category}
              </Badge>
              {post.featured && (
                <Badge variant="default" className="bg-primary">
                  Featured
                </Badge>
              )}
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight" data-testid="blog-post-title">
              {post.title}
            </h1>

            <div className="flex items-center gap-6 text-muted-foreground mb-6">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                <span>{post.authorName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(post.createdAt).toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTimeMinutes} min read</span>
              </div>
            </div>

            <p className="text-xl text-muted-foreground leading-relaxed mb-8" data-testid="blog-post-excerpt">
              {post.excerpt}
            </p>

            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </FadeIn>

        {/* Article Image */}
        {post.imageUrl && (
          <AnimatedSection delay={0.2}>
            <div className="mb-12">
              <img 
                src={post.imageUrl} 
                alt={post.title}
                className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </AnimatedSection>
        )}

        {/* Article Content */}
        <AnimatedSection delay={0.3}>
          <div className="prose prose-lg max-w-none" data-testid="blog-post-content">
            {formattedContent}
          </div>
        </AnimatedSection>

        {/* Share Section */}
        <AnimatedSection delay={0.4}>
          <div className="mt-12 pt-8 border-t border-border">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Found this article helpful?</h3>
                <p className="text-muted-foreground">Share it with your network</p>
              </div>
              <Button variant="outline" data-testid="button-share-article">
                <Share2 className="w-4 h-4 mr-2" />
                Share Article
              </Button>
            </div>
          </div>
        </AnimatedSection>

        {/* Call to Action */}
        <AnimatedSection delay={0.5}>
          <Card className="mt-12 p-8 bg-primary/5 border-primary/20">
            <CardContent className="p-0 text-center">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Ready to Implement AI in Your Business?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Get personalized insights and strategies for your specific industry and use case.
              </p>
              <Link href="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" data-testid="button-book-consultation">
                  Book a Free AI Discovery Call
                </Button>
              </Link>
            </CardContent>
          </Card>
        </AnimatedSection>
      </article>
    </div>
  );
}