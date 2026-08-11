import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Languages } from 'lucide-react';
import { timeline, languages } from '@/data';
import SectionIntro from '@/components/SectionIntro';

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-8 py-10 lg:py-12">
      <SectionIntro index="04" label="Experience" />
      <h2 className="text-2xl lg:text-3xl font-bold text-base mb-10">
        Where I've been.
      </h2>

      <div className="relative pl-8 space-y-10 border-l-2 border-base">
        <div className="absolute -left-[2px] top-0 h-20 w-0.5 bg-gradient-to-b from-accent to-transparent" />
        {timeline.map((item, idx) => {
          const Icon = item.type === 'work' ? Briefcase : GraduationCap;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative group"
            >
              <span className="absolute -left-[37px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-accent ring-4 ring-base transition-transform group-hover:scale-125" />
              <div className="flex items-center gap-2 mb-1">
                <Icon size={15} className="text-muted" />
                <span className="text-xs font-mono text-muted uppercase tracking-wide">
                  {item.type === 'work' ? 'Work' : 'Education'}
                </span>
              </div>
              <h3 className="text-xl font-bold text-base">{item.role}</h3>
              <p className="text-sm text-accent font-medium mt-1">{item.company}</p>
              <p className="text-xs text-muted mt-1 mb-3 font-mono">{item.period}</p>
              <p className="text-sm text-secondary leading-relaxed max-w-xl">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-12">
        <h3 className="text-lg font-bold text-base mb-6 flex items-center gap-2">
          <Languages size={20} className="text-accent" />
          Languages
        </h3>
        <div className="space-y-4 max-w-md">
          {languages.map((lang, idx) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, width: 0 }}
              whileInView={{ opacity: 1, width: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
            >
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="text-sm font-medium text-base">{lang.name}</span>
                <span className="text-xs text-muted">{lang.level}</span>
              </div>
              <div className="h-1.5 rounded-full bg-subtle overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${lang.proficiency}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: idx * 0.15, ease: 'easeOut' }}
                  className="h-full rounded-full bg-accent"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
