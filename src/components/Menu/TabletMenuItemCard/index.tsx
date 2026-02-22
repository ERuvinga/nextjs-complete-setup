// Item card in Tablet Menu
'use client';

//State and Atoms
import { useAtom } from 'jotai';
import { ItemInMenuSelected } from '@/states/Global';

//Icones
import IconeComponent from '@/components/Icons';
import { MdOutlineSpaceDashboard, MdSpaceDashboard } from 'react-icons/md';
import { HiOutlineCreditCard, HiCreditCard } from 'react-icons/hi';
import { IoSettingsOutline, IoSettingsSharp } from 'react-icons/io5';
import {
  RiMessage3Fill,
  RiMessage3Line,
  RiNotification3Fill,
  RiNotification3Line,
} from 'react-icons/ri';
import { LiaStoreSolid } from 'react-icons/lia';

// Types and Constants
import { ItemCardType, MenuItemsKeys } from '@/utils/constants/Types';
import Link from 'next/link';

interface datasOfItemType {
  item: ItemCardType;
}

const TabletItemMenuCard = (datas: datasOfItemType) => {
  //State
  const [ItemKeySelected, setItemKeySelected] = useAtom(ItemInMenuSelected);
  const isSelected = ItemKeySelected == datas.item.key;

  // get Icone datas
  // get Icone datas
  const GetIcone = () => {
    switch (datas.item.key) {
      case MenuItemsKeys.DASHBOARD: {
        return isSelected ? <MdSpaceDashboard /> : <MdOutlineSpaceDashboard />;
      }
      case MenuItemsKeys.SHOP: {
        return isSelected ? <LiaStoreSolid /> : <LiaStoreSolid />;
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
      onClick={() =>
        datas.item.key == ItemKeySelected
          ? null
          : setItemKeySelected(datas.item.key)
      }
      href={datas.item.key == ItemKeySelected ? '' : datas.item.link}
      className={`p-3 rounded-sm flex justify-center items-center gap-2 transition-all ease-in-out duration-800 ${
        isSelected
          ? 'bg-Brand-blueM-200/30'
          : 'bg-transparent hover:bg-Brand-neutral-400/10'
      }
      `}
    >
      <IconeComponent
        color={!isSelected ? 'text-Brand-neutral-50' : 'text-main-400'}
        size='15'
        icone={GetIcone()}
      />
    </Link>
  );
};

export default TabletItemMenuCard;
// icones
