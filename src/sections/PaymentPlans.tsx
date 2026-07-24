import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check } from 'lucide-react';
import { PRICING_PLANS, type PricingPlan } from '../data/pricingPlans';
import PaymentModal from '../components/PaymentModal';

export default function PaymentPlans() {
  const [activePlan, setActivePlan] = useState<PricingPlan | null>(null);

  return (
    <section id="payment-plans" className="py-24 lg:py-32 bg-paper">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-16"
        >
          <div className="file-tab mb-5">Payment Plans</div>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight text-ink">
            Choose your registration plan
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`dossier-card rounded-sm p-8 flex flex-col hover:-translate-y-1.5 transition-transform duration-300 ${
                plan.highlight ? 'ring-2 ring-brass' : ''
              }`}
            >
              {plan.highlight && (
                <span className="self-start text-[0.65rem] font-medium tracking-wide bg-brass/15 text-brass px-2.5 py-1 rounded-full mb-4">
                  MOST POPULAR
                </span>
              )}
              <h3 className="font-display text-2xl text-ink">{plan.name}</h3>
              <p className="text-sm text-ink/55 mt-1.5">{plan.subtitle}</p>

              <div className="mt-6 mb-6">
                <span className="font-display text-4xl text-ink">{plan.priceLabel}</span>
              </div>

              <ul className="space-y-3 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-ink/70">
                    <Check size={16} className="text-brass shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => setActivePlan(plan)}
                className="w-full mt-8 inline-flex items-center justify-center rounded-sm bg-ink text-paper text-sm font-medium px-6 py-3.5 hover:bg-brass transition-colors duration-300"
              >
                Pay {plan.priceLabel}
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activePlan && <PaymentModal plan={activePlan} onClose={() => setActivePlan(null)} />}
      </AnimatePresence>
    </section>
  );
}
