//Type for Shops datas types

import {
  imageDataType,
  ItemCardType,
  MenuItemsKeys,
} from '@/utils/constants/Types';
import { userSessionDatas } from '../Authentification/Auth.type';

//1.CONSTANTS

//new Shop constants datas
export const NewShopMenuTab = [
  {
    key: MenuItemsKeys.NEW_SHOP,
    label: 'Boutique',
    link: '',
  },
  {
    key: MenuItemsKeys.NEW_ASSISTANT,
    label: 'Assistant',
    link: '',
  },
  {
    key: MenuItemsKeys.SHOP_SUBSCRIPTION,
    label: 'Souscription',
    link: '',
  },
] as ItemCardType[];

//2.TYPES
// datas types for new Shop
export interface newShopDatasType {
  designation: string;
  description: string;
  logo: imageDataType | null; // logo of shop
  cover: imageDataType | null; // cover of shop
  ownerId: string;
  createdBy: string;
  ArchivedAt: Date;
  isArchived: boolean;
  status: ShopStatusType;
  credentials: credentialsShopDatasType;
}

export interface screenShotsDatasTypes {
  mobile: null | string;
  tablet: null | string;
  desktop: null | string;
  ultra: null | string;
}

export interface ShopDatasType {
  _id: string;
  designation: string;
  description: string;
  logo: imageDataType | null; // logo of shop
  cover: imageDataType | null; // cover of shop
  ownerId: userSessionDatas;
  createdBy: userSessionDatas;
  ArchivedAt: Date;
  isArchived: boolean;
  status: ShopStatusType;
  credentials: credentialsShopDatasType;
  createdAt: Date;
  updatedAt: Date;
  screenShots: screenShotsDatasTypes;
}

//status of shop datas
export enum ShopStatusType {
  ACTIVE = 'active',
  DELETED = 'deleted',
  DESACTIVED = 'desactive',
  ARCHIVED = 'archived',
  PENDING = 'pending',
}

// ShopCredentials types
export enum shopTypes {
  SHOPIFY = 'shopify',
  WOO_COMMERCE = 'woo_commerce',
  NOD = 'nod',
}
// datas types for shop credentials
export interface credentialsShopDatasType {
  //type: shopTypes;
  type: string;
  link: string;
}
