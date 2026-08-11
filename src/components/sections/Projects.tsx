import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Film, Smartphone } from 'lucide-react';
import { projects } from '@/data';
import SectionIntro from '@/components/SectionIntro';

function ProjectDemoMedia({
  mediaType,
  mediaPath,
  mediaLabel,
}: {
  mediaType: 'video-horizontal' | 'video-vertical' | 'image';
  mediaPath: string;
  mediaLabel: string;
}) {
  const [hasError, setHasError] = useState(false);

  const isGoogleDrive = mediaPath.includes('drive.google.com');
  if (isGoogleDrive) {
    let fileId = '';
    if (mediaPath.includes('/file/d/')) {
      fileId = mediaPath.split('/file/d/')[1].split('/')[0];
    } else if (mediaPath.includes('id=')) {
      fileId = mediaPath.split('id=')[1].split('&')[0];
    }
    const embedUrl = `https://drive.google.com/file/d/${fileId}/preview`;
    return (
      <div className="relative w-full aspect-video max-w-2xl overflow-hidden rounded-xl border border-base bg-subtle">
        <iframe
          src={embedUrl}
          className="h-full w-full border-0"
          allow="autoplay"
          title={mediaLabel}
        />
      </div>
    );
  }

  if (mediaType === 'video-vertical') {
    return (
      <div className="flex justify-center">
        <div className="relative w-[200px] h-[400px] overflow-hidden rounded-2xl border border-base bg-subtle">
          {!hasError ? (
            <video
              src={mediaPath}
              controls
              muted
              loop
              playsInline
              preload="metadata"
              onError={() => setHasError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center">
              <Smartphone size={32} className="mb-2 text-muted" />
              <p className="px-4 text-center text-xs font-mono text-muted">{mediaLabel}</p>
              <p className="mt-2 px-4 text-center text-[11px] font-mono text-muted/70">
                Add video at: {mediaPath}
              </p>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (mediaType === 'image') {
    return (
      <div className="relative w-full aspect-video max-w-2xl overflow-hidden rounded-xl border border-base bg-subtle">
        {!hasError ? (
          <img
            src={mediaPath}
            alt={mediaLabel}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center">
            <Film size={32} className="mb-2 text-muted" />
            <p className="text-sm font-mono text-muted">{mediaLabel}</p>
            <p className="mt-2 text-xs font-mono text-muted/70">Add image at: {mediaPath}</p>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-video max-w-2xl overflow-hidden rounded-xl border border-base bg-subtle">
      {!hasError ? (
        <video
          src={mediaPath}
          controls
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center">
          <Film size={32} className="mb-2 text-muted" />
          <p className="text-sm font-mono text-muted">{mediaLabel}</p>
          <p className="mt-2 text-xs font-mono text-muted/70">Add video at: {mediaPath}</p>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-8 py-10 lg:py-12">
      <SectionIntro index="03" label="Projects" />
      <h2 className="text-2xl lg:text-3xl font-bold text-base mb-10">
        Things I've built.
      </h2>

      <div className="space-y-12">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
          >
            <div className="mb-5">
              <h3 className="text-xl lg:text-2xl font-bold text-base">{project.title}</h3>
              <p className="mt-1 flex items-center gap-2 text-sm font-medium text-secondary">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                {project.subtitle}
              </p>
            </div>

            <p className="text-secondary leading-relaxed mb-5 max-w-2xl">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-x-3 gap-y-1.5 mb-6">
              {project.stack.map((tech) => (
                <span key={tech} className="text-xs font-mono text-muted">
                  {tech}
                </span>
              ))}
            </div>

            {project.flow.length > 0 && (
              <div className="mb-6">
                <p className="mb-1 text-[11px] font-mono uppercase tracking-[0.14em] text-muted">
                  System Architecture
                </p>
                <div className="flex flex-wrap items-center gap-2 text-sm text-secondary">
                  {project.flow.map((step, i) => (
                    <span key={step} className="inline-flex items-center gap-2">
                      <span>{step}</span>
                      {i < project.flow.length - 1 && <ArrowRight size={13} className="text-accent" />}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <ProjectDemoMedia
              mediaType={project.mediaType}
              mediaPath={project.mediaPath}
              mediaLabel={project.mediaLabel}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
