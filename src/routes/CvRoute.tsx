import { Download, Printer } from 'lucide-react';
import { useEffect } from 'react';
import { CV_PDF_PATH, EDUCATION, EXPERTISE_GROUPS, PROFILE } from '../data/profile';
import { EDITED_CHAPTERS, JOURNAL_ARTICLES, PROCEEDINGS } from '../data/publications';
import {
  CREDENTIALS,
  PAPERS_PRESENTED,
  PARTICIPATED_PROGRAMMES,
  PATENT_APPLICATIONS,
  RECORD_WALL_CATEGORIES,
} from '../data/records';
import { setPageMeta } from '../lib/utils';

export default function CvRoute() {
  useEffect(() => {
    setPageMeta(
      `Curriculum vitae | ${PROFILE.name}`,
      'Printable public academic curriculum vitae of D. Harikesavan, M.Com., Ph.D. Scholar (Full Time) in Commerce at Presidency College, Chennai.',
      '/cv'
    );
  }, []);

  return (
    <div className="surface-ivory subpage">
      <div className="container">
        <div
          className="cv-actions"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 12,
            maxWidth: '210mm',
            margin: '0 auto 24px',
          }}
        >
          <p className="margin-label">
            Public web edition — private personal IDs omitted
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="btn-ivory-outline" onClick={() => window.print()}>
              <Printer size={16} aria-hidden="true" />
              Print
            </button>
            <a href={CV_PDF_PATH} download className="btn-ivory-primary">
              <Download size={16} aria-hidden="true" />
              Download PDF
            </a>
          </div>
        </div>

        <article className="cv-paper">
          <header>
            <h1>{PROFILE.name}</h1>
            <p style={{ marginTop: 6, fontWeight: 500 }}>{PROFILE.qualifications.join(', ')}</p>
            <p style={{ marginTop: 4, color: 'var(--muted-light)' }}>
              {PROFILE.designation} · {PROFILE.institution}
              <br />
              <a className="inline-link" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
            </p>
            <p style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: '4px 16px', fontSize: '0.875rem' }}>
              <a className="inline-link" href={PROFILE.orcid} target="_blank" rel="noopener noreferrer">
                ORCID: {PROFILE.orcidId}
              </a>
              <a className="inline-link" href={PROFILE.scholar} target="_blank" rel="noopener noreferrer">
                Google Scholar
              </a>
              <a className="inline-link" href={PROFILE.sites} target="_blank" rel="noopener noreferrer">
                Google Sites
              </a>
            </p>
          </header>

          <section>
            <h2>Academic Profile</h2>
            <p style={{ fontSize: '0.95rem', lineHeight: 1.55 }}>{PROFILE.profileParagraph}</p>
          </section>

          <section>
            <h2>Educational Qualification</h2>
            {EDUCATION.map((e) => (
              <div key={`${e.degree}-${e.year}`} className="cv-paper__row">
                <span className="tabular" style={{ fontWeight: 600 }}>{e.year}</span>
                <div>
                  <strong>
                    {e.degree}
                    {e.field ? ` (${e.field})` : ''}
                  </strong>
                  {e.score !== undefined ? `, ${e.score}%` : ''}
                  <br />
                  <span style={{ color: 'var(--muted-light)' }}>
                    {e.institution} — {e.status}
                  </span>
                </div>
              </div>
            ))}
          </section>

          <section>
            <h2>Verified Record Summary</h2>
            <ul>
              {RECORD_WALL_CATEGORIES.map((c) => (
                <li key={c.id} className="tabular">
                  <strong>{c.count}+</strong> {c.label}
                </li>
              ))}
              <li>
                <strong>{PARTICIPATED_PROGRAMMES.length}</strong> Seminars, conferences, workshops,
                webinars and FDPs attended (detailed records)
              </li>
            </ul>
          </section>

          <section>
            <h2>Journal Articles ({JOURNAL_ARTICLES.length})</h2>
            <ul>
              {JOURNAL_ARTICLES.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong>. {p.venue}, ISSN {p.issn}, {p.dateLabel}, pp. {p.pages}
                  {p.indexed ? ` (${p.indexed})` : ''}.
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Chapters in Edited Books ({EDITED_CHAPTERS.length})</h2>
            <ul>
              {EDITED_CHAPTERS.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong>. In {p.venue}, {p.publisher}, ISBN {p.isbn}, {p.dateLabel}, pp. {p.pages}.
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Conference Proceedings ({PROCEEDINGS.length})</h2>
            <ul>
              {PROCEEDINGS.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong>. {p.venue}, {p.publisher}, ISBN {p.isbn}
                  {p.year ? `, ${p.dateLabel}` : ''}, pp. {p.pages}.
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Papers Presented ({PAPERS_PRESENTED.length})</h2>
            <ul>
              {PAPERS_PRESENTED.map((p) => (
                <li key={p.id}>
                  <strong>{p.title}</strong>. {p.event}, {p.institution}, {p.date}
                  {p.level !== 'Unspecified' ? ` (${p.level})` : ''}.
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Published Patent Applications ({PATENT_APPLICATIONS.length})</h2>
            <ul>
              {PATENT_APPLICATIONS.map((pat) => (
                <li key={pat.id}>
                  <strong>{pat.title}</strong>. Application No. {pat.applicationNumber}, Patent
                  Office Journal {pat.journalNo}.
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Programmes Attended ({PARTICIPATED_PROGRAMMES.length})</h2>
            <ul>
              {PARTICIPATED_PROGRAMMES.map((pg) => (
                <li key={pg.id}>
                  <strong>{pg.programme}</strong>. {pg.title}, {pg.organiser}, {pg.date}.
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2>Technical Credentials &amp; Membership</h2>
            <ul>
              {CREDENTIALS.map((c) => (
                <li key={c.title}>
                  <strong>{c.title}</strong>. {c.issuer}, {c.detail}, {c.date}.
                </li>
              ))}
              <li>
                <strong>{PROFILE.membership}</strong>
              </li>
            </ul>
          </section>

          <section>
            <h2>Areas of Expertise</h2>
            <p style={{ fontSize: '0.95rem' }}>
              {EXPERTISE_GROUPS.flatMap((g) => g.items).join(' · ')}
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
