import { Mail, MapPin, Github, Linkedin } from 'lucide-react';
import { profile } from '@/data';
import SectionIntro from '@/components/SectionIntro';

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-8 py-10 lg:py-12">
      <SectionIntro index="05" label="Contact" />
      <h2 className="text-2xl lg:text-3xl font-bold text-base mb-4">
        Get in touch.
      </h2>
      <p className="text-secondary leading-relaxed mb-8 max-w-lg">
        I&apos;m always open to discussing software engineering opportunities, collaborations, or
        exciting ideas. Feel free to reach out.
      </p>

      <div className="space-y-5">
        <a
          href={`mailto:${profile.email}`}
          className="group flex items-center gap-4 text-base font-medium text-base hover:text-accent transition-colors"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-base bg-elevated group-hover:border-accent transition-colors">
            <Mail size={18} />
          </span>
          {profile.email}
        </a>

        <div className="flex items-center gap-4 text-secondary">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-base bg-elevated">
            <MapPin size={18} className="text-muted" />
          </span>
          {profile.location}
        </div>

        <div className="flex items-center gap-6 pt-2">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 text-secondary hover:text-accent transition-colors"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-base bg-elevated group-hover:border-accent transition-colors">
              <Github size={18} />
            </span>
            <span className="text-sm font-medium">GitHub</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 text-secondary hover:text-accent transition-colors"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-base bg-elevated group-hover:border-accent transition-colors">
              <Linkedin size={18} />
            </span>
            <span className="text-sm font-medium">LinkedIn</span>
          </a>
        </div>
      </div>
    </section>
  );
}
