//Messages datas Type
import { statusDatas } from '@/utils/constants/Types';

// datas types for new Conversations datas
export interface newConversation {
  shopId: string; // Shop ID
  agentId: string; // Agent that manager Chat
  ownerId?: string; // owner of shop
  customerId: string; // Identifiant du client (ex: Shopify customer id)
  DelivredStatus: MessageStatusType;
  message: MessageType; // Liste des messages
  lastMessageAt: Date; // Pour le tri et la performance
  createdAt: Date;
  updatedAt: Date;
  status: statusDatas;
  ArchivedAt: Date;
  isArchived: boolean;
}

export interface ConversationDataType {
  _id: string;
  shopId: string; // Shop ID
  agentId: string; // Agent that manager Chat
  ownerId?: string; // owner of shop
  clientId: string; // Identifiant du client (ex: Shopify customer id)
  DelivredStatus: MessageStatusType;
  message: MessageType; // Liste des messages
  lastMessageAt: Date; // Pour le tri et la performance
  createdAt: Date;
  updatedAt: Date;
  status: statusDatas;
  ArchivedAt: Date;
  isArchived: boolean;
}

// Meta message datas
export interface MessageType {
  _id?: string; // message ID
  chatID: string; // chat Identifiant
  sender: SenderDatasType; // sender Informations
  content: string; // texte du message
  replyTo?: string | null; // if is reply to another message
  seenAt?: string | null;
  metadata?: MessageMetadataType;
  createdAt: string | null;
  status: MessageStatusType;
  ArchivedAt: string | null;
  isArchived: boolean;
  type: messageTypeDatas;
  EditedAt: string | null;
}

// Message Type Datas
export enum messageTypeDatas {
  TEXT = 'text',
  IMAGE = 'image',
  FILE = 'file',
  MIXED = 'mixed',
  SYSTEM = 'system',
}

// MetaDatas message datas
export interface MessageMetadataType {
  intent?: string; // ex "ask_price", "complaint", "abandoned_cart"
  sentiment?: string; // ex "positive", "neutral", "negative"
}

// Sender message datas
export interface SenderDatasType {
  senderType: MessageSenderType; // sendert type : agent | client | owener
  senderID: string;
  receivedID?: string;
}

// Message sender datas
export enum MessageSenderType {
  AGENT = 'agent',
  CUSTOMER = 'customer',
  SYSTEM = 'system',
  CLIENT = 'client',
  OTHER = 'other',
}

// Message status datas
export enum MessageStatusType {
  SENT = 'sent',
  OPEN = 'open',
  CLOSED = 'closed',
  PENDING = 'pending',
  READ = 'read',
  ARCHIVED = 'archived',
  OTHER = 'other',
}

//Mqtt message
export type MqttQos = 0 | 1 | 2;

export interface TopicSubscription {
  topic: string;
  qos?: MqttQos;
}

export interface listenMessageDatasType {
  topic: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onMessage: (message: any) => void;
}
