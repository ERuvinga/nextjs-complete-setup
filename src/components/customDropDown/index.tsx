'use client';
// components
import Loader from 'react-spinners/PulseLoader';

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
  isLoading?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onSelect: (value: any) => void;
  selected: string;
  customDimensions?: string;
}

export const CustomDropDown = (datas: datasTypes) => {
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
        <DropdownMenuTrigger className='outline-none h-full' asChild>
          <button
            className={`${
              datas?.customDimensions
                ? datas?.customDimensions
                : 'px-4 py-3 min-h-[45px] min-w-[60px]'
            } w-fit h-full  flex gap-2 items-center justify-center  rounded-[8px] bg-brand-accent-300/50 dark:bg-brand-accent-200/40`}
          >
            <IconeComponent
              icone={<>{Icone}</>}
              color='text-brand-neutral-800 dark:text-brand-neutral-50'
              size='13'
            />
            <span className='text-[11px] font-sansSemi text-neutral-800 dark:text-neutral-50'>
              {datas?.label}
            </span>
          </button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className=' bg-brand-neutral-50 dark:bg-brand-accent-800 shadow-md dark:border border-brand-accent-300/30 h-fit max-h-[300px] overflow-y-auto z-[218]'>
          {datas.isLoading ? (
            <div className='w-full h-fit flex items-center justify-center'>
              <Loader
                color={'#572CB5'}
                loading={true}
                size={12}
                className='h-fit py-2'
              />
            </div>
          ) : (
            <>
              {datas.DataTable.length > 0 ? (
                <>
                  {datas.DataTable.map((item, index) => (
                    <DropdownMenuItem
                      key={`${item.label}_${item.value}_${index}`}
                      asChild
                    >
                      <button
                        onClick={() => {
                          datas.onSelect(item.value);
                        }}
                        className={`flex w-full justify-between items-center hover:bg-brand-accent-100/40 dark:hover:bg-brand-accent-200/40 hover:text-brand-neutral-600 dark:hover:text-brand-neutral-50 hover:cursor-pointer ${
                          item.value == datas.selected
                            ? 'bg-brand-accent-200/40 dark:bg-brand-accent-100/40 text-brand-neutral-800 dark:text-brand-neutral-200'
                            : 'text-brand-neutral-800 dark:text-brand-neutral-100'
                        }`}
                      >
                        <span
                          className={`font-PopLight text-[12px]  w-fit max-w-full text-start line-clamp-1`}
                        >
                          {item.label}
                        </span>
                        {item.value == datas.selected && (
                          <div className='w-[10px] min-w-[10px] h-[10px] rounded-[3px] bg-brand-accent-400 dark:bg-brand-accent-200 shadow-md' />
                        )}
                      </button>
                    </DropdownMenuItem>
                  ))}
                </>
              ) : (
                <div className='p-1 w-full flex flex-col gap-1 items-center justify-center'>
                  <IconeComponent
                    icone={<AiOutlineExclamationCircle />}
                    color='text-Brand-neutral-200'
                    size='13'
                  />
                  <span className='text-[12px] text-center font-sansRegular text-Brand-neutral-200'>
                    No Datas.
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
