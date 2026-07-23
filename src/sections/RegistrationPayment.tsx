import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, Copy, Check, ShieldAlert, ReceiptText } from 'lucide-react';

/**
 * HOW TO ADD YOUR REAL QR CODE:
 * 1. Open your UPI app (GPay / PhonePe / Paytm / bank app) → "My QR Code" → save/screenshot it.
 * 2. Put that image at: public/payment/qr-code.png  (replace the placeholder filename below if different)
 * 3. Update UPI_ID and REGISTRATION_FEE below to your real values.
 *
 * IMPORTANT: This is a static QR — it lets people pay you, but this website has
 * no way to confirm a payment actually happened (that requires a backend + a
 * payment gateway, built in a later step). For now, verify payments manually
 * against your bank/UPI app using the reference note the customer sends you.
 */
const UPI_ID = 'yourupiid@bank';
const REGISTRATION_FEE = '₹999';

export default function RegistrationPayment() {
  const [copied, setCopied] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const [refId] = useState(() => `DLH-PAY-${Math.floor(100000 + Math.random() * 900000)}`);

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard may be blocked — fail silently, UPI ID is still visible to copy manually
    }
  };

  return (
    <section id="payment" className="py-24 lg:py-32 bg-paper-dim/40">
      <div className="mx-auto max-w-3xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="file-tab justify-center mb-5">Registration Payment</div>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight text-ink">
            Complete your registration
          </h2>
          <p className="text-ink/60 mt-4 max-w-md mx-auto">
            Scan the QR code or pay directly via UPI to complete your registration.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!confirmed ? (
            <motion.div
              key="pay"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="dossier-card rounded-sm p-8 lg:p-10"
            >
              <div className="grid sm:grid-cols-[220px_1fr] gap-8 items-center">
                <div className="w-full aspect-square rounded-sm border border-ink/10 bg-white flex items-center justify-center overflow-hidden">
                  <img
                    src="/payment/qr-code.png"
                    alt="UPI payment QR code"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = 'none';
                      e.currentTarget.parentElement?.classList.add('flex-col', 'gap-2', 'text-center', 'p-4');
                      const fallback = document.createElement('div');
                      fallback.innerHTML = '<div style="color:#10192B66;font-size:12px;">Add your QR image at<br/><code>public/payment/qr-code.png</code></div>';
                      e.currentTarget.parentElement?.appendChild(fallback);
                    }}
                  />
                </div>

                <div>
                  <div className="text-xs text-ink/50">Registration Fee</div>
                  <div className="font-display text-3xl text-ink mb-5">{REGISTRATION_FEE}</div>

                  <div className="text-xs text-ink/50 mb-1.5">UPI ID</div>
                  <button
                    onClick={copyUpi}
                    className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-3.5 py-2 text-sm font-mono text-ink hover:border-brass transition-colors"
                  >
                    {UPI_ID}
                    {copied ? <Check size={15} className="text-brass" /> : <Copy size={15} className="text-ink/40" />}
                  </button>

                  <div className="flex items-start gap-2 mt-6 text-xs text-ink/50 leading-relaxed">
                    <ShieldAlert size={15} className="shrink-0 mt-0.5 text-brass" />
                    <span>
                      After paying, note down the UPI reference number from your app —
                      you'll need it if we ask you to confirm the payment.
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setConfirmed(true)}
                className="w-full mt-8 inline-flex items-center justify-center gap-2 rounded-sm bg-ink text-paper text-sm font-medium px-8 py-3.5 hover:bg-brass transition-colors duration-300"
              >
                <QrCode size={16} />
                I've Completed the Payment
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="dossier-card rounded-sm p-10 text-center"
            >
              <ReceiptText size={40} className="text-brass mx-auto mb-4" />
              <h3 className="font-display text-2xl text-ink mb-2">Payment noted</h3>
              <p className="text-ink/60 max-w-md mx-auto text-sm leading-relaxed">
                We've recorded your intent to pay {REGISTRATION_FEE} under reference{' '}
                <span className="font-mono text-ink">{refId}</span>. Since this site
                isn't connected to a payment gateway yet, this isn't an automatic
                confirmation — our team will verify it against our bank statement and
                follow up by email.
              </p>
              <button
                onClick={() => setConfirmed(false)}
                className="mt-6 text-sm font-medium text-brass hover:underline"
              >
                ← Back
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}