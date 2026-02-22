//components
import ShopDatasView from './Steps/ShopDatas';
import AgentDatasView from './Steps/Agent';
import SubscriptionView from './Steps/Souscription';

//Atoms and States
import { useAtomValue } from 'jotai';
import { NewShopMenuState } from '@/states/Navbar';

//const and Types
import { MenuItemsKeys } from '@/utils/constants/Types';

const StepForCreatingShop = () => {
  //State
  const StepSelected = useAtomValue(NewShopMenuState);

  const getViewToDisplay = () => {
    switch (StepSelected) {
      case MenuItemsKeys.NEW_SHOP:
        return <ShopDatasView />;

      case MenuItemsKeys.NEW_ASSISTANT:
        return <AgentDatasView />;

      case MenuItemsKeys.SHOP_SUBSCRIPTION:
        return <SubscriptionView />;
    }
  };

  return <>{getViewToDisplay()}</>;
};

export default StepForCreatingShop;
