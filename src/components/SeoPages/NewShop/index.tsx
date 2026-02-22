'use client';
// New Shop page
import { useEffect } from 'react';

//Customs Components
import AuthNavBarComponent from '@/components/Menu/NavBar';
import NewShopMenu from '@/components/Shops/NewShopMenu';
import StepForCreatingShop from '@/components/Shops/NewShopNavigation';

//Atoms stores
import { useSetAtom } from 'jotai';
import { ItemInMenuSelected } from '@/states/Global';
//import { AuthSessionDatas } from '@/states/Authentification';

import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { MenuItemsKeys } from '@/utils/constants/Types';

const ShopPage = () => {
  //States Datas
  const setupMenuSelected = useSetAtom(ItemInMenuSelected);
  //const Authsession = useAtomValue(AuthSessionDatas); // Session datas

  useEffect(() => {
    setupMenuSelected(MenuItemsKeys?.SHOP);
  }, []);

  // Components
  const NavigationUI = () => {
    return (
      <div className=''>
        <span className='font-PopBold text-brand-neutral-950 dark:text-brand-neutral-200 text-[18px]'>
          Boutiques
        </span>
      </div>
    );
  };

  return (
    <section className='flex flex-col flex-1 max-h-screen w-full'>
      <AuthNavBarComponent component={<NavigationUI />} />
      <div className='w-full relative flex-1 min-h-0 py-4 px-2 md:px-5 gap-4 flex flex-col overflow-auto'>
        <div className='flex w-full flex-col h-[100vh] items-center px-2 xl:px-4 pt-4  space-y-4 overflow-y-auto'>
          <Link
            href={'/Session/Shops'}
            className='flex items-center gap-1 w-full'
          >
            {/*Back Button*/}

            <ArrowLeft className='w-4 min-w-4 h-4  text-brand-neutral-700 dark:text-brand-neutral-200' />
            <span className='font-PopRegular text-[13px] text-brand-neutral-700 dark:text-brand-neutral-200'>
              Nouvelle Boutique
            </span>
          </Link>
          <div className='flex flex-col xl:flex-row flex-1 gap-6 w-full overflow-y-auto'>
            {/* Menu and New Shop Forms */}
            <NewShopMenu />
            <StepForCreatingShop />
          </div>
        </div>
      </div>
    </section>
  );
};
export default ShopPage;
