import React from 'react';
import type { Metadata } from 'next';
import { isAdminAuthenticated } from '@/lib/auth';
import { getProjects } from '@/lib/cms';
import AdminCmsClient from '@/components/AdminCmsClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'CMS Admin — Portofolio Yusuf Julian',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  const initialProjects = authenticated ? await getProjects() : [];

  return (
    <AdminCmsClient
      initialAuthenticated={authenticated}
      initialProjects={initialProjects}
    />
  );
}
