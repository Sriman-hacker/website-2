import { useState } from 'react';
import { Link } from 'react-router-dom';
import { EXPERTISE_GROUPS, PROFILE } from '../data/profile';
import {
  CREDENTIALS,
  PAPERS_PRESENTED,
  PARTICIPATED_PROGRAMMES,
  PATENT_APPLICATIONS,
  unique,
} from '../data/records';

const YEARS = unique(PAPERS_PRESENTED.map((p) => p.year)).sort((a, b) => b - a);

export function ConferencesActivitiesExpertiseSection() {
  const [showAllConfs, setShowAllConfs] = useState(false);
  const [showAllProgs, setShowAllProgs] = useState(false);

  const yearsToShow = showAllConfs ? YEARS : YEARS.slice(0, 2);

  return (
    <>
      <section id="conferences" className="surface-ivory journal-section" aria-labelledby="conf-title">
        <div className="container">
          <div className="grid-12" style={{ marginBottom: 'var(--sp-3)' }}>
            <div className="rail">
              <p className="margin-label">
                <span className="margin-num">08</span>
                Conferences
              </p>
            </div>
            <div className="content">
              <h2 id="conf-title" className="display-h2">
                Papers presented ({PAPERS_PRESENTED.length})
              </h2>
              <p className="measure" style={{ marginTop: 12, color: 'var(--muted-light)' }}>
                Grouped by year. Only events explicitly named National or International in the
                source CV are labeled accordingly; others are marked Unspecified.
              </p>
            </div>
          </div>

          <div className="grid-12">
            <div className="rail" aria-hidden="true" />
            <div className="content">
              {yearsToShow.map((yr) => {
                const rows = PAPERS_PRESENTED.filter((p) => p.year === yr);
                return (
                  <div key={yr} className="conf-group">
                    <h3 className="conf-year-head">{yr}</h3>
                    <table className="conf-table">
                      <thead>
                        <tr>
                          <th>Paper title</th>
                          <th>Institution</th>
                          <th>Level</th>
                          <th>Date</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((p) => (
                          <tr key={p.id}>
                            <td>{p.title}</td>
                            <td>{p.institution}</td>
                            <td>{p.level}</td>
                            <td>{p.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 'var(--sp-3)' }}>
                <button
                  type="button"
                  className="btn-ivory-outline"
                  onClick={() => setShowAllConfs((v) => !v)}
                >
                  {showAllConfs
                    ? 'Show recent years (2025–2026)'
                    : `Show all ${YEARS.length} years (2021–2026)`}
                </button>
                <Link to="/archive?type=Papers+presented" className="btn-ivory-primary">
                  Filter in archive
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="activities" className="surface-ivory journal-section" aria-labelledby="activities-title">
        <div className="container">
          <div className="grid-12" style={{ marginBottom: 'var(--sp-3)' }}>
            <div className="rail">
              <p className="margin-label">
                <span className="margin-num">09</span>
                Patents &amp; activities
              </p>
            </div>
            <div className="content">
              <h2 id="activities-title" className="display-h2">
                Patents, programmes &amp; credentials
              </h2>
            </div>
          </div>

          <div className="grid-12">
            <div className="rail">
              <p className="margin-label">Published patent applications</p>
            </div>
            <div className="content">
              <div className="dated-list">
                {PATENT_APPLICATIONS.map((pat) => (
                  <article key={pat.id} className="dated-item">
                    <span className="dated-item__date">{pat.year}</span>
                    <div>
                      <h4>{pat.title}</h4>
                      <p>
                        {pat.statusLabel} · Application No. {pat.applicationNumber} · Patent Office
                        Journal {pat.journalNo}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="grid-12" style={{ marginTop: 'var(--sp-4)' }}>
            <div className="rail">
              <p className="margin-label">
                Attended programmes ({PARTICIPATED_PROGRAMMES.length})
              </p>
            </div>
            <div className="content">
              <div className="dated-list">
                {(showAllProgs ? PARTICIPATED_PROGRAMMES : PARTICIPATED_PROGRAMMES.slice(0, 6)).map(
                  (prog) => (
                    <article key={prog.id} className="dated-item">
                      <span className="dated-item__date">{prog.date}</span>
                      <div>
                        <h4>{prog.programme}</h4>
                        <p>
                          {prog.kind} · {prog.organiser}
                        </p>
                      </div>
                    </article>
                  )
                )}
              </div>
              <button
                type="button"
                className="btn-ivory-outline"
                style={{ marginTop: 18 }}
                onClick={() => setShowAllProgs((v) => !v)}
              >
                {showAllProgs
                  ? 'Show latest 6 programmes'
                  : `Show all ${PARTICIPATED_PROGRAMMES.length} attended programmes`}
              </button>
            </div>
          </div>

          <div className="grid-12" style={{ marginTop: 'var(--sp-4)' }}>
            <div className="rail">
              <p className="margin-label">Credentials &amp; membership</p>
            </div>
            <div className="content">
              <div className="dated-list">
                {CREDENTIALS.map((cred) => (
                  <article key={cred.title} className="dated-item">
                    <span className="dated-item__date">{cred.date}</span>
                    <div>
                      <h4>{cred.title}</h4>
                      <p>
                        {cred.issuer} · {cred.detail}
                      </p>
                    </div>
                  </article>
                ))}
                <article className="dated-item">
                  <span className="dated-item__date">Active</span>
                  <div>
                    <h4>{PROFILE.membership}</h4>
                    <p>Professional academic body</p>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="expertise" className="surface-ivory journal-section" aria-labelledby="expertise-title">
        <div className="container">
          <div className="grid-12" style={{ marginBottom: 'var(--sp-3)' }}>
            <div className="rail">
              <p className="margin-label">
                <span className="margin-num">10</span>
                Expertise
              </p>
            </div>
            <div className="content">
              <h2 id="expertise-title" className="display-h2">
                Research &amp; analytical skills
              </h2>
            </div>
          </div>

          <div className="grid-12">
            <div className="rail" aria-hidden="true" />
            <div className="content">
              <div className="expertise-cols">
                {EXPERTISE_GROUPS.map((group) => (
                  <div key={group.heading} className="expertise-col">
                    <h3>{group.heading}</h3>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
