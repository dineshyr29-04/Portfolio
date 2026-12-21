import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Maximize2, X } from 'lucide-react';
import ExpandableProjectDialog from './ExpandableProjectDialog';
import ProjectSchematic from './ProjectSchematic';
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
  if (filter === 'systems')
    return hay.includes('rust') || hay.includes('distributed');
  if (filter === 'web')
    return hay.includes('hackathon') || hay.includes('website');
  return (
    hay.includes('machine learning') ||
    hay.includes('iot') ||
    hay.includes('sensor')
  );
}

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Project | null>(null);
  const [filter, setFilter] = useState<FilterKey>('all');
  const [spotlightName, setSpotlightName] = useState<string>(
    projects[0]?.name ?? ''
  );
  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    function onOpenProject(event: Event) {
      const name = (event as CustomEvent<string>).detail;
      const found = projects.find(p => p.name === name);
      if (found) {
        setFilter('all');
        setSpotlightName(found.name);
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

  const spotlight =
    visibleProjects.find(p => p.name === spotlightName) ?? visibleProjects[0];
  const spotlightIdx = projects.findIndex(p => p.name === spotlight?.name);

  function handleFilterChange(nextFilter: FilterKey) {
    setFilter(nextFilter);
    const nextList = projects.filter(p => matchesFilter(p, nextFilter));
    if (nextList.length && !nextList.some(p => p.name === spotlightName)) {
      setSpotlightName(nextList[0].name);
    }
  }

  return (
    <>
      <div className="gallery-guide">
        <div
          className="gallery-filters"
          role="group"
          aria-label="Filter projects"
        >
          {FILTERS.map(item => {
            const count = projects.filter(p =>
              matchesFilter(p, item.key)
            ).length;
            return (
              <button
                key={item.key}
                type="button"
                className={`gallery-filter-btn${filter === item.key ? ' is-active' : ''}`}
                aria-pressed={filter === item.key}
                onClick={() => handleFilterChange(item.key)}
              >
                {item.label}
                <span>{String(count).padStart(2, '0')}</span>
              </button>
            );
          })}
        </div>
        <span>
          Select a project to inspect architecture{' '}
          <ArrowUpRight size={13} aria-hidden="true" />
        </span>
      </div>

      {spotlight && (
        <div className="project-spotlight" aria-label="Featured project stage">
          <div className="spotlight-visual">
            <div className="spotlight-visual-top">
              <span className="spotlight-code">
                SPEC / {String(spotlightIdx + 1).padStart(2, '0')}
              </span>
              <span className="spotlight-cat">{spotlight.category}</span>
            </div>
            <ProjectSchematic projectName={spotlight.name} />
            <button
              type="button"
              className="spotlight-expand-btn"
              onClick={() => setActive(spotlight)}
            >
              <Maximize2 size={13} aria-hidden="true" />
              Open full case study
            </button>
          </div>
          <div className="spotlight-info">
            <span className="micro-label">
              ACTIVE SPOTLIGHT · 0{spotlightIdx + 1} / 0{projects.length}
            </span>
            <h3>{spotlight.name}</h3>
            <p className="spotlight-summary">{spotlight.detail || spotlight.summary}</p>
            {spotlight.stack && (
              <div className="spotlight-stack">
                {spotlight.stack
                  .split(' · ')
                  .filter(Boolean)
                  .map(tool => (
                    <span key={tool}>{tool}</span>
                  ))}
              </div>
            )}
            <div className="spotlight-actions">
              {spotlight.live && (
                <a
                  className="spotlight-primary"
                  href={spotlight.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open live <ArrowUpRight size={15} />
                </a>
              )}
              {spotlight.source && (
                <a
                  className="spotlight-secondary"
                  href={spotlight.source}
                  target="_blank"
                  rel="noreferrer"
                >
                  View source <ArrowUpRight size={15} />
                </a>
              )}
              <button
                type="button"
                className="spotlight-secondary"
                onClick={() => setActive(spotlight)}
              >
                Read details
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="project-collage">
        {visibleProjects.map((project, index) => {
          const isSpotlight = spotlight?.name === project.name;
          return (
            <article
              className={`collage-item${isSpotlight ? ' is-spotlight' : ''}`}
              key={project.name}
              data-reveal
              data-reveal-delay={(index % 3) * 60}
            >
              <motion.div
                className="collage-card"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                style={{ borderRadius: 12, cursor: 'pointer' }}
                onClick={() => setSpotlightName(project.name)}
                onDoubleClick={() => setActive(project)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSpotlightName(project.name);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-pressed={isSpotlight}
                aria-label={`Inspect ${project.name}`}
              >
                <span className="card-meta">
                  <span className="card-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="card-category">{project.category}</span>
                  <span className="card-open" aria-hidden="true">
                    <ArrowUpRight size={18} />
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
                    {isSpotlight ? 'Selected' : 'Inspect'}{' '}
                    <ArrowUpRight size={13} />
                  </span>
                </span>
              </motion.div>
            </article>
          );
        })}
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
                <h2 id={`project-title-${active.name}`}>{active.name}</h2>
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
