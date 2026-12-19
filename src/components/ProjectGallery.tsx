import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import ExpandableProjectDialog from './ExpandableProjectDialog';
import './ProjectGallery.css';

type Project = {
  name: string;
  category: string;
  summary: string;
  stack: string;
  source: string;
  live: string;
  detail: string;
  featured?: boolean;
};

type FilterKey = 'all' | 'systems' | 'web' | 'ml';

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'systems', label: 'Systems' },
  { key: 'web', label: 'Web & Events' },
  { key: 'ml', label: 'ML & IoT' },
];

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === 'all') return true;
  const hay = `${project.category} ${project.stack}`.toLowerCase();
  if (filter === 'systems') return hay.includes('rust') || hay.includes('distributed');
  if (filter === 'web') return hay.includes('hackathon') || hay.includes('website');
  return hay.includes('machine learning') || hay.includes('iot') || hay.includes('sensor');
}

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  const [filter, setFilter] = useState<FilterKey>('all');
  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    function onOpenProject(event: Event) {
      const name = (event as CustomEvent<string>).detail;
      const found = projects.find(p => p.name === name);
      if (found) {
        setFilter('all');
        setActive(found);
      }
    }
    window.addEventListener('portfolio:open-project', onOpenProject);
    return () =>
      window.removeEventListener('portfolio:open-project', onOpenProject);
  }, [projects]);

  const visibleProjects = useMemo(
    () => projects.filter(p => matchesFilter(p, filter)),
    [projects, filter]
  );

  return (
    <>
      <div className="gallery-guide">
        <div className="gallery-filters" role="group" aria-label="Filter projects">
          {FILTERS.map(item => {
            const count = projects.filter(p => matchesFilter(p, item.key)).length;
            return (
              <button
                key={item.key}
                type="button"
                className={`gallery-filter-btn${filter === item.key ? ' is-active' : ''}`}
                aria-pressed={filter === item.key}
                onClick={() => setFilter(item.key)}
              >
                {item.label}
                <span>{String(count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>
        <span>
          Select a project to look inside <ArrowUpRight size={13} />
        </span>
      </div>
      <div className="project-collage">
        {visibleProjects.map((project, index) => (
          <article
            className={`collage-item${project.featured ? ' collage-item--featured' : ''}`}
            key={project.name}
            data-reveal
            data-reveal-delay={(index % 2) * 70}
          >
            <motion.div
              className="collage-card"
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ borderRadius: 12, cursor: 'pointer' }}
              onClick={() => setActive(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActive(project);
                }
              }}
              tabIndex={0}
              role="button"
              aria-haspopup="dialog"
              aria-label={`Explore ${project.name}`}
            >
              <span className="card-meta">
                <span className="card-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="card-category">
                  {project.category}
                </span>
                <span className="card-open" aria-hidden="true">
                  <ArrowUpRight size={19} />
                </span>
              </span>
              <div className="card-body">
                <h3>{project.name}</h3>
                {project.summary && (
                  <p
                    className="collage-summary"
                    id={`project-summary-${index}`}
                  >
                    {project.summary}
                  </p>
                )}
              </div>
              <span className="card-footer">
                <span className="card-tools">
                  {project.stack
                    .split(' · ')
                    .filter(Boolean)
                    .map(tool => (
                      <span key={tool}>{tool}</span>
                    ))}
                </span>
                <span className="card-details-label">
                  View project <ArrowUpRight size={13} />
                </span>
              </span>
            </motion.div>
          </article>
        ))}
      </div>
      <AnimatePresence>
        {active && (
          <ExpandableProjectDialog
            key={active.name}
            labelledBy={`project-title-${active.name}`}
            onClose={close}
          >
            <div className="project-dialog-content">
              <div className="project-dialog-top">
                <span className="micro-label">
                  PROJECT / <span>{active.category}</span>
                </span>
                <button
                  className="dialog-close"
                  onClick={close}
                  aria-label="Close project"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="project-dialog-body">
                <span className="eyebrow">A CLOSER LOOK</span>
                <h2 id={`project-title-${active.name}`}>
                  {active.name}
                </h2>
                <div className="project-dialog-details">
                  {active.detail && <p>{active.detail}</p>}
                  {active.featured && !active.detail && (
                    <p>For a walkthrough of {active.name}, get in touch.</p>
                  )}
                  {active.stack && (
                    <div className="dialog-tools">
                      <span className="micro-label">BUILT WITH</span>
                      <p>{active.stack}</p>
                    </div>
                  )}
                  <div className="dialog-links">
                    {active.live && (
                      <a
                        className="primary-link"
                        href={active.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open live project <ArrowUpRight size={16} />
                      </a>
                    )}
                    {active.source && (
                      <a
                        className="text-link"
                        href={active.source}
                        target="_blank"
                        rel="noreferrer"
                      >
                        View source <ArrowUpRight size={16} />
                      </a>
                    )}
                    {active.featured && !active.live && !active.source && (
                      <a
                        className="primary-link"
                        href="mailto:dineshyr2904@gmail.com?subject=Exaprop%20project"
                      >
                        Ask me about {active.name} <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </ExpandableProjectDialog>
        )}
      </AnimatePresence>
    </>
  );
}
