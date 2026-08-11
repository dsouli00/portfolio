import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('about');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-30% 0px -50% 0px' }
    );
    navItems.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <div className="lg:hidden fixed top-5 right-16 z-50">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="mobile-navigation-menu"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-base bg-elevated/80 backdrop-blur-sm"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>
      {open && (
        <nav
          id="mobile-navigation-menu"
          aria-label="Section navigation"
          className="absolute top-12 right-0 flex flex-col gap-1 p-4 rounded-xl border border-base bg-elevated shadow-xl min-w-[160px]"
        >
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => scrollTo(item.id)}
              aria-current={active === item.id ? 'page' : undefined}
              className={`text-left text-sm py-1.5 px-2 rounded-lg transition-colors ${
                active === item.id
                  ? 'text-accent bg-accent-soft'
                  : 'text-secondary hover:text-base'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      )}
    </div>
  );
}
