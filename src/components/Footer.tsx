import { LinkedinIcon, TwitterIcon, InstagramIcon } from './SocialIcons';

export default function Footer() {
  return (
    <footer className="bg-ink text-paper/70 pt-16 pb-8">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-paper/10">
          <div>
            <span className="font-display text-2xl text-paper">
              Do<span className="text-brass">Lo</span>HR
            </span>
            <p className="mt-4 text-sm leading-relaxed max-w-xs">
              Connecting Talent with Opportunity. A full-service recruitment
              partner for employers and professionals.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" aria-label="LinkedIn" className="hover:text-brass transition-colors"><LinkedinIcon size={18} /></a>
              <a href="#" aria-label="Twitter" className="hover:text-brass transition-colors"><TwitterIcon size={18} /></a>
              <a href="#" aria-label="Instagram" className="hover:text-brass transition-colors"><InstagramIcon size={18} /></a>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-paper/40 mb-4">Company</div>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#about" className="hover:text-brass transition-colors">About Us</a></li>
              <li><a href="#leadership" className="hover:text-brass transition-colors">Leadership</a></li>
              <li><a href="#process" className="hover:text-brass transition-colors">Our Process</a></li>
              <li><a href="#testimonials" className="hover:text-brass transition-colors">Testimonials</a></li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-paper/40 mb-4">Services</div>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#services" className="hover:text-brass transition-colors">Permanent Recruitment</a></li>
              <li><a href="#services" className="hover:text-brass transition-colors">Executive Search</a></li>
              <li><a href="#services" className="hover:text-brass transition-colors">Contract Staffing</a></li>
              <li><a href="#services" className="hover:text-brass transition-colors">HR Consulting</a></li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-wider text-paper/40 mb-4">Get Started</div>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#get-in-touch" className="hover:text-brass transition-colors">Hire Talent</a></li>
              <li><a href="#get-in-touch" className="hover:text-brass transition-colors">Find a Role</a></li>
              <li><a href="#contact" className="hover:text-brass transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-paper/40">
          <span>© {new Date().getFullYear()} DoLoHR.com — All rights reserved.</span>
          <span className="stat-mono">Registry Ref. DLH-0001</span>
        </div>
      </div>
    </footer>
  );
}
