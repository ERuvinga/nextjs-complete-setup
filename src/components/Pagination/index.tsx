//pagination component

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { JSX } from 'react';
import PaginationBtnCard from './ButtonCommponent';

interface PaginationDatas {
  totalPages: number;
  SelectedPage: number;
  onSelectPage: (newPage: number) => void;
}

const Pagination = (datas: PaginationDatas) => {
  //constantes

  const buttonsTabs = [
    {
      label: (
        <ChevronLeft className='w-4 min-w-4 h-4 min-h-4 text-brand-primary-100' />
      ),
      onClick: () => {
        return datas?.SelectedPage < 2
          ? null
          : datas?.onSelectPage(datas?.SelectedPage - 1);
      },
      isFilled: true,
      disabled: datas?.SelectedPage < 2,
    },
    {
      label: (
        <span className='font-PopRegular text-[12px] text-brand-accent-600/60 dark:text-brand-accent-100/60'>
          {datas?.SelectedPage}
        </span>
      ),
      onClick: () => null,
      isFilled: false,
      disabled: false,
    },
    // {
    //   label: (
    //     <span className='font-PopBold text-brand-accent-600/60 dark:text-brand-accent-100/60 text-[12px]'>
    //       ...
    //     </span>
    //   ),
    //   onClick: () => null,
    //   isFilled: false,
    //   disabled: true,
    //   noBorder: true,
    // },
    // {
    //   label: (
    //     <span className='font-PopRegular text-[12px] text-brand-accent-600/60 dark:text-brand-accent-100/60'>
    //       {datas?.totalPages}
    //     </span>
    //   ),
    //   onClick: () => null,
    //   isFilled: false,
    //   disabled: true,
    // },
    {
      label: (
        <ChevronRight className='w-4 min-w-4 h-4 min-h-4 text-brand-primary-100' />
      ),
      onClick: () => {
        return datas?.SelectedPage < datas.totalPages
          ? datas?.onSelectPage(datas?.SelectedPage + 1)
          : null;
      },
      isFilled: true,
      disabled: !(datas?.SelectedPage < datas.totalPages),
    },
  ] as {
    label: JSX.Element;
    onClick: () => void;
    isFilled?: boolean;
    disabled: boolean;
    //noBorder: boolean;
  }[];

  return (
    <div className='w-fit flex items-center gap-2'>
      {buttonsTabs?.map((btnDatas, index) => (
        <PaginationBtnCard
          key={`${btnDatas?.isFilled}_${index}`}
          label={btnDatas?.label}
          onClick={btnDatas?.onClick}
          isFilled={btnDatas?.isFilled}
          disabled={btnDatas?.disabled}
          //noBorder={btnDatas?.noBorder}
        />
      ))}
    </div>
  );
};

export default Pagination;
