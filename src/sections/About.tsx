import { motion } from 'framer-motion';

const VALUES = [
  { title: 'Rigor', desc: 'Every candidate file is verified before it reaches a client. No shortcuts.' },
  { title: 'Discretion', desc: 'Searches, especially executive ones, are handled with total confidentiality.' },
  { title: 'Fit over speed', desc: 'We optimize for placements that last two years, not two weeks.' },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-paper">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
          >
            <div className="file-tab mb-5">Company File — About</div>
            <h2 className="font-display text-4xl lg:text-5xl leading-tight text-ink">
              Fourteen years of matching people to work that fits.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-ink/70 leading-relaxed text-lg">
              DoLoHR started as a small search desk placing engineers in a
              handful of firms. [Replace with your company's real origin
              story here.] Today we run permanent recruitment, executive
              search, and contract staffing across industries — but the
              method hasn't changed: understand the role deeply, vet
              candidates properly, and stay involved after the offer letter
              is signed.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 pt-4">
              {VALUES.map((v) => (
                <div key={v.title} className="dossier-card rounded-sm p-5">
                  <div className="font-display text-lg text-ink mb-2">{v.title}</div>
                  <p className="text-sm text-ink/60 leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
