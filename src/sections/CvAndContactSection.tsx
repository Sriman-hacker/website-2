import { Download, Eye } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CopyButton } from '../components/ui/CopyButton';
import { CV_PDF_PATH, EDUCATION, PROFILE } from '../data/profile';
import { RECORD_WALL_CATEGORIES } from '../data/records';

export function CvAndContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus(`Your email client should open a draft addressed to ${PROFILE.email}.`);
  };

  return (
    <>
      <section id="cv-preview" className="surface-ivory journal-section" aria-labelledby="cv-title">
        <div className="container">
          <div className="grid-12">
            <div className="rail">
              <p className="margin-label">
                <span className="margin-num">11</span>
                Curriculum vitae
              </p>
            </div>
            <div className="content">
              <div className="cv-preview-layout">
                {/* Typeset public academic preview of page 1 — private personal IDs omitted */}
                <div className="cv-sheet-preview" aria-label="Public summary preview of curriculum vitae">
                  <div className="cv-sheet-preview__head">
                    <h3>{PROFILE.name}</h3>
                    <p>{PROFILE.qualifications.join(', ')}</p>
                    <p>
                      {PROFILE.designation}, {PROFILE.institution}
                    </p>
                    <p>{PROFILE.email}</p>
                  </div>
                  <div className="cv-sheet-preview__sec">
                    <h4>Education</h4>
                    <ul>
                      {EDUCATION.slice(0, 4).map((e) => (
                        <li key={e.degree}>
                          {e.year}: {e.degree} — {e.institution}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="cv-sheet-preview__sec">
                    <h4>Verified output summary</h4>
                    <ul>
                      {RECORD_WALL_CATEGORIES.map((c) => (
                        <li key={c.id} className="tabular">
                          {c.count}+ {c.shortLabel}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h2 id="cv-title" className="display-h2">
                    Academic CV
                  </h2>
                  <p className="measure" style={{ marginTop: 16, color: 'var(--muted-light)' }}>
                    View the printable web edition containing public academic records, or download
                    the supplied source PDF (<code>Bio-Data-of-D-Harikesavan.pdf</code>). Personal
                    identifiers such as home address, phone number, date of birth, father’s name and
                    APAAR ID are withheld from the web pages.
                  </p>
                  <div className="cv-actions-stack">
                    <a href={CV_PDF_PATH} download className="btn-ivory-primary">
                      <Download size={16} aria-hidden="true" />
                      Download PDF
                    </a>
                    <Link to="/cv" className="btn-ivory-outline">
                      <Eye size={16} aria-hidden="true" />
                      View printable CV
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="surface-ivory journal-section" aria-labelledby="contact-title">
        <div className="container">
          <div className="grid-12">
            <div className="rail">
              <p className="margin-label">
                <span className="margin-num">12</span>
                Contact
              </p>
            </div>
            <div className="content">
              <h2 id="contact-title" className="display-h2">
                Correspondence
              </h2>

              <div className="contact-grid" style={{ marginTop: 'var(--sp-3)' }}>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="contact-form__row">
                    <div className="contact-field">
                      <label htmlFor="v2-name">Name</label>
                      <input
                        id="v2-name"
                        type="text"
                        required
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div className="contact-field">
                      <label htmlFor="v2-email">Email</label>
                      <input
                        id="v2-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="contact-field">
                    <label htmlFor="v2-subject">Subject</label>
                    <input
                      id="v2-subject"
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="v2-message">Message</label>
                    <textarea
                      id="v2-message"
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
                    <button type="submit" className="btn-ivory-primary">
                      Compose email
                    </button>
                    <span className="contact-status" role="status">
                      {status}
                    </span>
                  </div>
                </form>

                <div>
                  <p className="lead-copy" style={{ color: 'var(--deep-navy)' }}>
                    Available for doctoral research collaboration, academic conferences, edited
                    volumes and scholarly correspondence.
                  </p>
                  <p style={{ marginTop: 20 }}>
                    <a className="inline-link" style={{ fontSize: '1.15rem' }} href={`mailto:${PROFILE.email}`}>
                      {PROFILE.email}
                    </a>
                  </p>
                  <div style={{ marginTop: 14, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <CopyButton text={PROFILE.email} label="Copy email" />
                  </div>
                  <dl style={{ marginTop: 28, display: 'grid', gap: 10 }}>
                    <div>
                      <dt className="margin-label">Institution</dt>
                      <dd>{PROFILE.institution}</dd>
                    </div>
                    <div>
                      <dt className="margin-label">Identifiers</dt>
                      <dd style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 16px' }}>
                        <a className="inline-link" href={PROFILE.orcid} target="_blank" rel="noopener noreferrer">
                          ORCID
                        </a>
                        <a className="inline-link" href={PROFILE.scholar} target="_blank" rel="noopener noreferrer">
                          Google Scholar
                        </a>
                        <a className="inline-link" href={PROFILE.sites} target="_blank" rel="noopener noreferrer">
                          Google Sites
                        </a>
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
