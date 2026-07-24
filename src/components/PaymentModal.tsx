import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { QRCodeCanvas } from 'qrcode.react';
import { X, Copy, Check, Download, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { UPI_ID, buildUpiLink, type PricingPlan } from '../data/pricingPlans';

type ConfirmationData = {
  fullName: string;
  mobile: string;
  email: string;
  transactionId: string;
};

const inputClass =
  'mt-1.5 w-full rounded-sm border border-ink/15 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/30 focus:border-brass outline-none transition-colors';

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-ink/60">{label}</span>
      {children}
      {error && <span className="text-xs text-signal mt-1 block">{error}</span>}
    </label>
  );
}

export default function PaymentModal({
  plan,
  onClose,
}: {
  plan: PricingPlan;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState<'pay' | 'confirm' | 'done'>('pay');
  const canvasRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ConfirmationData>();

  const upiLink = buildUpiLink(plan.price);

  const copyUpi = async () => {
    try {
      await navigator.clipboard.writeText(UPI_ID);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard may be blocked — UPI ID is still visible to copy manually
    }
  };

  const downloadQr = () => {
    const canvas = canvasRef.current?.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = `dolohr-${plan.id}-payment-qr.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const onSubmitConfirmation = async () => {
    // NOTE: no backend yet — this simulates a submit and does not persist data.
    // Once a backend + database exist, POST this (plus the uploaded screenshot
    // via Cloudinary/S3) to e.g. /api/payments here.
    await new Promise((r) => setTimeout(r, 700));
    setStep('done');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-ink/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="dossier-card rounded-sm w-full max-w-lg max-h-[90vh] overflow-y-auto p-7 lg:p-9 relative"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 text-ink/40 hover:text-brass transition-colors"
        >
          <X size={20} />
        </button>

        <AnimatePresence mode="wait">
          {step === 'pay' && (
            <motion.div key="pay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="file-tab mb-3">Payment</div>
              <h3 className="font-display text-2xl text-ink mb-1">{plan.name}</h3>
              <div className="text-3xl font-display text-brass mb-6">{plan.priceLabel}</div>

              <div ref={canvasRef} className="w-full aspect-square max-w-[220px] mx-auto rounded-sm border border-ink/10 bg-white flex items-center justify-center p-4">
                <QRCodeCanvas value={upiLink} size={188} level="M" />
              </div>

              <div className="mt-6">
                <div className="text-xs text-ink/50 mb-1.5 text-center">UPI ID</div>
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={copyUpi}
                    className="inline-flex items-center gap-2 rounded-sm border border-ink/15 px-3.5 py-2 text-sm font-mono text-ink hover:border-brass transition-colors"
                  >
                    {UPI_ID}
                    {copied ? <Check size={15} className="text-brass" /> : <Copy size={15} className="text-ink/40" />}
                  </button>
                  <button
                    onClick={downloadQr}
                    aria-label="Download QR code"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-ink/15 px-3 py-2 text-xs text-ink hover:border-brass transition-colors"
                  >
                    <Download size={14} />
                    QR
                  </button>
                </div>
              </div>

              <div className="mt-6 text-center">
                <div className="text-xs text-ink/50 mb-2">Pay using any UPI app</div>
                <div className="flex flex-wrap justify-center gap-2">
                  {['Google Pay', 'PhonePe', 'Paytm', 'BHIM UPI', 'Any UPI App'].map((app) => (
                    <span key={app} className="text-[0.7rem] rounded-full border border-ink/10 px-3 py-1 text-ink/60">
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-2 mt-6 text-xs text-ink/50 leading-relaxed">
                <ShieldAlert size={15} className="shrink-0 mt-0.5 text-brass" />
                <span>Scan the QR or copy the UPI ID above, pay {plan.priceLabel}, then confirm below.</span>
              </div>

              <button
                onClick={() => setStep('confirm')}
                className="w-full mt-6 inline-flex items-center justify-center rounded-sm bg-ink text-paper text-sm font-medium px-8 py-3.5 hover:bg-brass transition-colors duration-300"
              >
                I've Completed the Payment
              </button>
            </motion.div>
          )}

          {step === 'confirm' && (
            <motion.div key="confirm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="file-tab mb-3">Confirm Payment</div>
              <h3 className="font-display text-2xl text-ink mb-6">{plan.name} — {plan.priceLabel}</h3>

              <form onSubmit={handleSubmit(onSubmitConfirmation)} className="space-y-5">
                <Field label="Full Name" error={errors.fullName?.message}>
                  <input className={inputClass} {...register('fullName', { required: 'Required' })} />
                </Field>
                <Field label="Mobile Number" error={errors.mobile?.message}>
                  <input className={inputClass} {...register('mobile', { required: 'Required' })} />
                </Field>
                <Field label="Email Address" error={errors.email?.message}>
                  <input
                    type="email"
                    className={inputClass}
                    {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
                  />
                </Field>
                <Field label="UPI Transaction ID" error={errors.transactionId?.message}>
                  <input className={inputClass} placeholder="From your UPI app's payment history" {...register('transactionId', { required: 'Required' })} />
                </Field>
                <div>
                  <span className="text-xs font-medium text-ink/60">Upload Payment Screenshot</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="mt-1.5 w-full text-sm text-ink/70 file:mr-4 file:rounded-sm file:border-0 file:bg-ink file:text-paper file:px-4 file:py-2 file:text-xs file:font-medium"
                  />
                  <span className="text-[0.7rem] text-ink/40 mt-1 block">
                    File upload storage isn't connected yet — this just previews the picker for now.
                  </span>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep('pay')}
                    className="text-sm font-medium text-ink/50 hover:text-brass px-2"
                  >
                    ← Back
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 inline-flex items-center justify-center rounded-sm bg-ink text-paper text-sm font-medium px-8 py-3 hover:bg-brass transition-colors duration-300 disabled:opacity-60"
                  >
                    {isSubmitting ? 'Submitting…' : 'Submit for Verification'}
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {step === 'done' && (
            <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-4">
              <CheckCircle2 size={40} className="text-brass mx-auto mb-4" />
              <h3 className="font-display text-2xl text-ink mb-2">Submitted for verification</h3>
              <p className="text-ink/60 text-sm leading-relaxed max-w-sm mx-auto">
                Your {plan.name} payment details were received. Since this site
                isn't connected to a database yet, our team will verify this
                manually against the UPI transaction ID and follow up by email.
              </p>
              <button
                onClick={onClose}
                className="mt-6 inline-flex items-center justify-center rounded-sm bg-ink text-paper text-sm font-medium px-8 py-3 hover:bg-brass transition-colors duration-300"
              >
                Close
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
