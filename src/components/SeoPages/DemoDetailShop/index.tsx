'use client';
// Demo Shop page
import { useEffect } from 'react';
import { useState } from 'react';
import { Camera, MessageCircle } from 'lucide-react';
import { AxiosResponse } from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';

//Customs Components
import AuthNavBarComponent from '@/components/Menu/NavBar';
import ChatBotView from '@/components/Chat/ChatBot';
import LoaderPageComponent from '@/components/LoaderPageComponent';
import { Triangle } from 'react-loader-spinner';

//Customs Hooks
import useCustomQuery from '@/hooks/useFetch';

//Atoms stores
import { useSetAtom, useAtomValue, useAtom } from 'jotai';
import { AuthSessionDatas } from '@/states/Authentification';
import { addMessageAtom, selectedChat } from '@/states/Messages';
import { ItemInMenuSelected } from '@/states/Global';

//controllers
import parseQueryFilters from '@/controller/filter';
import { _getOwnerAgentDatas } from '@/controller/querry/Agent/agent.service';
import { _getOwnerShopDatas } from '@/controller/querry/Shops/shops.service';
import { subscribeToTopics } from '@/Mqtt/Subscription';
import { setupMessagingUserWorkFlow } from '@/controller/n8n';

//service
import { showNewMessageToast } from '@/services/MessagesNotif';
import { listenMessage, removeListenMessage } from '@/Mqtt/Lesting';

//Types
import {
  MenuItemsKeys,
  MethodesQuerriesType,
  paginationdatasType,
  QuerriesKeys,
} from '@/utils/constants/Types';
import {
  ConversationDataType,
  MessageType,
} from '@/utils/customsTypes/Messages/messages.type';
import { agentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';
import { ShopDatasType } from '@/utils/customsTypes/Shops/shop.type';
import Image from 'next/image';

export default function ShopViewerPage() {
  // states
  const [isChatOpen, setIsChatOpen] = useState(false);
  const setupMenuSelected = useSetAtom(ItemInMenuSelected);
  const Authsession = useAtomValue(AuthSessionDatas);
  const [chatSelected, setSelectedChatDatas] = useAtom(selectedChat);
  const setAddingMessageToList = useSetAtom(addMessageAtom);

  //Hooks
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);

  //handles
  const manageMessageReceived = (receivedMessage: MessageType) => {
    console.log(receivedMessage);
    setAddingMessageToList(receivedMessage);

    // Display notification when to received Messages
    showNewMessageToast({
      content: receivedMessage?.content,
      userName: 'Assistant',
      avatarUrl: '',
      createdAt: receivedMessage?.createdAt ?? `${new Date()}`,
      chatId: '',
    });
  };

  const getMyShops = query.typedCustomQuery<{
    items: ShopDatasType[];
    pagination: paginationdatasType;
  }>({
    key: QuerriesKeys.MY_SHOPS,
    endPoint: `${process.env.NEXT_PUBLIC_GET_DEMO_SHOPS}${parseQueryFilters({
      limit: 1,
      page: 1,
      keyword: '',
    })}`,
    _handleQuerry: _getOwnerShopDatas,
  });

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
      shopId: Authsession?.shop?._id,
    })}`,
    _handleQuerry: _getOwnerAgentDatas,
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onErrorHandle = (errorDatas: any) => {
    console.log(errorDatas?.response?.data?.msg);

    if (errorDatas?.response) {
      // toast.error(errorDatas?.response?.data?.msg, {
      //   position: 'bottom-right',
      //   closeButton: false,
      // });
      console.log(errorDatas?.response?.data);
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

    //setup  chatBot Assistant
    setupMessagingUserWorkFlow({
      agentID: Authsession?.agent?._id,
      chatID: chatDatas?._id,
      shopId: Authsession?.shop?._id,
      shopLink: Authsession?.shop?.credentials?.link,
      userId: Authsession?.user?._id,
    });
  };

  //3. setup Chat
  const setupChat = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_SETUP_CHAT}`,
    methode: MethodesQuerriesType.POST,
    dataToSending: {
      shopId: Authsession?.shop?._id,
      agentId: getShopAgent?.data?.items[0]?._id,
    },
    handleSuccess: setupChatSuccessHandle,
    handleError: onErrorHandle,
    withoutToken: false,
  });

  useEffect(() => {
    setupMenuSelected(MenuItemsKeys?.BOTS);
  }, []);

  // Adding Message Manangement Messaging IN Demo Page
  useEffect(() => {
    if (chatSelected?._id) {
      console.log(
        'Adding listening Message AgentShop:',
        `${process.env.NEXT_PUBLIC_MQTT_CHAT}/${chatSelected?._id}`
      );
      // listenning Messages datas in Mqtt
      listenMessage({
        topic: `${process.env.NEXT_PUBLIC_MQTT_CHAT}/${chatSelected?._id}`,
        onMessage: manageMessageReceived,
      });

      return () => {
        // if close UI
        console.log(
          'Remove listening Message AgentShop:',
          `${process.env.NEXT_PUBLIC_MQTT_CHAT}/${chatSelected?._id}`
        );

        removeListenMessage(
          `${process.env.NEXT_PUBLIC_MQTT_CHAT}/${chatSelected?._id}`
        ); // remove listining message
      };
    }
  }, [chatSelected?._id]);

  useEffect(() => {
    if (Authsession?.shop?._id) {
      getShopAgent?.refetch();
      getMyShops?.refetch();
    }
  }, [Authsession?.shop?._id]);

  useEffect(() => {
    // log datas
    if (getShopAgent?.data?.items[0]?._id) {
      console?.log(getShopAgent?.data?.items[0]);
      console?.log('Setup Assistant chat ...');
      // adding Time out for setup Chat
      setTimeout(() => {
        setupChat?.mutate(); // setup Agent datas
      }, 500);
    }
  }, [getShopAgent?.data?.items[0]]);

  // Components
  const NavigationUI = () => {
    return (
      <div className=''>
        <span className='font-PopBold min-w-fit text-brand-neutral-950 dark:text-brand-neutral-200 text-[18px]'>
          Boutique
        </span>
      </div>
    );
  };

  const isChatEnabled = true; //plan === "FULL";

  return (
    <section className='flex flex-col flex-1 max-h-screen w-full'>
      <AuthNavBarComponent component={<NavigationUI />} />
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
            <LoaderPageComponent />
          </div>
        ) : (
          <div className='w-full flex items-start flex-1 min-h-0 p-1 gap-4 overflow-auto'>
            {/* <div className='w-full  gap-1 h-screen overflow-auto'> */}
            <div className='w-full flex items-center justify-center h-screen border-none border-red-300 overflow-auto'>
              {/* ScreenShoot Shop  */}
              <>
                {getMyShops.isPending ||
                getMyShops.isLoading ||
                !getMyShops.data ||
                getMyShops.isError ? (
                  <div className='w-fit flex'>
                    <Triangle
                      visible={true}
                      height='70'
                      width='70'
                      color='#00B4FF'
                      ariaLabel='triangle-loading'
                      wrapperStyle={{}}
                      wrapperClass=''
                    />
                  </div>
                ) : (
                  <div className='w-full h-full flex items-center justify-center'>
                    <>
                      {!!getMyShops?.data.items[0]?.screenShots?.desktop ? (
                        <Image
                          className='w-full h-full rounded-b-[4px] object-cover'
                          width={1000}
                          height={1000}
                          priority
                          alt='cover image of shop'
                          src={getMyShops?.data.items[0]?.screenShots?.desktop}
                        />
                      ) : (
                        <div className='w-40 h-40 rounded-full bg-brand-accent-200/40 dark:bg-brand-accent-400/40 flex items-center justify-center'>
                          <Camera className='w-35 h-35 text-brand-accent-400/80 dark:text-brand-accent-300/80' />
                        </div>
                      )}
                    </>
                  </div>
                )}
              </>

              {/* Agent button */}
              <div className='absolute bottom-6 right-6 z-50'>
                <button
                  onClick={() => isChatEnabled && setIsChatOpen(true)}
                  disabled={!isChatEnabled}
                  className={`flex items-center gap-2 p-4 rounded-full shadow-lg transition-all
            ${
              isChatEnabled
                ? 'bg-brand-accent-500 text-white hover:scale-105'
                : 'bg-neutral-300 text-neutral-500 cursor-not-allowed'
            }`}
                >
                  <MessageCircle size={22} />
                </button>
              </div>
            </div>

            {/* PANNEAU CHAT */}
            <AnimatePresence>
              {isChatOpen && (
                <motion.div
                  initial={{ x: 400, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 400, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className='fixed bottom-4 right-4 h-fit w-[500px] bg-transparent shadow-2xl z-50 flex flex-col'
                >
                  <div className='w-full border-none border-green-400'>
                    <ChatBotView
                      onClose={() => setIsChatOpen((lastValue) => !lastValue)}
                      agent={getShopAgent?.data?.items[0]}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </>
    </section>
  );
}
