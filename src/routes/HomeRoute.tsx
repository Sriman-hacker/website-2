import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { scrollToIdOrTop, ScrollTrigger } from '../lib/motion';
import { setPageMeta } from '../lib/utils';
import { ConferencesActivitiesExpertiseSection } from '../sections/ConferencesActivitiesExpertiseSection';
import { CvAndContactSection } from '../sections/CvAndContactSection';
import { ExperienceAxisSection } from '../sections/ExperienceAxisSection';
import { HeroCover } from '../sections/HeroCover';
import { ProfileEducationSection } from '../sections/ProfileEducationSection';
import { PublicationsAndBooksSection } from '../sections/PublicationsAndBooksSection';
import { RecordWallSection } from '../sections/RecordWallSection';
import { ResearchIndexSection } from '../sections/ResearchIndexSection';

export default function HomeRoute() {
  const { state } = useLocation() as { state?: { section?: string } };

  useEffect(() => {
    setPageMeta(
      `${PROFILE.name} — The Living Journal`,
      'Academic portfolio and living research journal of D. Harikesavan, M.Com., Ph.D. Scholar (Full Time) in Commerce at Presidency College, Chennai.',
      '/'
    );
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
      if (state?.section) scrollToIdOrTop(state.section, true);
    }, 80);
    return () => window.clearTimeout(t);
  }, [state]);

  return (
    <div className="home-body">
      <HeroCover />
      <ProfileEducationSection />
      <ExperienceAxisSection />
      <ResearchIndexSection />
      <RecordWallSection />
      <PublicationsAndBooksSection />
      <ConferencesActivitiesExpertiseSection />
      <CvAndContactSection />
    </div>
  );
}
