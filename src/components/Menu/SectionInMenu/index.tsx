// Section in Menu component

//constants and Type
import { SectionOfMenuType } from '@/utils/constants/Types';

//component
import ItemMenuCard from '../MenuItemCard';
//import SmallItemMenuCard from '../SmallMenuItemCard copy';
import TabletItemMenuCard from '../TabletMenuItemCard';

interface datasOfSectionType {
  sectionDatas: SectionOfMenuType;
  isFullMenu: boolean;
}

const SectionMenucomponent = (datas: datasOfSectionType) => {
  //State

  return (
    <section className='flex flex-col gap-3'>
      <span
        className={`${
          datas.isFullMenu
            ? 'text-left tmd:text-center xl:text-left'
            : 'text-center'
        } text-[11px] font-PopLight text-brand-neutral-600 dark:text-brand-neutral-400`}
      >
        {datas.isFullMenu
          ? datas.sectionDatas.title
          : datas.sectionDatas.sTitle}
      </span>
      <div className='hidden tmd:flex xl:hidden flex-col gap-1'>
        {
          /*List of item in Tablet Section */

          datas.sectionDatas.items.map((item, index) => (
            <TabletItemMenuCard key={`${item.label}_${index}`} item={item} />
          ))
        }
      </div>
      <div className='flex tmd:hidden xl:flex flex-col gap-1'>
        {
          /*List of item in Desktop Section */

          datas.sectionDatas.items.map((item, index) => (
            <ItemMenuCard key={`${item.label}_${index}`} item={item} />
          ))
        }
      </div>
    </section>
  );
};

export default SectionMenucomponent;
// icones
