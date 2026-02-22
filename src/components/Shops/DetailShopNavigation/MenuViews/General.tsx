// components
import Image from 'next/image';
//Atoms
import { useAtomValue } from 'jotai';
import { ShopDatasState } from '@/states/Shop';

//icones
import { UserRound } from 'lucide-react';

const GeneralDatasOfCourse = () => {
  //Datas of Course
  const ShopDatas = useAtomValue(ShopDatasState);

  return (
    <div className='flex flex-col gap-[24px]'>
      <div className='flex flex-col gap-4'>
        <span className='text-[14px] md:text-[15px] text-brand-neutral-800 dark:text-brand-neutral-50 font-PopBold'>
          Nom de la Boutique
        </span>
        <span className=' text-[12px] smd:text-[13px] text-brand-neutral-500 dark:text-brand-neutral-200 font-PopRegular'>
          {ShopDatas?.designation}
        </span>
      </div>
      <div className='flex flex-col gap-5'>
        <div className='flex flex-col gap-5'>
          <span className='text-[14px] md:text-[16px] text-brand-neutral-800 dark:text-brand-neutral-50 font-PopBold'>
            Information du marchant
          </span>
          <div className='h-full w-full  flex items-center gap-2'>
            <div>
              {ShopDatas?.ownerId?.mainAvatar ? (
                <Image
                  className={`min-h-[45px] min-w-[45px] w-[45px] h-[45px] rounded-[25px] object-cover`}
                  width={500}
                  height={500}
                  alt='user profile'
                  src={ShopDatas?.ownerId?.mainAvatar ?? '/avatars/4.png'}
                  priority
                />
              ) : (
                <div className='min-h-[45px] min-w-[45px] w-[45px] h-[45px] flex items-center justify-center bg-brand-neutral-200 dark:bg-brand-neutral-400/30 rounded-[25px]'>
                  <UserRound className='text-brand-neutral-600  dark:text-brand-neutral-200/70 w-4 h-4' />
                </div>
              )}
            </div>
            <div className='w-fit max-w-[150px]'>
              <span className='font-PopMedium text-brand-accent-800 dark:text-brand-accent-100 text-[14px] line-clamp-1'>
                {`${ShopDatas?.ownerId?.firstName} ${ShopDatas?.ownerId?.lastName}`}
              </span>
              <span className='font-PopRegular text-brand-neutral-500 dark:text-brand-neutral-400 text-[10px] line-clamp-1'>
                {ShopDatas?.ownerId?.email}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className='flex flex-col gap-4'>
        <span className='text-[14px] md:text-[15px] text-brand-neutral-800 dark:text-brand-neutral-50 font-PopBold'>
          A propos
        </span>
        <span className=' text-[12px] smd:text-[13px] text-brand-neutral-500 dark:text-brand-neutral-200 font-PopRegular'>
          {ShopDatas?.description}
        </span>
      </div>
    </div>
  );
};

export default GeneralDatasOfCourse;
