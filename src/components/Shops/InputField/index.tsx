'use client';

// components
import { useEffect, useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Bold, Italic, List, ListOrdered } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from '@radix-ui/react-toggle-group';

// constants and types
interface InputDatas {
  label: string;
  Placeholder: string;
  onchange: (value: string) => void;
  isTextArea: boolean;
  message: string;
  defaultValue?: string;
  isNumber?: boolean;
  isRequired?: boolean;
}

// icone component provider
const NewShopInputComponent = (datas: InputDatas) => {
  //State
  const [platformInfos, setplatformInfos] = useState('');

  useEffect(() => {
    setplatformInfos(navigator.userAgent);
  });

  return (
    <div className='flex w-full flex-col gap-[8px]'>
      <div className='flex gap-[5px] items-center'>
        <span className='font-sansSemi text-brand-neutral-800 dark:text-brand-neutral-50 text-[14px]'>
          {datas.label}
        </span>
        <>
          {datas.isRequired && (
            <span className=' text-center align-baseline text-[13px] font-PopRegular text-brand-error-400'>
              {`*`}
            </span>
          )}
        </>
      </div>

      <>
        {datas.isTextArea ? (
          <div className='w-full border border-1 border-brand-neutral-100 dark:border-brand-neutral-600 flex flex-col rounded-[10px]'>
            <ToggleGroup
              type='multiple'
              className='p-4 w-full bg-brand-accent-50 dark:bg-brand-accent-600/15 rounded-t-[7px] flex gap-3'
            >
              <ToggleGroupItem value='bold' aria-label='Toggle bold'>
                <Bold className='h-4 w-4  text-brand-neutral-800 dark:text-brand-neutral-50' />
              </ToggleGroupItem>
              <ToggleGroupItem value='bold' aria-label='Toggle bold'>
                <Italic className='h-4 w-4  text-brand-neutral-800 dark:text-brand-neutral-50' />
              </ToggleGroupItem>
              <ToggleGroupItem value='bold' aria-label='Toggle bold'>
                <ListOrdered className='h-4 w-4  text-brand-neutral-800 dark:text-brand-neutral-50' />
              </ToggleGroupItem>
              <ToggleGroupItem value='bold' aria-label='Toggle bold'>
                <List className='h-4 w-4  text-brand-neutral-800 dark:text-brand-neutral-50' />
              </ToggleGroupItem>
            </ToggleGroup>
            <Textarea
              onChange={(event) => datas.onchange(event.target.value)}
              className={` ${
                platformInfos.match(/iPhone/)
                  ? 'font-PopRegular '
                  : 'font-PopRegular text-sm  '
              } text-brand-neutral-700 dark:text-brand-neutral-50 shadow-none dark:shadow-sm w-full border-none outline-none bg-transparent min-h-32`}
              placeholder={datas.Placeholder}
              defaultValue={datas.defaultValue}
            />
          </div>
        ) : (
          <div className='w-full bg-brand-accent-50 dark:bg-brand-accent-600/15 flex rounded-[7px] px-3 py-4'>
            <input
              type={datas.isNumber ? 'number' : 'text'}
              onChange={(event) => datas.onchange(event.target.value)}
              className={`w-full ${
                platformInfos.match(/iPhone/)
                  ? 'font-PopLight'
                  : 'font-PopRegular text-sm'
              } text-brand-neutral-700 dark:text-brand-neutral-50 outline-none placeholder:text-[12px] bg-transparent [&::-webkit-inner-spin-button]:appearance-none`}
              placeholder={datas.Placeholder}
              defaultValue={datas.defaultValue}
            />
          </div>
        )}
      </>

      <span className='font-sansLight text-brand-neutral-600 dark:text-brand-neutral-200 text-[12px]'>
        {datas.message}
      </span>
    </div>
  );
};

export default NewShopInputComponent;
