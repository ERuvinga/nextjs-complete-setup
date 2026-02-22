'use client';
import { useEffect, useState } from 'react';

//States and Datas
import ShopSubscriptionSelector from '@/components/Shops/SubscriptionSelect';

//Types and Constants

const SubscriptionView = () => {
  // Atoms
  const [shopSubscription, setShopSubscription] = useState<
    'demo' | 'production'
  >();

  useEffect(() => {
    //getShopsCategorries.refetch(); // get Categories in App
  }, []);

  // components
  // const Line = () => {
  //   return (
  //     <div className='w-full h-[0.5px] bg-brand-neutral-300/60 dark:bg-brand-neutral-600/40' />
  //   );
  // };

  return (
    <div className='w-full h-full pb-4 xl:overflow-y-scroll'>
      <div className='w-full flex flex-col p-[12px] smd:p-[32px] smd:py-[32px] gap-4 exl:w-[80%] mb-4 h-fit rounded-[10px] bg-white dark:bg-brand-neutral-800'>
        <div className='w-full  font-PopBold smd:text-[18px] text-brand-neutral-800 dark:text-brand-neutral-50'>
          Type de souscription de la boutique
        </div>
        <div className=' flex flex-col gap-8'>
          <div className='w-full flex flex-col gap-3'>
            <span className='text-brand-neutral-700 dark:text-brand-neutral-200 font-PopLight text-xs max-w-2xl'>
              {`Définissez si cette boutique doit fonctionner en version Démo (idéale pour tester rapidement) ou en version Production, qui débloque l’ensemble des capacités de votre agent IA.`}
            </span>
          </div>
          <ShopSubscriptionSelector
            value={shopSubscription}
            onChange={(value) => setShopSubscription(value)}
          />
        </div>
      </div>
    </div>
  );
};

export default SubscriptionView;
