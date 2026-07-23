import { motion } from 'framer-motion';

const STEPS = [
  { n: '01', title: 'Intake', desc: 'We sit down with you to understand the role, team, and what "good" looks like.' },
  { n: '02', title: 'Sourcing', desc: 'We search our registry and network for candidates who genuinely match the brief.' },
  { n: '03', title: 'Verification', desc: 'Background, reference, and credential checks — before a profile reaches you.' },
  { n: '04', title: 'Shortlist', desc: 'You receive a small, high-fit shortlist, not a stack of resumes to sort through.' },
  { n: '05', title: 'Interviews', desc: 'We coordinate scheduling and prep both sides so interviews run smoothly.' },
  { n: '06', title: 'Placement', desc: 'Offer, onboarding support, and a check-in after day one to confirm the fit holds.' },
];

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-paper-dim/40">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-16"
        >
          <div className="file-tab mb-5">Case Sequence</div>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight text-ink">
            How a search actually runs.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="flex gap-5"
            >
              <span className="stat-mono text-3xl text-brass/70 leading-none pt-1">{step.n}</span>
              <div>
                <h3 className="font-display text-xl text-ink mb-2">{step.title}</h3>
                <p className="text-sm text-ink/60 leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
