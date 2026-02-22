// Card for displaying datas on Dashoard with Graphiques
//components
import IconeComponent from '@/components/Icons';

// types
import { IconeTypeDatas } from '@/utils/constants/Types';

//icones datas
import { CiDollar } from 'react-icons/ci';
import { GiShoppingBag } from 'react-icons/gi';

// Chart datas
// import { ChartConfig, ChartContainer } from '@/components/ui/chart';
// import { Line, LineChart } from 'recharts';
import { ArrowDownRight, ArrowUpRight, Ellipsis } from 'lucide-react';
import { MdSupportAgent } from 'react-icons/md';
import { BsActivity, BsInfo, BsShop } from 'react-icons/bs';
import { FaPlay } from 'react-icons/fa6';

interface datasType {
  label: string;
  Totalvalue: string;
  lastDayvalue: string;
  TopGraphvalue: string;
  iconeType: IconeTypeDatas;
  percentageValues: number;
  graphDatasKey: string;
  isPrice: boolean;
  GraphicDatas:
    | { date: string; value: number }[]
    | { date: string; amount: number }[]
    | null;
  _idKey: number;
}

// colors for Card
const Palettecolor = [
  {
    text: 'text-brand-info-500',
    bg: 'bg-brand-info-500/20',
    code: '#2563EB',
  },
  {
    text: 'text-brand-accent-500',
    bg: 'bg-brand-accent-500/20',
    code: '#00B4FF',
  },
  {
    text: 'text-brand-warning-500',
    bg: 'bg-brand-warning-500/20',
    code: '#FACC15',
  },

  {
    text: 'text-brand-success-500',
    bg: 'bg-brand-success-500/20',
    code: '#22C55E',
  },
  {
    text: 'text-brand-violet-500',
    bg: 'bg-brand-violet-500/20',
    code: '#8B5CF6',
  },
  {
    text: 'text-brand-error-500',
    bg: 'bg-brand-error-500/20',
    code: '#EF4444',
  },
];

const KPICard = (datas: datasType) => {
  // icone selection
  let Icone = <CiDollar />;
  switch (datas.iconeType) {
    case IconeTypeDatas.SHOPS: {
      Icone = <BsShop />;
      break;
    }
    case IconeTypeDatas.AGENTS: {
      Icone = <MdSupportAgent />;
      break;
    }
    case IconeTypeDatas.ACTIVITIES: {
      Icone = <BsActivity />;
      break;
    }
    case IconeTypeDatas.CARTS: {
      Icone = <GiShoppingBag />;
      break;
    }
    case IconeTypeDatas.INFOS: {
      Icone = <BsInfo />;
      break;
    }
    case IconeTypeDatas.VIDEO: {
      Icone = <FaPlay />;
      break;
    }
  }

  // chart config
  //config chart
  // const chartConfig = {
  //   Line: {
  //     label: 'Line',
  //     color: Palettecolor[datas._idKey].code,
  //   },
  // } satisfies ChartConfig;

  const getIcone = (Iconecolor: string, BgColor: string) => {
    return (
      <div
        className={`rounded-[5px] ${BgColor} h-[25px] w-[25px] flex items-center justify-center`}
      >
        <IconeComponent icone={<>{Icone}</>} color={Iconecolor} size='12' />
      </div>
    );
  };
  return (
    <div className='w-full h-[100px] flex flex-col gap-3 border border-brand-neutral-200/90  dark:border-brand-neutral-700/90 justify-between bg-white dark:bg-brand-neutral-800 rounded-[8px] p-4'>
      <div className='flex gap-2 items-center justify-between'>
        <div className='flex gap-2 items-center'>
          <>
            {getIcone(
              Palettecolor[datas._idKey].text,
              Palettecolor[datas._idKey].bg
            )}
          </>
          <span className='text-brand-neutral-800 dark:text-brand-neutral-50 text-[12px] font-sansSemi'>
            {datas.label}
          </span>
        </div>
        <Ellipsis
          size={15}
          className='text-brand-neutral-400 dark:text-brand-neutral-300'
        />
      </div>

      <div className='flex items-center justify-start gap-2'>
        <span
          className={`text-2xl text-brand-neutral-600 dark:text-brand-neutral-300 font-PopMedium`}
        >
          {datas?.Totalvalue}
        </span>
        <div
          className={`border flex items-center gap-1 px-2 py-[2px] rounded-[3px] ${
            datas?.percentageValues < 0
              ? ' border-brand-error-400/5 bg-brand-error-400/20 dark:bg-brand-error-300/10'
              : 'border-brand-success-400/5 bg-brand-success-400/20 dark:bg-brand-success-300/20'
          }`}
        >
          <span
            className={`font-sansSemi text-[10px]  ${
              datas?.percentageValues < 0
                ? 'text-brand-error-400 dark:text-brand-error-300'
                : 'text-brand-success-400 dark:text-brand-success-300'
            }`}
          >
            {`${datas?.percentageValues}%`}
          </span>
          {datas?.percentageValues < 0 ? (
            <ArrowDownRight
              size={10}
              className={`text-brand-error-600 dark:text-brand-error-300`}
            />
          ) : (
            <ArrowUpRight
              size={10}
              className={`text-brand-success-600 dark:text-brand-success-300`}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default KPICard;
