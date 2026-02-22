'use client';
import { AxiosResponse } from 'axios';
import { useEffect } from 'react';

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

//components
import { toast } from 'react-toastify';
import CustomAgentHeader from '../ChatHead';

//chat UI components
import {
  MainContainer,
  Sidebar,
  ChatContainer,
  MessageList,
  MessageInput,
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
import MessageBubble from '../MessageBulle';
import { showNewMessageToast } from '@/services/MessagesNotif';

type Props = {
  agent: agentDatasTypes;
};

export default function ChatView({ agent }: Props) {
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

    // Display notification when to received Messages
    showNewMessageToast({
      content: receivedMessage?.content,
      userName: 'Assistant',
      avatarUrl: '',
      createdAt: receivedMessage?.createdAt ?? `${new Date()}`,
      chatId: '',
    });
  };

  function normalizeChatScopeInput(raw: string) {
    return raw
      .replace(/&nbsp;/g, ' ')
      .replace(/<br\s*\/?>/gi, '\n')
      .trim();
  }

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
    // listenning Messages datas in Mqtt
    listenMessage({
      topic: `${process.env.NEXT_PUBLIC_MQTT_CHAT}/${selectedChatDatas?._id}`,
      onMessage: manageMessageReceived,
    });

    // get Message Datas
    if (getMessages?.isPending) {
      getMessages?.refetch();
    }

    return () => {
      // if close UI
      console.log(
        'Remove listening Message AgentShop:',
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
      className='py-0 border border-brand-neutral-200/90  dark:border-brand-neutral-700/90 bg-white dark:bg-brand-neutral-800 gap-0 w-full rounded-[8px]'
      style={{ height: '600px' }}
    >
      {/* LEFT — CLIENTS */}
      <Sidebar
        position='left'
        scrollable={false}
        className='bg-white dark:bg-brand-neutral-800'
      >
        {/* HEADER CUSTOM */}
        <div className='border-b border-brand-neutral-200 dark:border-brand-neutral-700'>
          <CustomAgentHeader agent={agent} />
        </div>
      </Sidebar>

      {/* RIGHT — CHAT */}
      <ChatContainer className='border border-red bg-white dark:bg-brand-neutral-800'>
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
              content: normalizeChatScopeInput(value),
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
