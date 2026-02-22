//Loader page Component
'use client';

// components
import { Triangle } from 'react-loader-spinner';

interface LoaderDatas {
  message?: string;
  time?: number;
}

// Loade Page component
const LoaderPageComponent = (datas: LoaderDatas) => {
  return (
    <div className='w-full relative min-h-svh gap-2 flex items-center justify-center flex-col'>
      <div className='border-none border-brand-accent-500/70 dark:border-brand-accent-500/60 flex rounded-[10px] p-[5px]'>
        <Triangle
          visible={true}
          height='70'
          width='70'
          color='#00B4FF'
          ariaLabel='triangle-loading'
          wrapperStyle={{}}
          wrapperClass=''
        />
      </div>
      <span className='font-PopRegular text-[13px] text-brand-neutral-700 dark:text-brand-neutral-300'>
        {datas?.message ?? 'Chargement ...'}
      </span>
      <div className=' absolute hidden xl:flex top-20 left-6 w-[300px] h-[300px] bg-gradient-to-br from-brand-success-500 to-brand-accent-500 blur-3xl opacity-20 rounded-full pointer-events-none animate-pulse' />
      <div className=' absolute bottom-11 right-11 w-[300px] h-[300px] bg-gradient-to-br from-brand-success-500 to-brand-accent-500 blur-3xl opacity-20 rounded-full pointer-events-none animate-pulse' />
    </div>
  );
};

export default LoaderPageComponent;
