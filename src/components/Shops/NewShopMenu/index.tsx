//  New Shop Menu
import { useEffect } from 'react';

//components
import CustomButton from '@/components/SignIn/CustomButton';
import MenuItemNewShopCard from './NewShoptemCard';
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

//hooks
import { useQueryClient } from '@tanstack/react-query';

//States and Datas
import { useAtom } from 'jotai';
import { newAgentState, newShopState } from '@/states/Shop';

//hooks
import useCustomQuery from '@/hooks/useFetch';

//Types datas
import {
  newShopDatasType,
  NewShopMenuTab,
} from '@/utils/customsTypes/Shops/shop.type';
import { MethodesQuerriesType, QuerriesKeys } from '@/utils/constants/Types';
import { NewAgentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';

const NewShopMenu = () => {
  //Hooks
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);
  const queryClient = useQueryClient();
  const router = useRouter();
  //Atoms
  const [NewShopDatas, setNewShopDatas] = useAtom(newShopState);
  const [NewAgentDatas, setNewAgentDatas] = useAtom(newAgentState);

  //Querry Handles
  //1.Error Handles
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onErrorHandle = (errorDatas: any) => {
    console.log(errorDatas?.response?.data?.msg);

    if (errorDatas?.response) {
      toast.error(errorDatas?.response?.data?.msg, {
        position: 'bottom-right',
        closeButton: false,
      });
    } else {
      toast.error("Oop's, une erreur s'est produite !", {
        position: 'bottom-right',
        closeButton: false,
      });
    }
  };

  // 2. success Create Shop
  const createShopSuccessHandle = () => {
    toast.success(
      <div className='flex flex-col gap-1'>
        <span className='font-PopBold text-[14px] text-brand-success-600'>
          {NewShopDatas?.designation}
        </span>
        <span>{`A été ajouté avec succès`}</span>
      </div>,
      {
        position: 'bottom-right',
        closeButton: false,
      }
    );

    // Refetch Shops Datas
    queryClient.resetQueries({
      queryKey: [QuerriesKeys.MY_SHOPS],
      exact: true,
    });

    // Redirect use to list of Shops
    router.replace('/Session/Shops');
  };

  //3. Shop datas
  const sendShopDatas = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_CREATE_SHOP_WITH_AGENT}`,
    methode: MethodesQuerriesType.POST,
    dataToSending: { shop: NewShopDatas, agent: NewAgentDatas },
    handleSuccess: createShopSuccessHandle,
    handleError: onErrorHandle,
    withoutToken: false,
  });

  //4. Agent datas
  // const sendAgentDatas = query.customMutation({
  //   EndPoint: `${process.env.NEXT_PUBLIC_CREATE_AGENT}`,
  //   methode: MethodesQuerriesType.POST,
  //   dataToSending: { ...NewAgentDatas, shopId: '6929ce41a4bf2df63b245a73' },
  //   handleSuccess: createShopSuccessHandle,
  //   handleError: onErrorHandle,
  //   withoutToken: false,
  // });

  // // A. reset All States of Shop, Agent, etc
  const resetAllStates = () => {
    setNewShopDatas({} as newShopDatasType); //reset shop datas
    setNewAgentDatas({} as NewAgentDatasTypes); //reset Agent datas
  };

  //B. Create Shop
  const CreateShop = () => {
    console.log(NewShopDatas);
    console.log(NewAgentDatas);
    sendShopDatas?.mutate(); // send Shop Datas
    //sendAgentDatas?.mutate(); // send agent Datas
  };

  // //D. Quit page
  const ExitPage = () => {
    // reset states
    console.log('Reset States')!;
    resetAllStates();
  };

  // reset all state after exit page
  useEffect(() => {
    return ExitPage;
  }, []);

  return (
    <div className='min-w-[250px] flex flex-col gap-5 xl:gap-3 xl:mt-5'>
      <div className='w-full overflow-x-auto'>
        <div className='w-fit flex xl:flex-col gap-8 smd:gap-12 xl:gap-2'>
          {NewShopMenuTab.map((item, index) => (
            <MenuItemNewShopCard
              key={`${item.label}_${index}`}
              _idKey={index}
              item={item}
            />
          ))}
        </div>
      </div>
      <div className='flex flex-col gap-3 w-full smd:flex-row xl:flex-col'>
        <CustomButton
          disabled={
            !NewShopDatas?.designation ||
            !NewShopDatas?.description ||
            !NewShopDatas?.credentials?.type ||
            !NewShopDatas?.credentials?.link ||
            !NewAgentDatas?.name ||
            !NewAgentDatas?.description ||
            !NewAgentDatas?.personality?.tone ||
            !NewAgentDatas?.personality?.speakingStyle
          }
          bgColor='bg-gradient-to-r from-brand-accent-300 dark:from-brand-accent-600 to-brand-primary-400 dark:to-brand-primary-600'
          textColor='text-brand-neutral-50'
          label='Créer'
          HandleClick={CreateShop}
          loading={sendShopDatas?.isPending}
        />
      </div>
    </div>
  );
};

export default NewShopMenu;
