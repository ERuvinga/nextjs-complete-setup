//States for manager Shops Datas

import { MenuItemsKeys } from '@/utils/constants/Types';
import { atom } from 'jotai';

export const NewShopMenuState = atom(MenuItemsKeys.NEW_SHOP); // state of Menu of New shop
export const ProfileMenuState = atom(MenuItemsKeys.SETTING_USER); // state Menu of user Profile
export const NewDemoMenuState = atom(0); // state of Menu of New Demo
