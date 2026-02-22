'use client';
import { useEffect } from 'react';
import { motion } from 'framer-motion';

//States and Datas
import { BadgeInfo, CheckCircle2Icon } from 'lucide-react';

// Component
import CustomButton from '@/components/SignIn/CustomButton';
import Linecomponent from '@/components/Line';

const SubscriptionView = () => {
  // Atoms

  useEffect(() => {
    //getShopsCategorries.refetch(); // get Categories in App
  }, []);

  // components
  // const Line = () => {
  //   return (
  //     <div className='w-full h-[0.5px] bg-brand-neutral-300/60 dark:bg-brand-neutral-600/40' />
  //   );
  // };

  const subscriptionOption = [
    {
      title: 'Mode Démonstration',
      value: 'demo',
      description:
        'Testez votre boutique et votre Agent IA gratuitement avec des capacités limitées. Idéal pour découvrir l’outil.',
      limitations: [
        'Messages limités',
        'Intégrations restreintes',
        `Raisonnement limité de l' Assisstant`,
        'Pas d’automatisations avancées',
      ],
    },
  ];

  return (
    <div className='w-full h-full pb-4 xl:overflow-y-scroll'>
      <div className='w-full flex flex-col p-[12px] smd:p-[32px] smd:py-[32px] gap-4 exl:w-[80%] mb-4 h-fit rounded-[10px] bg-white dark:bg-brand-neutral-800'>
        <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
          Type de souscription de la boutique
        </div>
        <div className=' flex flex-col gap-4'>
          <div className='w-full flex flex-col gap-3 pb-4'>
            <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-2xl'>
              {`Définissez si cette boutique doit fonctionner en version Démo (idéale pour tester rapidement) ou en version Production, qui débloque l’ensemble des capacités de votre assistant IA.`}
            </span>
          </div>
          <div className='w-full flex flex-col'>
            <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
              {subscriptionOption?.map((item) => {
                const isSelected = 'demo' === item.value;

                return (
                  <motion.div
                    key={item.value}
                    onClick={() => console.log('Hello')}
                    whileHover={{ scale: 1.02 }}
                    className={`rounded-2xl flex flex-col gap-4 border p-5 cursor-pointer transition-all 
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
                        <CheckCircle2Icon className='text-brand-accent-600 w-6 h-6' />
                      )}
                    </div>
                    <Linecomponent />
                    {/* Liste infos */}
                    {item.limitations && (
                      <div className=''>
                        <div className='flex text-sm items-center justify-start gap-1 text-brand-info-600 dark:text-brand-info-500 gap-2 font-PopRegular '>
                          <BadgeInfo className='w-3 h-3 text-brand-info-500' />
                          <span className='text-[13px]'>Limites :</span>
                        </div>
                        <ul className='mt-3 space-y-1 text-gray-600'>
                          {item.limitations.map((lim, i) => (
                            <li
                              key={i}
                              className='font-PopLight text-[12px] text-brand-neutral-600 dark:text-brand-neutral-200'
                            >
                              • {lim}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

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
          <div className='flex flex-col gap-3 w-fit max-w-fit smd:flex-row xl:flex-col'>
            <CustomButton
              disabled={true}
              bgColor='px-6 bg-gradient-to-r from-brand-accent-300 dark:from-brand-accent-600 to-brand-primary-400 dark:to-brand-primary-600'
              textColor='text-brand-neutral-50'
              label='Passer en Production'
              HandleClick={() => console.log('Gest Subscription')}
              loading={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionView;
