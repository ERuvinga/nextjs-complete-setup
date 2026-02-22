// Item card in Menu
'use client';

//State and Atoms
import { useAtom } from 'jotai';
import { NewShopMenuState } from '@/states/Navbar';

//Icones
import IconeComponent from '@/components/Icons';
import { MdOutlineSupportAgent } from 'react-icons/md';
import { CiCreditCard2 } from 'react-icons/ci';
import { GiShoppingBag } from 'react-icons/gi';

// Types and Constants
import { ItemCardType, MenuItemsKeys } from '@/utils/constants/Types';

interface datasOfItemType {
  item: ItemCardType;
  _idKey: number;
}

const MenuItemNewShopCard = (datas: datasOfItemType) => {
  //State
  const [ItemKeySelected, setItemKeySelected] = useAtom(NewShopMenuState);
  const isSelected = ItemKeySelected == datas?.item?.key;

  // get Icone datas
  const GetIcone = () => {
    switch (datas.item.key) {
      case MenuItemsKeys.NEW_SHOP: {
        return <GiShoppingBag />;
      }
      case MenuItemsKeys.NEW_ASSISTANT: {
        return <MdOutlineSupportAgent />;
      }
      case MenuItemsKeys.SHOP_SUBSCRIPTION: {
        return <CiCreditCard2 />;
      }
    }
  };

  return (
    <div className='flex items-center xl:items-start flex-col min-w-fit'>
      <button
        onClick={() => setItemKeySelected(datas.item.key)}
        className={`items-center justify-start flex gap-2 py-2 min-w-fit`}
      >
        <div className={` hidden xl:flex w-2 h-[25px]`}>
          <div
            className={`${
              isSelected ? 'w-[4px]' : 'w-0'
            } h-full bg-brand-accent-600 dark:bg-brand-accent-400 rounded-r-[8px]`}
          />
        </div>
        <IconeComponent
          color={
            isSelected
              ? 'text-brand-accent-600 dark:text-brand-accent-400'
              : 'text-brand-neutral-800 dark:text-brand-neutral-50'
          }
          size='15'
          icone={GetIcone()}
        />
        {
          <div
            className={`text-[11.5px] align-bottom text-center ${
              isSelected
                ? 'text-brand-accent-600 dark:text-brand-accent-400 '
                : ' text-brand-neutral-800 dark:text-brand-neutral-50 '
            } `}
          >
            {datas.item.label}
          </div>
        }
      </button>
      <div
        className={`${
          isSelected ? 'w-[60%]' : 'w-0'
        } xl:hidden h-[5px] bg-brand-primary-400 rounded-t-[10px]`}
      />
    </div>
  );
};

export default MenuItemNewShopCard;
// icones
