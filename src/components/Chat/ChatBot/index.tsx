'use client';
import { AxiosResponse } from 'axios';
import { useEffect } from 'react';
import IconeComponent from '@/components/Icons';

// Icone
import { PiUserThin } from 'react-icons/pi';

//Hooks
import useCustomQuery from '@/hooks/useFetch';
import { useQueryClient } from '@tanstack/react-query';

//atoms and States
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import {
  addMessageAtom,
  chatMessagesAtom,
  newMessageState,
  selectedChat,
} from '@/states/Messages';

//controller
import { _getMessagesDatas } from '@/controller/querry/Messages/message.service';
import parseQueryFilters from '@/controller/filter';
import { listenMessage, removeListenMessage } from '@/Mqtt/Lesting';
import { showNewMessageToast } from '@/services/MessagesNotif';

//components
import { toast } from 'react-toastify';
import MessageBubble from '../MessageBulle';

//chat UI components
import {
  MainContainer,
  ChatContainer,
  MessageList,
  MessageInput,
  ConversationHeader,
} from '@chatscope/chat-ui-kit-react';

//types
import { agentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';
import {
  MessageSenderType,
  MessageType,
  messageTypeDatas,
} from '@/utils/customsTypes/Messages/messages.type';
import {
  MethodesQuerriesType,
  paginationdatasType,
  QuerriesKeys,
} from '@/utils/constants/Types';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

type Props = {
  agent: agentDatasTypes;
  onClose: () => void;
};

export default function ChatBotView({ agent, onClose }: Props) {
  //states datas
  const [MessagesListDatas, setMessagesListDatas] = useAtom(chatMessagesAtom);
  const setAddingMessageToList = useSetAtom(addMessageAtom);
  const [newMessage, setNewMessage] = useAtom(newMessageState);
  const selectedChatDatas = useAtomValue(selectedChat);

  //Hooks
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);
  const querryClient = useQueryClient();

  //handles
  const manageMessageReceived = (receivedMessage: MessageType) => {
    console.log(receivedMessage);
    setAddingMessageToList(receivedMessage);

    //Displaying Message when to received Message
    showNewMessageToast({
      content: receivedMessage?.content,
      userName: 'Assistant',
      avatarUrl: '',
      createdAt: receivedMessage?.createdAt ?? `${new Date()}`,
      chatId: '',
    });
  };

  // querry that get list of Messages in chat
  const getMessages = query.typedCustomQuery<{
    items: MessageType[];
    pagination: paginationdatasType;
  }>({
    key: `${QuerriesKeys.MESSAGE_CHAT}/${selectedChatDatas?._id}`,
    endPoint: `${process.env.NEXT_PUBLIC_GET_MESSAGES}${parseQueryFilters({
      limit: 20,
      page: 1,
      chatId: selectedChatDatas?._id,
    })}`,
    _handleQuerry: _getMessagesDatas,
  });

  // useEffect(() => {
  //   if (MessagesListDatas?.length > 0) {
  //     console.log(' ---- Liste des messages ----');
  //     console.log(MessagesListDatas);
  //   }
  // }, [MessagesListDatas]);

  // setup Message in chat

  useEffect(() => {
    // get Message Datas
    if (getMessages?.isPending) {
      getMessages?.refetch();
    }

    // listenning Messages datas in Mqtt
    console.log(
      'Adding listening Message :',
      `${process.env.NEXT_PUBLIC_MQTT_CHAT}/${selectedChatDatas?._id}`
    );
    listenMessage({
      topic: `${process.env.NEXT_PUBLIC_MQTT_CHAT}/${selectedChatDatas?._id}`,
      onMessage: manageMessageReceived,
    });

    return () => {
      // if close UI
      console.log(
        'Remove listening Message :',
        `${process.env.NEXT_PUBLIC_MQTT_CHAT}/${selectedChatDatas?._id}`
      );

      removeListenMessage(
        `${process.env.NEXT_PUBLIC_MQTT_CHAT}/${selectedChatDatas?._id}`
      ); // remove listining message
    };
  }, []);

  // save Messages List
  useEffect(() => {
    if (getMessages.data) {
      // Saved Messages
      setMessagesListDatas(getMessages.data?.items);
    }
  }, [getMessages?.isSuccess]);

  useEffect(() => {
    if (getMessages.data) {
      // Reset Datas if Id of selected Chat changed
      querryClient.resetQueries({
        queryKey: [`${QuerriesKeys.MESSAGE_CHAT}/${selectedChatDatas?._id}`],
        exact: true,
      });

      // refech datas
      getMessages?.refetch();
    }
  }, [selectedChatDatas?._id]);

  // Message Manage datas
  useEffect(() => {
    setNewMessage((lastValue) => ({
      ...lastValue,
      chatID: selectedChatDatas._id,
      sender: {
        senderType: MessageSenderType?.CLIENT, // agent, customer, system, client, other
        senderID: selectedChatDatas?.clientId,
        receivedID: selectedChatDatas?.agentId,
      },

      // meta datas for llm
      // metadata: {
      //   intent: "greeting",
      //   sentiment: "positive"
      // },
      type: messageTypeDatas?.TEXT, // text. image. file. mixed. system
      //"status": "sent" //
    }));

    console.log(agent);
  }, []);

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

    console.log('Message Sent');
    console.log(succesDatas.data);
  };

  const sendMessage = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_SEND_MESSAGE_CLIENT}`,
    methode: MethodesQuerriesType.POST,
    dataToSending: { ...newMessage },
    handleSuccess: setupChatSuccessHandle,
    handleError: onErrorHandle,
    withoutToken: false,
  });

  return (
    <MainContainer
      className='px-0 border border-brand-neutral-200/90  dark:border-brand-neutral-700/90 bg-white dark:bg-brand-neutral-800 gap-0 w-full rounded-[8px]'
      style={{ height: '600px' }}
    >
      {/* RIGHT — CHAT */}
      <ChatContainer
        style={{
          padding: 0,
          margin: 0,
        }}
        className='bg-white dark:bg-brand-neutral-800'
      >
        <ConversationHeader className='bg-white dark:bg-brand-neutral-800 border border-green-400 rounded-t-[8px]'>
          <ConversationHeader.Content
            style={{
              padding: 0,
              margin: 0,
            }}
            className='bg-transparent text-brand-neutral-600 dark:text-brand-neutral-400'
          >
            <div
              className='flex items-center gap-3 px-0 py-1 bg-transparent'
              // style={{
              //   borderColor: `${agent?.maincolor}33`,
              //   backgroundColor: `${agent.maincolor}0f`,
              // }}
            >
              <div className='hover:cursor-pointer' onClick={onClose}>
                <ArrowLeft />
              </div>
              <div className='relative'>
                <div className='w-12 h-12 bg-brand-neutral-200/20 dark:border-brand-neutral-300/20  dark:bg-brand-neutral-700/50 border border-brand-accent-300/40 rounded-[30px] flex items-center justify-center'>
                  {agent.avatar?.secureCloudUrl ? (
                    <div className='w-full h-full'>
                      <Image
                        className='w-full h-full rounded-[20px]'
                        width={500}
                        height={500}
                        alt='Avatar Agent Image'
                        src={agent?.avatar?.secureCloudUrl}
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
                <span
                  className={`absolute bg-green-500 bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white
                     `}
                />
              </div>
              <div>
                <p className='font-PopBold text-brand-neutral-800 dark:text-brand-neutral-200 text-sm'>
                  {agent.name}
                </p>
                <p className='text-xs text-brand-neutral-500'>{'En ligne'}</p>
              </div>
            </div>
          </ConversationHeader.Content>
        </ConversationHeader>

        <MessageList
          scrollBehavior='smooth'
          loading={
            getMessages?.isPending || !getMessages?.data || getMessages?.isError
          }
          className='bg-white dark:bg-brand-neutral-800'
        >
          {MessagesListDatas.map((messageItem, index) => {
            return (
              <MessageBubble
                key={`${messageItem._id}_${index}`}
                // model={{
                //   message: messageItem.content,
                //   sentTime: new Date(
                //     `${messageItem.createdAt}`
                //   ).toLocaleTimeString(),
                //   sender: isClient ? 'Client' : 'Assistant',
                //   direction: isClient ? 'outgoing' : 'incoming',
                //   position: isClient ? 0 : 1,
                // }}
                message={messageItem}
                mainColor={agent?.maincolor}
              />
            );
          })}
        </MessageList>

        <MessageInput
          className='bg-white dark:bg-brand-neutral-800'
          placeholder='Écrivez votre message...'
          attachButton={false}
          onChange={(value) => {
            setNewMessage((lastValue) => ({
              ...lastValue,
              content: value,
            }));
          }}
          onSend={() => {
            //Adding Message To List
            setAddingMessageToList(newMessage);

            // send Message To server
            console.log('Messages sending : ');
            console.log(newMessage);
            sendMessage?.mutate();
          }}
        />
      </ChatContainer>
    </MainContainer>
  );
}
