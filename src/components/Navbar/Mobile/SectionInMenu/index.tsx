// Section in Mobile nav bar component

//constants and Type
import { SectionOfMenuType } from '@/utils/constants/Types';

//component
import ItemMenuCard from '../MenuItemCard';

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
            ? 'text-left md:text-center xl:text-left'
            : 'text-center'
        } text-[11px] font-PopRegular text-brand-neutral-500 dark:text-brand-neutral-300`}
      >
        {datas.isFullMenu
          ? datas.sectionDatas.title
          : datas.sectionDatas.sTitle}
      </span>

      <div className='flex md:hidden xl:flex flex-col gap-1'>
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
