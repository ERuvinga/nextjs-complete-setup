// Global States
import { atom } from 'jotai';
import { MenuItemsKeys, SettingThemeDatas } from '@/utils/constants/Types';

//Menu item selected
export const ItemInMenuSelected = atom(MenuItemsKeys.NONE); // section In Menu Selected
export const ThemeSelected = atom(SettingThemeDatas.LIGHT); // Theme Selected in App
export const fullMenuState = atom(true); // state of displaying Menu
export const SidBarState = atom(false); // state of displaying sidBar
export const HomeActiveSection = atom('hero'); // state for Active Section in Home
export const PrivacyActiveSection = atom('who_are_we'); // state for Active Section in Privacy
export const _getLimitSearching = atom(15); // state for limit response datas number
