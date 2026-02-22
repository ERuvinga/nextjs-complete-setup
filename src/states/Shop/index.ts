//States for manager Nav bar

import { DetailShopMenu } from '@/utils/constants/Types';
import {
  agentDatasTypes,
  NewAgentDatasTypes,
} from '@/utils/customsTypes/Agents/agent.type';
import {
  newShopDatasType,
  ShopDatasType,
} from '@/utils/customsTypes/Shops/shop.type';
import { atom } from 'jotai';

export const ActiveNavbarItem = atom('hero'); // section in Home Activated

//SHOP
export const newShopState = atom({} as newShopDatasType); // new Shop States datas
export const ShopDatasState = atom({} as ShopDatasType); // shop Informations States datas
export const UpdateShopDatas = atom({} as ShopDatasType); // state for update shop datas
export const DetailShopMenuState = atom(DetailShopMenu.CHAT); // State of Menu in Detail shop

//AGENT
export const newAgentState = atom({} as NewAgentDatasTypes); // new Agent States datas
export const UpdateAgentState = atom({} as agentDatasTypes); // States for update states
