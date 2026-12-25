import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CopyButton } from '../components/ui/CopyButton';
import { EDITED_CHAPTERS, PUBLICATIONS } from '../data/publications';

export function PublicationsAndBooksSection() {
  const [openBookId, setOpenBookId] = useState(EDITED_CHAPTERS[0].id);
  const openBook = EDITED_CHAPTERS.find((b) => b.id === openBookId) ?? EDITED_CHAPTERS[0];

  // Contents-page preview shows journals + chapters + top proceedings (no card grid)
  const previewItems = PUBLICATIONS.slice(0, 6);

  return (
    <>
      <section
        id="publications-preview"
        className="surface-ivory journal-section journal-section--flush-top"
        aria-labelledby="pub-preview-title"
      >
        <div className="container">
          <div className="grid-12" style={{ marginBottom: 'var(--sp-3)' }}>
            <div className="rail">
              <p className="margin-label">
                <span className="margin-num">06</span>
                Publications index
              </p>
            </div>
            <div className="content" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'end', gap: 16 }}>
              <h2 id="pub-preview-title" className="display-h2">
                Selected publications
              </h2>
              <Link to="/publications" className="btn-ivory-primary">
                Full publications index
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <ol className="contents-list">
            {previewItems.map((pub) => (
              <li key={pub.id} className="contents-row">
                <span className="contents-row__year">{pub.dateLabel}</span>
                <div className="contents-row__main">
                  <h3 className="contents-row__title">{pub.title}</h3>
                  <p className="contents-row__venue">
                    <span className="contents-row__tag">{pub.indexed || pub.category}</span>
                    {pub.venue}
                    {pub.issn ? ` · ISSN ${pub.issn}` : ''}
                    {pub.isbn ? ` · ISBN ${pub.isbn}` : ''}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="books" className="surface-ivory journal-section" aria-labelledby="books-title">
        <div className="container">
          <div className="grid-12" style={{ marginBottom: 'var(--sp-3)' }}>
            <div className="rail">
              <p className="margin-label">
                <span className="margin-num">07</span>
                Edited volumes
              </p>
            </div>
            <div className="content">
              <h2 id="books-title" className="display-h2">
                Chapters in edited books
              </h2>
              <p className="measure" style={{ marginTop: 12, color: 'var(--muted-light)' }}>
                Four flat typeset concept covers standing on one baseline. Select a cover to open
                its bibliographic record.
              </p>
            </div>
          </div>

          <div className="grid-12">
            <div className="rail" aria-hidden="true" />
            <div className="content">
              <div className="books-shelf" role="group" aria-label="Edited book chapter covers">
                {EDITED_CHAPTERS.map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    className={`book-cover-btn book-cover-btn--${book.coverTone || 'navy'}`}
                    aria-pressed={openBookId === book.id}
                    onClick={() => setOpenBookId(book.id)}
                  >
                    <span className="book-cover-btn__year">{book.dateLabel}</span>
                    <span className="book-cover-btn__title">
                      {book.shortCoverTitle || book.title}
                    </span>
                    <span className="book-cover-btn__author">D. Harikesavan</span>
                  </button>
                ))}
              </div>

              <div className="book-detail-panel" aria-live="polite">
                <h3>{openBook.title}</h3>
                <dl className="bib-dl">
                  <div>
                    <dt>Edited volume</dt>
                    <dd>{openBook.volumeTitle || openBook.venue}</dd>
                  </div>
                  <div>
                    <dt>Publisher</dt>
                    <dd>{openBook.publisher}</dd>
                  </div>
                  <div>
                    <dt>ISBN</dt>
                    <dd style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                      <span className="tabular">{openBook.isbn}</span>
                      {openBook.isbn && <CopyButton text={openBook.isbn} label="Copy ISBN" />}
                    </dd>
                  </div>
                  <div>
                    <dt>Publication date &amp; pages</dt>
                    <dd className="tabular">
                      {openBook.dateLabel} · pp. {openBook.pages}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
