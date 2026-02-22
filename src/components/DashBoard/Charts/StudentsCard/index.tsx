// Card for displaying datas on Dashoard with Graphiques

// Chart datas
import {
  ChartConfig,
  ChartContainer,
  // ChartLegend,
  // ChartLegendContent,
} from '@/components/ui/c_defined';
import { Pie, PieChart } from 'recharts';

interface datasType {
  label: string;
  Totalvalue: string;
  message: string;
  GraphicDatas: { Student: string; value: number; fill: string }[];
}

const StudentGraphicCard = (datas: datasType) => {
  // chart config
  //config chart
  const chartConfig = {
    Autres: {
      label: 'Autres',
      color: '#E33D40',
    },
    NonSouscrit: {
      label: 'Non Souscrit',
      color: '#127db2',
    },
    Souscrit: {
      label: 'Souscrit',
      color: '#AFA04E',
    },
  } satisfies ChartConfig;

  return (
    <>
      <div className='w-full h-full flex flex-col gap-2 justify-between shadow-md bg-white dark:bg-Brand-neutral-700 rounded-3xl p-[18px]'>
        <div className='flex flex-col gap-1'>
          <span className='text-main-400 text-[16px] font-sansSemi'>
            {datas.label}
          </span>

          <span
            className={`text-[32px] font-sansBold text-neutral-800 dark:text-neutral-50`}
          >
            {datas.Totalvalue}
          </span>
          <span className={`text-main-400 text-[12px] font-sansLight`}>
            {datas.message}
          </span>
        </div>

        <div className='w-full h-[250px]'>
          {
            /*Designed Graphic*/
            <ChartContainer config={chartConfig} className='w-full h-full'>
              <PieChart>
                <Pie
                  data={datas.GraphicDatas}
                  dataKey={'value'}
                  innerRadius={45}
                  paddingAngle={2}
                />
                {/* <ChartLegend
                  content={
                    <ChartLegendContent nameKey='Student' key={datas.label} />
                  }
                  className='font-sansRegular flex flex-wrap text-Brand-neutral-400 text-[10px] justify-center items-center'
                /> */}
              </PieChart>
            </ChartContainer>
          }
        </div>
      </div>
    </>
  );
};

export default StudentGraphicCard;
