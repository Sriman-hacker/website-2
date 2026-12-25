import { EDUCATION, PROFILE } from '../data/profile';

export function ProfileEducationSection() {
  return (
    <>
      <section id="profile" className="surface-ivory journal-section journal-section--flush-top" aria-labelledby="profile-title">
        <div className="container">
          <div className="grid-12">
            <div className="rail">
              <p className="margin-label">
                <span className="margin-num">01</span>
                Academic profile
              </p>
            </div>
            <div className="content-narrow">
              <h2 id="profile-title" className="sr-only">
                Academic profile
              </h2>
              <p className="profile-lead">{PROFILE.profileParagraph}</p>

              <dl className="profile-facts">
                <div>
                  <dt>ORCID</dt>
                  <dd>
                    <a className="inline-link tabular" href={PROFILE.orcid} target="_blank" rel="noopener noreferrer">
                      {PROFILE.orcidId}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Profiles</dt>
                  <dd>
                    <a className="inline-link" href={PROFILE.scholar} target="_blank" rel="noopener noreferrer">
                      Google Scholar
                    </a>
                    {' · '}
                    <a className="inline-link" href={PROFILE.sites} target="_blank" rel="noopener noreferrer">
                      Google Sites
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Membership</dt>
                  <dd>Life Member, SSRA, Chennai</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="education" className="surface-ivory journal-section" aria-labelledby="education-title">
        <div className="container">
          <div className="grid-12" style={{ marginBottom: 'var(--sp-3)' }}>
            <div className="rail">
              <p className="margin-label">
                <span className="margin-num">02</span>
                Education
              </p>
            </div>
            <div className="content">
              <h2 id="education-title" className="display-h2">
                Qualifications chronology
              </h2>
            </div>
          </div>

          <ol className="chronology">
            {EDUCATION.map((entry) => (
              <li key={`${entry.year}-${entry.degree}`} className="chronology__row">
                <span className="chronology__year">{entry.year}</span>
                <div className="chronology__body">
                  <h3 className="chronology__title">
                    {entry.degree}
                    {entry.field ? ` — ${entry.field}` : ''}
                  </h3>
                  {entry.score !== undefined && (
                    <span className="chronology__score">{entry.score.toFixed(entry.score % 1 === 0 ? 1 : 2)}%</span>
                  )}
                  <p className="chronology__meta">
                    {entry.institution} · {entry.status}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
