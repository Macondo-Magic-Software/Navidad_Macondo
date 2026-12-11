import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, TriangleAlert } from 'lucide-react';
import { dismissToast, useToasts } from '../../controllers/toast';

export function Toaster() {
  const toasts = useToasts();
  return (
    <div aria-live="polite" className="fixed bottom-4 right-4 z-[60] flex max-w-sm flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.button
            key={t.id}
            type="button"
            onClick={() => dismissToast(t.id)}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            className={`flex items-start gap-3 rounded-xl border bg-forest px-4 py-3 text-left text-sm shadow-2xl ${t.tone === 'error' ? 'border-crimson-light' : 'border-champagne/40'}`}
          >
            {t.tone === 'error'
              ? <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-crimson-light" />
              : <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-champagne" />}
            {t.message}
          </motion.button>
        ))}
      </AnimatePresence>
    </div>
  );
}
