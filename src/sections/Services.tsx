import { motion } from 'framer-motion';
import {
  Briefcase,
  FileSignature,
  Search,
  Wallet,
  GraduationCap,
  Compass,
  FileText,
  MessageSquareText,
  Globe,
  ShieldCheck,
  Users,
  Building2,
  type LucideIcon,
} from 'lucide-react';

const SERVICES: { icon: LucideIcon; title: string; desc: string }[] = [
  { icon: Briefcase, title: 'Permanent Recruitment', desc: 'End-to-end hiring for full-time roles, from brief to signed offer.' },
  { icon: FileSignature, title: 'Contract Staffing', desc: 'Vetted contractors on flexible terms, deployed on short notice.' },
  { icon: Search, title: 'Executive Search', desc: 'Confidential, retained search for leadership and board-level hires.' },
  { icon: Wallet, title: 'Payroll', desc: 'Compliant payroll management for your distributed workforce.' },
  { icon: Building2, title: 'HR Consulting', desc: 'Policy, structure, and process guidance from working practitioners.' },
  { icon: GraduationCap, title: 'Campus Recruitment', desc: 'Structured pipelines from partner colleges into entry-level roles.' },
  { icon: Users, title: 'Training', desc: 'Onboarding and skills programs built around the roles we fill.' },
  { icon: Compass, title: 'Career Guidance', desc: 'One-on-one direction for professionals planning their next move.' },
  { icon: FileText, title: 'Resume Building', desc: 'Candidate files rebuilt to read clearly to the hiring managers.' },
  { icon: MessageSquareText, title: 'Interview Preparation', desc: 'Mock rounds and feedback ahead of the interviews that matter.' },
  { icon: Globe, title: 'Overseas Recruitment', desc: 'Cross-border placements with visa and relocation support.' },
  { icon: ShieldCheck, title: 'Background Verification', desc: 'Employment, education, and reference checks before offer stage.' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-16"
        >
          <div className="file-tab mb-5">Service Directory</div>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight">
            Twelve services, one point of contact.
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-paper/10">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                className="bg-ink p-8 hover:bg-ink-soft transition-colors duration-300 group"
              >
                <Icon size={26} className="text-brass" strokeWidth={1.5} />
                <h3 className="font-display text-xl mt-5 mb-2">{s.title}</h3>
                <p className="text-sm text-paper/60 leading-relaxed">{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
