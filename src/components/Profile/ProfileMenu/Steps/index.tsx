//components
import ShopDatasView from './Shop';
import AgentDatasView from './Agent';
import UserDatasView from './User';
import SubscriptionView from './Souscription';

//Atoms and States
import { useAtomValue } from 'jotai';
import { ProfileMenuState } from '@/states/Navbar';

//const and Types
import { MenuItemsKeys } from '@/utils/constants/Types';

const ProfileSteps = () => {
  //State and atoms
  const StepSelected = useAtomValue(ProfileMenuState);

  const getViewToDisplay = () => {
    switch (StepSelected) {
      case MenuItemsKeys.SETTING_USER:
        return <UserDatasView />;

      case MenuItemsKeys.SETTING_SHOP:
        return <ShopDatasView />;

      case MenuItemsKeys.SETTING_AGENT:
        return <AgentDatasView />;

      case MenuItemsKeys.SETTING_SUBSCRIPTION:
        return <SubscriptionView />;
    }
  };

  return <>{getViewToDisplay()}</>;
};

export default ProfileSteps;
