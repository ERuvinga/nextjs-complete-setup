import { DetailShopMenu, ItemCardType, MenuItemsKeys } from './Types';

/*Home Page
 * 1. Menu Tab list
 */
export const MenuSectionTabList = [
  {
    title: 'NAV',
    sTitle: '',
    items: [
      {
        key: MenuItemsKeys.HOME,
        label: 'Acceuil',
        link: '#hero',
      },
      {
        key: MenuItemsKeys.FEATURE,
        label: 'Fonctionnalités',
        link: '#features',
      },
      {
        key: MenuItemsKeys.PRICING,
        label: 'Plans',
        link: '#plans',
      },
      {
        key: MenuItemsKeys.FAQ,
        label: 'Faq',
        link: '#faq',
      },
      {
        key: MenuItemsKeys.ABOUT,
        label: 'A propos',
        link: '#About',
      },
    ] as ItemCardType[],
  },
  {
    title: 'AUTH',
    sTitle: '',
    items: [
      {
        key: MenuItemsKeys.SIGIN,
        label: 'SignIn',
        link: '/Authentification/SignIn',
      },
      {
        key: MenuItemsKeys.SIGNUP,
        label: 'SignUp',
        link: '/Authentification/SignUp',
      },
      // {
      //   key: MenuItemsKeys.SETTINGS,
      //   label: 'Paramètres',
      //   link: '/Admin/Settings',
      // },
    ] as ItemCardType[],
  },
];

// Side bar Session Navlist
export const SideBarSectionTabList = [
  {
    title: 'DEMONSTRATION',
    sTitle: 'D',
    items: [
      {
        key: MenuItemsKeys.HOME,
        label: 'Home',
        link: '/Demo/Home',
      },
      {
        key: MenuItemsKeys.BOTS,
        label: 'Aperçu boutique',
        link: '/Demo/DetailShop',
      },
      {
        key: MenuItemsKeys.SETTINGS,
        label: 'Profile',
        link: '/Demo/Settings',
      },
    ] as ItemCardType[],
  },
];

// No Auth Nav Bar datas
export const NavBarSectionTabList = [
  {
    key: MenuItemsKeys.HOME,
    label: 'Acceuil',
    link: '#hero',
  },
  {
    key: MenuItemsKeys.FEATURE,
    label: 'Fonctionnalités',
    link: '#features',
  },
  {
    key: MenuItemsKeys.PRICING,
    label: 'Plans',
    link: '#plans',
  },
  {
    key: MenuItemsKeys.FAQ,
    label: 'Contact',
    link: '#contact',
  },
  {
    key: MenuItemsKeys.ABOUT,
    label: 'A propos',
    link: '#About',
  },
];

//DashBoard Datas
// Dates Filter in DashBoard
export enum DatesFilterType {
  TODAY = "Aujourd'hui",
  ONE_MONTH = '1 mois',
  SIX_MONTH = '6 mois',
  ONE_YEAR = '1 année',
  DATE = 'date',
  OTHER_1 = 'OTHER_1',
  OTHER_2 = 'OTHER_2',
}

export const TabsInDashBoard = [
  {
    label: "Aujourd'hui",
    value: DatesFilterType.TODAY,
  },
  {
    label: '1 mois',
    value: DatesFilterType.ONE_MONTH,
  },
  {
    label: '6 mois',
    value: DatesFilterType.SIX_MONTH,
  },
  {
    label: '1 année',
    value: DatesFilterType.ONE_YEAR,
  },
];

//FAQ datas Jeanine Banza
export const FaqDatasTable = [
  {
    question: 'Comment créer un compte utilisateur sur Jeanine Banza ?',
    answer: `
Pour participer aux discussions et acheter des livres, inscrivez-vous avec votre email. 
Nous utilisons un système sécurisé à **OTP (One-Time Password)**, vous recevrez un code unique par email pour vous connecter, pas besoin de mot de passe.
`,
  },
  {
    question: 'Comment acheter un livre ?',
    answer: `
Sélectionnez le ou les livres que vous souhaitez acheter et **ajoutez-les à votre panier**. 
Une fois tous vos articles dans le panier, procédez au paiement pour finaliser votre commande.
`,
  },
  {
    question: 'Quels moyens de paiement sont acceptés ?',
    answer: `
Pour le moment, nous acceptons **les cartes bancaires** (Visa, MasterCard, etc.). 
D’autres options seront ajoutées prochainement pour plus de flexibilité.
`,
  },
  {
    question: 'Faut-il un compte pour commenter ou participer aux échanges ?',
    answer: `
Oui, vous devez avoir un compte utilisateur pour commenter, liker ou participer aux discussions. 
Cela garantit un espace sûr et personnalisé pour chaque membre.
`,
  },
  {
    question: 'Comment laisser un commentaire sur un livre ou un article ?',
    answer: `
Sélectionnez le livre ou l'article que vous souhaitez commenter et laissez votre message directement dans la section commentaires. 
Assurez-vous d'être **connecté à votre compte** avant de poster.
`,
  },
  {
    question: 'Puis-je consulter les livres sans créer de compte ?',
    answer: `
Oui, vous pouvez parcourir les livres et lire les résumés, mais pour acheter, liker ou commenter, **un compte est obligatoire**.
`,
  },
  {
    question: 'Que faire si je ne reçois pas mon code OTP ?',
    answer: `
Vérifiez votre dossier spam ou courrier indésirable. 
Si le code n'arrive toujours pas, utilisez l'option **Renvoyer le code** sur la page de connexion.
`,
  },
  {
    question: 'Puis-je acheter plusieurs livres en une seule fois ?',
    answer: `
Oui, ajoutez tous les livres souhaités dans votre **panier**, puis procédez au paiement unique pour tous les articles.
`,
  },
  {
    question: 'Comment suivre mes commandes et paiements ?',
    answer: `
Une fois connecté, rendez-vous dans **Mon Compte > Mes commandes** pour suivre l'état de vos achats et paiements.
`,
  },
  {
    question:
      'Y a-t-il un système de sécurité pour mes informations bancaires ?',
    answer: `
Oui, toutes les transactions sont **sécurisées et cryptées**. Aucune information bancaire n’est stockée sur nos serveurs.
`,
  },
];

// limit for pagination datas table
export const GlobalLimitDatas = [
  { label: '6', value: '6' }, // to delete after finished to test
  { label: '12', value: '12' },
  { label: '24', value: '24' },
  { label: '48', value: '48' },
  { label: '60', value: '60' },
  { label: '90', value: '90' },
  { label: '150', value: '150' },
];

// Detail shop datas
export const MenuShopDatas = [
  {
    label: 'Chat',
    value: DetailShopMenu.CHAT,
  },
  {
    label: 'Agent',
    value: DetailShopMenu.AGENT,
  },

  {
    label: 'Informations',
    value: DetailShopMenu.GENERAL,
  },
] as { label: string; value: DetailShopMenu }[];
