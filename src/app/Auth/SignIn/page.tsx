// app/Signin/page.tsx
import type { Metadata } from 'next';
import SignIn from '@/components/SeoPages/SignIn';

export const metadata: Metadata = {
  title: 'Connexion | Declic Agency | Heureux de vous revoir ✨',
  description:
    'Connectez-vous à votre espace Declicagency et reprenez le fil de vos automatisations, assistants et outils pour faire briller votre e-commerce.',
  openGraph: {
    title: 'Connexion | Declic Agency | Heureux de vous revoir ✨',
    description:
      'Connectez-vous à votre espace Declicagency et reprenez le fil de vos automatisations, assistants et outils pour faire briller votre e-commerce.',
    url: 'https://declicagency.fr/Auth/SignIn',
    siteName: 'DeclicAgency',
    images: ['/logo.png'],
    locale: 'fr_FR',
    type: 'website',
  },
  keywords: [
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
    title: 'Connexion | Declic Agency | Heureux de vous revoir ✨',
    description:
      'Connectez-vous à votre espace Declicagency et reprenez le fil de vos automatisations, assistants et outils pour faire briller votre e-commerce.',
    images: ['/logo.png'],
  },
  alternates: {
    canonical: 'https://declicagency.fr/Auth/SignIn',
  },
};

export default function SigninPage() {
  return (
    <>
      <SignIn />
    </>
  );
}
