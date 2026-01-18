import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee"

const testimonials = [
  {
    author: {
      name: "Sarah Mitchell, Esq.",
      handle: "Managing Partner",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    text: "Cogniva's AI audit revealed bottlenecks in our intake process we didn't know existed. Within 3 months, we reduced admin time by 40% and our attorneys are finally focused on billable work.",
  },
  {
    author: {
      name: "Michael Chen, J.D.",
      handle: "Senior Partner",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    text: "The AI solution blueprint they provided was incredibly detailed. Contract review that used to take days now happens in hours. Truly transformative for our corporate practice.",
  },
  {
    author: {
      name: "Emily Rodriguez, Esq.",
      handle: "Litigation Partner",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    text: "Working with Cogniva felt like having a legal tech expert on our team. They explained everything clearly and delivered results faster than we imagined possible.",
  },
  {
    author: {
      name: "David Park, J.D.",
      handle: "Founding Partner",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    },
    text: "The case analytics system has revolutionized how we prepare for litigation. We're now identifying winning strategies faster than ever. Best investment our firm has made.",
  },
  {
    author: {
      name: "Lisa Thompson, Esq.",
      handle: "Family Law Attorney",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    text: "Their legal research assistant has saved our team hundreds of hours. Instead of manual case law research, our AI delivers instant, accurate citations and precedents.",
  },
  {
    author: {
      name: "James Wilson, J.D.",
      handle: "Immigration Attorney",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    text: "The AI-powered client portal has transformed our client experience. Clients get instant case status updates 24/7, and our satisfaction scores have never been higher.",
  },
  {
    author: {
      name: "Maria Garcia, Esq.",
      handle: "Personal Injury Attorney",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
    },
    text: "Cogniva's team didn't just implement AI—they redesigned our entire client intake process. We went from manual chaos to automated elegance in just 8 weeks.",
  },
  {
    author: {
      name: "Robert Chang, J.D.",
      handle: "Corporate Counsel",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
    },
    text: "The training support was exceptional. Their team trained our attorneys and paralegals thoroughly, and adoption rates exceeded 95% within the first month.",
  },
  {
    author: {
      name: "Jennifer Lee, Esq.",
      handle: "Real Estate Attorney",
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face"
    },
    text: "From strategy to implementation, Cogniva delivered on every promise. Our document automation has reduced errors by 80% and freed up our team for client work.",
  },
  {
    author: {
      name: "Thomas Anderson, J.D.",
      handle: "Criminal Defense Attorney",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face"
    },
    text: "The document processing AI they built for us is incredible. Discovery review that used to take weeks now happens in days. Our entire team is more productive.",
  }
]

export default function TestimonialsSectionWrapper() {
  return (
    <TestimonialsSection
      title="What Law Firms Say"
      description="Join forward-thinking attorneys and law firms that have already transformed their practice for the AI era"
      testimonials={testimonials}
    />
  )
}
