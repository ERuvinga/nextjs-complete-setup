// Item card in Menu
'use client';

//State and Atoms
import { useAtom } from 'jotai';
import { ItemInMenuSelected, SidBarState } from '@/states/Global';

//Icones
import IconeComponent from '@/components/Icons';
import {
  MdOutlineBook,
  MdOutlineHome,
  MdHome,
  MdBook,
  MdOutlineSwitchAccount,
  MdSwitchAccount,
  MdHelp,
  MdOutlineHelp,
} from 'react-icons/md';
import { FaComments, FaRegComments } from 'react-icons/fa6';
import { RiUser6Fill, RiUser6Line } from 'react-icons/ri';

// Types and Constants
import { ItemCardType, MenuItemsKeys } from '@/utils/constants/Types';
import Link from 'next/link';

interface datasOfItemType {
  item: ItemCardType;
}

const ItemMenuCard = (datas: datasOfItemType) => {
  //State
  const [ItemKeySelected, setItemKeySelected] = useAtom(ItemInMenuSelected);
  const isSelected = ItemKeySelected == datas.item.key;
  const setupMenuAnimation = false;
  const [displaMobileMenu, setDisplayMobileMenu] = useAtom(SidBarState);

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
        return isSelected ? <MdHome /> : <MdOutlineHome />;
      }
      case MenuItemsKeys.FEATURE: {
        return isSelected ? <MdBook /> : <MdOutlineBook />;
      }
      case MenuItemsKeys.BLOGS: {
        return isSelected ? <FaComments /> : <FaRegComments />;
      }
      case MenuItemsKeys.ABOUT: {
        return isSelected ? <MdHelp /> : <MdOutlineHelp />;
      }
      case MenuItemsKeys.SIGIN: {
        return isSelected ? <RiUser6Fill /> : <RiUser6Line />;
      }
      case MenuItemsKeys.SIGNUP: {
        return isSelected ? <MdSwitchAccount /> : <MdOutlineSwitchAccount />;
      }
    }
  };

  return (
    <Link
      onClick={ItemInMenuOnClick}
      href={datas.item.key == ItemKeySelected ? '' : datas.item.link}
      className={`p-3 rounded-[4px] flex gap-2 transition-all ease-in-out duration-800 items-center ${
        isSelected
          ? 'bg-brand-accent-300/30 dark:bg-brand-primary-200/30'
          : 'bg-transparent'
      }`}
    >
      <IconeComponent
        color={
          !isSelected
            ? 'text-brand-neutral-800 dark:text-brand-neutral-50'
            : 'text-brand-accent-400 dark:text-brand-primary-400'
        }
        size='16'
        icone={GetIcone()}
      />
      <div
        className={`${
          isSelected
            ? 'text-xs font-PopBold text-brand-neutral-700  dark:text-brand-neutral-200 '
            : 'font-PopLight text-brand-neutral-800 dark:text-brand-neutral-100 text-xs'
        } ${
          setupMenuAnimation ? 'labelAnimation' : ''
        } transition-all ease-in-out duration-1000 w-full line-clamp-1`}
      >
        {datas.item.label}
      </div>
    </Link>
  );
};

export default ItemMenuCard;
// icones
