//Type for Agent datas types
import { imageDataType, statusDatas } from '@/utils/constants/Types';

//Enums
// AgentTone types
export enum AgentTone {
  PRO = 'pro',
  FUN = 'fun',
  FRIENDLY = 'friendly',
  NEUTRAL = 'neutral',
  NOD = 'no_defined',
}

// AgentSpeakStyle types
export enum AgentSpeakStyleType {
  CALM = 'calm',
  ENERGETIC = 'energetic',
  SERIOUS = 'serious',
  CASUAL = 'casual',
  NOD = 'no_defined',
}

// AgentBehavor types
export enum AgentBehaviorType {
  HELPFUL = 'helpful',
  SALES = 'sales',
  SUPPORT = 'support',
  MIXED = 'mixed',
  NOD = 'no_defined',
}

// AgentRoles types
export enum AgentRoleTypes {
  SALES = 'sales', // pousse à la vente, reco produit, upsell
  SUPPORT = 'support', // service client, rassurant, tracking commandes
  CONSULTANT = 'consultant', // répond en profondeur, donne des recommandations
  FAQ = 'faq', // répond uniquement à une base de connaissances
  ASSISTANT = 'assistant', // généraliste, ton “ChatGPT” du shop
  ANALYST = 'analyst', // analyse données, résume, observe tendances
  AUTOMATION = 'automation', // déclenche des workflows automatiques
}

// AgentCapability types
export enum AgentCapabilityTypes {
  PRODUCT_SEARCH = 'product_search', // chercher des produits dans la boutique
  ORDER_TRACKING = 'order_tracking', // suivre une commande
  FAQ = 'faq', // accéder à une base de connaissance custom
  LEAD_CAPTURE = 'lead_capture', // collecter email / numéro / info
  CUSTOM_ACTIONS = 'custom_actions', // déclencher des workflows perso
  RECOMMENDATION = 'recommendation', // IA qui propose meilleur produit
  TAGGING = 'tagging', // catégorise les messages / intents
  EVENT_TRIGGER = 'event_trigger', // déclenche un event ID interne, ex: n8n
  RAG = 'rag', // accès à documents internes du shop
}
// AgentVisibility types
export enum AgentVisibilityTypes {
  PUBLIC = 'public', // visible via widget / URL publique
  PRIVATE = 'private', // visible uniquement dans le dashboard
  INTERNAL = 'internal', // utilisé pour workflows, jamais visible client
}

//constants datas to agents
// array of tons of Agents
export const AgentPersonalityTon = [
  {
    label: 'Professionnel',
    value: AgentTone.PRO,
  },
  {
    label: 'Amusant',
    value: AgentTone.FUN,
  },
  {
    label: 'Amical',
    value: AgentTone.FRIENDLY,
  },
  {
    label: 'Neutre',
    value: AgentTone.NEUTRAL,
  },
  // {
  //   label: 'Non défini',
  //   value: AgentTone.NOD,
  // },
];

//agent speak style
export const AgentSpeakStyle = [
  {
    label: 'Calme',
    value: AgentSpeakStyleType.CALM,
  },
  {
    label: 'Énergique',
    value: AgentSpeakStyleType.ENERGETIC,
  },
  {
    label: 'Sérieux',
    value: AgentSpeakStyleType.SERIOUS,
  },
  {
    label: 'Décontracté',
    value: AgentSpeakStyleType.CASUAL,
  },
  // {
  //   label: 'Non défini',
  //   value: AgentSpeakStyleType.NOD,
  // },
];

//Datas types for new agent
export interface NewAgentDatasTypes {
  name: string;
  description: string;
  ownerId: string;
  shopId: string;
  createdBy: string;
  maincolor: string;
  avatar: imageDataType;
  personality: Agentpersonality;
  modelConfig: AgentmodelConfig;
  capabilities: AgentCapabilityTypes[];
  roles: AgentRoleTypes[];
  visibility: AgentVisibilityTypes;
  lang: string;
  theme: AgentTheme;
  triggerWords: string[];
  webhookUrl: string;
  status: statusDatas;
  ArchivedAt: Date;
  isArchived: boolean;
  isDefault: boolean;
  isPublic: boolean;
  version: string;
}

//Datas types for new agent
export interface agentDatasTypes {
  _id: string;
  name: string;
  description: string;
  ownerId: string;
  shopId: string;
  createdBy: string;
  maincolor: string;
  avatar: imageDataType | null;
  personality: Agentpersonality;
  modelConfig: AgentmodelConfig;
  capabilities: AgentCapabilityTypes[];
  roles: AgentRoleTypes[];
  visibility: AgentVisibilityTypes;
  lang: string;
  theme: AgentTheme;
  triggerWords: string[];
  webhookUrl: string;
  status: statusDatas;
  ArchivedAt: Date;
  isArchived: boolean;
  isDefault: boolean;
  isPublic: boolean;
  version: string;
  createdAt: string;
}

// Agent datas
export interface Agentpersonality {
  tone: AgentTone | string;
  speakingStyle: AgentSpeakStyleType;
  behavior: AgentBehaviorType;
  startMessage?: string;
}

export interface AgentmodelConfig {
  temperature: number;
  top_p: number;
  maxTokens: number;
  systemPrompt?: string;
  model?: string;
}

export interface AgentTheme {
  primary: string;
  secondary: string;
  firstColor: string;
  otherColor: string;
  bubbleRadius: number;
  showAvatar: boolean;
  useShopAvatar: boolean;
}
