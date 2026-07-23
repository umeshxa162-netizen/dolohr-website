import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Building2, UserRound, CheckCircle2 } from 'lucide-react';

type Mode = 'select' | 'employer' | 'employee';

type EmployerFormData = {
  companyName: string;
  contactPerson: string;
  designation: string;
  companyEmail: string;
  phoneNumber: string;
  officeAddress: string;
  city: string;
  state: string;
  country: string;
  requirement: string;
  employeesNeeded: string;
};

type EmployeeFormData = {
  fullName: string;
  phoneNumber: string;
  email: string;
  address: string;
  qualification: string;
  experience: string;
  skills: string;
  linkedin: string;
  portfolio: string;
};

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

const inputClass =
  'mt-1.5 w-full rounded-sm border border-ink/15 bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink/30 focus:border-brass outline-none transition-colors';

function EmployerForm({ onSuccess }: { onSuccess: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmployerFormData>();

  const onSubmit = async () => {
    // NOTE: no backend yet — this just simulates a submit.
    // Once the API is built, POST this data to e.g. /api/employers here.
    await new Promise((r) => setTimeout(r, 700));
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid sm:grid-cols-2 gap-5">
      <Field label="Company Name" error={errors.companyName?.message}>
        <input className={inputClass} placeholder="Acme Corp" {...register('companyName', { required: 'Required' })} />
      </Field>
      <Field label="Contact Person — Full Name" error={errors.contactPerson?.message}>
        <input className={inputClass} placeholder="Jane Doe" {...register('contactPerson', { required: 'Required' })} />
      </Field>
      <Field label="Designation" error={errors.designation?.message}>
        <input className={inputClass} placeholder="HR Manager" {...register('designation', { required: 'Required' })} />
      </Field>
      <Field label="Company Email" error={errors.companyEmail?.message}>
        <input
          type="email"
          className={inputClass}
          placeholder="jane@acme.com"
          {...register('companyEmail', { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
        />
      </Field>
      <Field label="Phone Number" error={errors.phoneNumber?.message}>
        <input className={inputClass} placeholder="+91 00000 00000" {...register('phoneNumber', { required: 'Required' })} />
      </Field>
      <Field label="Number of Employees Needed" error={errors.employeesNeeded?.message}>
        <input className={inputClass} placeholder="e.g. 5" {...register('employeesNeeded', { required: 'Required' })} />
      </Field>
      <Field label="Office Address" error={errors.officeAddress?.message}>
        <input className={inputClass} placeholder="Street, building" {...register('officeAddress', { required: 'Required' })} />
      </Field>
      <Field label="City" error={errors.city?.message}>
        <input className={inputClass} {...register('city', { required: 'Required' })} />
      </Field>
      <Field label="State" error={errors.state?.message}>
        <input className={inputClass} {...register('state', { required: 'Required' })} />
      </Field>
      <Field label="Country" error={errors.country?.message}>
        <input className={inputClass} {...register('country', { required: 'Required' })} />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Requirement" error={errors.requirement?.message}>
          <textarea
            rows={4}
            className={inputClass}
            placeholder="Describe the role(s) you're hiring for"
            {...register('requirement', { required: 'Required' })}
          />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <span className="text-xs font-medium text-ink/60">Upload Company Logo</span>
        <input type="file" accept="image/*" className="mt-1.5 w-full text-sm text-ink/70 file:mr-4 file:rounded-sm file:border-0 file:bg-ink file:text-paper file:px-4 file:py-2 file:text-xs file:font-medium" />
        <span className="text-[0.7rem] text-ink/40 mt-1 block">Storage wiring (Cloudinary) comes in a later step — this just previews the picker for now.</span>
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center rounded-sm bg-ink text-paper text-sm font-medium px-8 py-3 hover:bg-brass transition-colors duration-300 disabled:opacity-60"
        >
          {isSubmitting ? 'Submitting…' : 'Submit Employer Request'}
        </button>
      </div>
    </form>
  );
}

function EmployeeForm({ onSuccess }: { onSuccess: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmployeeFormData>();

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 700));
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid sm:grid-cols-2 gap-5">
      <Field label="Full Name" error={errors.fullName?.message}>
        <input className={inputClass} {...register('fullName', { required: 'Required' })} />
      </Field>
      <Field label="Phone Number" error={errors.phoneNumber?.message}>
        <input className={inputClass} {...register('phoneNumber', { required: 'Required' })} />
      </Field>
      <Field label="Email" error={errors.email?.message}>
        <input
          type="email"
          className={inputClass}
          {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
        />
      </Field>
      <Field label="Qualification" error={errors.qualification?.message}>
        <input className={inputClass} placeholder="B.Tech, MBA, etc." {...register('qualification', { required: 'Required' })} />
      </Field>
      <Field label="Experience" error={errors.experience?.message}>
        <input className={inputClass} placeholder="e.g. 3 years" {...register('experience', { required: 'Required' })} />
      </Field>
      <Field label="LinkedIn" error={errors.linkedin?.message}>
        <input className={inputClass} placeholder="linkedin.com/in/you" {...register('linkedin')} />
      </Field>
      <div className="sm:col-span-2">
        <Field label="Address" error={errors.address?.message}>
          <input className={inputClass} {...register('address', { required: 'Required' })} />
        </Field>
      </div>
      <div className="sm:col-span-2">
        <Field label="Skills" error={errors.skills?.message}>
          <textarea rows={3} className={inputClass} placeholder="Comma-separated: React, Node.js, Figma…" {...register('skills', { required: 'Required' })} />
        </Field>
      </div>
      <Field label="Portfolio (optional)">
        <input className={inputClass} placeholder="yourportfolio.com" {...register('portfolio')} />
      </Field>
      <div />
      <div>
        <span className="text-xs font-medium text-ink/60">Upload Resume</span>
        <input type="file" accept=".pdf,.doc,.docx" className="mt-1.5 w-full text-sm text-ink/70 file:mr-4 file:rounded-sm file:border-0 file:bg-ink file:text-paper file:px-4 file:py-2 file:text-xs file:font-medium" />
      </div>
      <div>
        <span className="text-xs font-medium text-ink/60">Upload Photo</span>
        <input type="file" accept="image/*" className="mt-1.5 w-full text-sm text-ink/70 file:mr-4 file:rounded-sm file:border-0 file:bg-ink file:text-paper file:px-4 file:py-2 file:text-xs file:font-medium" />
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center rounded-sm bg-ink text-paper text-sm font-medium px-8 py-3 hover:bg-brass transition-colors duration-300 disabled:opacity-60"
        >
          {isSubmitting ? 'Submitting…' : 'Submit Application'}
        </button>
      </div>
    </form>
  );
}

export default function GetInTouch() {
  const [mode, setMode] = useState<Mode>('select');
  const [submitted, setSubmitted] = useState(false);

  const reset = () => {
    setMode('select');
    setSubmitted(false);
  };

  return (
    <section id="get-in-touch" className="py-24 lg:py-32 bg-paper-dim/40">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="file-tab justify-center mb-5">Open a File</div>
          <h2 className="font-display text-4xl lg:text-5xl leading-tight text-ink">
            Get in touch
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="dossier-card rounded-sm p-12 text-center"
            >
              <CheckCircle2 size={40} className="text-brass mx-auto mb-4" />
              <h3 className="font-display text-2xl text-ink mb-2">Request received</h3>
              <p className="text-ink/60 max-w-md mx-auto">
                This is a placeholder confirmation — once the backend is
                connected, this data will be saved and a real email
                notification will go out.
              </p>
              <button
                onClick={reset}
                className="mt-6 text-sm font-medium text-brass hover:underline"
              >
                Submit another
              </button>
            </motion.div>
          ) : mode === 'select' ? (
            <motion.div
              key="select"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="grid sm:grid-cols-2 gap-6"
            >
              <button
                onClick={() => setMode('employer')}
                className="dossier-card rounded-sm p-10 text-left hover:-translate-y-1.5 transition-transform duration-300"
              >
                <Building2 size={32} className="text-brass mb-5" strokeWidth={1.5} />
                <h3 className="font-display text-2xl text-ink mb-2">I'm an Employer</h3>
                <p className="text-sm text-ink/60">Tell us who you're hiring for and we'll open a search.</p>
              </button>
              <button
                onClick={() => setMode('employee')}
                className="dossier-card rounded-sm p-10 text-left hover:-translate-y-1.5 transition-transform duration-300"
              >
                <UserRound size={32} className="text-brass mb-5" strokeWidth={1.5} />
                <h3 className="font-display text-2xl text-ink mb-2">I'm looking for work</h3>
                <p className="text-sm text-ink/60">Submit your profile and we'll match you to open roles.</p>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="dossier-card rounded-sm p-8 lg:p-10"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-display text-2xl text-ink">
                  {mode === 'employer' ? 'Employer Registration' : 'Employee Registration'}
                </h3>
                <button onClick={reset} className="text-xs text-ink/50 hover:text-brass">
                  ← Change
                </button>
              </div>
              {mode === 'employer' ? (
                <EmployerForm onSuccess={() => setSubmitted(true)} />
              ) : (
                <EmployeeForm onSuccess={() => setSubmitted(true)} />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
