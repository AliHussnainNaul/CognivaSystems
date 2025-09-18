import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="text-2xl font-bold text-primary mb-4">Cogniva</div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              AI consulting company specializing in automation, infrastructure, and industry-specific solutions 
              that help businesses cut costs, boost efficiency, and scale intelligently.
            </p>
            <div className="text-sm text-gray-400">
              © 2024 Cogniva. All rights reserved.
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Solutions</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/solutions">
                  <span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-ai-infrastructure">
                    AI Infrastructure
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/solutions">
                  <span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-workflow-automation">
                    Workflow Automation
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/solutions">
                  <span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-custom-ai-agents">
                    Custom AI Agents
                  </span>
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Industries */}
          <div>
            <h4 className="font-semibold mb-4">Industries</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/industries">
                  <span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-law-firms">
                    Law Firms
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/industries">
                  <span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-real-estate">
                    Real Estate
                  </span>
                </Link>
              </li>
              <li>
                <Link href="/industries">
                  <span className="hover:text-primary transition-colors cursor-pointer" data-testid="footer-retail-services">
                    Retail & Services
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
