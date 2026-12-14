import React from 'react';
import type { Metadata } from 'next';
import { getProjects } from '@/lib/cms';
import BioProfileClient from '@/components/BioProfileClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Yusuf Julian — Tautan & Portofolio',
  description:
    'Tautan resmi Muhammad Yusuf Julian (@yusjul) — Portofolio karya web, sistem operasional, Undangka Studio, GitHub, LinkedIn, dan kontak langsung.',
  openGraph: {
    title: 'Yusuf Julian — Tautan & Portofolio',
    description:
      'Portofolio web developer & pembangun sistem operasional. Lihat semua karya, Undangka Studio, GitHub, dan kontak.',
    type: 'profile',
    locale: 'id_ID',
  },
};

export default async function BioPage() {
  const allProjects = await getProjects();
  const visibleProjects = allProjects.filter((p) => p.visible !== false);

  return <BioProfileClient projects={visibleProjects} />;
}
