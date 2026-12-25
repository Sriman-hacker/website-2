import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { setPageMeta } from '../lib/utils';

export default function NotFoundRoute() {
  useEffect(() => {
    setPageMeta(
      `Entry not found | ${PROFILE.name}`,
      'The requested page does not exist in D. Harikesavan’s Living Journal.',
      '/404'
    );
  }, []);

  return (
    <section className="surface-dark not-found">
      <div className="container">
        <p className="margin-label" style={{ color: 'var(--gold)' }}>
          Error — Unlisted folio
        </p>
        <p className="not-found__code" aria-hidden="true">
          404
        </p>
        <h1 className="display-h2" style={{ marginTop: 12 }}>
          This entry is not in the journal.
        </h1>
        <p style={{ color: 'var(--sec-blue)', marginTop: 14, maxWidth: '48ch' }}>
          The URL you opened does not match any verified route in this portfolio.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
          <Link to="/" className="btn-primary">
            Return to cover
          </Link>
          <Link to="/publications" className="btn-secondary">
            Browse publications
          </Link>
        </div>
      </div>
    </section>
  );
}
