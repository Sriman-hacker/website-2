import { useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { ARCHIVE_ENTRIES, unique } from '../data/records';
import { setPageMeta } from '../lib/utils';

const TYPES = unique(ARCHIVE_ENTRIES.map((e) => e.type));
const YEARS = unique(ARCHIVE_ENTRIES.map((e) => e.year)).sort((a, b) => Number(b) - Number(a));

export default function ArchiveRoute() {
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const type = params.get('type') ?? '';
  const year = params.get('year') ?? '';

  useEffect(() => {
    setPageMeta(
      `Academic archive | ${PROFILE.name}`,
      'Complete searchable ledger of verified education, publications, 21 presented papers, 25 attended programmes, published patent applications and credentials.',
      '/archive'
    );
  }, []);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    return ARCHIVE_ENTRIES.filter((rec) => {
      const hay = `${rec.type} ${rec.title} ${rec.meta} ${rec.when} ${rec.detail ?? ''}`.toLowerCase();
      return (!type || rec.type === type) && (!year || rec.year === year) && terms.every((t) => hay.includes(t));
    });
  }, [query, type, year]);

  return (
    <div className="surface-ivory subpage">
      <div className="container">
        <header className="subpage__header">
          <p className="margin-label">
            <span className="margin-num">Archive</span>
            Verified ledger
          </p>
          <h1>Academic archive</h1>
          <p>
            Searchable record of education, study timeline, publications, 21 paper presentations,
            25 attended programmes, 2 published patent applications, technical credentials and
            membership. Filters stay in the URL.
          </p>
        </header>

        <div className="grid-12">
          <aside className="rail" aria-label="Filter archive">
            <div className="filter-rail">
              <div className="filter-group">
                <label htmlFor="arc-q">Search archive</label>
                <input
                  id="arc-q"
                  type="search"
                  className="filter-input"
                  placeholder="Keyword, venue, year…"
                  value={query}
                  onChange={(e) => updateParam('q', e.target.value)}
                />
              </div>

              <fieldset className="filter-group" style={{ border: 0, padding: 0, margin: 0 }}>
                <legend>Record type</legend>
                <div className="filter-pills">
                  <button
                    type="button"
                    className="filter-pill"
                    aria-pressed={type === ''}
                    onClick={() => updateParam('type', '')}
                  >
                    All ({ARCHIVE_ENTRIES.length})
                  </button>
                  {TYPES.map((t) => (
                    <button
                      key={t}
                      type="button"
                      className="filter-pill"
                      aria-pressed={type === t}
                      onClick={() => updateParam('type', t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="filter-group">
                <label htmlFor="arc-year">Year</label>
                <select
                  id="arc-year"
                  className="filter-select"
                  value={year}
                  onChange={(e) => updateParam('year', e.target.value)}
                >
                  <option value="">Any year</option>
                  {YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </aside>

          <div className="content">
            <p className="margin-label tabular" aria-live="polite" style={{ marginBottom: 14 }}>
              {filtered.length} {filtered.length === 1 ? 'record' : 'records'}
            </p>

            <div className="pub-ledger">
              {filtered.map((rec) => (
                <article key={rec.id} className="pub-row">
                  <div className="pub-row__head" style={{ cursor: 'default' }}>
                    <span className="pub-row__year">{rec.when}</span>
                    <span>
                      <span className="pub-row__cat">{rec.type}</span>
                      <span className="pub-row__title">{rec.title}</span>
                      {rec.meta && (
                        <span className="pub-row__venue" style={{ display: 'block' }}>
                          {rec.meta}
                        </span>
                      )}
                      {rec.detail && (
                        <span className="pub-row__venue" style={{ display: 'block' }}>
                          {rec.detail}
                        </span>
                      )}
                    </span>
                    <span />
                  </div>
                </article>
              ))}
            </div>

            {filtered.length === 0 && (
              <div style={{ padding: '48px 0' }}>
                <p style={{ marginBottom: 12 }}>
                  No archive records match those filters.
                </p>
                <button
                  type="button"
                  className="btn-ivory-primary"
                  onClick={() => setParams({}, { replace: true })}
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
