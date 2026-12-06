'use client';

import dynamic from 'next/dynamic';

const TechSphere = dynamic(() => import('./TechSphere'), {
  ssr: false,
  loading: () => <div className="hero-wash absolute inset-0" />,
});

const TechSphereWrapper = ({ theme = 'dark' }: { theme?: 'dark' | 'light' }) => {
  return <TechSphere theme={theme} />;
};

export default TechSphereWrapper;
