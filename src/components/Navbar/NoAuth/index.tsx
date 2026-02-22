'use client';
// No Auth Navbar

import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
//import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';

//components
import MobileSideBarComponent from '../Mobile';
import { Button } from '@/components/ui/button';
//import LoaderComponent from '@/components/Loaders';

//state and states
import { useAtom } from 'jotai';
import { ItemInMenuSelected, SidBarState } from '@/states/Global';

//icones
import { ArrowRight, Menu } from 'lucide-react';
import DeskThemeButton from '../Mobile/DeskThemeBtn';
import { NavBarSectionTabList } from '@/utils/constants';

const NoAuthNavBar = () => {
  //states
  const [activeSection, setActiveSection] = useAtom(ItemInMenuSelected);
  const [scrolled, setScrolled] = useState(true);
  const [DisplayMobileMenu, setDisplayMobileMenu] = useAtom(SidBarState);

  //hooks
  //const router = useRouter();
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 2);
    };
    window.addEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav
        className={`  ${
          scrolled
            ? 'bg-brand-neutral-50/50 dark:bg-brand-neutral-800/60 backdrop-blur-xl  shadow-sm'
            : 'bg-transparent shadow-none'
        } 
         transition-all duration-500 ease-in-out fixed top-0 w-full flex items-center justify-center z-[219]  py-1'`}
      >
        <div className='absolute -top-36 w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-gradient-to-br from-[#22C55E] to-[#0055FF] blur-3xl opacity-25 rounded-full pointer-events-none z-[-1]'></div>

        <div className=' w-full px-4 smd:px-10 xl:px-0 xl:w-[80%] max-w-[1300px] flex gap-3 justify-between items-center py-1'>
          <div className='flex w-full justify-between items-center h-16'>
            <div className='w-fit flex items-center gap-10'>
              <div className='flex items-centers'>
                <Link href={'/'} className='flex w-full h-[35px] md:h-[40px] '>
                  <Image
                    src={
                      resolvedTheme == 'dark'
                        ? '/logo_dark.png'
                        : '/logo_light.png'
                    }
                    alt='logo DeclicAgency'
                    width={1000}
                    height={1000}
                    className='rounded w-full min-w-[150px] h-full min-h-[30px] object-cover'
                  />
                </Link>
              </div>
            </div>
            <div className='hidden md:block'>
              <div className=' flex items-baseline gap-3'>
                {NavBarSectionTabList.map((item, index) => (
                  <button
                    key={`${index}_${item?.label}`}
                    onClick={() => {
                      setActiveSection(item?.key);
                      scrollToSection(item?.link);
                    }}
                    className={`px-3 py-2 rounded-[1px] text-[13px] transition-all duration-500 ease-in-out ${
                      activeSection === item?.key
                        ? 'font-PopBold text-brand-accent-700 dark:text-brand-accent-400'
                        : 'text-brand-neutral-800 font-PopRegular dark:text-brand-neutral-300'
                    }`}
                  >
                    {item?.label}
                  </button>
                ))}
              </div>
            </div>
            <div className='min-w-fit h-fit flex items-center gap-2'>
              <div className='min-w-fit h-fit flex items-center gap-5'>
                <div className='hidden md:flex'>
                  <DeskThemeButton isdark />
                </div>

                <Link
                  href={'/Auth/SignIn'}
                  className='w-fit flex gap-2 items-center justify-between border border-brand-accent-500 dark:border-brand-accent-600 dark:to-brand-accent-500 hover:opacity-90 text-brand-primary-100 p-[5px] rounded-[30px]'
                >
                  <div className='p-[7px] rounded-[20px] bg-brand-accent-600 dark:bg-brand-accent-400'>
                    <ArrowRight className='min-w-3 w-3 min-h-3 h-3 text-brand-primary-100' />
                  </div>
                  <span className='text-[12px] font-PopBold pr-2 text-brand-primary-950 dark:text-brand-primary-100'>
                    Se Connecter
                  </span>
                </Link>
              </div>

              <Button
                disabled
                onClick={() => setDisplayMobileMenu(true)}
                className='md:hidden bg-transparent p-0 shadow-none'
              >
                <Menu
                  className={`${
                    DisplayMobileMenu ? 'opacity-25' : 'opacity-100'
                  } text-slate-600 dark:text-slate-200 w-5 min-w-5`}
                />
              </Button>
            </div>
          </div>
        </div>
        {/* <div className='bg-brand-neutral-50/50 dark:bg-brand-neutral-800/60 backdrop-blur-xl  shadow-sm rounded-lg fixed -bottom-20 z-[220]'>
          <LoaderComponent />
        </div> */}
      </nav>

      <MobileSideBarComponent />
    </>
  );
};

export default NoAuthNavBar;
