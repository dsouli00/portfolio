import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/data';

const navItems = [
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Sidebar() {
  const [active, setActive] = useState('about');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: 0 }
    );

    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between py-8 lg:py-16 border-b lg:border-b-0 border-base bg-elevated lg:bg-transparent">
      <div>
        <div className="mb-6">
          <h1 className="text-3xl lg:text-4xl font-bold text-base tracking-tight">
            {profile.name}
          </h1>
          <p className="mt-1.5 text-base lg:text-lg text-accent font-medium">
            {profile.title}
          </p>
          <p className="mt-2 text-sm text-muted">{profile.location}</p>
        </div>

        <p className="mb-8 max-w-sm text-sm italic leading-relaxed text-secondary">
          {profile.summary}
        </p>

        <nav aria-label="Section navigation" className="hidden lg:flex flex-col gap-0.5">
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => scrollTo(item.id)}
              aria-current={active === item.id ? 'page' : undefined}
              className="group flex items-center gap-3 py-2 text-sm xl:text-base transition-colors"
            >
              <span
                className={`h-px transition-all duration-300 ${
                  active === item.id
                    ? 'w-20 bg-accent'
                    : 'w-8 bg-muted group-hover:w-14 group-hover:bg-secondary'
                }`}
              />
              <span
                className={
                  active === item.id
                    ? 'text-accent font-medium'
                    : 'text-muted group-hover:text-secondary'
                }
              >
                {item.label}
              </span>
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-8 lg:mt-0">
        <div className="flex items-center gap-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted hover:text-accent transition-colors"
          >
            <Github size={22} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted hover:text-accent transition-colors"
          >
            <Linkedin size={22} />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="text-muted hover:text-accent transition-colors"
          >
            <Mail size={22} />
          </a>
        </div>
      </div>
    </aside>
  );
}
