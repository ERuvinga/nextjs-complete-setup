// app/Blogs/page.tsx
import Blogs from '@/components/SeoPages/Blogs';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blogs | Jeanine Banza',
  description:
    'Lisez les articles de Jeanine Banza : réflexions sur la foi, l’identité, la justice et la voix des femmes.',
  openGraph: {
    title: 'Blogs | Jeanine Banza',
    description:
      'Lisez les articles de Jeanine Banza : réflexions sur la foi, l’identité, la justice et la voix des femmes.',
    url: 'https://jeanine-banza.online/Blogs',
    siteName: 'Jeanine Banza',
    images: ['/reader.jpg', '/logo.png'],
    locale: 'fr_FR',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Blogs | Jeanine Banza',
    description:
      'Lisez les articles de Jeanine Banza : réflexions sur la foi, l’identité, la justice et la voix des femmes.',
    images: ['/reader.jpg', '/logo.png'],
  },
  alternates: {
    canonical: 'https://jeanine-banza.online/Blogs',
  },
};

export default function BlogsPage() {
  return (
    <>
      <Blogs />
    </>
  );
}
