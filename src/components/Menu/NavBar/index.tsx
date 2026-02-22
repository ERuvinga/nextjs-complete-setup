//Types
//import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
//import { useRouter } from 'next/navigation';
import { JSX } from 'react';

//State and atoms
import { Skeleton } from '@/components/ui/skeleton';
import { SidBarState } from '@/states/Global';
import { useAtom, useAtomValue } from 'jotai';

//customs Cookies
import { ChevronDown, MenuIcon, UserRound } from 'lucide-react';
import { AuthSessionDatas } from '@/states/Authentification';
import { useTheme } from 'next-themes';

//  Constants
interface datasOfNavBar {
  component: JSX.Element;
}

const AuthNavBarComponent = (datas: datasOfNavBar) => {
  //Hooks
  //const route = useRouter();
  const { resolvedTheme } = useTheme();

  //State
  const [displaMobileMenu, setDisplayMobileMenu] = useAtom(SidBarState);
  const Authsession = useAtomValue(AuthSessionDatas); // Session datas

  return (
    <nav className='w-full h-[80px] py-4 flex items-center justify-between gap-2 z-[55] bg-white/70 dark:bg-brand-neutral-800/90  border-b border-brand-neutral-200 dark:border-brand-neutral-700/50 shadow-sm relative px-3 tmd:px-5'>
      <div className='hidden tmd:flex w-fit'>{datas.component}</div>
      <div className='tmd:hidden flex'>
        <div className='flex w-[100px] h-[50px]'>
          <Image
            src={resolvedTheme == 'dark' ? '/logo_dark.png' : '/logo_light.png'}
            alt='logo Declic Agency'
            width={1000}
            height={1000}
            className='rounded w-full h-full object-fill'
          />
        </div>
      </div>

      <div className='w-full min-w-fit flex items-center justify-end gap-4'>
        <div className='flex items-center justify-center w-fith-fit '>
          {!Authsession?.user?._id ? (
            <Skeleton className='min-h-[50px] min-w-[50px] w-[50px] h-[50px] bg-brand-neutral-200  dark:bg-brand-neutral-400/30 rounded-[25px]' />
          ) : (
            <Link
              href={'/Demo/Settings'}
              className='h-full w-full  flex items-center gap-2'
            >
              <div>
                {Authsession?.user?.mainAvatar ? (
                  <Image
                    className={`min-h-[55px] min-w-[55px] w-[55px] h-[55px] rounded-[35px] object-cover`}
                    width={500}
                    height={500}
                    alt='user profile'
                    src={Authsession?.user?.mainAvatar ?? '/avatars/4.png'}
                    priority
                  />
                ) : (
                  <div className='min-h-[55px] min-w-[55px] w-[55px] h-[55px] flex items-center justify-center bg-brand-neutral-200 dark:bg-brand-neutral-400/30 rounded-[35px]'>
                    <UserRound className='text-brand-neutral-600  dark:text-brand-neutral-200/70 w-4 h-4' />
                  </div>
                )}
              </div>
              <div className='w-fit max-w-[150px]'>
                <span className='font-PopMedium text-brand-accent-800 dark:text-brand-accent-100 text-[14px] line-clamp-1'>
                  {`${Authsession?.user?.firstName} ${Authsession?.user?.lastName}`}
                </span>
                <span className='font-PopRegular text-brand-neutral-500 dark:text-brand-neutral-400 text-[10px] line-clamp-1'>
                  {Authsession?.user?.email}
                </span>
              </div>
              <div className='items-center h-full flex justify-center'>
                <ChevronDown className='text-brand-neutral-600  dark:text-brand-neutral-200/70 w-5 h-5' />
              </div>
            </Link>
          )}
        </div>

        <button
          //disabled={displaMobileMenu}
          disabled={true}
          onClick={() => setDisplayMobileMenu(true)}
          className={`${
            displaMobileMenu ? 'opacity-5' : 'opacity-100'
          } min-w-fit tmd:hidden flex items-center justify-center `}
        >
          <MenuIcon className='text-Brand-neutral-500 dark:text-Brand-neutral-200 w-5 min-w-5' />
        </button>
      </div>
    </nav>
  );
};

export default AuthNavBarComponent;
// icones
