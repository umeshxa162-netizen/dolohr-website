import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, MessageCircle, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-paper">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-16"
        >
          <div className="file-tab mb-5">Reach Us</div>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight text-ink">Contact us</h2>
        </motion.div>

        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
          <div className="space-y-6">
            {[
              { icon: MapPin, label: 'Address', value: '[Company Address — replace with real address]' },
              { icon: Phone, label: 'Phone', value: '+91 00000 00000' },
              { icon: Mail, label: 'Email', value: 'contact@dolohr.com' },
              { icon: MessageCircle, label: 'WhatsApp', value: '+91 00000 00000' },
              { icon: Clock, label: 'Business Hours', value: 'Mon – Sat, 9:30 AM – 6:30 PM' },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4">
                <item.icon size={20} className="text-brass mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs text-ink/50">{item.label}</div>
                  <div className="text-ink font-medium">{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-sm overflow-hidden border border-ink/10 min-h-[320px] bg-paper-dim">
            {/* Replace the src below with your real Google Maps embed link */}
            <iframe
              title="DoLoHR location"
              src="https://maps.google.com/maps?q=New%20Delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
