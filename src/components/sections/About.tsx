import { motion } from 'framer-motion';
import SectionIntro from '@/components/SectionIntro';

export default function About() {
  return (
    <section id="about" className="scroll-mt-8 pt-4 pb-14 lg:pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
      >
        <SectionIntro index="01" label="About" />
        <h2 className="text-2xl lg:text-3xl font-bold text-base mb-6">
          Bridging hardware and software.
        </h2>
        <div className="space-y-4 text-secondary leading-relaxed max-w-2xl">
          <p>
            Hi, I&apos;m Yassine. I&apos;m a software developer with a primary focus on mobile development
            and a background in Computer Engineering, specializing in Embedded Systems and IoT.
          </p>
          <p>
            Most of my work revolves around building mobile applications with Flutter, but I
            enjoy working beyond the app itself. Whether it&apos;s designing a backend API,
            programming an embedded device, or integrating AI into an application, I like
            understanding how every part of the system works together.
          </p>
          <p>
            I enjoy building products from scratch. I like taking an idea from the initial
            concept, planning the solution, developing each piece, and turning it into a
            complete product. I value simple solutions, clean architecture, and software
            that&apos;s reliable, maintainable, and built to last.
          </p>
        </div>
      </motion.div>
    </section>
  );
}
