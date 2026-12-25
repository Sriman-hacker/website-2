import { useState } from 'react';
import { TIMELINE_POSTS } from '../data/profile';

const MIN_YEAR = 2019;
const MAX_YEAR = 2027.2;
const SPAN = MAX_YEAR - MIN_YEAR;

export function ExperienceAxisSection() {
  const [selectedId, setSelectedId] = useState(TIMELINE_POSTS[TIMELINE_POSTS.length - 1].id);
  const selected = TIMELINE_POSTS.find((p) => p.id === selectedId) ?? TIMELINE_POSTS[0];

  return (
    <section id="experience" className="surface-ivory journal-section" aria-labelledby="experience-title">
      <div className="container">
        <div className="grid-12">
          <div className="rail">
            <p className="margin-label">
              <span className="margin-num">03</span>
              Academic journey
            </p>
          </div>
          <div className="content">
            <h2 id="experience-title" className="display-h2">
              Tenure &amp; study timeline
            </h2>
            <p className="measure" style={{ marginTop: 12, color: 'var(--muted-light)' }}>
              Each segment is scaled proportionally to its verified academic duration (2019–Present).
              Select a segment to read its record.
            </p>

            {/* Desktop horizontal time axis */}
            <div className="axis-desktop axis-wrap">
              <div className="axis-scale" aria-hidden="true">
                {[2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027].map((yr) => (
                  <span key={yr}>{yr}</span>
                ))}
              </div>
              <div className="axis-track" role="group" aria-label="Select an academic period">
                {TIMELINE_POSTS.map((post) => {
                  const leftPct = ((post.startYear - MIN_YEAR) / SPAN) * 100;
                  const widthPct = ((post.endYear - post.startYear) / SPAN) * 100;
                  const shortTitle =
                    post.id === 'hse'
                      ? 'HSE (Commerce)'
                      : post.id === 'bcom'
                        ? 'B.Com. (CS)'
                        : post.id === 'mcom'
                          ? 'M.Com. (General)'
                          : 'Ph.D. Scholar';
                  return (
                    <button
                      key={post.id}
                      type="button"
                      className={`axis-seg ${post.current ? 'axis-seg--current' : ''}`}
                      style={{ left: `${leftPct}%`, width: `calc(${widthPct}% - 4px)` }}
                      aria-pressed={selectedId === post.id}
                      aria-label={`${post.title}, ${post.periodLabel}`}
                      onClick={() => setSelectedId(post.id)}
                    >
                      <strong>{shortTitle}</strong>
                      <span>{post.periodLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="axis-detail" aria-live="polite">
                <p className="axis-detail__when">
                  {selected.periodLabel} · {selected.institution}, {selected.location}
                </p>
                <h3>{selected.title}</h3>
                <p>{selected.detail}</p>
              </div>
            </div>

            {/* Mobile vertical list */}
            <ol className="axis-mobile-list">
              {TIMELINE_POSTS.map((post) => (
                <li key={post.id} className="axis-mobile-item">
                  <span>{post.periodLabel}</span>
                  <h3>{post.title}</h3>
                  <p style={{ fontWeight: 500, color: 'var(--deep-navy)' }}>
                    {post.institution}, {post.location}
                  </p>
                  <p>{post.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
