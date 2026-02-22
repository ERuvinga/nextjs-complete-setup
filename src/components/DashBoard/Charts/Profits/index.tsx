// profit card
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
} from 'recharts';
import { ChartConfig, ChartContainer } from '@/components/ui/c_defined';

//components
//import { ChartToggle } from '@/components/AuthenticatedComponent/ChartToggle';

// states and Atoms
//import { useAtomValue } from 'jotai';
//import { ChartMode } from '@/state/DashBoard';

//Types and constants
//import { ChartTypeDatas } from '@/utils/constants/Types';

interface TypeDatasofCard {
  title: string;
  stats: { date: string; value: number }[];
  totalProfit: number;
}

const IncomeCard = (datas: TypeDatasofCard) => {
  //State
  //const GraphiqueType = useAtomValue(ChartMode);
  const isActive = true;

  const chartConfig = {
    Bare: {
      label: 'Bare',
      color: '#1D4447',
    },
  } satisfies ChartConfig;

  return (
    <section className='w-full h-fit min-h-[010px] px-8 py-7 my-3 space-y-8 rounded-[24px] bg-white dark:bg-Brand-neutral-700'>
      <div className='flex justify-between items-start'>
        <div className='flex flex-col gap-1 '>
          <span className='text-xs font-sansLight text-Brand-neutral-400'>
            {datas.title}
          </span>
          <span className='text-[34px] font-sansBold text-main-400'>
            {datas.totalProfit}
          </span>
        </div>
      </div>
      <div className='flex flex-col '>
        {/*Chart datas*/}

        <>
          {isActive ? (
            <ChartContainer
              config={chartConfig}
              className='w-full h-[240px] flex'
            >
              <BarChart
                data={datas.stats}
                accessibilityLayer
                className='flex'
                margin={{
                  left: -35,
                  right: -10,
                }}
              >
                <XAxis
                  dataKey='date'
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  fontSize={12}
                  className='font-sansSemi'
                />
                <YAxis
                  dataKey='value'
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                  className='font-sansSemi'
                />
                <Bar dataKey={'value'} fill='var(--color-Bare)' radius={8} />
              </BarChart>
            </ChartContainer>
          ) : (
            <ChartContainer
              config={chartConfig}
              className='w-full h-[240px] flex '
            >
              <AreaChart
                data={datas.stats}
                accessibilityLayer
                margin={{
                  left: -35,
                }}
              >
                <CartesianGrid vertical={false} color='#f5f5f5' />
                <XAxis
                  dataKey='date'
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  fontSize={12}
                  className='font-sansSemi'
                />
                <YAxis
                  dataKey='value'
                  tickLine={false}
                  axisLine={false}
                  fontSize={12}
                  className='font-sansSemi'
                />
                <Area
                  type={'natural'}
                  dataKey={'value'}
                  fill='var(--color-Bare)'
                  stroke='#07A7B2'
                  strokeWidth={3}
                  radius={8}
                />
              </AreaChart>
            </ChartContainer>
          )}
        </>
      </div>
    </section>
  );
};

export default IncomeCard;
