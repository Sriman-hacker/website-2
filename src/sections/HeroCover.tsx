import { ArrowDown, ArrowUpRight, Download } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { CV_PDF_PATH, PROFILE } from '../data/profile';
import { gsap, prefersReducedMotion, scrollToIdOrTop, useGSAP } from '../lib/motion';

export function HeroCover() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion || !ref.current) return;
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      // Non-blocking <1.2s typesetting entrance: content remains visible/readable immediately for fast LCP
      tl.fromTo(
        '.cover-hero__rule',
        { scaleX: 0 },
        { scaleX: 1, duration: 0.72 },
        0.05
      )
        .fromTo(
          '.cover-hero__issue-rule',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.45 },
          0
        )
        .fromTo(
          '.cover-hero__name span',
          { y: 20 },
          { y: 0, duration: 0.75, stagger: 0.08 },
          0.02
        )
        .fromTo(
          '.cover-hero__img',
          { clipPath: 'inset(0% 0% 8% 0%)', scale: 1.04 },
          { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.95 },
          0.06
        );
    },
    { scope: ref }
  );

  const jump = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToIdOrTop(id);
  };

  return (
    <section ref={ref} className="cover-hero surface-dark" aria-labelledby="cover-title">
      <div className="cover-hero__grid">
        <div className="cover-hero__media">
          <img
            className="cover-hero__img"
            src={PROFILE.heroPhoto}
            alt={PROFILE.photoAlt}
            width={305}
            height={392}
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        <div className="cover-hero__text">
          <p className="cover-hero__issue">
            <span className="cover-hero__issue-rule" aria-hidden="true" />
            <span>The Living Journal · Commerce &amp; Digital Finance</span>
          </p>

          <h1 id="cover-title" className="cover-hero__name">
            <span>{PROFILE.nameLines[0]}</span>
            <span>{PROFILE.nameLines[1]}</span>
          </h1>

          <div className="cover-hero__rule" aria-hidden="true" />

          <p className="cover-hero__role">
            {PROFILE.designation} · {PROFILE.institution}
          </p>

          <p className="cover-hero__intro">{PROFILE.heroSentence}</p>

          <div className="cover-hero__actions">
            <a href={CV_PDF_PATH} download className="btn-primary">
              <Download size={16} aria-hidden="true" />
              Download CV
            </a>
            <Link to="/publications" className="btn-secondary">
              Publications
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <nav className="cover-hero__contents" aria-label="Cover contents">
            <span className="cover-hero__contents-label">Contents:</span>
            <a href="#profile" onClick={jump('profile')}>Profile</a>
            <span aria-hidden="true">·</span>
            <a href="#research" onClick={jump('research')}>Research</a>
            <span aria-hidden="true">·</span>
            <a href="#record-wall" onClick={jump('record-wall')}>Record Wall</a>
            <span aria-hidden="true">·</span>
            <a href="#publications-preview" onClick={jump('publications-preview')}>Publications</a>
            <span aria-hidden="true">·</span>
            <a href="#contact" onClick={jump('contact')}>Contact</a>
          </nav>

          <a href="#profile" onClick={jump('profile')} className="cover-hero__scroll">
            <span className="cover-hero__scroll-line" aria-hidden="true" />
            <span>Begin reading</span>
            <ArrowDown size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
