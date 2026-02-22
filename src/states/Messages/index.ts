//States for Messages datas
import { atom } from 'jotai';

//types datas
import {
  ConversationDataType,
  MessageType,
} from '@/utils/customsTypes/Messages/messages.type';

//Message States datas
export const newMessageState = atom({} as MessageType); // New message datas
export const chatMessagesAtom = atom([] as MessageType[]); // liste of messages
export const lastMessageAtom = atom({} as MessageType); // lastMessage in Chat

export const addMessageAtom = atom(
  // adding Messages datas
  null,
  (get, set, message: MessageType) => {
    const current = [...get(chatMessagesAtom)];

    // adding last message
    current?.push(message);
    set(chatMessagesAtom, current);
  }
);

//chat Datas
export const selectedChat = atom({} as ConversationDataType); // conversation selected
