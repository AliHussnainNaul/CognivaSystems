import { Calendar } from "lucide-react"

export default function PricingCards() {
  const LightCheckIcon = ({ className = "" }: { className?: string }) => (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="8" className="fill-neutral-900 dark:fill-neutral-100" />
      <path
        d="M5.5 8.5L7 10L11 6"
        stroke="white"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )

  const freeCallFeatures = [
    "30-minute discovery call",
    "Law firm needs assessment",
    "AI opportunity overview",
    "No commitment required"
  ]

  return (
    <div className="w-full">
      <div className="w-full max-w-[500px] mx-auto">
        {/* Free Call Card - Light */}
        <div
          className={[
            "rounded-3xl p-2",
            "bg-white/65 backdrop-blur-md",
            "border border-neutral-200/70",
            "shadow-[0_12px_40px_-15px_rgba(0,0,0,0.15)]",
            "ring-1 ring-inset ring-white/40",
          ].join(" ")}
        >
          <div
            className={[
              "rounded-2xl p-8 mb-2",
              "bg-white/80 backdrop-blur-sm",
              "border border-neutral-200/80",
              "ring-1 ring-inset ring-neutral-900/5",
            ].join(" ")}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-neutral-900" data-testid="text-free-plan-title">Free Discovery</h2>
                <p className="text-neutral-600 text-base leading-relaxed mt-1" data-testid="text-free-plan-description">
                  Start your AI journey with a no-risk conversation.
                </p>
              </div>
              <span className="inline-flex items-center rounded-full border border-neutral-200 bg-white/70 px-3 py-1 text-xs font-medium text-neutral-700 backdrop-blur">
                Risk-Free
              </span>
            </div>

            <div className="flex items-baseline mb-8">
              <span className="text-5xl font-bold tracking-tighter text-neutral-900" data-testid="text-price-free">$0</span>
              <span className="text-neutral-400 text-lg ml-1">/30 min</span>
            </div>

            <a
              href="https://calendly.com/alihussnain16132/30min"
              target="_blank"
              rel="noopener noreferrer"
              className={[
                "w-full rounded-xl font-semibold text-base py-4",
                "bg-neutral-900 text-white",
                "hover:opacity-95 transition-opacity duration-200",
                "flex items-center justify-center gap-2.5",
                "shadow-[0_4px_18px_-6px_rgba(0,0,0,0.4)]",
                "ring-1 ring-inset ring-neutral-900/10",
              ].join(" ")}
              data-testid="link-book-free-call"
            >
              Book Free Call
              <Calendar className="w-5 h-5 text-neutral-300" />
            </a>
          </div>

          <div
            className={[
              "px-6 pb-6 pt-4",
              "bg-white/50 backdrop-blur-sm rounded-2xl",
              "border border-neutral-200/70",
              "ring-1 ring-inset ring-white/30",
            ].join(" ")}
          >
            <div className="space-y-3">
              {freeCallFeatures.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <LightCheckIcon className="w-4 h-4 flex-shrink-0 mt-0.5" />
                  <span className="text-neutral-800 text-sm font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
