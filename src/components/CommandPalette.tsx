import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Check,
  Compass,
  Copy,
  FileText,
  Grid,
  Search,
  Terminal,
  X,
} from 'lucide-react';
import {
  email,
  github,
  linkedin,
  navigation,
  projects,
} from '../data/portfolioData';
import './CommandPalette.css';

interface CommandItem {
  id: string;
  group: 'Sections' | 'Projects' | 'Actions';
  label: string;
  hint: string;
  keywords: string;
  run: () => void;
}

export default function CommandPalette({
  open,
  onClose,
  blueprint,
  onToggleBlueprint,
}: {
  open: boolean;
  onClose: () => void;
  blueprint: boolean;
  onToggleBlueprint: () => void;
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClose = useCallback(() => {
    setQuery('');
    setActiveIndex(0);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  const items: CommandItem[] = useMemo(() => {
    const jumpTo = (id: string) => {
      handleClose();
      const target = document.getElementById(id);
      if (target) {
        window.history.pushState(null, '', `#${id}`);
        target.scrollIntoView({
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
            .matches
            ? 'instant'
            : 'smooth',
        });
      }
    };

    const sectionItems: CommandItem[] = navigation.map((name, i) => ({
      id: `section-${name.toLowerCase()}`,
      group: 'Sections',
      label: `Go to ${name}`,
      hint: `0${i + 1}`,
      keywords: `${name} section navigate`,
      run: () => jumpTo(name.toLowerCase()),
    }));

    const projectItems: CommandItem[] = projects.map(project => ({
      id: `project-${project.name}`,
      group: 'Projects',
      label: project.name,
      hint: project.stack || project.category,
      keywords: `${project.name} ${project.category} ${project.stack}`,
      run: () => {
        jumpTo('work');
        window.dispatchEvent(
          new CustomEvent('portfolio:open-project', { detail: project.name })
        );
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'action-blueprint',
        group: 'Actions',
        label: blueprint
          ? 'Disable Blueprint Grid Overlay'
          : 'Enable Blueprint Grid Overlay',
        hint: 'Shift + B',
        keywords: 'blueprint grid wireframe architecture inspect',
        run: () => {
          onToggleBlueprint();
          handleClose();
        },
      },
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copied ? 'Email Copied!' : `Copy Email (${email})`,
        hint: 'Clipboard',
        keywords: 'email mail contact copy',
        run: async () => {
          try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            window.setTimeout(() => {
              setCopied(false);
              handleClose();
            }, 650);
          } catch {
            handleClose();
          }
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        label: 'Open GitHub Profile',
        hint: 'External',
        keywords: 'github code repositories',
        run: () => {
          window.open(github, '_blank', 'noopener,noreferrer');
          handleClose();
        },
      },
      {
        id: 'action-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn Profile',
        hint: 'External',
        keywords: 'linkedin profile connect',
        run: () => {
          window.open(linkedin, '_blank', 'noopener,noreferrer');
          handleClose();
        },
      },
      {
        id: 'action-resume',
        group: 'Actions',
        label: 'Open Résumé (PDF)',
        hint: 'PDF',
        keywords: 'resume cv pdf',
        run: () => {
          window.open('/resume.pdf', '_blank', 'noopener,noreferrer');
          handleClose();
        },
      },
    ];

    return [...actionItems, ...projectItems, ...sectionItems];
  }, [blueprint, copied, handleClose, onToggleBlueprint]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      item =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex(i => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex(i =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, handleClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="cmd-backdrop"
      role="presentation"
      onClick={e => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        data-lenis-prevent
      >
        <div className="cmd-header">
          <Search size={16} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Jump to section, open project, or toggle blueprint..."
            value={query}
            onChange={e => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            aria-label="Search commands"
          />
          <button
            type="button"
            className="cmd-close"
            onClick={handleClose}
            aria-label="Close command palette"
          >
            <X size={15} />
          </button>
        </div>

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching commands for “{query}”.</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`cmd-item${idx === activeIndex ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={item.run}
              >
                <span className="cmd-item-left">
                  <span className="cmd-item-icon" aria-hidden="true">
                    {item.id === 'action-blueprint' ? (
                      <Grid size={14} />
                    ) : item.id === 'action-copy-email' ? (
                      copied ? (
                        <Check size={14} />
                      ) : (
                        <Copy size={14} />
                      )
                    ) : item.id === 'action-resume' ? (
                      <FileText size={14} />
                    ) : item.group === 'Projects' ? (
                      <Terminal size={14} />
                    ) : item.group === 'Sections' ? (
                      <Compass size={14} />
                    ) : (
                      <ArrowUpRight size={14} />
                    )}
                  </span>
                  <span className="cmd-item-label">{item.label}</span>
                </span>
                <span className="cmd-item-hint">{item.hint}</span>
              </button>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span>↑↓ Navigate</span>
          <span>↵ Execute</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
