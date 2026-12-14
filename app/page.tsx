import React from 'react';
import { getProjects } from '@/lib/cms';
import PortfolioShell from '@/components/PortfolioShell';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const allProjects = await getProjects();
  const visibleProjects = allProjects.filter((p) => p.visible !== false);

  return <PortfolioShell projects={visibleProjects} />;
}
