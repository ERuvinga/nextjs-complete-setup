//components
import GeneralsInfosView from './MenuViews/General';
import ChatShopView from './MenuViews/Chats';
import AssistantShopView from './MenuViews/Assistant';

//Atoms and States
import { useAtomValue } from 'jotai';
import { DetailShopMenuState } from '@/states/Shop';

//const and Types
import { DetailShopMenu } from '@/utils/constants/Types';

const MenuDetailShopViews = () => {
  //State
  const MenuState = useAtomValue(DetailShopMenuState);

  const getViewToDisplay = () => {
    switch (MenuState) {
      case DetailShopMenu.GENERAL:
        return <GeneralsInfosView />;

      case DetailShopMenu.AGENT:
        return <AssistantShopView />;

      case DetailShopMenu.CHAT:
        return <ChatShopView />;
    }
  };

  return <>{getViewToDisplay()}</>;
};

export default MenuDetailShopViews;
