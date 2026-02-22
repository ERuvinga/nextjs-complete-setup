// Demonstration

import type { Metadata } from 'next';
import CreateNewDemo from '@/components/SeoPages/SignUp';

export const metadata: Metadata = {
  title: `Configuration d'une demo | Rejoignez l’aventure Declic 🚀`,
  description:
    'Créez votre espace demo, connectez vos boutiques et laissez vos assistants Declic s’occuper du reste. Gagnez du temps, gagnez en impact.',
  openGraph: {
    title: `Configuration d'une demo  | Rejoignez l’aventure Declic 🚀`,
    description:
      'Créez votre compte, connectez vos boutiques et laissez vos assistants Declic s’occuper du reste. Gagnez du temps, gagnez en impact.',
    url: 'https://demo.declicagency.fr/Auth/SignUp',
    siteName: 'DeclicAgency',
    images: ['/logo.png'],
    locale: 'fr_FR',
    type: 'website',
  },
  keywords: [
    'demo',
    'Agent IA e-commerce',
    'automatisation boutique en ligne',
    'chatbot e-commerce',
    'relance panier abandonné',
    'facturation automatique',
    'CRM intelligent',
    'support client automatisé',
    'Declic Agency',
  ],
  twitter: {
    card: 'summary',
    title: `Configuration d'une demo  | Rejoignez l’aventure Declic 🚀`,
    description:
      'Créez votre espace demo, connectez vos boutiques et laissez vos assistants Declic s’occuper du reste. Gagnez du temps, gagnez en impact.',
    images: ['/logo.png'],
  },
  alternates: {
    canonical: 'https://demo.declicagency.fr/Auth/SignUp',
  },
};

export default function NewDemoPage() {
  return (
    <>
      <CreateNewDemo />
    </>
  );
}
