//Type for user Profile datas types

import { ItemCardType, MenuItemsKeys } from '@/utils/constants/Types';

//1.CONSTANTS
//Setting datas datas
export const ProfileMenuTab = [
  {
    key: MenuItemsKeys.SETTING_USER,
    label: 'Utilisateur',
    link: '',
  },
  {
    key: MenuItemsKeys.SETTING_SHOP,
    label: 'Boutique',
    link: '',
  },
  {
    key: MenuItemsKeys.SETTING_AGENT,
    label: 'Assistant',
    link: '',
  },
  {
    key: MenuItemsKeys.SETTING_SUBSCRIPTION,
    label: 'Souscription',
    link: '',
  },
] as ItemCardType[];
