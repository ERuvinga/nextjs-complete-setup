//Roles Of User

import { agentDatasTypes } from '../Agents/agent.type';
import { ShopDatasType } from '../Shops/shop.type';

export enum user_role {
  SUPER_ADMIN = '@super_admin',
  ROOT = '@root',
  ADMIN = '@admin',
  USER = '@user',
  DEMO = '@demo',
}

//status of book
export enum statusDatas {
  ACTIVE = 'active',
  DELETED = 'deleted',
  ARCHIVED = 'archived',
}

//New User Types Of Datas
export interface RegisterUserDatasType {
  email: string;
  firstName: string;
  lastName: string;
  tel: PhoneNumberDatasType;
  createdBy: string;
  role: user_role;
  otp?: string;
}

//Phone number Datas
export interface PhoneNumberDatasType {
  flag: string;
  code: string;
  name: string;
  contact: string;
}

// login user datas
export interface LoginUserDatasType {
  email: string;
  otp?: string;
}

//otp decode datas
export interface DecodedToken {
  id: string;
  email: string;
  role: string;
  name: string;
}

//Verify Otp for new user datas
export interface VerifyOtpNewUserDatasType {
  email: string;
  otp: string;
}

//Image Upoloaded response
export interface imageUploadedDatasType {
  localUrl: string;
  cloudUrl: string;
  secureCloudUrl: string;
}

//Avatar user type
export interface avatarDatasType {
  userId: string;
  cover: imageUploadedDatasType;
  profile: imageUploadedDatasType;
  status: statusDatas;
}

// AUTHENTIFICATIONS TYPES

// Authentificated user datas
export interface AuthentificatedUserDatasType {
  token: string;
  user: userSessionDatas;
  shop: ShopDatasType;
  agent: agentDatasTypes;
}

// Update user Datas
export interface UpdateUserApiDatas {
  user: userSessionDatas;
  shop: ShopDatasType;
}

// Session User datas
export interface SessionDatas {
  token: string;
  user: userSessionDatas;
  shop: ShopDatasType;
  agent: agentDatasTypes;
}

// User Sesion datas
export interface userSessionDatas {
  _id: string;
  email: string;
  firstName: string;
  bio: string;
  lastName: string;
  tel: PhoneNumberDatasType;
  role: user_role;
  createdAt: string;
  deletedAt: string;
  isDeleted: boolean;
  status: statusDatas;
  avatarID: string | null;
  mainAvatar: string | null;
  avatar: avatarDatasType | null;
}
// subcription plan Type
export interface SubscriptionPlan {
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  id: string;
  name: string;
  memberLimit: number;
  customMessaging: boolean;
  bidirectionalMessaging: boolean;
  emailSendingLimit: number;
  smsSendingLimit: number;
  whatsappSendingLimit: number;
  updatesEligibility: boolean;
  price: string;
  annualDiscount: string;
  assistanceType: string;
  isActive: boolean;
  duration: string;
}

//Plans
export interface AuthSubscriptionDatas {
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  id: string;
  communityId: string;
  subscriptionPlanId: string;
  membersUsageRemaining: number;
  emailsUsageRemaining: number;
  smsUsageRemaining: number;
  whatsappUsageRemaining: number;
  balance: number;
  excedentPayment: number;
  status: 'pending_payment' | 'active' | 'expired' | string; // tu peux restreindre selon tes besoins
  isActive: boolean;
  paidAt: string | null;
  expiresAt: string | null;
  subscriptionPeriod: 'monthly' | 'annual' | string;
  subscriptionPlan: SubscriptionPlan;
  earlyPaymentDate: string | null;
  isPromotionActive: boolean;
}

// Messages definition
export enum ErrorMessagesType { // Errors messages
  INVALIDEMAIL = "Format de l'email invalid, ex: elieruvinga@gmail.com",
  INVALID_PHONE_NUMBER = 'Format invalid, ex: +1 ...',
  NONE = '',
}

export enum InputFieldKeys { // Id keys for Authentification inputField
  EMAIL = 'EMAIL',
  TEL = 'TEL',
  NAME = 'NAME',
  PASSWORD = 'PASSWORD',
}

// Defined fields Types
export interface InputFieldDatas {
  label: string;
  placehold: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  icon: any;
  handleChange: (value: string) => void;
  protected: boolean;
  id: InputFieldKeys;
  ErrorMessage: ErrorMessagesType;
  ErrorState: boolean;
  defaultValue?: string;
}
