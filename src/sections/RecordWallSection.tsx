import { ChevronDown, ChevronUp } from 'lucide-react';
import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { JournalCount } from '../components/ui/JournalCount';
import { ALL_WALL_RECORDS, RECORD_WALL_CATEGORIES } from '../data/records';
import type { RecordWallItem } from '../data/types';
import { gsap, isDesktopPointer, prefersReducedMotion, ScrollTrigger, supportsWebGL2, useGSAP } from '../lib/motion';

const RecordWall3D = lazy(() => import('../components/three/RecordWall3D'));

class WallBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError = () => ({ failed: true });
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function RecordWallSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<RecordWallItem>(ALL_WALL_RECORDS[0]);
  const [selected, setSelected] = useState<RecordWallItem | null>(ALL_WALL_RECORDS[0]);
  const [listOpen, setListOpen] = useState(false);
  const [inView, setInView] = useState(false);
  const [settled, setSettled] = useState(prefersReducedMotion);
  const [use3D] = useState(() => supportsWebGL2 && isDesktopPointer());

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '8% 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useGSAP(
    () => {
      if (!sectionRef.current) return;
      if (prefersReducedMotion) {
        setSettled(true);
        return;
      }
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 78%',
        once: true,
        onEnter: () => {
          setSettled(true);
          gsap.fromTo(
            '.rw-mark__sheet',
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.55,
              stagger: 0.018,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        },
      });
    },
    { scope: sectionRef }
  );

  const displayed = active || selected || ALL_WALL_RECORDS[0];

  const flatSvgWall = (
    <div className="rw-svg-grid" role="group" aria-label="Verified record marks">
      {RECORD_WALL_CATEGORIES.map((cat) => (
        <div key={cat.id}>
          <div className="rw-col-head">
            <span>{cat.shortLabel}</span>
            <span className="tabular">
              {cat.records.length}/{cat.count}
            </span>
          </div>
          <div className="rw-marks-grid">
            {cat.records.map((rec) => (
              <button
                key={rec.id}
                type="button"
                className={`rw-mark ${selected?.id === rec.id ? 'is-selected' : ''}`}
                aria-label={`${rec.categoryLabel}: ${rec.title} (${rec.year})`}
                aria-pressed={selected?.id === rec.id}
                onMouseEnter={() => setActive(rec)}
                onFocus={() => setActive(rec)}
                onClick={() => {
                  setSelected(rec);
                  setActive(rec);
                }}
              >
                <span className="rw-mark__sheet" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section
      id="record-wall"
      ref={sectionRef}
      className="record-wall surface-dark"
      aria-labelledby="record-wall-title"
    >
      <div className="container">
        <div className="grid-12">
          <div className="rail">
            <p className="margin-label">
              <span className="margin-num">05</span>
              Record Wall
            </p>
          </div>
          <div className="content">
            <p className="record-wall__eyebrow">One mark for every verified record</p>
            <h2 id="record-wall-title" className="record-wall__title">
              Scholarly output, counted sheet by sheet.
            </h2>
            <p className="record-wall__lead">
              Every gold page mark represents one verified record present in D. Harikesavan’s source
              CV. Hover, focus or tap a mark to inspect its title, year and identifier.
            </p>
          </div>
        </div>

        {/* Exact four verified statistics */}
        <div className="rw-stats">
          {RECORD_WALL_CATEGORIES.map((cat, idx) => (
            <div key={cat.id}>
              <JournalCount value={cat.count} delay={idx * 0.08} trigger={settled} />
              <p className="rw-stat__desc">{cat.label}</p>
            </div>
          ))}
        </div>

        {/* Signature 3D sheet scene on desktop WebGL2, flat accessible SVG marks everywhere */}
        <div ref={stageRef} className="rw-stage-shell">
          {use3D && (
            <WallBoundary fallback={null}>
              <Suspense fallback={null}>
                <RecordWall3D
                  categories={RECORD_WALL_CATEGORIES}
                  live={inView}
                  settled={settled}
                  selectedId={displayed.id}
                  onHover={(item) => {
                    if (item) setActive(item);
                  }}
                  onSelect={(item) => {
                    setSelected(item);
                    setActive(item);
                  }}
                />
              </Suspense>
            </WallBoundary>
          )}
          <div style={{ marginTop: use3D ? 16 : 0 }}>{flatSvgWall}</div>
        </div>

        {/* Live accessible readout */}
        <div className="rw-readout" aria-live="polite">
          <div>
            <p className="rw-readout__cat">{displayed.categoryLabel}</p>
            <p className="rw-readout__title">{displayed.title}</p>
            <p className="rw-readout__meta">{displayed.venue}</p>
          </div>
          <div className="rw-readout__meta">
            <span>{displayed.year}</span>
            {displayed.identifier ? ` · ${displayed.identifier}` : ''}
          </div>
        </div>

        {/* Expandable plain-text record list */}
        <div className="rw-list-toggle">
          <span className="margin-label tabular">
            Showing {ALL_WALL_RECORDS.length} marks backed 1:1 by {ALL_WALL_RECORDS.length} verified records
          </span>
          <button
            type="button"
            className="btn-secondary"
            aria-expanded={listOpen}
            onClick={() => setListOpen((v) => !v)}
          >
            {listOpen ? 'Hide readable record list' : 'Read all 32 records as a list'}
            {listOpen ? <ChevronUp size={16} aria-hidden="true" /> : <ChevronDown size={16} aria-hidden="true" />}
          </button>
        </div>

        {listOpen && (
          <div className="rw-list">
            {RECORD_WALL_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <h3>
                  {cat.shortLabel} ({cat.records.length})
                </h3>
                <ul>
                  {cat.records.map((rec) => (
                    <li key={rec.id}>
                      <span>{rec.title}</span>
                      <span>{rec.year}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
