//components
import IconeComponent from '@/components/Icons';
import { Skeleton } from '@/components/ui/skeleton';

//Atoms and States
import { useAtomValue, useSetAtom } from 'jotai';
import { ShopDatasState } from '@/states/Shop';
import { useEffect } from 'react';
import { ProfileMenuState } from '@/states/Navbar';

//Hooks
import useCustomQuery from '@/hooks/useFetch';

// constants and Types
import {
  MenuItemsKeys,
  paginationdatasType,
  QuerriesKeys,
} from '@/utils/constants/Types';
import { agentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';

// controller
import { _getOwnerAgentDatas } from '@/controller/querry/Agent/agent.service';
import parseQueryFilters from '@/controller/filter';
import Image from 'next/image';

//icones
import { PiUserThin } from 'react-icons/pi';
import { FaArrowTrendUp, FaPencil } from 'react-icons/fa6';
import { AiFillMessage } from 'react-icons/ai';
import Link from 'next/link';

const AssistantShopView = () => {
  //states
  const ShopDatas = useAtomValue(ShopDatasState);
  const setSettingMenuState = useSetAtom(ProfileMenuState);

  //Hooks
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);

  // querry that get Agent datas ofshop
  const getShopAgent = query.typedCustomQuery<{
    items: agentDatasTypes[];
    pagination: paginationdatasType;
  }>({
    key: QuerriesKeys.DETAIL_SHOP_AGENT,
    endPoint: `${process.env.NEXT_PUBLIC_GET_DEMO_AGENT}${parseQueryFilters({
      limit: 1,
      page: 1,
      keyword: '',
      shopId: ShopDatas?._id,
    })}`,
    _handleQuerry: _getOwnerAgentDatas,
  });

  useEffect(() => {
    getShopAgent?.refetch();
  }, []);

  // log datas
  if (getShopAgent?.isSuccess) {
    console?.log(getShopAgent?.data);
  }

  return (
    <>
      {getShopAgent.isPending ||
      getShopAgent.isLoading ||
      getShopAgent.isFetching ||
      getShopAgent.isError ||
      !getShopAgent.data ? (
        <div className='w-full flex flex-col'>
          <Skeleton className='w-full h-[100px] max-w-[500px] bg-brand-accent-200/50 dark:bg-brand-neutral-400/20 rounded-[4px]' />
        </div>
      ) : (
        <div
          onClick={() => console.log(getShopAgent?.data?.items[0]?.name)}
          className={`w-full max-w-[500px] border border-brand-neutral-200/90   dark:border-brand-neutral-700/90 bg-white dark:bg-brand-neutral-800 rounded-[8px] p-5 flex flex-col gap-2`}
        >
          <div className='flex flex-col  w-full items-center gap-2'>
            <div className='flex  w-full items-start justify-between gap-4'>
              <div className='w-10 h-10  bg-brand-neutral-200/20 dark:border-brand-neutral-300/20  dark:bg-brand-neutral-700/50 border border-brand-accent-300/40 rounded-[20px] flex items-center justify-center'>
                {getShopAgent?.data?.items[0]?.avatar?.secureCloudUrl ? (
                  <div className='w-full h-full'>
                    <Image
                      className='w-full h-full rounded-[20px]'
                      width={500}
                      height={500}
                      alt='Cover Agent Image'
                      src={getShopAgent?.data?.items[0]?.avatar?.secureCloudUrl}
                    />
                  </div>
                ) : (
                  <IconeComponent
                    icone={<PiUserThin />}
                    color=' text-brand-neutral-800 dark:text-brand-neutral-50'
                    size='12'
                  />
                )}
              </div>
              <div className='flex items-center gap-3'>
                <div className='flex gap-1 items-center'>
                  <span className='font-PopLight text-brand-neutral-800 dark:text-brand-neutral-50 text-[13px]'>
                    {`0`}
                  </span>
                  <IconeComponent
                    icone={<FaArrowTrendUp />}
                    color='text-brand-info-400'
                    size='11'
                  />
                </div>
                <div className='flex gap-1 items-center'>
                  <span className='font-PopLight text-brand-neutral-800 dark:text-brand-neutral-50 text-[13px]'>
                    {`1`}
                  </span>
                  <IconeComponent
                    icone={<AiFillMessage />}
                    color='text-brand-success-400'
                    size='11'
                  />
                </div>
              </div>
            </div>
            <div className='flex items-start flex-col gap-[5px] w-full'>
              <span className='font-PopMedium w-full text-start text-brand-neutral-800 dark:text-brand-neutral-50 text-[15px]'>
                {`${getShopAgent?.data?.items[0]?.name}`}
              </span>
              <span className='font-PopLight w-full text-brand-neutral-500 dark:text-brand-neutral-300 text-[11px] line-clamp-2'>
                {getShopAgent?.data?.items[0]?.personality?.tone}
              </span>
              {/* <div className='flex items-center gap-1'>
            {StarValue.map((value, index) => (
              <IconeComponent
                key={`${value}_${index}`}
                icone={<FaStar />}
                color={
                  StarFulled(
                    datas?.comment?.rate ? datas.comment?.rate : 0,
                    index + 1
                  )
                    ? 'text-brand-yellow-400'
                    : 'text-brand-neutral-400/50 '
                }
                size='12'
              />
            ))}
          </div> */}
            </div>
          </div>

          <Link
            href={'/Demo/Settings'}
            onClick={() => {
              setSettingMenuState(MenuItemsKeys?.SETTING_AGENT);
            }}
            className='flex w-fit px-3 py-[6px] bg-brand-accent-400/30 border border-brand-accent-400/30 gap-1 items-center justify-center rounded-[4px]'
          >
            <span className='font-PopLight text-brand-neutral-800 dark:text-brand-neutral-50 text-[12px]'>
              {`Modifier`}
            </span>
            <IconeComponent
              icone={<FaPencil />}
              color='text-brand-neutral-800 dark:text-brand-neutral-50'
              size='12'
            />
          </Link>
        </div>
      )}
    </>
  );
};

export default AssistantShopView;
