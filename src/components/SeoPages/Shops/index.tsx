'use client';

// Shop Detail page
import { useEffect, useState } from 'react';
import { DetailShopMenuState, ShopDatasState } from '@/states/Shop';
import { useQueryClient } from '@tanstack/react-query';
import { ChartConfig, ChartContainer } from '@/components/ui/chart';
import { Line, LineChart } from 'recharts';
import Image from 'next/image';

//Customs Components
import AuthNavBarComponent from '@/components/Menu/NavBar';
import { Skeleton } from '@/components/ui/skeleton';
import KPICard from '@/components/DashBoard/KPICard';
//import CategoryCard from '@/components/DashBoard/CategoryCard';
import IconeComponent from '@/components/Icons';
//import ShopCard from '@/components/Shops/ShopCard';
//import SearchComponent from '@/components/SearchComponent';
import MenuDetailShopViews from '@/components/Shops/DetailShopNavigation';
import Dot from '@/components/Dot';

//Customs Hooks
import useCustomQuery from '@/hooks/useFetch';
import useDate from '@/hooks/useDate';
import { useRouter } from 'next/navigation';

//controllers
import { _getShopsKpis } from '@/controller/querry/Stats/stats.service';
import { _getOwnerShopDatas } from '@/controller/querry/Shops/shops.service';

//Atoms stores
import { useAtom, useSetAtom } from 'jotai';
import { _getLimitSearching, ItemInMenuSelected } from '@/states/Global';
//import { AuthSessionDatas } from '@/states/Authentification';

//Types
import {
  DetailShopMenu,
  IconeTypeDatas,
  //categoryDataType,
  MenuItemsKeys,
  paginationdatasType,
  //paginationdatasType,
  QuerriesKeys,
} from '@/utils/constants/Types';
import { ShopKpisData } from '@/utils/customsTypes/Stats/stats.type';
import { DatesFilterType, MenuShopDatas } from '@/utils/constants';
import parseQueryFilters from '@/controller/filter';
import { ShopDatasType } from '@/utils/customsTypes/Shops/shop.type';

// Icones
import { BotMessageSquare, Camera, Globe, Play } from 'lucide-react';
import { IoTrendingUp } from 'react-icons/io5';
import CustomButton from '@/components/SignIn/CustomButton';
//import ShopLoader from '@/components/Loaders/ShopLoader';

const chartConfig = {
  Line: {
    label: 'Activities shop',
    color: '#22C55E',
  },
} satisfies ChartConfig;

export const CategoryTab = [
  {
    label: 'All',
    value: DatesFilterType.TODAY,
  },
  {
    label: 'Shopify',
    value: DatesFilterType.ONE_MONTH,
  },
  {
    label: 'woocommerce',
    value: DatesFilterType.SIX_MONTH,
  },
  {
    label: 'prestashop',
    value: DatesFilterType.DATE,
  },
  {
    label: 'magento',
    value: DatesFilterType.OTHER_1,
  },
  {
    label: 'custom',
    value: DatesFilterType.OTHER_2,
  },
];

const ShopPage = () => {
  //hooks

  const querryClient = useQueryClient();
  const router = useRouter();
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);

  //States Datas
  const setupMenuSelected = useSetAtom(ItemInMenuSelected);
  //const Authsession = useAtomValue(AuthSessionDatas); // Session datas
  const [keyWordForSearching, setkeyWordForSearching] = useState(''); // keyWord for searching
  const [pageFilter, setPageFilter] = useState(1); //page getted for filter datas
  const [limitForQuerry, setlimitForQuerry] = useAtom(_getLimitSearching); // number for datas to receive
  const [SectionSelected, setSectionSelected] = useAtom(DetailShopMenuState);
  const setShopDetails = useSetAtom(ShopDatasState);

  // querry who get dashBoard Datas
  const getShopKpis = query.typedCustomQuery<ShopKpisData>({
    key: QuerriesKeys?.SHOP_KPI,
    endPoint: `${process.env.NEXT_PUBLIC_GET_KPIS_SHOPS}`,
    _handleQuerry: _getShopsKpis,
    withoutToken: false,
  });

  const getMyShops = query.typedCustomQuery<{
    items: ShopDatasType[];
    pagination: paginationdatasType;
  }>({
    key: QuerriesKeys.MY_SHOPS,
    endPoint: `${process.env.NEXT_PUBLIC_GET_DEMO_SHOPS}${parseQueryFilters({
      limit: limitForQuerry,
      page: pageFilter,
      keyword: keyWordForSearching,
    })}`,
    _handleQuerry: _getOwnerShopDatas,
  });

  // Customs Handles
  const GetDate = (date: string) => useDate(date).getFormateAllDate();
  const QuitDetailShopPage = () => {
    // function used to clear shops datas
    // reset States
    setSectionSelected(DetailShopMenu?.AGENT); // reset shopNav State
    setShopDetails({} as ShopDatasType); // reset shopDatasInformations State

    // remove Querry Datas for Detail shop
    querryClient.resetQueries({
      queryKey: [QuerriesKeys.MY_SHOPS],
      exact: true,
    });
    // remove agent datas
    querryClient.resetQueries({
      queryKey: [QuerriesKeys.DETAIL_SHOP_AGENT],
      exact: true,
    });

    // remove datas
    querryClient.removeQueries({
      queryKey: [QuerriesKeys.DETAIL_SHOP_CHATS],
      exact: true,
    });
  };

  // get datas
  useEffect(() => {
    setkeyWordForSearching('');
    setPageFilter(1);
    setlimitForQuerry(10);
  }, []);

  useEffect(() => {
    // get DashBoard Datas
    if (getShopKpis.isPending) {
      getShopKpis.refetch();
    }
    // get Shop datas
    if (getMyShops.isPending) {
      getMyShops.refetch().then(() => getMyShops?.enable());
    }
    setupMenuSelected(MenuItemsKeys?.HOME);

    // function called when to close this page
    return QuitDetailShopPage;
  }, []);

  useEffect(() => {
    if (getMyShops?.isSuccess) {
      setShopDetails(getMyShops?.data?.items[0]);
    } else {
      console?.log('Request datas ...');
    }
  }, [getMyShops?.isSuccess]);

  // Login datas
  if (getShopKpis?.isSuccess) {
    console.log(getShopKpis?.data);
  }

  if (getMyShops?.isSuccess) {
    console.log(getMyShops?.data);
  }

  // Components
  const NavigationUI = () => {
    return (
      <div className=''>
        <span className='font-PopBold min-w-fit text-brand-neutral-950 dark:text-brand-neutral-200 text-[18px]'>
          Demo
        </span>
      </div>
    );
  };

  //Constants
  // const LoaderShopTab = [1, 2, 3, 4, 5, 6];

  // Line Graph datas
  const DashBoardDatas = [
    {
      label: 'Compte Demo',
      Totalvalue: `1`,
      lastDayvalue: `${getShopKpis?.data?.kpis?.demosShops?.value}`,
      TopGraphvalue: ``,
      percentTangeChange: getShopKpis?.data?.kpis?.demosShops
        ?.lastWeekPercentage
        ? 100
        : 100,
      iconeType: IconeTypeDatas.USER,
      graphDatasKey: 'value',
      isPrice: true,
      GraphicDatas: null,
    },
    {
      label: 'Boutiques',
      Totalvalue: `${
        getShopKpis?.data?.kpis?.ActivesShops?.value
          ? 1
          : // `${
            //     Math.trunc(getShopKpis?.data?.kpis?.ActivesShops?.value * 100) /
            //     100
            //   }`
            '1'
      }`,
      lastDayvalue: ``,
      TopGraphvalue: `${getShopKpis?.data?.kpis?.ActivesShops?.lastWeek}`,
      iconeType: IconeTypeDatas.SHOPS,
      isPrice: false,
      graphDatasKey: 'value',
      percentTangeChange: getShopKpis?.data?.kpis?.ActivesShops
        ?.lastWeekPercentage
        ? 100
        : 100,
      GraphicDatas: null,
    },

    {
      label: 'Assistant',
      Totalvalue: `${
        getShopKpis?.data?.kpis?.totalshops?.value
          ? 1
          : //  `${
            //     Math.trunc(getShopKpis?.data?.kpis?.totalshops?.value * 100) / 100
            //   }`
            '1'
      }`,
      lastDayvalue: `${
        getShopKpis?.data?.kpis?.totalshops?.lastWeek
          ? 1
          : // `${
            //     Math.trunc(getShopKpis?.data?.kpis?.totalshops?.lastWeek * 100) /
            //     100
            //   }`
            '1'
      }`,
      TopGraphvalue: ``,
      percentTangeChange: getShopKpis?.data?.kpis?.totalshops
        ?.lastWeekPercentage
        ? 100
        : 100,
      iconeType: IconeTypeDatas.AGENTS,
      graphDatasKey: 'value',
      isPrice: true,
      GraphicDatas: null,
    },
    {
      label: 'Information',
      Totalvalue: `${
        getShopKpis?.data?.kpis?.withErrorShops?.value
          ? 1
          : // `${
            //     Math.trunc(getShopKpis?.data?.kpis?.withErrorShops?.value * 100) /
            //     100
            //   }`
            '1'
      }`,
      lastDayvalue: '',
      TopGraphvalue: '',
      percentTangeChange: getShopKpis?.data?.kpis?.withErrorShops
        ?.lastWeekPercentage
        ? 100
        : 100,
      iconeType: IconeTypeDatas.INFOS,
      isPrice: true,
      GraphicDatas: null,
    },
  ];

  return (
    <section className='flex flex-col flex-1 max-h-screen w-full'>
      <AuthNavBarComponent component={<NavigationUI />} />
      <div className='w-full relative flex-1 min-h-0 py-4 px-2 md:px-5 gap-4 flex flex-col overflow-auto'>
        <div className='relative flex flex-col gap-2 smd:gap-0 smd:flex-row smd:items-center smd:justify-between w-full h-fit '>
          <span className='font-PopLight text-xs text-brand-neutral-600 dark:text-brand-neutral-400'>
            Demo
          </span>
        </div>
        <div className='w-full flex-1 pb-2 gap-4 flex flex-col min-h-fit'>
          <div className='w-full h-fit flex gap-3 flex-col items-center justify-between'>
            <>
              {getShopKpis.isPending ||
              getShopKpis.isLoading ||
              !getShopKpis.data ||
              getShopKpis.isError ? (
                <div className='w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3'>
                  <Skeleton className='w-full h-[100px] border border-brand-neutral-200/90  dark:border-brand-neutral-700/90 bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-[8px]' />
                  <Skeleton className='w-full h-[100px] border border-brand-neutral-200/90  dark:border-brand-neutral-700/90 bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-[8px]' />
                  <Skeleton className='w-full h-[100px] border border-brand-neutral-200/90  dark:border-brand-neutral-700/90 bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-[8px]' />
                  <Skeleton className='w-full h-[100px] border border-brand-neutral-200/90  dark:border-brand-neutral-700/90 bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-[8px]' />
                </div>
              ) : (
                <div className='w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'>
                  {DashBoardDatas.map((item, index) => (
                    <KPICard
                      label={item.label}
                      Totalvalue={item.Totalvalue}
                      lastDayvalue={item.lastDayvalue}
                      TopGraphvalue={item.TopGraphvalue}
                      GraphicDatas={item.GraphicDatas ? item.GraphicDatas : []}
                      percentageValues={
                        item.percentTangeChange ? item.percentTangeChange : 0
                      }
                      isPrice={item.isPrice}
                      iconeType={item.iconeType}
                      graphDatasKey={
                        item.graphDatasKey ? item.graphDatasKey : ''
                      }
                      _idKey={4 - index}
                      key={index}
                    />
                  ))}
                </div>
              )}
            </>
          </div>
          <div className=' w-full h-fit flex flex-col gap-4 items-center justify-between'>
            <span className='min-w-fit w-full text-xs text-brand-neutral-600 dark:text-brand-neutral-400 font-PopLight line-clamp-1'>
              Ma Boutique
            </span>
            {/* <section className='w-full h-fit flex items-center justify-between  hiddenScroll'>
              <section className='w-full h-fit flex items-center justify-between overflow-x-auto hiddenScroll'>
                <div className='flex items-center gap-2 w-fit'>
                  {
                    //mapping list of filter by date
                    CategoryTab.map((item, index) => (
                      <CategoryCard
                        label={item.label}
                        key={`${item}_${index}`}
                        _idKey={item.value}
                      />
                    ))
                  }
                </div>
              </section>

              <div className='flex items-center gap-2 w-fit min-w-fit'>
                <Link
                  href={'/Session/Shops/New'}
                  className={`min-w-fit text-[12px] font-PopRegular px-3 py-2 rounded-[6px] text-brand-neutral-800 dark:text-brand-neutral-50  border border-brand-neutral-100 dark:border-brand-neutral-600 bg-white dark:bg-brand-neutral-700`}
                >
                  {`Ajouter`}
                </Link>
              </div>
            </section>

            <div className='w-full flex  items-center justify-center'>
              {getMyShops?.isLoading ||
              getMyShops?.isError ||
              !getMyShops?.data ? (
                <div className='w-full grid gap-4 sm:gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                  {LoaderShopTab?.map((item, index) => (
                    <ShopLoader key={`${item}_${index}`} />
                  ))}
                </div>
              ) : (
                <>
                  {getMyShops?.data?.items?.length > 0 ? (
                    <div className='w-full grid gap-4 sm:gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                      {getMyShops?.data?.items?.map((item, index: number) => (
                        <ShopCard
                          shop={item}
                          key={`${index}_${item?.createdAt}`}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className='flex flex-col items-center justify-center gap-3 p-8 w-full'>
                      <div
                        className={`rounded-[10px] bg-brand-accent-400/20 h-[45px] w-[45px] flex items-center justify-center`}
                      >
                        <IconeComponent
                          icone={<GiShoppingBag />}
                          color={'text-brand-accent-400'}
                          size='25'
                        />
                      </div>
                      <span className='font-sansLight text-[12px] text-brand-neutral-600 dark:text-brand-neutral-200'>
                        Aucune Boutique trouvée
                      </span>
                    </div>
                  )}
                </>
              )}
            </div> */}

            <div className='flex flex-col w-full min-h-[500px] h-fit items-center gap-6 overflow-auto'>
              <div className='flex px-2 py-5 xl:px-6 xl:py-8 h-fit border border-brand-neutral-200/90  dark:border-brand-neutral-700/90 bg-white dark:bg-brand-neutral-800 gap-10 w-full pb-16 xl:pb-0 rounded-[8px] relative'>
                <div className='w-full xl:w-[62%]'>
                  {getMyShops?.isPending ||
                  getMyShops?.isFetching ||
                  getMyShops?.isLoading ||
                  !getMyShops?.data ||
                  getMyShops?.isError ? (
                    <div className='w-full flex flex-col items-start justify-center gap-3 px-3 py-3'>
                      <Skeleton className='w-full xl:w-5/12  py-5  bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-sm' />

                      <div className='hidden xl:flex gap-3 items-center'>
                        <Skeleton className='w-[100px]  py-2  bg-brand-accent-200/50 dark:bg-brand-neutral-400/20 rounded-sm' />

                        <Dot />
                        <Skeleton className='w-[100px]  py-2  bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-sm' />

                        <Dot />

                        <Skeleton className='w-[100px]  py-2  bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-sm' />
                      </div>
                      <Skeleton className='w-full xl:w-4/5  py-14  bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-sm' />
                      <Skeleton className='w-10  py-4  bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-sm' />
                    </div>
                  ) : (
                    <div className='w-full flex flex-col items-start justify-center gap-3 px-3 py-3 pb-5'>
                      <span className='font-PopBold text-[18px] xl:text-[25px] text-brand-neutral-800 dark:text-brand-neutral-50 '>
                        {
                          // title of Course
                          getMyShops?.data?.items[0]?.designation
                        }
                      </span>

                      <div className='flex flex-col sm:flex-row gap-3 sm:items-center'>
                        <div className='flex items-center gap-1'>
                          <Globe className='w-5 h-5 text-brand-accent-500' />
                          <span className='font-PopRegular text-[13px]  text-brand-neutral-800 dark:text-brand-neutral-50 '>
                            {GetDate(
                              `${getMyShops?.data?.items[0]?.updatedAt}`
                            )}
                          </span>
                        </div>
                        <div className='hidden sm:flex w-fit h-fit'>
                          <Dot />
                        </div>
                        <div className='flex items-center gap-1'>
                          <Play className='w-5 h-5 fill-brand-success-500 text-brand-success-500' />

                          <span className='font-PopRegular text-[12px]  text-brand-neutral-800 dark:text-brand-neutral-50 '>
                            {`Demo`}
                          </span>
                        </div>

                        <div className='hidden sm:flex w-fit h-fit'>
                          <Dot />
                        </div>

                        <div className='flex items-center gap-1'>
                          <BotMessageSquare className='w-5 h-5 text-brand-violet-500' />

                          <span className='font-PopRegular text-[12px] text-brand-neutral-800 dark:text-brand-neutral-50 '>
                            {`1`} Assistant
                          </span>
                        </div>
                      </div>
                      <span className='font-sansRegular text-[12px] xl:text-[14px] text-brand-neutral-600 dark:text-brand-neutral-100 line-clamp-3  md:line-clamp-2'>
                        {
                          // Description of Course
                          getMyShops?.data?.items[0]?.description
                        }
                      </span>
                      <span className='bg-brand-neutral-100 dark:bg-brand-neutral-500/20 font-PopRegular text-[12px] text-brand-neutral-500 dark:text-brand-accent-50  rounded-[4px]  px-3 py-2'>
                        {
                          //category of course
                          getMyShops?.data?.items[0]?.credentials?.type ??
                            'Shopify'
                        }
                      </span>
                    </div>
                  )}
                </div>
                <div className=' hidden xl:flex flex-col xl:w-[32%] max-w-[380px] h-fit pb-4 xl:right-[3%] absolute '>
                  <div className=' shadow-md bg-white dark:bg-brand-neutral-800 rounded-xl'>
                    <div className='w-full h-[230px] flex items-center justify-center'>
                      {getMyShops?.isPending ||
                      getMyShops?.isFetching ||
                      getMyShops?.isLoading ||
                      !getMyShops?.data ||
                      getMyShops?.isError ? (
                        <Skeleton className='w-full  h-full bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-t-xl' />
                      ) : (
                        <>
                          {getMyShops?.data?.items[0]?.screenShots?.desktop ? (
                            <Image
                              className='w-full h-full rounded-t-xl object-cover'
                              width={1000}
                              height={1000}
                              priority
                              alt='cover image of shop'
                              src={
                                getMyShops?.data?.items[0]?.screenShots?.desktop
                              }
                            />
                          ) : (
                            <div className='w-20 h-20 rounded-full bg-brand-accent-200/40 dark:bg-brand-accent-400/40 flex items-center justify-center'>
                              <Camera className='w-10 h-10 text-brand-accent-400/80 dark:text-brand-accent-300/80' />
                            </div>
                          )}
                        </>
                      )}
                    </div>
                    <>
                      {getMyShops?.isPending ||
                      getMyShops?.isFetching ||
                      getMyShops?.isLoading ||
                      !getMyShops?.data ||
                      getMyShops?.isError ? (
                        <div className='p-5 flex flex-col gap-7 '>
                          <div className='w-full flex flex-col gap-2 justify-between'>
                            <div className='flex justify-between items-end gap-4'>
                              <div className='w-full flex flex-col gap-2 '>
                                <Skeleton className='w-8  py-2 bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-md' />

                                <Skeleton className='w-3/4  py-3 bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-md' />
                              </div>

                              <div className='w-[40%] h-[60px]'>
                                <Skeleton className='w-full  h-full bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-md' />
                              </div>
                            </div>
                          </div>
                          <div className='flex gap-2 items-center justify-between'>
                            <Skeleton className='w-full h-[50px] bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-md' />
                          </div>
                        </div>
                      ) : (
                        <div className='p-5 flex flex-col gap-7'>
                          <div className='w-full flex flex-col gap-2 justify-between'>
                            <div className='flex justify-between items-end gap-4'>
                              <div className='w-full flex flex-col gap-[2px] '>
                                <span className='text-brand-neutral-400 text-[14px] font-PopRegular'>
                                  Activites
                                </span>
                                <span className='text-brand-neutral-800 dark:text-brand-neutral-50 text-3xl font-sansBold'>
                                  {`0`}
                                </span>
                              </div>

                              <div className='w-[40%] h-[60px]'>
                                {
                                  /*Designed Graphic*/
                                  <ChartContainer
                                    config={chartConfig}
                                    className='w-full h-full'
                                  >
                                    <LineChart
                                      data={[
                                        { date: 'Dim', value: 3 },
                                        { date: 'Lun', value: 500 },
                                        { date: 'Mar', value: 1200 },
                                        { date: 'Mer', value: 350 },
                                        { date: 'Jeu', value: 1040 },
                                        { date: 'Jeu', value: 1400 },
                                        { date: 'Ven', value: 1800 },
                                        { date: 'Sam', value: 1500 },
                                        { date: 'Sam', value: 2340 },
                                      ]}
                                      accessibilityLayer
                                    >
                                      <Line
                                        type={'natural'}
                                        dataKey={'value'}
                                        stroke='#8B5CF6'
                                        strokeWidth={2}
                                        dot={false}
                                      />
                                    </LineChart>
                                  </ChartContainer>
                                }
                              </div>
                            </div>
                            <div className='flex justify-between items-center gap-2'>
                              <div className='flex justify-center items-center gap-1'>
                                <div
                                  className={`flex justify-center items-center gap-1 rounded-[4px] px-1 py-[1px] bg-brand-yellow-400/30 dark:bg-brand-yellow-700/30`}
                                >
                                  <IconeComponent
                                    icone={<IoTrendingUp />}
                                    color='text-brand-yellow-400'
                                    size='8'
                                  />
                                  <span
                                    className={`font-PopRegular text-brand-yellow-400 text-[10px]`}
                                  >
                                    {2}
                                    {'%'}
                                  </span>
                                </div>
                                <span className='font-sansLight text-[#626D7D] text-[10px]'>
                                  Plus que la semaine passee
                                </span>
                              </div>
                              <span className='font-PopRegular text-brand-yellow-400 text-[14px]'>
                                {`12`}
                              </span>
                            </div>
                          </div>
                          {/* <div className='flex gap-2 items-center justify-between'>
                        <CourseNumberDetailCard
                          label='Souscription'
                          icone={
                            <IconeComponent
                              icone={<PiStudent />}
                              color='text-brand-blue-700'
                              size='11'
                            />
                          }
                          value={
                            getMyShops?.data.stat_course.about_course
                              .total_subscription
                          }
                          bdColor='bg-brand-blue-50 dark:bg-brand-blue-600'
                        />
                        <CourseNumberDetailCard
                          label='Fini'
                          icone={
                            <IconeComponent
                              icone={<IoCheckmarkDoneOutline />}
                              color='text-brand-green-600'
                              size='11'
                            />
                          }
                          value={
                            getMyShops?.data.stat_course.about_course
                              .total_person_finished
                          }
                          bdColor='bg-brand-green-50 dark:bg-brand-green-600'
                        />
                        <CourseNumberDetailCard
                          label='Brevet octroyé'
                          icone={
                            <IconeComponent
                              icone={<PiCertificate />}
                              color='text-brand-yellow-700'
                              size='11'
                            />
                          }
                          value={
                            getMyShops?.data.stat_course.about_course
                              .brevet
                          }
                          bdColor='bg-brand-yellow-50 dark:bg-brand-yellow-700'
                        />
                      </div> */}

                          <CustomButton
                            loading={false}
                            label='Lancer la demo'
                            bgColor='bg-gradient-to-r from-brand-accent-300 dark:from-brand-accent-600 to-brand-primary-400 dark:to-brand-primary-600'
                            textColor='text-brand-neutral-50'
                            HandleClick={() => router?.push('/Demo/DetailShop')}
                            disabled={false}
                          />
                        </div>
                      )}
                    </>
                  </div>
                </div>
                <div className='flex xl:hidden w-full px-2 smd:px-6 absolute left-0 -bottom-32 h-44'>
                  <div className='w-full flex flex-col gap-6 h-fit pb-4'>
                    <div className='w-full grid grid-cols-1 md:grid-cols-2 shadow-md md:shadow-lg bg-white dark:bg-brand-neutral-700 rounded-xl'>
                      <div className='w-full h-[230px] md:h-full flex items-center justify-center'>
                        {getMyShops?.isPending ||
                        getMyShops?.isFetching ||
                        getMyShops?.isLoading ||
                        !getMyShops?.data ||
                        getMyShops?.isError ? (
                          <Skeleton className='w-full h-full bg-brand-accent-200/50 dark:bg-brand-neutral-400/20 rounded-t-xl md:rounded-b-xl' />
                        ) : (
                          <>
                            {getMyShops?.data?.items[0]?.screenShots
                              ?.desktop ? (
                              <Image
                                className='w-full h-full rounded-t-xl md:rounded-b-xl object-cover'
                                width={1000}
                                height={1000}
                                priority
                                alt='cover image of shop'
                                src={
                                  getMyShops?.data?.items[0]?.screenShots
                                    ?.desktop
                                }
                              />
                            ) : (
                              <div className='w-20 h-20 rounded-full bg-brand-accent-200/40 dark:bg-brand-accent-400/40 flex items-center justify-center'>
                                <Camera className='w-10 h-10 text-brand-accent-400/80 dark:text-brand-accent-300/80' />
                              </div>
                            )}
                          </>
                        )}
                      </div>
                      <>
                        {getMyShops?.isPending ||
                        getMyShops?.isFetching ||
                        getMyShops?.isLoading ||
                        !getMyShops?.data ||
                        getMyShops?.isError ? (
                          <div className='p-5 flex flex-col gap-7 '>
                            <div className='w-full flex flex-col gap-2 justify-between'>
                              <div className='flex justify-between items-end gap-4'>
                                <div className='w-full flex flex-col gap-2 '>
                                  {/* <Skeleton className='w-8  py-2 bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-md' /> */}

                                  <Skeleton className='w-3/4  py-3 bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-md' />
                                </div>

                                <div className='w-[40%] h-[60px]'>
                                  <Skeleton className='w-full  h-full bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-md' />
                                </div>
                              </div>
                            </div>
                            <div className='flex gap-2 items-center justify-between'>
                              <Skeleton className='w-full h-[50px] bg-brand-accent-200/50 dark:bg-brand-neutral-400/20  rounded-md' />
                            </div>
                          </div>
                        ) : (
                          <div className='p-5 flex flex-col gap-7'>
                            <div className='w-full flex flex-col gap-2 justify-between'>
                              <div className='flex justify-between items-end gap-4'>
                                <div className='w-full flex flex-col gap-[2px] '>
                                  <span className='text-brand-neutral-400 text-[14px] font-PopRegular'>
                                    Activites
                                  </span>
                                  <span className='text-brand-neutral-800 dark:text-brand-neutral-50 text-3xl font-sansBold'>
                                    {`20`}
                                  </span>
                                </div>

                                <div className='w-[40%] h-[60px]'>
                                  {
                                    /*Designed Graphic*/
                                    <ChartContainer
                                      config={chartConfig}
                                      className='w-full h-full'
                                    >
                                      <LineChart
                                        data={[
                                          { date: 'Dim', value: 3 },
                                          { date: 'Lun', value: 500 },
                                          { date: 'Mar', value: 1200 },
                                          { date: 'Mer', value: 350 },
                                          { date: 'Jeu', value: 1040 },
                                          { date: 'Jeu', value: 1400 },
                                          { date: 'Ven', value: 1800 },
                                          { date: 'Sam', value: 1500 },
                                          { date: 'Sam', value: 2340 },
                                        ]}
                                        accessibilityLayer
                                      >
                                        <Line
                                          type={'natural'}
                                          dataKey={'value'}
                                          stroke='#8B5CF6'
                                          strokeWidth={2}
                                          dot={true}
                                        />
                                      </LineChart>
                                    </ChartContainer>
                                  }
                                </div>
                              </div>
                              <div className='flex justify-between items-center gap-2'>
                                <div className='flex justify-center items-center gap-1'>
                                  <div
                                    className={`flex justify-center items-center gap-1 rounded-[4px] px-1 py-[1px] bg-brand-yellow-400/30 dark:bg-brand-yellow-700/30`}
                                  >
                                    <IconeComponent
                                      icone={<IoTrendingUp />}
                                      color='text-brand-yellow-400'
                                      size='8'
                                    />
                                    <span
                                      className={`font-PopRegular text-brand-yellow-400 text-[10px]`}
                                    >
                                      {12}
                                      {'%'}
                                    </span>
                                  </div>
                                  <span className='font-sansLight text-[#626D7D] text-[10px]'>
                                    Plus que la semaine passee
                                  </span>
                                </div>
                                <span className='font-PopRegular text-brand-yellow-400 text-[14px]'>
                                  {`20`}
                                </span>
                              </div>
                            </div>
                            {/* <div className='flex gap-2 items-center justify-between'>
                          <CourseNumberDetailCard
                            label='Souscription'
                            icone={
                              <IconeComponent
                                icone={<PiStudent />}
                                color='text-brand-blue-700'
                                size='11'
                              />
                            }
                            value={
                              getMyShops?.data.stat_course.about_course
                                .total_subscription
                            }
                            bdColor='bg-brand-blue-50 dark:bg-brand-blue-600'
                          />
                          <CourseNumberDetailCard
                            label='Fini'
                            icone={
                              <IconeComponent
                                icone={<IoCheckmarkDoneOutline />}
                                color='text-brand-green-600'
                                size='11'
                              />
                            }
                            value={
                              getMyShops?.data.stat_course.about_course
                                .total_person_finished
                            }
                            bdColor='bg-brand-green-50 dark:bg-brand-green-600'
                          />
                          <CourseNumberDetailCard
                            label='Brevet octroyé'
                            icone={
                              <IconeComponent
                                icone={<PiCertificate />}
                                color='text-brand-yellow-700'
                                size='11'
                              />
                            }
                            value={
                              getMyShops?.data.stat_course.about_course
                                .brevet
                            }
                            bdColor='bg-brand-yellow-50 dark:bg-brand-yellow-700'
                          />
                        </div> */}

                            <CustomButton
                              loading={false}
                              label='Lancer la demo'
                              bgColor='bg-gradient-to-r from-brand-accent-300 dark:from-brand-accent-600 to-brand-primary-400 dark:to-brand-primary-600'
                              textColor='text-brand-neutral-50'
                              HandleClick={() =>
                                router?.push('/Demo/DetailShop')
                              }
                              disabled={false}
                            />
                          </div>
                        )}
                      </>
                    </div>
                    {/* <div className='flex w-full xl:hidden'>
                  <div className='gap-6 w-full lg:w-[63%]'>
                    <div className='w-full flex flex-col gap-6'>
                      {getMyShops?.isPending ||
                      getMyShops?.isFetching ||
                      getMyShops?.isLoading ||
                      !idCourse ||
                      !getMyShops?.data ||
                      getMyShops?.isError ? (
                        <Skeleton className='w-full lg:w-5/6 py-5 bg-brand-neutral-400/30  border-brand-neutral-400 rounded-2xl' />
                      ) : (
                        <div
                          className={`${
                            getMyShops??.data?.status ==
                            FetchedStatesCoursesType.REJECTED
                              ? 'w-fit'
                              : 'w-full '
                          } flex smd:w-fit bg-white dark:bg-brand-neutral-700 rounded-xl overflow-x-auto`}
                        >
                          <div className='p-[3px] w-fit flex justify-between gap-2 md:gap-4'>
                            {MenuCourseItem.map((item, index) => (
                              <div
                                key={`${item.value}_${index}`}
                                className='flex items-center justify-center min-w-fit md:cursor-pointer'
                                onClick={() => setSectionSelected(item.value)}
                              >
                                <span
                                  className={`font-PopRegular text-[12px] py-2 px-4 rounded-xl min-w-fit ${
                                    item.value == SectionSelected
                                      ? ' text-main-400 bg-main-400/20 dark:bg-main-400/20 '
                                      : ' text-brand-neutral-800 dark:text-brand-neutral-50'
                                  }`}
                                >
                                  {item.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      <>
                        {getMyShops?.isPending ||
                        getMyShops?.isFetching ||
                        getMyShops?.isLoading ||
                        !getMyShops?.data ||
                        getMyShops?.isError ? (
                          <div className='flex flex-col gap-3 w-5/6 '>
                            <div className='flex items-center gap-3'>
                              {' '}
                              <Skeleton className='w-full  py-4  bg-brand-neutral-400/30  border-brand-neutral-400 rounded-lg' />
                              <Skeleton className='w-full  py-4  bg-brand-neutral-400/30  border-brand-neutral-400 rounded-lg' />
                            </div>
                            <Skeleton className='w-1/2  py-4  bg-brand-neutral-400/30  border-brand-neutral-400 rounded-lg' />
                          </div>
                        ) : (
                          // <MenuDetailCourseWrapper />
                          <></>
                        )}
                      </>
                    </div>
                  </div>
                </div> */}
                  </div>
                </div>
              </div>
              <div className='hidden px-0 xl:px-0 w-full xl:flex'>
                <div className='gap-6 w-full lg:w-[63%]'>
                  <div className='w-full flex flex-col gap-6'>
                    {getMyShops?.isPending ||
                    getMyShops?.isFetching ||
                    getMyShops?.isLoading ||
                    !getMyShops?.data ||
                    getMyShops?.isError ? (
                      <Skeleton className='w-full lg:w-5/6 py-5 bg-brand-accent-200/50 dark:bg-brand-neutral-400/20 rounded-[8px]' />
                    ) : (
                      <div className='flex border border-brand-neutral-200/90  dark:border-brand-neutral-700/90 w-full smd:w-fit bg-white dark:bg-brand-neutral-800 rounded-[8px] overflow-x-auto'>
                        <div className='p-[3px] w-fit flex justify-between gap-2 md:gap-4'>
                          {MenuShopDatas?.map((item, index) => (
                            <div
                              key={`${item.value}_${index}`}
                              className='flex items-center justify-center min-w-fit md:cursor-pointer'
                              onClick={() => setSectionSelected(item.value)}
                            >
                              <span
                                className={`font-PopRegular text-[12px] py-2 px-4 rounded-[6px] min-w-fit ${
                                  item.value == SectionSelected
                                    ? ' text-brand-accent-500 bg-brand-accent-400/20 dark:bg-brand-accent-400/10 '
                                    : ' text-brand-neutral-800 dark:text-brand-neutral-50'
                                }`}
                              >
                                {item.label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <>
                      {getMyShops?.isPending ||
                      getMyShops?.isFetching ||
                      getMyShops?.isLoading ||
                      !getMyShops?.data ||
                      getMyShops?.isError ? (
                        <div className='flex flex-col gap-3 w-5/6 '>
                          <div className='flex items-center gap-2'>
                            <Skeleton className='w-1/2  py-8  bg-brand-accent-200/50 dark:bg-brand-neutral-400/20 rounded-[8px]' />
                          </div>
                        </div>
                      ) : (
                        <MenuDetailShopViews />
                      )}
                    </>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
export default ShopPage;
