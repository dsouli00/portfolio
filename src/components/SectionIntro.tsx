import { motion } from 'framer-motion';

interface SectionIntroProps {
  index: string;
  label: string;
}

export default function SectionIntro({ index, label }: SectionIntroProps) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-3">
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="h-px w-12 origin-left bg-accent"
        />
        <motion.p
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.4 }}
          className="text-xs font-semibold uppercase tracking-[0.14em] text-secondary"
        >
          {index} — {label}
        </motion.p>
      </div>
    </div>
  );
}
