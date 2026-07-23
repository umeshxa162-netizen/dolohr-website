import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const STACK_CARDS = [
  { role: 'Senior Product Designer', ref: 'DLH-2201', status: 'Placed', rotate: -6, x: -10, y: 10 },
  { role: 'VP, Finance', ref: 'DLH-1187', status: 'Interviewing', rotate: 4, x: 30, y: 40 },
  { role: 'Lead Backend Engineer', ref: 'DLH-3390', status: 'Shortlisted', rotate: -2, x: 55, y: 90 },
];

export default function Hero() {
  return (
    <section id="home" className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 overflow-hidden bg-paper">
      {/* faint ruled-paper texture in the background */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, var(--color-ink) 0px, var(--color-ink) 1px, transparent 1px, transparent 32px)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="file-tab mb-6"
          >
            Recruitment Registry — Est. Talent Network
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.03] text-ink"
          >
            Connecting Talent
            <br />
            with <span className="italic text-brass">Opportunity.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-7 text-lg text-ink/70 max-w-lg leading-relaxed"
          >
            DoLoHR is a full-service recruitment partner — we build verified
            candidate files, run disciplined search processes, and place
            people who stay. For employers who hire carefully, and
            professionals who take their next role seriously.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#get-in-touch"
              className="group inline-flex items-center gap-2 rounded-sm bg-ink text-paper px-7 py-3.5 text-sm font-medium hover:bg-brass transition-colors duration-300"
            >
              Hire Talent
              <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a
              href="#get-in-touch"
              className="inline-flex items-center gap-2 rounded-sm border border-ink/20 text-ink px-7 py-3.5 text-sm font-medium hover:border-brass hover:text-brass transition-colors duration-300"
            >
              Find a Role
            </a>
          </motion.div>

          {/* Stat strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-xl"
          >
            {[
              { value: '4,200+', label: 'Employees Placed' },
              { value: '860+', label: 'Companies' },
              { value: '96%', label: 'Happy Clients' },
              { value: '14', label: 'Years Experience' },
            ].map((s) => (
              <div key={s.label}>
                <div className="stat-mono text-2xl text-ink">{s.value}</div>
                <div className="text-xs text-ink/55 mt-1 leading-snug">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Animated candidate-file card stack — the page's signature element */}
        <div className="relative h-[420px] hidden md:block">
          {STACK_CARDS.map((card, i) => (
            <motion.div
              key={card.ref}
              initial={{ opacity: 0, rotate: card.rotate, x: card.x + 40, y: card.y + 20 }}
              animate={{ opacity: 1, rotate: card.rotate, x: card.x, y: card.y }}
              whileHover={{ rotate: 0, scale: 1.03, y: card.y - 8 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
              className="dossier-card absolute w-72 rounded-sm shadow-xl p-5"
              style={{ zIndex: i, top: 0, left: 0 }}
            >
              <div className="flex items-center justify-between">
                <span className="stat-mono text-[0.65rem] text-steel">{card.ref}</span>
                <span
                  className={`text-[0.65rem] font-medium px-2 py-0.5 rounded-full ${
                    card.status === 'Placed'
                      ? 'bg-brass/15 text-brass'
                      : 'bg-steel/15 text-steel'
                  }`}
                >
                  {card.status}
                </span>
              </div>
              <div className="mt-8 h-14 w-14 rounded-full bg-ink/10 border border-ink/10" />
              <div className="mt-4 font-display text-lg text-ink">{card.role}</div>
              <div className="mt-1 text-xs text-ink/50">Candidate file reviewed &amp; verified</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
