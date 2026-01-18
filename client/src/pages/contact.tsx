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
import { Mail, Phone, Send } from "lucide-react";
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
      value: "ali@cognivasystems.com"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+1 954-386-0090"
    }
  ];

  return (
    <div className="pt-16">
      <Head 
        title="Contact Cogniva - Free Legal AI Consultation | AI for Law Firms"
        description="Ready to transform your law firm with AI? Contact Cogniva for a free consultation. Get expert legal AI automation solutions tailored to your practice."
        keywords="Contact Legal AI Consultant, Free Law Firm AI Consultation, Legal Technology Solutions, Book Legal AI Discovery Call"
        ogTitle="Contact Cogniva - Free Legal AI Consultation"
        ogUrl="https://cognivasystems.com/contact"
      />
      <section className="gradient-bg py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-16">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Get Started Today
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Ready to transform your law firm with AI? Let's discuss your specific needs and create a custom solution for your practice.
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
                        placeholder="Tell us about your law firm and how we can help..."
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
