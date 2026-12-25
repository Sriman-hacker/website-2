import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Download } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CopyButton } from '../components/ui/CopyButton';
import { CV_PDF_PATH, PROFILE } from '../data/profile';
import { PUBLICATIONS } from '../data/publications';
import { unique } from '../data/records';
import { setPageMeta } from '../lib/utils';

const CATEGORIES = unique(PUBLICATIONS.map((p) => p.category));
const YEARS = unique(PUBLICATIONS.map((p) => (p.year ? String(p.year) : 'Unverified'))).sort((a, b) =>
  a === 'Unverified' ? 1 : b === 'Unverified' ? -1 : Number(b) - Number(a)
);

export default function PublicationsRoute() {
  const [params, setParams] = useSearchParams();
  const [openId, setOpenId] = useState<string | null>(null);

  const query = params.get('q') ?? '';
  const category = params.get('category') ?? '';
  const year = params.get('year') ?? '';
  const sort = params.get('sort') ?? 'newest';

  useEffect(() => {
    setPageMeta(
      `Publications | ${PROFILE.name}`,
      'Complete index of verified journal articles, edited book chapters and ISBN conference proceedings by D. Harikesavan.',
      '/publications'
    );
  }, []);

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const clearAll = () => setParams({}, { replace: true });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PUBLICATIONS.filter((p) => {
      const pYear = p.year ? String(p.year) : 'Unverified';
      const hay = `${p.title} ${p.venue} ${p.publisher ?? ''} ${p.isbn ?? ''} ${p.issn ?? ''} ${p.indexed ?? ''}`.toLowerCase();
      return (!category || p.category === category) && (!year || pYear === year) && (!q || hay.includes(q));
    });
    return [...list].sort((a, b) => {
      const ay = a.year ?? (sort === 'newest' ? -1 : 9999);
      const by = b.year ?? (sort === 'newest' ? -1 : 9999);
      return sort === 'newest' ? by - ay : ay - by;
    });
  }, [query, category, year, sort]);

  return (
    <div className="surface-ivory subpage">
      <div className="container">
        <header className="subpage__header">
          <p className="margin-label">
            <span className="margin-num">Index</span>
            Publications
          </p>
          <h1>Publications index</h1>
          <p>
            Verified journal articles (2), edited book chapters (4), and ISBN conference proceedings
            (5). Filters and search stay synchronized with the URL. Proceeding #5 omits a
            publication year until verified against the printed proceedings.
          </p>
        </header>

        <div className="grid-12">
          <aside className="rail" aria-label="Filter publications">
            <div className="filter-rail">
              <div className="filter-group">
                <label htmlFor="pub-q">Search</label>
                <input
                  id="pub-q"
                  type="search"
                  className="filter-input"
                  placeholder="Title, ISBN, ISSN, venue…"
                  value={query}
                  onChange={(e) => updateParam('q', e.target.value)}
                />
              </div>

              <fieldset className="filter-group" style={{ border: 0, padding: 0, margin: 0 }}>
                <legend>Category</legend>
                <div className="filter-pills">
                  <button
                    type="button"
                    className="filter-pill"
                    aria-pressed={category === ''}
                    onClick={() => updateParam('category', '')}
                  >
                    All categories ({PUBLICATIONS.length})
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className="filter-pill"
                      aria-pressed={category === cat}
                      onClick={() => updateParam('category', cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="filter-group">
                <label htmlFor="pub-year">Year</label>
                <select
                  id="pub-year"
                  className="filter-select"
                  value={year}
                  onChange={(e) => updateParam('year', e.target.value)}
                >
                  <option value="">All years</option>
                  {YEARS.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label htmlFor="pub-sort">Sort by year</label>
                <select
                  id="pub-sort"
                  className="filter-select"
                  value={sort}
                  onChange={(e) => updateParam('sort', e.target.value)}
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </div>

              <a href={CV_PDF_PATH} download className="btn-ivory-outline" style={{ justifyContent: 'center' }}>
                <Download size={16} aria-hidden="true" />
                Download full CV (PDF)
              </a>
            </div>
          </aside>

          <div className="content">
            <p className="margin-label tabular" aria-live="polite" style={{ marginBottom: 14 }}>
              Showing {filtered.length} of {PUBLICATIONS.length} publications
            </p>

            <div className="pub-ledger">
              {filtered.map((pub) => {
                const isOpen = openId === pub.id;
                const citation = `${pub.authors}. "${pub.title}." ${pub.venue}${pub.publisher ? `, ${pub.publisher}` : ''}, ${pub.dateLabel}${pub.pages ? `, pp. ${pub.pages}` : ''}.${pub.isbn ? ` ISBN ${pub.isbn}.` : ''}${pub.issn ? ` ISSN ${pub.issn}.` : ''}`;
                return (
                  <article key={pub.id} className="pub-row">
                    <button
                      type="button"
                      className="pub-row__head"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : pub.id)}
                    >
                      <span className="pub-row__year">{pub.dateLabel}</span>
                      <span>
                        <span className="pub-row__cat">{pub.indexed || pub.category}</span>
                        <span className="pub-row__title">{pub.title}</span>
                        <span className="pub-row__venue" style={{ display: 'block' }}>
                          {pub.venue}
                          {pub.issn ? ` · ISSN ${pub.issn}` : ''}
                          {pub.isbn ? ` · ISBN ${pub.isbn}` : ''}
                        </span>
                      </span>
                      <span style={{ color: 'var(--cobalt)' }} aria-hidden="true">
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          className="pub-row__detail"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          style={{ overflow: 'hidden' }}
                        >
                          <p style={{ marginBottom: 14, color: 'var(--deep-navy)' }}>
                            {pub.description}
                          </p>
                          <dl>
                            <div>
                              <dt>Author</dt>
                              <dd>{pub.authors}</dd>
                            </div>
                            {pub.publisher && (
                              <div>
                                <dt>Publisher</dt>
                                <dd>{pub.publisher}</dd>
                              </div>
                            )}
                            {pub.pages && (
                              <div>
                                <dt>Pages</dt>
                                <dd className="tabular">{pub.pages}</dd>
                              </div>
                            )}
                            {pub.level && (
                              <div>
                                <dt>Classification</dt>
                                <dd>{pub.level}</dd>
                              </div>
                            )}
                            {pub.isbn && (
                              <div>
                                <dt>ISBN</dt>
                                <dd className="tabular">{pub.isbn}</dd>
                              </div>
                            )}
                            {pub.issn && (
                              <div>
                                <dt>ISSN</dt>
                                <dd className="tabular">{pub.issn}</dd>
                              </div>
                            )}
                          </dl>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 16 }}>
                            <CopyButton text={citation} label="Copy citation" />
                            {pub.isbn && <CopyButton text={pub.isbn} label="Copy ISBN" />}
                            {pub.issn && <CopyButton text={pub.issn} label="Copy ISSN" />}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </div>

            {filtered.length === 0 && (
              <div style={{ padding: '48px 0' }}>
                <p style={{ marginBottom: 12 }}>
                  No publications match your current search or filter selection.
                </p>
                <button type="button" className="btn-ivory-primary" onClick={clearAll}>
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
