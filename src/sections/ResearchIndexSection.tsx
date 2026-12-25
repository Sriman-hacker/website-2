import { useState } from 'react';
import { RESEARCH_TOPICS } from '../data/publications';
import { getRelatedWorkForTopic } from '../data/records';

export function ResearchIndexSection() {
  const [selected, setSelected] = useState<string>(RESEARCH_TOPICS[0]);
  const works = getRelatedWorkForTopic(selected);

  return (
    <section id="research" className="surface-ivory journal-section" aria-labelledby="research-title">
      <div className="container">
        <div className="grid-12" style={{ marginBottom: 'var(--sp-3)' }}>
          <div className="rail">
            <p className="margin-label">
              <span className="margin-num">04</span>
              Research index
            </p>
          </div>
          <div className="content">
            <h2 id="research-title" className="display-h2">
              Areas of inquiry
            </h2>
            <p className="measure" style={{ marginTop: 12, color: 'var(--muted-light)' }}>
              Select a research theme to view publications and conference papers directly tagged to
              that topic in the verified records.
            </p>
          </div>
        </div>

        <div className="grid-12">
          <div className="rail" aria-hidden="true" />
          <div className="content">
            <div className="research-index">
              <div className="research-terms" role="group" aria-label="Research themes">
                {RESEARCH_TOPICS.map((topic) => {
                  const count = getRelatedWorkForTopic(topic).length;
                  return (
                    <button
                      key={topic}
                      type="button"
                      className="research-term"
                      aria-pressed={selected === topic}
                      onClick={() => setSelected(topic)}
                    >
                      <span>{topic}</span>
                      <span>{count}</span>
                    </button>
                  );
                })}
              </div>

              <div className="research-panel" aria-live="polite">
                <h3>{selected}</h3>
                <p className="research-panel__count tabular">
                  {works.length} verified linked {works.length === 1 ? 'record' : 'records'}
                </p>
                <ul className="research-panel__list">
                  {works.slice(0, 7).map((item) => (
                    <li key={item.id} className="research-panel__item">
                      <p className="research-panel__kind">{item.kind}</p>
                      <p className="research-panel__title">{item.title}</p>
                      <p className="research-panel__meta">{item.meta}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
