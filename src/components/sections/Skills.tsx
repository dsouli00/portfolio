import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Eye, Server, Smartphone, Zap, RotateCw } from 'lucide-react';
import { orbSkills, skillCategories } from '@/data';
import SectionIntro from '@/components/SectionIntro';

const iconMap: Record<string, typeof Cpu> = {
  Smartphone,
  Cpu,
  Eye,
  Server,
};

const RADIUS = 180;

interface Point3D {
  x: number;
  y: number;
  z: number;
}

function distributeSkills(count: number): Point3D[] {
  const points: Point3D[] = [];
  for (let i = 0; i < count; i++) {
    const phi = Math.acos(-1 + (2 * i) / count);
    const theta = Math.sqrt(count * Math.PI) * phi;
    points.push({
      x: RADIUS * Math.cos(theta) * Math.sin(phi),
      y: RADIUS * Math.sin(theta) * Math.sin(phi),
      z: RADIUS * Math.cos(phi),
    });
  }
  return points;
}

export default function Skills() {
  const [organized, setOrganized] = useState(false);
  const rotationRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0.005, y: 0.008 });
  const draggingRef = useRef(false);
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [tick, setTick] = useState(0);
  const pointsRef = useRef<Point3D[]>(distributeSkills(orbSkills.length));
  const [scaleMultiplier, setScaleMultiplier] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== 'undefined') {
        const width = window.innerWidth;
        if (width < 400) {
          setScaleMultiplier(0.6);
        } else if (width < 500) {
          setScaleMultiplier(0.75);
        } else {
          setScaleMultiplier(1);
        }
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Animation loop
  useEffect(() => {
    if (organized) return;
    let raf = 0;
    const loop = () => {
      if (!draggingRef.current) {
        rotationRef.current.x += velocityRef.current.x;
        rotationRef.current.y += velocityRef.current.y;
        // Friction
        velocityRef.current.x *= 0.995;
        velocityRef.current.y *= 0.995;
        // Minimum spin speed — preserve drag direction
        const speed = Math.hypot(velocityRef.current.x, velocityRef.current.y);
        if (speed < 0.006 && speed > 0.0001) {
          velocityRef.current.x = (velocityRef.current.x / speed) * 0.006;
          velocityRef.current.y = (velocityRef.current.y / speed) * 0.008;
        } else if (speed <= 0.0001) {
          velocityRef.current.x = 0.003;
          velocityRef.current.y = 0.005;
        }
      }
      setTick((t) => t + 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [organized]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    draggingRef.current = true;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastMouseRef.current.x;
    const dy = e.clientY - lastMouseRef.current.y;
    rotationRef.current.y -= dx * 0.008;
    rotationRef.current.x -= dy * 0.008;
    velocityRef.current.x = -dy * 0.0008;
    velocityRef.current.y = -dx * 0.0008;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMouseUp = useCallback(() => {
    draggingRef.current = false;
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    draggingRef.current = true;
    const touch = e.touches[0];
    lastMouseRef.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!draggingRef.current) return;
    const touch = e.touches[0];
    const dx = touch.clientX - lastMouseRef.current.x;
    const dy = touch.clientY - lastMouseRef.current.y;
    rotationRef.current.y -= dx * 0.008;
    rotationRef.current.x -= dy * 0.008;
    velocityRef.current.x = -dy * 0.0008;
    velocityRef.current.y = -dx * 0.0008;
    lastMouseRef.current = { x: touch.clientX, y: touch.clientY };
  }, []);

  const project = useCallback((p: Point3D) => {
    const rx = rotationRef.current.x;
    const ry = rotationRef.current.y;
    // Rotate around Y axis
    const x = p.x * Math.cos(ry) - p.z * Math.sin(ry);
    const z = p.x * Math.sin(ry) + p.z * Math.cos(ry);
    const y = p.y;
    // Rotate around X axis
    const y2 = y * Math.cos(rx) - z * Math.sin(rx);
    const z2 = y * Math.sin(rx) + z * Math.cos(rx);
    return { x, y: y2, z: z2 };
  }, []);

  // Use tick to force re-render
  void tick;

  return (
    <section id="skills" className="scroll-mt-8 py-10 lg:py-12">
      <SectionIntro index="02" label="Skills" />
      <h2 className="text-2xl lg:text-3xl font-bold text-base mb-10">
        Technologies I work with.
      </h2>

      <div className="flex justify-end mb-6">
        <button
          onClick={() => setOrganized((o) => !o)}
          className="inline-flex items-center gap-1.5 text-sm font-mono text-accent hover:text-base transition-colors"
        >
          {organized ? (
            <span className="flex items-center gap-1.5">
              <RotateCw size={14} /> Spin Orb
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              <Zap size={14} /> Organize Skills
            </span>
          )}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!organized ? (
          <motion.div
            key="orb"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            className="relative flex flex-col items-center"
          >
            <div
              ref={containerRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleMouseUp}
              className="relative flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
              style={{ 
                width: 460 * scaleMultiplier, 
                height: 460 * scaleMultiplier, 
                maxWidth: '100%' 
              }}
            >
              {orbSkills.map((skill, i) => {
                const p = project(pointsRef.current[i]);
                const scale = (p.z + RADIUS * 2) / (RADIUS * 3);
                const opacity = Math.max(0.25, Math.min(1, scale));
                const fontSize = 11 + scale * 7;
                return (
                  <span
                    key={skill}
                    className="absolute font-mono whitespace-nowrap"
                    style={{
                      transform: `translate(${p.x * scaleMultiplier}px, ${p.y * scaleMultiplier}px) scale(${scale * scaleMultiplier})`,
                      opacity,
                      fontSize: `${fontSize}px`,
                      color: scale > 0.7 ? 'var(--accent)' : 'var(--text-secondary)',
                      zIndex: Math.round(scale * 100),
                      transition: 'color 0.2s',
                    }}
                  >
                    {skill}
                  </span>
                );
              })}
            </div>
            <p className="text-xs text-muted mt-2">Drag to rotate</p>
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {skillCategories.map((cat) => {
              const Icon = iconMap[cat.icon] || Cpu;
              return (
                <motion.div
                  key={cat.title}
                  variants={{
                    hidden: { opacity: 0, y: 40 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  whileHover={{ borderColor: 'var(--accent)' }}
                  className="bg-elevated border border-base rounded-xl p-6 transition-colors"
                >
                  <div className="flex items-center gap-2.5 mb-4">
                    <Icon size={18} className="text-accent" />
                    <h3 className="font-semibold text-base">{cat.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5">
                    {cat.skills.map((skill) => (
                      <span key={skill} className="text-sm text-secondary font-mono">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>


    </section>
  );
}
