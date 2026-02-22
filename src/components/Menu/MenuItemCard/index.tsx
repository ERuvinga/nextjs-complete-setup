// Item card in Menu
'use client';
import { useEffect, useState } from 'react';

//State and Atoms
import { useAtom, useAtomValue } from 'jotai';
import {
  fullMenuState,
  ItemInMenuSelected,
  SidBarState,
} from '@/states/Global';

//Icones
import IconeComponent from '@/components/Icons';
import { RiHome6Fill, RiHome6Line } from 'react-icons/ri';
import { HiOutlineCreditCard, HiCreditCard } from 'react-icons/hi';
import { IoSettingsOutline, IoSettingsSharp } from 'react-icons/io5';
import {
  RiMessage3Fill,
  RiMessage3Line,
  RiNotification3Fill,
  RiNotification3Line,
} from 'react-icons/ri';
import { BsShop } from 'react-icons/bs';

// Types and Constants
import { ItemCardType, MenuItemsKeys } from '@/utils/constants/Types';
import Link from 'next/link';

interface datasOfItemType {
  item: ItemCardType;
}

const ItemMenuCard = (datas: datasOfItemType) => {
  //State
  const [ItemKeySelected, setItemKeySelected] = useAtom(ItemInMenuSelected);
  const MenuIsFull = useAtomValue(fullMenuState);
  const isSelected = ItemKeySelected == datas.item.key;
  const [setupMenuAnimation, setsetupMenuAnimation] = useState(0);
  const [displaMobileMenu, setDisplayMobileMenu] = useAtom(SidBarState);

  //if Menu State Change
  useEffect(() => {
    if (!MenuIsFull) setsetupMenuAnimation(1); //
  }, [MenuIsFull]);

  //handle
  //1.manager Click To Menu
  const ItemInMenuOnClick = () => {
    setItemKeySelected(datas.item.key);

    //if menu is Displayed , hidden
    if (displaMobileMenu) {
      setDisplayMobileMenu(false);
    }
  };

  // get Icone datas
  const GetIcone = () => {
    switch (datas.item.key) {
      case MenuItemsKeys.HOME: {
        return isSelected ? <RiHome6Fill /> : <RiHome6Line />;
      }
      case MenuItemsKeys.SHOP: {
        return isSelected ? <BsShop /> : <BsShop />;
      }
      case MenuItemsKeys.NOTIFICATIONS: {
        return isSelected ? <RiNotification3Fill /> : <RiNotification3Line />;
      }
      case MenuItemsKeys.SUBSCRIPTION: {
        return isSelected ? <HiCreditCard /> : <HiOutlineCreditCard />;
      }
      // case MenuItemsKeys.USERS: {
      //   return isSelected ? (
      //     <MdAdminPanelSettings />
      //   ) : (
      //     <MdOutlineAdminPanelSettings />
      //   );
      // }

      case MenuItemsKeys.BOTS: {
        return isSelected ? <RiMessage3Fill /> : <RiMessage3Line />;
      }
      case MenuItemsKeys.SETTINGS: {
        return isSelected ? <IoSettingsSharp /> : <IoSettingsOutline />;
      }
    }
  };

  return (
    <Link
      onClick={ItemInMenuOnClick}
      href={datas.item.key == ItemKeySelected ? '' : datas.item.link}
      className={`rounded-[8px] flex gap-0 transition-all ease-in-out duration-800 items-center ${
        isSelected
          ? 'bg-brand-primary-200/20 dark:bg-brand-primary-200/5'
          : 'bg-transparent hover:bg-brand-primary-100/15 hover:dark:bg-brand-primary-300/5'
      }`}
    >
      <div
        className={`${
          isSelected ? 'bg-brand-accent-400' : ''
        } w-[4px] rounded-l-[8px] h-full`}
      />
      <div className='p-3 flex gap-2 items-center justify-between'>
        <IconeComponent
          color={
            !isSelected
              ? 'text-brand-neutral-500 dark:text-brand-neutral-400'
              : 'text-brand-accent-400'
          }
          size='15'
          icone={GetIcone()}
        />
        {MenuIsFull && (
          <div
            className={`${
              isSelected
                ? 'text-xs font-PopBold text-brand-neutral-700 dark:text-brand-neutral-50'
                : 'font-PopLight text-brand-neutral-600 dark:text-brand-neutral-400 text-xs'
            } ${
              setupMenuAnimation ? 'labelAnimation' : ''
            } transition-all ease-in-out duration-1000 w-full line-clamp-1`}
          >
            {datas.item.label}
          </div>
        )}
      </div>
    </Link>
  );
};

export default ItemMenuCard;
// icones
