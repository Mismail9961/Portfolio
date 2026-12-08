'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, ExternalLink, MapPin } from 'lucide-react';
import settings from '@/settings.json';

interface Experience {
  title: string;
  company: string;
  link?: string;
  workType: string;
  employmentType?: string;
  location: string;
  startDate: string;
  endDate?: string | null;
  current?: boolean;
  description: string;
  achievements?: string[];
  technologies?: string[];
}

const formatDate = (value: string) => {
  const [year, month] = value.split('-').map(Number);
  if (!year || !month) return value;
  return new Date(year, month - 1).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
};

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences: Experience[] = settings.experience;

  return (
    <section className="py-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold mb-4">Experience</h2>
          <div className="w-20 h-1 bg-accent"></div>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="group border-l-2 border-muted hover:border-accent pl-6 sm:pl-8 pb-2 relative transition-colors duration-300"
            >
              <div
                className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-accent transition-colors duration-300 ${
                  exp.current ? 'bg-accent' : 'bg-background group-hover:bg-accent'
                }`}
              />

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 md:gap-6 mb-4">
                <div className="min-w-0">
                  <h3 className="text-xl sm:text-2xl font-bold mb-2">{exp.title}</h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-muted text-sm sm:text-base">
                    <div className="flex items-center gap-2 min-w-0">
                      <Briefcase className="w-4 h-4 shrink-0" />
                      {exp.link ? (
                        <a
                          href={exp.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 hover:text-accent transition-colors duration-300"
                        >
                          <span>{exp.company}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span>{exp.company}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 min-w-0">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {exp.employmentType && (
                        <span className="px-2 py-0.5 text-xs sm:text-sm border border-muted text-muted">
                          {exp.employmentType}
                        </span>
                      )}
                      <span className="px-2 py-0.5 text-xs sm:text-sm border border-muted text-muted">
                        {exp.workType}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-muted text-sm sm:text-base shrink-0">
                  <Calendar className="w-4 h-4 shrink-0" />
                  <span>
                    {formatDate(exp.startDate)} - {exp.current || !exp.endDate ? 'Present' : formatDate(exp.endDate)}
                  </span>
                </div>
              </div>

              <p className="text-muted leading-relaxed mb-4">{exp.description}</p>

              {exp.achievements && exp.achievements.length > 0 && (
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Key Achievements:</h4>
                  <ul className="space-y-1">
                    {exp.achievements.map((achievement: string, i: number) => (
                      <li key={i} className="flex items-start gap-2 text-muted">
                        <span className="text-accent mt-1">▹</span>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {exp.technologies && exp.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech: string) => (
                    <span key={tech} className="px-3 py-1 text-xs sm:text-sm border border-muted text-muted">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
