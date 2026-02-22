//components
import UserDatasView from './Steps/userDatas';
// import AgentDatasView from './Steps/Agent';
import PasswordConfigView from './Steps/PasswordConfig';

//Atoms and States
import { useAtomValue } from 'jotai';
import { NewDemoMenuState } from '@/states/Navbar';

interface RegisterVerificationDatas {
  disabledResendOtp: boolean;
  onResend: () => void;
}

const StepForCreateDemo = (datas: RegisterVerificationDatas) => {
  //State
  const StepSelected = useAtomValue(NewDemoMenuState);

  const getViewToDisplay = () => {
    switch (StepSelected) {
      case 0:
        return <UserDatasView />;

      case 1:
        return (
          <PasswordConfigView
            disabledResendOtp={datas?.disabledResendOtp}
            onResend={datas?.onResend}
          />
        );

      // case 0:
      //   return <AgentDatasView />;
    }
  };

  return <>{getViewToDisplay()}</>;
};

export default StepForCreateDemo;
