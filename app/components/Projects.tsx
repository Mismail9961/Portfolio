'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { ArrowRight, ExternalLink, Github, Globe } from 'lucide-react';
import ProjectModal, { type Project } from './ProjectModal';
import settings from '@/settings.json';

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects: Project[] = settings.projects.filter((p) => p.featured !== false);

  const openProject = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const linkClass =
    'inline-flex items-center gap-2 text-accent hover:underline underline-offset-4';

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99],
      },
    },
  };

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-6">Selected Work</h2>
          <div className="w-24 h-1 bg-accent"></div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${project.title}`}
              onClick={() => openProject(project)}
              onKeyDown={(e) => {
                if (e.target !== e.currentTarget) return;
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openProject(project);
                }
              }}
              className="group relative flex flex-col cursor-pointer border border-muted p-5 sm:p-6 md:p-8 hover:border-accent focus-visible:border-accent focus-visible:outline-none transition-colors duration-300"
            >
              <div className="mb-6">
                {project.category && (
                  <p className="text-xs uppercase tracking-widest text-muted mb-3">
                    {project.category}
                  </p>
                )}
                <h3 className="text-xl sm:text-2xl font-bold mb-3 break-words group-hover:text-accent transition-colors duration-300">
                  {project.title}
                </h3>
                {project.tagline && (
                  <p className="text-foreground italic mb-3">{project.tagline}</p>
                )}
                <p className="text-muted leading-relaxed">{project.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech: string) => (
                  <span key={tech} className="px-3 py-1 text-xs sm:text-sm border border-muted text-muted">
                    {tech}
                  </span>
                ))}
              </div>

              <div
                className="mt-auto flex flex-wrap gap-x-5 gap-y-3"
                onClick={(e) => e.stopPropagation()}
              >
                <button onClick={() => openProject(project)} className={linkClass}>
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                {project.link && (
                  <a href={project.link} className={linkClass} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
                {project.links?.map((extra) => (
                  <a key={extra.url} href={extra.url} className={linkClass} target="_blank" rel="noopener noreferrer">
                    <Globe className="w-4 h-4" />
                    <span>{extra.label}</span>
                  </a>
                ))}
                {project.github && (
                  <a href={project.github} className={linkClass} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>

              <motion.div
                className="absolute inset-0 border border-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                initial={false}
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {selectedProject && (
        <ProjectModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedProject(null);
          }}
          project={selectedProject}
        />
      )}
    </section>
  );
}
