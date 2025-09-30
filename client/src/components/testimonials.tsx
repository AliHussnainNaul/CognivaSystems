import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee"

const testimonials = [
  {
    author: {
      name: "Sarah Johnson",
      handle: "@sarahjtech",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
    },
    text: "Cogniva's AI audit revealed bottlenecks we didn't even know existed. Within 3 months, we reduced admin time by 40% and our team is finally focused on what matters.",
  },
  {
    author: {
      name: "Michael Chen",
      handle: "@mchen_ops",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    text: "The AI solution blueprint they provided was incredibly detailed. Implementation was smooth, and we're now processing documents 3x faster than before. Truly transformative.",
  },
  {
    author: {
      name: "Emily Rodriguez",
      handle: "@emily_ai",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    text: "Working with Cogniva Systems felt like having an AI expert on our team. They explained everything in business terms and delivered results faster than we imagined possible.",
  },
  {
    author: {
      name: "David Park",
      handle: "@davidpark_ceo",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    },
    text: "The predictive analytics system has revolutionized our decision-making. We're now spotting trends weeks ahead of our competition. Best investment we've made this year.",
  },
  {
    author: {
      name: "Lisa Thompson",
      handle: "@lisathompson",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
    },
    text: "Their internal knowledge assistant has saved our team hundreds of hours. Instead of searching for information, our AI assistant delivers instant, accurate answers.",
  },
  {
    author: {
      name: "James Wilson",
      handle: "@jwilson_tech",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    text: "The AI-powered client portal has transformed our customer experience. Clients get instant answers 24/7, and our satisfaction scores have never been higher.",
  },
  {
    author: {
      name: "Maria Garcia",
      handle: "@mariagarcia",
      avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
    },
    text: "Cogniva's team didn't just implement AI—they redesigned our entire intake process. We went from manual chaos to automated elegance in just 8 weeks.",
  },
  {
    author: {
      name: "Robert Chang",
      handle: "@robchang_ops",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
    },
    text: "The change management support was exceptional. Their team trained our staff thoroughly, and adoption rates exceeded 95% within the first month. Highly recommend.",
  },
  {
    author: {
      name: "Jennifer Lee",
      handle: "@jenniferlee",
      avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=150&h=150&fit=crop&crop=face"
    },
    text: "From strategy to implementation, Cogniva delivered on every promise. Our workflow automation has reduced errors by 80% and freed up our team to focus on growth.",
  },
  {
    author: {
      name: "Thomas Anderson",
      handle: "@tanderson_cto",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face"
    },
    text: "The document processing AI they built for us is incredible. What used to take days now happens in minutes. Our entire operations team is thanking us.",
  }
]

export default function TestimonialsSectionWrapper() {
  return (
    <TestimonialsSection
      title="What Our Clients Say"
      description="Join hundreds of businesses that have already transformed their operations for the AI era"
      testimonials={testimonials}
    />
  )
}
