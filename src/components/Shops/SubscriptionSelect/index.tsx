'use client';

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

//components
//import { Switch } from '@/components/ui/switch';

interface Props {
  value: 'demo' | 'production' | undefined;
  onChange: (v: 'demo' | 'production') => void;
}

export default function ShopSubscriptionSelector({ value, onChange }: Props) {
  const options = [
    {
      title: 'Mode Démonstration',
      value: 'demo',
      description:
        'Testez votre boutique et votre Agent IA gratuitement avec des capacités limitées. Idéal pour découvrir l’outil.',
      limitations: [
        'Messages limités',
        'Intégrations restreintes',
        'Aucun webhook',
        'Pas d’automatisations avancées',
      ],
    },
    {
      title: 'Mode Production (payant)',
      value: 'production',
      description:
        'Activez toutes les fonctionnalités de votre Agent IA et automatisez entièrement votre boutique en conditions réelles.',
      advantages: [
        'Aucune limitation',
        'Automatisations avancées',
        'Webhook & CRM activés',
        'Support clients 24/7',
      ],
    },
  ];

  return (
    <div className='w-full flex flex-col'>
      <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
        {options.map((item) => {
          const isSelected = value === item.value;

          return (
            <motion.div
              key={item.value}
              onClick={() => onChange(item.value as 'demo' | 'production')}
              whileHover={{ scale: 1.02 }}
              className={`rounded-2xl border p-5 cursor-pointer transition-all 
                ${
                  isSelected
                    ? 'border-brand-accent-600 shadow-lg bg-brand-accent-50 dark:bg-brand-accent-500/10'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
            >
              <div className='flex items-start justify-between'>
                <div>
                  <h3 className='font-PopBold  text-brand-neutral-800 dark:text-brand-neutral-100 text-lg'>
                    {item.title}
                  </h3>
                  <p className='text-[12px] font-PopRegular text-brand-neutral-500 dark:text-brand-neutral-300 mt-1'>
                    {item.description}
                  </p>
                </div>

                {isSelected && (
                  <CheckCircle className='text-brand-accent-600 w-6 h-6' />
                )}
              </div>

              {/* Liste infos */}
              {/* {item.limitations && (
                <div className='mt-4 text-sm'>
                  <div className='flex items-center gap-2 font-medium text-gray-800'>
                    <BadgeInfo className='w-4 h-4 text-orange-500' />
                    Limites de la démo :
                  </div>
                  <ul className='mt-1 space-y-1 text-gray-600'>
                    {item.limitations.map((lim, i) => (
                      <li key={i}>• {lim}</li>
                    ))}
                  </ul>
                </div>
              )} */}

              {/* {item.advantages && (
                <div className='mt-4 text-sm'>
                  <div className='flex items-center gap-2 font-medium text-gray-800'>
                    <BadgeInfo className='w-4 h-4 text-green-600' />
                    Avantages :
                  </div>
                  <ul className='mt-1 space-y-1 text-gray-600'>
                    {item.advantages.map((adv, i) => (
                      <li key={i}>• {adv}</li>
                    ))}
                  </ul>
                </div>
              )} */}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
