'use client';

// components
import { useState } from 'react';
import HashLoader from 'react-spinners/BeatLoader';

//Icones
import IconeComponent from '@/components/Icons';
import { RiArrowDropDownFill } from 'react-icons/ri';
import { IoFilterOutline } from 'react-icons/io5';
import { AiOutlineExclamationCircle } from 'react-icons/ai';

// dropDown Datas
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { IconeTypeDatas } from '@/utils/constants/Types';

interface datasTypes {
  label: string;
  DataTable: { label: string; value: string }[];
  icone: IconeTypeDatas;
  isLoading: boolean;
  onSelect: (value: string) => void;
  selected: string;
}

export const NewAgentCustomDropDown = (datas: datasTypes) => {
  const [Label, setLabel] = useState(datas.label);

  let Icone = <RiArrowDropDownFill />;
  switch (datas.icone) {
    case IconeTypeDatas.FILTER: {
      Icone = <IoFilterOutline />;
      break;
    }
    case IconeTypeDatas.DOWNFILLED: {
      Icone = <RiArrowDropDownFill />;
      break;
    }
  }

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild className='focus:outline-none'>
          <button className='w-full h-fit flex gap-2 items-center justify-between px-3 py-4 rounded-[8px] bg-brand-accent-50 dark:bg-brand-accent-600/15 border-brand-neutral-200 dark:border-brand-neutral-700/40'>
            <span className='text-[12px] text-start font-PopLight text-brand-neutral-500 dark:text-brand-neutral-300 line-clamp-1'>
              {datas?.selected ?? Label}
            </span>
            <IconeComponent
              icone={<>{Icone}</>}
              color='text-brand-neutral-50'
              size='13'
            />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className='bg-brand-accent-50 dark:bg-brand-neutral-600 border-none h-fit max-h-[250px] overflow-y-auto'>
          {datas.isLoading ? (
            <div className='w-full h-fit flex items-center justify-center'>
              <HashLoader
                color={'#07A7B2'}
                loading={true}
                size={10}
                className='h-fit py-2'
              />
            </div>
          ) : (
            <>
              {!!(datas.DataTable.length > 0) ? (
                <>
                  {datas.DataTable.map((item, index) => (
                    <DropdownMenuItem
                      key={`${item.label}_${item.value}_${index}`}
                      asChild
                    >
                      <button
                        onClick={() => {
                          datas.onSelect(item.value);
                          setLabel(item.label);
                        }}
                        className={`flex w-full justify-between items-center hover:bg-brand-neutral-100/30 dark:hover:bg-brand-neutral-500/40 hover:text-brand-neutral-600 dark:hover:text-brand-neutral-50 hover:cursor-pointer  ${
                          item.value == datas.selected
                            ? 'bg-brand-neutral-200/20 dark:bg-brand-neutral-700 text-brand-neutral-700 dark:text-brand-neutral-200'
                            : 'text-brand-neutral-500 dark:text-brand-neutral-300'
                        }`}
                      >
                        <span
                          className={`font-sansLight text-[12px]  w-fit max-w-full text-start line-clamp-1`}
                        >
                          {item.label}
                        </span>
                        {item.value == datas.selected && (
                          <div className='w-[10px] min-w-[10px] h-[10px] rounded-[10px] bg-brand-accent-400 shadow-sm'></div>
                        )}
                      </button>
                    </DropdownMenuItem>
                  ))}
                </>
              ) : (
                <div className='p-1 w-full flex flex-col gap-1 items-center justify-center'>
                  <IconeComponent
                    icone={<AiOutlineExclamationCircle />}
                    color='text-brand-neutral-200'
                    size='13'
                  />
                  <span className='text-[12px] text-center font-PopRegular text-brand-neutral-500 dark:text-brand-neutral-300'>
                    Aucune donnée.
                  </span>
                </div>
              )}
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
