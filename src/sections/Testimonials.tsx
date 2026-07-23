import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const TESTIMONIALS = [
  {
    quote:
      'DoLoHR filled a leadership role we had struggled with for six months. The shortlist was small, but every profile was genuinely worth an interview.',
    name: 'Replace with client name',
    role: 'Head of Talent, Client Company',
  },
  {
    quote:
      'They found me a role that actually matched what I asked for — not just the closest open posting. The process felt respectful of my time.',
    name: 'Replace with candidate name',
    role: 'Placed Candidate',
  },
  {
    quote:
      'Our contract staffing needs are seasonal and DoLoHR has never missed a deadline. Reliable, straightforward, and easy to work with.',
    name: 'Replace with client name',
    role: 'Operations Director, Client Company',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-paper">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-16"
        >
          <div className="file-tab mb-5">On Record</div>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight text-ink">
            What clients and candidates say.
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name + i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="dossier-card rounded-sm p-7 flex flex-col"
            >
              <Quote size={22} className="text-brass mb-4" strokeWidth={1.5} />
              <p className="text-ink/75 leading-relaxed flex-1">{t.quote}</p>
              <div className="mt-6 pt-4 border-t border-ink/10">
                <div className="font-display text-ink">{t.name}</div>
                <div className="text-xs text-ink/50 mt-0.5">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
