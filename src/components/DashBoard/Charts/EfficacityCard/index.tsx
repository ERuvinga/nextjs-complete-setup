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
  GraphicDatas: { data: string; value: number; fill: string }[];
  withText: boolean;
}

const EfficacityGraphicCard = (datas: datasType) => {
  // chart config
  //config chart
  const chartConfig = {
    Recette: {
      label: 'Recette',
      color: '#566ADB',
    },
    Paiement: {
      label: 'Paiement',
      color: '#BCB0FF',
    },
  } satisfies ChartConfig;

  return (
    <>
      <div className='w-[49%] min-w-[200px] h-full flex flex-col gap-[30px] items-center justify-center shadow-md bg-white dark:bg-Brand-neutral-700 rounded-3xl p-[32px]'>
        <span className='text-main-400 text-[16px] font-sansSemi'>
          {datas.label}
        </span>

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
                  content={<ChartLegendContent nameKey='data' />}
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

export default EfficacityGraphicCard;
