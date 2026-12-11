import { motion } from 'framer-motion';
import { Check, Send } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useBookingController, validateBooking, type FormErrors, type FormValues } from '../../controllers/useBookingController';
import { useCMSController } from '../../controllers/useCMSController';
import type { CategoryId } from '../../models/types';
import { DynamicField } from '../components/DynamicField';
import { Reveal, SectionHeading } from '../components/Reveal';

export interface Preselect { category: CategoryId; nonce: number }

export function BookingForm({ preselect }: { preselect: Preselect | null }) {
  const { content, formFields } = useCMSController();
  const { submit } = useBookingController();
  const [values, setValues] = useState<FormValues>({});
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const categoryFieldId = formFields.find((f) => f.system === 'category')?.id;

  useEffect(() => {
    if (!preselect || !categoryFieldId) return;
    setStatus('idle');
    setValues((v) => ({ ...v, [categoryFieldId]: preselect.category }));
  }, [preselect, categoryFieldId]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const found = validateBooking(formFields, values);
    setErrors(found);
    const first = formFields.find((f) => found[f.id]);
    if (first) {
      document.getElementById(`field-${first.id}`)?.focus();
      return;
    }
    setStatus('sending');
    const saved = await submit(formFields, values);
    if (saved) {
      setValues({});
      setStatus('sent');
    } else {
      setStatus('idle'); // el aviso de error lo muestra el Toaster
    }
  };

  const text = content.booking;
  return (
    <section id="reservas" className="scroll-mt-20 py-24">
      <div className="container-lux max-w-4xl">
        <SectionHeading eyebrow={text.eyebrow} title={text.title} subtitle={text.subtitle} />
        <Reveal className="rounded-3xl border border-champagne/25 bg-forest/80 p-6 shadow-glow sm:p-10">
          {status === 'sent' ? (
            <motion.div role="status" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center">
              <motion.span initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ type: 'spring', delay: 0.15 }} className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-champagne text-obsidian shadow-glow">
                <Check className="h-9 w-9" />
              </motion.span>
              <h3 className="mt-6 font-display text-4xl">{text.successTitle}</h3>
              <p className="mx-auto mt-4 max-w-md text-ivory/65">{text.successBody}</p>
              <button type="button" className="btn-ghost mt-8" onClick={() => setStatus('idle')}>{text.successButton}</button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                {formFields.map((field) => (
                  <DynamicField
                    key={field.id}
                    field={field}
                    categories={content.categories}
                    value={values[field.id] ?? ''}
                    error={errors[field.id]}
                    onChange={(value) => {
                      setValues((v) => ({ ...v, [field.id]: value }));
                      if (errors[field.id]) setErrors((e) => ({ ...e, [field.id]: '' }));
                    }}
                  />
                ))}
              </div>
              <div className="mt-8 flex flex-col items-center gap-4">
                <button type="submit" className="btn-gold w-full sm:w-auto" disabled={status === 'sending'}>
                  <Send className="h-4 w-4" /> {status === 'sending' ? text.sending : text.submit}
                </button>
                <p className="text-center text-xs text-ivory/40">{text.privacy}</p>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
