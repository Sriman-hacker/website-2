import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { PROFILE } from '../../data/profile';
import { lockBody, scrollToIdOrTop } from '../../lib/motion';
import { AudioToggle } from '../audio/AudioToggle';

const PRIMARY_LINKS = [
  { to: '/publications', label: 'Publications', num: '01' },
  { to: '/archive', label: 'Archive', num: '02' },
  { to: '/cv', label: 'CV', num: '03' },
];

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    lockBody(drawerOpen);
    if (!drawerOpen) return;
    drawerRef.current?.querySelector('a')?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const goContact = (e: React.MouseEvent) => {
    e.preventDefault();
    setDrawerOpen(false);
    lockBody(false);
    if (pathname === '/') scrollToIdOrTop('contact');
    else navigate('/', { state: { section: 'contact' } });
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="topbar">
        <div className="topbar__inner">
          <Link to="/" className="topbar__brand" onClick={() => setDrawerOpen(false)}>
            <span className="topbar__brand-mark" aria-hidden="true">
              {PROFILE.monogram}
            </span>
            <span>{PROFILE.name}</span>
          </Link>

          <div className="topbar__right">
            <nav className="topbar__nav" aria-label="Primary">
              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className={pathname === item.to ? 'is-active' : undefined}
                >
                  {item.label}
                </Link>
              ))}
              <a href="/#contact" onClick={goContact}>
                Contact
              </a>
            </nav>

            <AudioToggle />

            <button
              ref={menuBtnRef}
              type="button"
              className="menu-btn"
              aria-expanded={drawerOpen}
              aria-controls="mobile-contents"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu size={18} aria-hidden="true" />
              <span>Contents</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            id="mobile-contents"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Journal contents"
            className="mobile-drawer"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mobile-drawer__head">
              <span className="margin-label" style={{ color: 'var(--gold)' }}>
                Contents — The Living Journal
              </span>
              <button
                type="button"
                className="audio-btn"
                aria-label="Close contents"
                onClick={() => {
                  setDrawerOpen(false);
                  menuBtnRef.current?.focus();
                }}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile contents">
              <ul className="mobile-drawer__list">
                <li>
                  <Link to="/" onClick={() => setDrawerOpen(false)}>
                    <span>Journal cover</span>
                    <span>00</span>
                  </Link>
                </li>
                {PRIMARY_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} onClick={() => setDrawerOpen(false)}>
                      <span>{item.label}</span>
                      <span>{item.num}</span>
                    </Link>
                  </li>
                ))}
                <li>
                  <a href="/#record-wall" onClick={(e) => {
                    e.preventDefault();
                    setDrawerOpen(false);
                    if (pathname === '/') scrollToIdOrTop('record-wall');
                    else navigate('/', { state: { section: 'record-wall' } });
                  }}>
                    <span>Record Wall</span>
                    <span>04</span>
                  </a>
                </li>
                <li>
                  <a href="/#contact" onClick={goContact}>
                    <span>Contact</span>
                    <span>05</span>
                  </a>
                </li>
              </ul>
            </nav>

            <div className="mobile-drawer__meta">
              <span>{PROFILE.designation}</span>
              <a href={`mailto:${PROFILE.email}`} style={{ color: 'var(--amber)' }}>
                {PROFILE.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
