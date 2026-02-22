// No Auth nav Bar

//States and Atoms
import SectionMenucomponent from './SectionInMenu';
import MenuThemeButton from './MenuThemeBtn';
import { MenuSectionTabList } from '@/utils/constants';

//Icones
import IconeComponent from '@/components/Icons';
import { BsChevronLeft } from 'react-icons/bs';
import Link from 'next/link';
import Image from 'next/image';

// states and Atoms
import { useAtom } from 'jotai';
import { SidBarState } from '@/states/Global';

const MobileSideBarComponent = () => {
  // satates
  const [displaMobileMenu, setDisplayMobileMenu] = useAtom(SidBarState);

  //1. Mobile Nav bar
  const BarComponent = () => {
    return (
      <div className='px-4 py-6 w-full overflow-y-auto hiddenScroll h-[100svh] flex flex-col justify-between gap-6 bg-brand-accent-50 dark:bg-brand-accent-900'>
        <div className='w-full flex flex-col items-start justify-start gap-8'>
          <Link
            href={'/'}
            className='flex items-center justify-center w-[55px] h-[55px]'
          >
            <Image
              className={`w-full h-full object-contain`}
              width={5000}
              height={5000}
              alt='jeanine logo'
              src={'/logo.png'}
              priority
            />
          </Link>

          <div className='w-[80%] flex flex-col gap-3'>
            {MenuSectionTabList.map((section, index) => (
              <SectionMenucomponent
                isFullMenu
                key={`${section.title}_${index}`}
                sectionDatas={section}
              />
            ))}
          </div>
        </div>
        <div className='w-full h-fit flex flex-col gap-2'>
          <MenuThemeButton isdark withIcone />
        </div>
      </div>
    );
  };

  return (
    <div className={`w-fit relative top-0 h-fit `}>
      <div
        className={`${
          displaMobileMenu ? 'left-0 opacity-100' : 'opacity-0  -left-full '
        } transition-opacity ease-in-out duration-1000 flex md:hidden min-h-[100vh] w-full bg-brand-neutral-700/30 dark:bg-brand-accent-800/20 fixed z-[210] top-0 gap-1`}
      />
      <div
        className={`${
          displaMobileMenu ? 'left-0 top-0 opacity-100' : '-left-full opacity-0'
        } transition-all ease-in-out duration-700 flex item-center justify-between md:hidden min-h-[100vh] w-full fixed z-[221] top-0 gap-1`}
      >
        <BarComponent />
        <div
          onClick={() => setDisplayMobileMenu(false)}
          className='w-16 h-[100svh] flex items-center justify-center'
        >
          <IconeComponent
            icone={<BsChevronLeft />}
            color='text-Brand-neutral-100/20 dark:text-Brand-blue-400/20'
            size='25'
          />
        </div>
      </div>
    </div>
  );
};

export default MobileSideBarComponent;
