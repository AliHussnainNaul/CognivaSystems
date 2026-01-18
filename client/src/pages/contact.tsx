import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Head } from "@/components/Head";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Mail, Phone, Send, CheckCircle } from "lucide-react";
import type { ContactFormData } from "@shared/schema";

interface FormData {
  name: string;
  email: string;
  firmName: string;
  countryCity: string;
  role: string;
  firmSize: string;
  practiceArea: string;
  helpNeeded: string;
  urgency: string;
  currentTools: string[];
  workflowDescription: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    firmName: "",
    countryCity: "",
    role: "",
    firmSize: "",
    practiceArea: "",
    helpNeeded: "",
    urgency: "",
    currentTools: [],
    workflowDescription: ""
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const submitInquiry = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest("POST", "/api/contact", data);
      return response.json();
    },
    onSuccess: () => {
      setIsSubmitted(true);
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
    if (!formData.name || !formData.email || !formData.firmName || !formData.countryCity || 
        !formData.role || !formData.firmSize || !formData.practiceArea || !formData.helpNeeded || 
        !formData.urgency || !formData.workflowDescription) {
      toast({
        title: "Please fill in all required fields",
        description: "All fields except Current Tools are required.",
        variant: "destructive",
      });
      return;
    }
    submitInquiry.mutate(formData as ContactFormData);
  };

  const handleToolChange = (tool: string, checked: boolean) => {
    if (checked) {
      setFormData({ ...formData, currentTools: [...formData.currentTools, tool] });
    } else {
      setFormData({ ...formData, currentTools: formData.currentTools.filter(t => t !== tool) });
    }
  };

  const tools = [
    { id: "clio", label: "Clio" },
    { id: "leap", label: "LEAP" },
    { id: "practicepanther", label: "PracticePanther" },
    { id: "microsoft365", label: "Microsoft 365" },
    { id: "googleworkspace", label: "Google Workspace" },
    { id: "other", label: "Other" }
  ];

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

  if (isSubmitted) {
    return (
      <div className="pt-16">
        <Head 
          title="Thank You | Cogniva Systems"
          description="Thank you for your inquiry. We'll respond within 24 hours."
          keywords="Legal AI Consultation"
          ogUrl="https://cognivasystems.com/contact"
        />
        <section className="gradient-bg py-20 min-h-[80vh] flex items-center">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedSection>
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle className="w-10 h-10 text-primary" />
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Thank You for Your Inquiry
              </h1>
              <Card className="p-8 bg-card/50 border border-border mb-8">
                <CardContent className="p-0 space-y-4">
                  <h2 className="text-xl font-semibold text-foreground">What Happens Next?</h2>
                  <div className="text-left space-y-3 text-muted-foreground">
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">1</span>
                      <p>We reply within <strong className="text-foreground">24 hours</strong> (usually faster).</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">2</span>
                      <p>If it's a fit, we'll propose <strong className="text-foreground">2–3 time slots</strong> for a call.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold flex-shrink-0">3</span>
                      <p>We'll come prepared with <strong className="text-foreground">tailored recommendations</strong> based on your submission.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <p className="text-muted-foreground">
                Check your inbox for a confirmation email.
              </p>
            </AnimatedSection>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="pt-16">
      <Head 
        title="Request a Legal AI Assessment | Cogniva Systems"
        description="Tell us about your law firm and AI needs. We'll respond within 24 hours with tailored recommendations."
        keywords="Legal AI Assessment, Law Firm AI Consultation, Legal Technology Solutions"
        ogTitle="Request a Legal AI Assessment | Cogniva Systems"
        ogUrl="https://cognivasystems.com/contact"
      />
      <section className="gradient-bg py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Request a Legal AI Assessment
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Tell us about your firm and we'll respond within 24 hours with tailored recommendations.
              </p>
            </div>
          </AnimatedSection>
          
          <AnimatedSection delay={0.1}>
            <Card className="p-8 border border-border">
              <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Basic Information */}
                  <div>
                    <h2 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border">Your Information</h2>
                    <div className="grid md:grid-cols-2 gap-6">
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
                          placeholder="your.email@firm.com"
                          className="mt-2"
                          data-testid="input-email"
                          required
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="firmName" className="text-foreground font-medium">Firm Name *</Label>
                        <Input 
                          id="firmName" 
                          type="text"
                          value={formData.firmName}
                          onChange={(e) => setFormData({ ...formData, firmName: e.target.value })}
                          placeholder="Your law firm name"
                          className="mt-2"
                          data-testid="input-firm-name"
                          required
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="countryCity" className="text-foreground font-medium">Country / City *</Label>
                        <Input 
                          id="countryCity" 
                          type="text"
                          value={formData.countryCity}
                          onChange={(e) => setFormData({ ...formData, countryCity: e.target.value })}
                          placeholder="e.g., Miami, FL, USA"
                          className="mt-2"
                          data-testid="input-country-city"
                          required
                        />
                      </div>
                      
                      <div className="md:col-span-2">
                        <Label htmlFor="role" className="text-foreground font-medium">Your Role *</Label>
                        <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                          <SelectTrigger className="mt-2" data-testid="select-role">
                            <SelectValue placeholder="Select your role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="owner">Owner / Founding Partner</SelectItem>
                            <SelectItem value="partner">Partner</SelectItem>
                            <SelectItem value="associate">Associate</SelectItem>
                            <SelectItem value="operations">Operations / Office Manager</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Qualification Fields */}
                  <div>
                    <h2 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border">About Your Firm</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="firmSize" className="text-foreground font-medium">Firm Size *</Label>
                        <Select value={formData.firmSize} onValueChange={(value) => setFormData({ ...formData, firmSize: value })}>
                          <SelectTrigger className="mt-2" data-testid="select-firm-size">
                            <SelectValue placeholder="Select firm size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1-2">1–2 attorneys</SelectItem>
                            <SelectItem value="3-10">3–10 attorneys</SelectItem>
                            <SelectItem value="11-30">11–30 attorneys</SelectItem>
                            <SelectItem value="30+">30+ attorneys</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="practiceArea" className="text-foreground font-medium">Primary Practice Area *</Label>
                        <Select value={formData.practiceArea} onValueChange={(value) => setFormData({ ...formData, practiceArea: value })}>
                          <SelectTrigger className="mt-2" data-testid="select-practice-area">
                            <SelectValue placeholder="Select practice area" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="family">Family Law</SelectItem>
                            <SelectItem value="corporate">Corporate / Business</SelectItem>
                            <SelectItem value="immigration">Immigration</SelectItem>
                            <SelectItem value="litigation">Litigation / Trial</SelectItem>
                            <SelectItem value="real-estate">Real Estate</SelectItem>
                            <SelectItem value="criminal">Criminal Defense</SelectItem>
                            <SelectItem value="personal-injury">Personal Injury</SelectItem>
                            <SelectItem value="estate-planning">Estate Planning / Probate</SelectItem>
                            <SelectItem value="ip">Intellectual Property</SelectItem>
                            <SelectItem value="employment">Employment / Labor</SelectItem>
                            <SelectItem value="general">General Practice</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="helpNeeded" className="text-foreground font-medium">What Do You Need Help With? *</Label>
                        <Select value={formData.helpNeeded} onValueChange={(value) => setFormData({ ...formData, helpNeeded: value })}>
                          <SelectTrigger className="mt-2" data-testid="select-help-needed">
                            <SelectValue placeholder="Select what you need" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="training">AI Training for Lawyers</SelectItem>
                            <SelectItem value="automation">Automations / Systems</SelectItem>
                            <SelectItem value="both">Both Training & Automation</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div>
                        <Label htmlFor="urgency" className="text-foreground font-medium">Timeline *</Label>
                        <Select value={formData.urgency} onValueChange={(value) => setFormData({ ...formData, urgency: value })}>
                          <SelectTrigger className="mt-2" data-testid="select-urgency">
                            <SelectValue placeholder="When do you want to start?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="this-month">This Month</SelectItem>
                            <SelectItem value="next-month">Next Month</SelectItem>
                            <SelectItem value="later">Later / Exploring Options</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Current Tools */}
                  <div>
                    <h2 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border">Current Tools</h2>
                    <Label className="text-foreground font-medium mb-4 block">Which tools does your firm use? (Select all that apply)</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {tools.map((tool) => (
                        <div key={tool.id} className="flex items-center space-x-3">
                          <Checkbox 
                            id={tool.id}
                            checked={formData.currentTools.includes(tool.id)}
                            onCheckedChange={(checked) => handleToolChange(tool.id, checked as boolean)}
                            data-testid={`checkbox-${tool.id}`}
                          />
                          <Label htmlFor={tool.id} className="text-sm text-muted-foreground cursor-pointer">
                            {tool.label}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Workflow Description */}
                  <div>
                    <h2 className="text-lg font-semibold text-foreground mb-4 pb-2 border-b border-border">Tell Us More</h2>
                    <div>
                      <Label htmlFor="workflowDescription" className="text-foreground font-medium">
                        Describe the workflow you want to improve (2–3 sentences) *
                      </Label>
                      <Textarea 
                        id="workflowDescription"
                        value={formData.workflowDescription}
                        onChange={(e) => setFormData({ ...formData, workflowDescription: e.target.value })}
                        placeholder="e.g., We spend too much time drafting client intake forms and following up on missing documents. I want to automate the intake process and reduce back-and-forth emails."
                        className="mt-2 min-h-[120px] resize-none"
                        data-testid="textarea-workflow"
                        required
                      />
                    </div>
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg"
                    disabled={submitInquiry.isPending}
                    data-testid="button-submit"
                  >
                    {submitInquiry.isPending ? "Submitting..." : "Request a Legal AI Assessment"}
                    <Send className="w-5 h-5 ml-2" />
                  </Button>
                </form>
              </CardContent>
            </Card>
          </AnimatedSection>
          
          {/* Contact Information */}
          <AnimatedSection delay={0.2}>
            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-6">Prefer to reach out directly?</p>
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
                {contactInfo.map((info) => (
                  <div key={info.title} className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <info.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-muted-foreground">{info.title}</p>
                      <p className="font-medium text-foreground">{info.value}</p>
                    </div>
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
