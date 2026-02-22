// Defined and Exporting Types

// Menu defintions Type
export enum MenuItemsKeys { // Menus definitions Types
  HOME = 'HOME',
  FEATURE = 'FEATURE',
  PRICING = 'PRICING',
  BLOGS = 'BLOGS',
  ABOUT = 'ABOUT',
  SIGIN = 'SIGIN',
  FAQ = 'FAQ',
  SIGNUP = 'SIGNUP',
  DASHBOARD = 'DASHBOARD',
  SHOP = 'SHOP',
  NOTIFICATIONS = 'NOTIFICATIONS',
  SUBSCRIPTION = 'SUBSCRIPTION',
  BOTS = 'BOTS',
  SETTINGS = 'SETTINGS',
  NONE = 'NONE',

  //New Shop Items
  NEW_SHOP = 'NEW_SHOP',
  NEW_ASSISTANT = 'NEW_ASSISTANT',
  SHOP_SUBSCRIPTION = 'SHOP_SUBSCRIPTION',

  //Profile & settings Items
  SETTING_USER = 'SETTING_USER',
  SETTING_SHOP = 'SETTING_SHOP',
  SETTING_AGENT = 'SETTING_AGENT',
  SETTING_SUBSCRIPTION = 'SETTING_SUBSCRIPTION',
}

export enum IconeTypeDatas {
  SHOPS = 'SHOPS',
  AGENTS = 'AGENTS',
  CARTS = 'CARTS',
  ACTIVITIES = 'ACTIVITIES',
  BILLING = 'BILLING',
  VIDEO = 'VIDEO',
  RECIPE = 'RECIPE',
  NONE = 'NONE',
  CERTIFIED = 'CERTIFIED',
  STUDENT = 'STUDENT',
  FILTER = 'FILTER',
  INFOS = 'INFOS',
  PAYEMENT = 'PAYEMENT',
  TRAINER = 'TRAINER',
  DOWNFILLED = 'DOWNFILLED',

  //comunity
  USER = 'USER',
  DEPARTEMENTS = 'DEPARTEMENTS',
  SUB_DEPARTEMENTS = 'SUB_DEPARTEMENTS',
  ADMINS = 'ADMINS',
  MENS = 'MENS',
  WOMENS = 'WOMENS',
  TIME = 'TIME',
}

//Methodes querries type
export enum MethodesQuerriesType {
  POST = 'POST',
  DELETE = 'DELETE',
  PATCH = 'PATCH',
  PUT = 'PUT',
}

//item type datas
export interface ItemCardType {
  key: MenuItemsKeys;
  label: string;
  link: string;
}

//item type datas
export interface SectionOfMenuType {
  title: string;
  sTitle: string;
  items: ItemCardType[];
}

//Setting Theme
export enum SettingThemeDatas {
  DARK = 'dark',
  LIGHT = 'light',
  SYSTME = 'system',
  NONE = 'none',
}

// cookies sesion datas
export enum cookiesKeyType {
  isLogin = 'isLogin',
  USER = 'USER',
  TOKEN = 'TOKEN',
  SHOP = 'SHOP',
  AGENT = 'AGENT',
}

//Querries keys
export enum QuerriesKeys {
  SHOP_KPI = 'SHOP_KPI',
  DETAIL_SHOP = 'DETAIL_SHOP',
  DETAIL_AGENT = 'DETAIL_AGENT',
  DETAIL_SHOP_AGENT = 'DETAIL_SHOP_AGENT',
  DETAIL_SHOP_CHATS = 'DETAIL_SHOP_CHATS',
  MY_SHOPS = 'MY_SHOPS',
  DETAIL_ACTIVITIES = 'ACTIVITIES',
  AGENTS = 'AGENTS',

  // FIXING
  BLOGS = 'BLOGS',
  DET_BLOGS = 'DET_BLOGS',
  SIMILARES_BLOGS = 'SIMILARES_BLOGS',
  CATEGORIES = 'CATEGORIES',

  //AGENTS
  SETTING_AGENT = 'SETTING_AGENT',

  //MESSAGES
  MESSAGE_CHAT = 'MESSAGE_CHAT',
}

//Pagination datas Type
export interface paginationdatasType {
  total: number;
  page: number;
  totalPages: number;
}

//status of book
export enum statusDatas {
  ACTIVE = 'active',
  DELETED = 'deleted',
  ARCHIVED = 'archived',
  PENDING = 'pending',
}

//Image datas Type
export interface imageDataType {
  localUrl: string;
  cloudUrl: string;
  secureCloudUrl: string;
}

//category datas Types
export interface categoryDataType {
  _id: string;
  designation: string;
  description: string;
  status: statusDatas;
}

//Reduction Type
export enum CouponTypes {
  PERCENTAGE = 'percent',
  FIXED = 'fixed',
}

//Reduction datas Types
export interface reductionDataType {
  _id: string;
  bookId: string;
  createdBy: string;
  amount: number;
  type: CouponTypes;
  status: statusDatas;
  startsAt: string;
  endsAt: string;
  designation: string;
}

//Details Shop Datas
//Detail course
export enum DetailShopMenu {
  GENERAL = 'SHOP_DETAIL::GENERAL',
  AGENT = 'SHOP_DETAIL::AGENT',
  CHAT = 'SHOP_DETAIL::CHAT',
}
