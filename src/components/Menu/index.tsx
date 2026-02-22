//  Menu component
//import { useEffect, useState } from 'react';

//States and Atoms
import { useAtom, useAtomValue } from 'jotai';
import { fullMenuState, SidBarState } from '@/states/Global';
//import { userCredentialDatas } from '@/state/Authentification';

//Hooks
//import useCustomCookies from '@/hooks/useCookies';
import { useTheme } from 'next-themes';

//components and Types definitions
import LogoutWrapper from '../DialogViews/LogoutView';
import CustomDialog from '../CustomDialogWrapper';
import SectionMenucomponent from './SectionInMenu';
import MenuThemeButton from './MenuThemeBtn';
import { SideBarSectionTabList } from '@/utils/constants';

//Icones
import { HiOutlineArrowLeftStartOnRectangle } from 'react-icons/hi2';
import IconeComponent from '@/components/Icons';
// import {
//   AvatarOfUser,
//   ReloadingAvatar,
// } from '@/state/Setting';
import { BsChevronLeft } from 'react-icons/bs';
import Link from 'next/link';
import Image from 'next/image';
//import Link from 'next/link';

const Menu = () => {
  //Hooks
  const { resolvedTheme } = useTheme();

  //State
  const MenuIsFull = useAtomValue(fullMenuState);
  //const [setupMenu, setSetupMenu] = useState(0);
  const [displaMobileMenu, setDisplayMobileMenu] = useAtom(SidBarState);

  //if Menu State Change
  // useEffect(() => {
  //   if (!MenuIsFull) setSetupMenu(1); //
  // }, [MenuIsFull]);

  // menu component
  //1. Mobile SideBar
  const MobileSidBarComponent = () => {
    return (
      <div className='px-4 py-6 w-full overflow-y-auto hiddenScroll h-[100svh] flex flex-col justify-between gap-6 bg-Brand-blue-700'>
        <div className='w-full flex flex-col gap-6'>
          <Link
            href={'/Session/Dashboard'}
            className='flex items-center justify-center h-full w-fit min-w-fit'
          >
            <Image
              src={
                resolvedTheme == 'dark' ? '/logo_dark.png' : '/logo_light.png'
              }
              alt='logo DeclicAgency'
              width={1000}
              height={1000}
              className='rounded w-full min-w-[150px] h-full min-h-[30px] object-cover'
            />
          </Link>
          <div className='w-[80%] flex flex-col gap-3'>
            {SideBarSectionTabList.map((section, index) => (
              <SectionMenucomponent
                isFullMenu
                key={`${section.title}_${index}`}
                sectionDatas={section}
              />
            ))}
          </div>
        </div>
        <div className='w-full h-fit flex flex-col gap-2'>
          <div
            className={`${
              MenuIsFull ? 'justify-start ' : 'justify-center'
            } w-[85%] flex items-center border `}
          >
            <CustomDialog
              disableAutoCloseOverlay={false}
              withClosedBtn={true}
              HeadearComponent={
                <div
                  className={`${
                    MenuIsFull ? '' : 'justify-center'
                  } w-full flex gap-1 items-center py-3 hover:cursor-pointer`}
                >
                  <IconeComponent
                    icone={<HiOutlineArrowLeftStartOnRectangle />}
                    color='text-Brand-neutral-100'
                    size='18'
                  />
                  <>
                    <span
                      className={` text-brand-neutral-100 font-PopRegular text-xs`}
                    >
                      Deconnexion
                    </span>
                  </>
                </div>
              }
              BodyComponent={<LogoutWrapper />}
            />
          </div>
          <MenuThemeButton isdark withIcone />
        </div>
      </div>
    );
  };
  // Tablet SidBar
  const TabletSidBarComponent = () => {
    return (
      <div className='w-full h-[100svh] flex flex-col gap-5 items-center justify-between py-6'>
        <div className='w-full flex flex-col space-y-6 items-center'>
          <span className='font-sansBold  text-Brand-blueM-200 text-[16px]'>
            D
          </span>
          {/*<div className='flex items-center justify-center h-[70px] w-[75%]'>
            <Image
              className={`scale-1 transition-all ease-in-out duration-500 w-[45px] h-[45px] `}
              width={0}
              height={0}
              alt='icone'
              src={'/icone.svg'}
              priority
            /> 
           
          </div>*/}
          <div className='w-[80%] flex flex-col space-y-3'>
            {SideBarSectionTabList.map((section, index) => (
              <SectionMenucomponent
                isFullMenu={false}
                key={`${section.title}_${index}`}
                sectionDatas={section}
              />
            ))}
          </div>
        </div>
        <div className='w-full flex flex-col items-center gap-2'>
          <div className=' w-full flex justify-center items-center'>
            {/* <CustomDialog
              disableAutoCloseOverlay={false}
              withClosedBtn={true}
              HeadearComponent={
                <div
                  className={`w-full flex gap-1 items-center py-2 hover:cursor-pointer`}
                >
                  <IconeComponent
                    icone={<HiOutlineArrowLeftStartOnRectangle />}
                    color='text-Brand-neutral-100'
                    size='18'
                  />
                </div>
              }
              BodyComponent={<LogoutWrapper />}
            /> */}
          </div>
          <MenuThemeButton isdark withIcone />
        </div>
      </div>
    );
  };

  // Desk SidBar
  const DesktopSidBarComponent = () => {
    return (
      <div className='w-full bg-white dark:bg-brand-neutral-800 border-r border-brand-neutral-200/50 dark:border-brand-neutral-700/60 h-[100svh] flex flex-col gap-5 items-center justify-between'>
        <div className='w-full min-h-fit flex flex-col space-y-6 items-center'>
          <Link
            href={'/Session/Dashboard'}
            className='flex px-2 items-center justify-start h-[75px] border-b-0 border-brand-neutral-200 dark:border-brand-neutral-700/60 w-full'
          >
            <Image
              src={
                resolvedTheme == 'dark' ? '/logo_dark.png' : '/logo_light.png'
              }
              alt='logo DeclicAgency'
              width={1000}
              height={1000}
              className='rounded w-[160px] h-[40px] object-contain'
            />
          </Link>

          <div className='w-full px-4 flex flex-col space-y-3'>
            {SideBarSectionTabList.map((section, index) => (
              <SectionMenucomponent
                isFullMenu
                key={`${section.title}_${index}`}
                sectionDatas={section}
              />
            ))}
          </div>
        </div>
        <div className={`w-full  flex flex-col items-start gap-4`}>
          <div
            className={`${
              MenuIsFull ? 'justify-center ' : 'justify-center'
            } px-4 w-full flex`}
          >
            <CustomDialog
              disableAutoCloseOverlay={false}
              withClosedBtn={true}
              HeadearComponent={
                <div
                  className={` bg-gradient-to-r from-brand-accent-300 dark:from-brand-accent-600 to-brand-primary-400 dark:to-brand-primary-600 text-brand-neutral-50'  
                 w-full flex gap-1 items-center justify-center py-3 rounded-[6px] hover:cursor-pointer`}
                >
                  <IconeComponent
                    icone={<HiOutlineArrowLeftStartOnRectangle />}
                    color='text-brand-neutral-50'
                    size='18'
                  />
                  <>
                    <span className={`min-w-fit font-PopRegular text-xs`}>
                      Deconnexion
                    </span>
                  </>
                </div>
              }
              BodyComponent={<LogoutWrapper />}
            />
          </div>
          <div className='p-4 w-full border-t border-brand-neutral-200 dark:border-brand-neutral-700 text-sm opacity-60 flex-col gap-3'>
            <MenuThemeButton isdark withIcone />
            <span className='font-PopLight text-[12px] pt-1'>
              © Declic Agency 2025
            </span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className={`w-fit relative top-0 h-[100svh] `}>
      <div
        className={`${
          displaMobileMenu ? 'left-0 opacity-100' : 'opacity-0  -left-full '
        } transition-opacity ease-in-out duration-1000 flex tmd:hidden min-h-[100vh] w-full bg-Brand-neutral-700/30 dark:bg-Brand-blue-700/45 fixed z-[200] top-0 gap-1`}
      />
      <div
        className={`${
          displaMobileMenu ? 'left-0 top-0 opacity-100' : '-left-full opacity-0'
        } transition-all ease-in-out duration-700 flex item-center justify-between tmd:hidden min-h-[100vh] w-full fixed z-[202] top-0 gap-1`}
      >
        <MobileSidBarComponent />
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

      <div
        className={`hidden overflow-y-auto hiddenScroll w-[100px] min-w-[100px] h-[100svh] relative top-0 left-0 bg-Brand-blue-700 tmd:flex xl:hidden`}
      >
        <TabletSidBarComponent />
      </div>
      <div
        className={` hidden overflow-y-auto hiddenScroll w-[240px] h-[100svh] relative top-0 left-0 bg-Brand-blue-700 xl:flex`}
      >
        <DesktopSidBarComponent />
      </div>
    </div>
  );
};

export default Menu;
