//Chat shop Ui
import { AxiosResponse } from 'axios';
import { useEffect } from 'react';

// components
//import IconeComponent from '@/components/Icons';
import { Skeleton } from '@/components/ui/skeleton';
import ChatView from '@/components/Chat/ShopAssistant';
import { toast } from 'react-toastify';

//Atoms and States
import { useAtomValue, useSetAtom } from 'jotai';
import { ShopDatasState } from '@/states/Shop';
import { AuthSessionDatas } from '@/states/Authentification';
import { selectedChat } from '@/states/Messages';

//Hooks
import useCustomQuery from '@/hooks/useFetch';

// controller
import { _getOwnerAgentDatas } from '@/controller/querry/Agent/agent.service';
import parseQueryFilters from '@/controller/filter';
import { subscribeToTopics } from '@/Mqtt/Subscription';
//import Image from 'next/image';

// constants and Types
import {
  MethodesQuerriesType,
  paginationdatasType,
  QuerriesKeys,
} from '@/utils/constants/Types';
import { agentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';
import { ConversationDataType } from '@/utils/customsTypes/Messages/messages.type';

//icones
// import { PiUserThin } from 'react-icons/pi';
// import { FaArrowTrendUp, FaPencil } from 'react-icons/fa6';
// import { AiFillMessage } from 'react-icons/ai';

const ChatShopUIView = () => {
  //states
  const ShopDatas = useAtomValue(ShopDatasState);
  const Authsession = useAtomValue(AuthSessionDatas);
  const setSelectedChatDatas = useSetAtom(selectedChat);

  //Hooks
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);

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

    // if Server Error, Delete password Field
    // setPasswordFieldState((lastState) => ({
    //   ...lastState,
    //   fieldPassWord: false,
    // }));
  };

  const setupChatSuccessHandle = (succesDatas: AxiosResponse) => {
    // setup session of user
    const chatDatas: ConversationDataType = succesDatas.data?.chat;

    toast.success(
      <div className='flex flex-col gap-1'>
        <span className='font-PopBold text-[14px] text-brand-success-600'>
          {`${Authsession.user?.firstName} ${Authsession.user?.lastName}`}
        </span>
        <span>{`Connectez au chat!`}</span>
      </div>,
      {
        position: 'bottom-right',
        closeButton: false,
      }
    );
    console.log(succesDatas.data);

    // saved Chat In context
    setSelectedChatDatas(chatDatas);

    // subscribe to conversation topic with chatID and UserID
    subscribeToTopics([
      {
        //topic: `${process.env.NEXT_PUBLIC_MQTT_CHAT}/${chatDatas?.agentId}/${chatDatas?.clientId}`,
        topic: `${process.env.NEXT_PUBLIC_MQTT_CHAT}/${chatDatas?._id}`,
      },
    ]);
  };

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

  //3. setup Chat
  const setupChat = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_SETUP_CHAT}`,
    methode: MethodesQuerriesType.POST,
    dataToSending: {
      shopId: ShopDatas?._id,
      agentId: getShopAgent?.data?.items[0]?._id,
    },
    handleSuccess: setupChatSuccessHandle,
    handleError: onErrorHandle,
    withoutToken: false,
  });

  useEffect(() => {
    getShopAgent?.refetch();
  }, []);

  useEffect(() => {
    // log datas
    if (getShopAgent?.isSuccess) {
      console?.log(getShopAgent?.data);
      console?.log('Setup Assistant chat ...');
      // adding Time out for setup Chat
      setTimeout(() => {
        setupChat?.mutate(); // setup Agent datas
      }, 500);
    }
  }, [getShopAgent?.isSuccess]);

  return (
    <>
      {getShopAgent.isPending ||
      getShopAgent.isLoading ||
      getShopAgent.isFetching ||
      getShopAgent.isError ||
      setupChat?.isError ||
      !setupChat?.data ||
      setupChat?.isPending ||
      !getShopAgent.data ? (
        <div className='w-full flex flex-col'>
          <Skeleton className='w-full h-[100px] max-w-[500px] bg-brand-accent-200/50 dark:bg-brand-neutral-400/20 rounded-[4px]' />
        </div>
      ) : (
        <div className='flex flex-col gap-3'>
          <div className='w-full border-none border-green-400'>
            <ChatView agent={getShopAgent?.data?.items[0]} />
          </div>
          {/* <div className='flex items-center justify-center flex-col gap-4 py-8'>
        <div
          className={`rounded-[25px] bg-brand-accent-400/10 h-[55px] w-[55px] flex items-center justify-center`}
        >
          <IconeComponent
            icone={<AiFillMessage />}
            color={'text-brand-accent-400'}
            size='25'
          />
        </div>
        <span className=' text-[11px] smd:text-[12px] text-center w-full md:max-w-[650px] text-brand-neutral-500 dark:text-brand-neutral-200 font-PopLight'>
          {`Dans la version démo, la fonctionnalité de chat dans une boutique specifique est désactivée, fonctionnalité exclusivement disponible que dans la version complète.`}
        </span>
        <button
          disabled={false}
          onClick={() => console.log('Souscription')}
          className={`text-brand-neutral-200 dark:text-brand-neutral-100 bg-brand-accent-400 dark:bg-brand-accent-600 flex items-center justify-center text-[15px] rounded-[10px] w-fit shadow-md font-PopRegular h-[45px] transition ease-in-out duration-600  hover:transition-all px-6`}
        >{`Souscrir maintenant`}</button>
      </div> */}
        </div>
      )}
    </>
  );
};

export default ChatShopUIView;
