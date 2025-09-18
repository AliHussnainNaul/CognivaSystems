import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Mail, MapPin, Clock, Calendar, Send } from "lucide-react";
import type { ContactFormData } from "@shared/schema";

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    company: "",
    message: ""
  });

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const submitInquiry = useMutation({
    mutationFn: async (data: ContactFormData) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });
      setFormData({ name: "", email: "", company: "", message: "" });
    },
    onError: (error) => {
      toast({
        title: "Error sending message",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill in required fields",
        description: "Name, email, and message are required.",
        variant: "destructive",
      });
      return;
    }
    submitInquiry.mutate(formData);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "hello@cogniva.com"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Florida, USA"
    },
    {
      icon: Clock,
      title: "Response Time",
      value: "Within 24 hours"
    }
  ];

  return (
    <div className="pt-16">
      <Head 
        title="Contact Cogniva - Get Your Free AI Consultation | AI Consulting"
        description="Ready to transform your business with AI? Contact Cogniva for a free consultation. Get expert AI automation and infrastructure solutions tailored to your business needs."
        keywords="Contact AI Consultant, Free AI Consultation, AI Business Solutions, Book AI Discovery Call"
        ogTitle="Contact Cogniva - Free AI Consultation"
        ogUrl="https://cogniva.com/contact"
      />
      <section className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Get Started Today
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Ready to transform your business with AI? Let's discuss your specific needs and create a custom solution.
              </p>
            </div>
          </AnimatedSection>
          
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <AnimatedSection>
              <Card className="p-8 border border-border">
                <CardContent className="p-0">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Send Us an Inquiry</h2>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-foreground font-medium">Name *</Label>
                      <Input 
                        id="name" 
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your full name"
                        className="mt-2"
                        data-testid="input-name"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email" className="text-foreground font-medium">Email *</Label>
                      <Input 
                        id="email" 
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="your.email@company.com"
                        className="mt-2"
                        data-testid="input-email"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="company" className="text-foreground font-medium">Company</Label>
                      <Input 
                        id="company" 
                        type="text"
                        value={formData.company || ""}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Your company name"
                        className="mt-2"
                        data-testid="input-company"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="message" className="text-foreground font-medium">Message *</Label>
                      <Textarea 
                        id="message"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Tell us about your business and how we can help..."
                        className="mt-2 min-h-[120px] resize-none"
                        data-testid="textarea-message"
                        required
                      />
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                      disabled={submitInquiry.isPending}
                      data-testid="button-send-inquiry"
                    >
                      {submitInquiry.isPending ? "Sending..." : "Send Inquiry"}
                      <Send className="w-4 h-4 ml-2" />
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </AnimatedSection>
            
            {/* Calendly Embed */}
            <AnimatedSection delay={0.2}>
              <Card className="p-8 border border-border">
                <CardContent className="p-0">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Schedule a Call</h2>
                  <p className="text-muted-foreground mb-6">
                    Prefer to talk directly? Schedule a free 30-minute consultation to discuss your AI automation needs.
                  </p>
                  
                  {/* Calendly Embed Placeholder */}
                  <div className="bg-muted rounded-lg p-8 text-center min-h-[400px] flex items-center justify-center">
                    <div>
                      <Calendar className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-foreground mb-2">Calendly Integration</h3>
                      <p className="text-muted-foreground mb-4">
                        Interactive calendar booking system will be embedded here
                      </p>
                      <div className="text-sm text-muted-foreground">
                        Calendly embed placeholder - integrate with your scheduling system
                      </div>
                    </div>
                  </div>
                  
                  <Card className="mt-6 p-4 bg-primary/5">
                    <CardContent className="p-0">
                      <h3 className="font-semibold text-foreground mb-2">What to Expect:</h3>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Free 30-minute consultation</li>
                        <li>• Discussion of your specific needs</li>
                        <li>• Custom AI solution recommendations</li>
                        <li>• Implementation timeline and pricing</li>
                      </ul>
                    </CardContent>
                  </Card>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
          
          {/* Contact Information */}
          <AnimatedSection>
            <div className="mt-16 text-center">
              <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {contactInfo.map((info, index) => (
                  <div key={info.title} className="text-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                      <info.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-foreground mb-2">{info.title}</h3>
                    <p className="text-muted-foreground">{info.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
