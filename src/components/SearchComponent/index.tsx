//Search Component
'use client';

// components
import { useEffect, useState } from 'react';

//Icones components
import { CiSearch } from 'react-icons/ci';
import IconeComponent from '@/components/Icons';

interface InputDatas {
  placeholder: string;
  onchange: (value: string) => void;
}

// Search component
const SearchComponent = (datas: InputDatas) => {
  //State
  const [platformInfos, setplatformInfos] = useState('');

  useEffect(() => {
    setplatformInfos(navigator.userAgent);
  }, []);

  return (
    <>
      {
        <div className='w-full flex flex-col'>
          <div className='border border-brand-accent-500/40 dark:border-brand-accent-300/60 flex rounded-[12px] p-[2px]'>
            <div className='bg-brand-accent-500/20 dark:bg-brand-accent-200/40 opacity-1 flex items-center justify-center w-[41px] min-w-[41px] h-[37px] rounded-[8px]'>
              <IconeComponent
                icone={<CiSearch />}
                color='text-brand-neutral-700 dark:text-brand-neutral-200'
                size='15'
              />
            </div>
            <input
              type='text'
              onChange={(event) => datas.onchange(event.target.value)}
              className={`w-full ${
                platformInfos.match(/iPhone/)
                  ? 'font-[sans-light] '
                  : 'font-sansLight text-xs  '
              } text-brand-neutral-700 dark:text-brand-neutral-100 px-2 outline-none bg-transparent`}
              placeholder={datas?.placeholder}
            />
          </div>
        </div>
      }
    </>
  );
};

export default SearchComponent;
