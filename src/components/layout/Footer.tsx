import { Link } from 'react-router-dom';
import { CV_PDF_PATH, PROFILE } from '../../data/profile';
import { AudioToggle } from '../audio/AudioToggle';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="grid-12">
          <div className="rail">
            <p className="margin-label">
              <span className="margin-num">End</span>
              Closing page
            </p>
          </div>
          <div className="content">
            <p className="site-footer__brand">{PROFILE.name}</p>
            <p className="site-footer__role">
              {PROFILE.designation} · {PROFILE.institution}
            </p>
            <div className="site-footer__links">
              <Link to="/">Home</Link>
              <Link to="/publications">Publications</Link>
              <Link to="/archive">Archive</Link>
              <Link to="/cv">Curriculum vitae</Link>
              <a href={CV_PDF_PATH} download>
                Download CV (PDF)
              </a>
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            </div>
            <div className="site-footer__colophon">
              <span>
                © {new Date().getFullYear()} {PROFILE.name}. The Living Journal (Edition 2).
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
                <a href={PROFILE.orcid} target="_blank" rel="noopener noreferrer" className="inline-link-dark">
                  ORCID
                </a>
                <a href={PROFILE.scholar} target="_blank" rel="noopener noreferrer" className="inline-link-dark">
                  Google Scholar
                </a>
                <a href={PROFILE.sites} target="_blank" rel="noopener noreferrer" className="inline-link-dark">
                  Google Sites
                </a>
                <AudioToggle />
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
