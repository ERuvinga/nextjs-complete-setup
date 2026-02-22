//  New Shop Menu
import { useEffect } from 'react';

//components
import CustomButton from '@/components/SignIn/CustomButton';
import { toast } from 'react-toastify';
import ProfileItemMenuCard from './ProfileItemMenuCard';

//States and Datas
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import { UpdateAgentState, UpdateShopDatas } from '@/states/Shop';
import {
  RefreshingAuthSession,
  UpdateUserSession,
} from '@/states/Authentification';
import { ProfileMenuState } from '@/states/Navbar';

//hooks
import useCustomQuery from '@/hooks/useFetch';

//Types datas
import { ShopDatasType } from '@/utils/customsTypes/Shops/shop.type';
import { MenuItemsKeys, MethodesQuerriesType } from '@/utils/constants/Types';
import {
  agentDatasTypes,
  NewAgentDatasTypes,
} from '@/utils/customsTypes/Agents/agent.type';
import { ProfileMenuTab } from '@/utils/customsTypes/Profile/profile.type';
import { userSessionDatas } from '@/utils/customsTypes/Authentification/Auth.type';
import { AxiosResponse } from 'axios';

const ProfileMenu = () => {
  //Hooks
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);

  //Atoms datas
  const [NewShopDatas, setNewShopDatas] = useAtom(UpdateShopDatas);
  const [NewAgentDatas, setNewAgentDatas] = useAtom(UpdateAgentState);
  const [NewUserDatas, setNewUserDatas] = useAtom(UpdateUserSession);
  const ItemSelectedInMenu = useAtomValue(ProfileMenuState);
  const setRefreshAuthsession = useSetAtom(RefreshingAuthSession);

  //Querry Handles
  //1.Error Handles
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onErrorHandle = (errorDatas: any) => {
    console.log(errorDatas?.response?.data?.msg);

    if (errorDatas?.response) {
      toast.error(errorDatas?.response?.data?.msg, {
        position: 'bottom-right',
        closeButton: false,
      });
    } else {
      toast.error("Oop's, une erreur s'est produite !", {
        position: 'bottom-right',
        closeButton: false,
      });
    }
  };

  // 2.A. success update profile User
  const SuccessUpdateUserHandle = (datas: AxiosResponse) => {
    console.log(datas?.data?.user);

    toast.success(
      <div className='flex flex-col gap-1'>
        <span className='font-PopBold text-[14px] text-brand-success-600'>
          {NewShopDatas?.designation}
        </span>
        <span>{`Mise à jour effectuée avec succès`}</span>
      </div>,
      {
        position: 'bottom-right',
        closeButton: false,
      }
    );

    fetch(`${process.env.NEXT_PUBLIC_UPDATE_SESSION_API_LINK}`, {
      method: MethodesQuerriesType.PUT,
      body: JSON.stringify({
        user: {
          _id: datas?.data?.user?._id,
          email: datas?.data?.user?.email,
          bio: datas?.data?.user?.bio,
          firstName: datas?.data?.user?.firstName,
          lastName: datas?.data?.user?.lastName,
          mainAvatar: datas?.data?.user?.mainAvatar,
        } as userSessionDatas,
      }),
    })
      .then((updateDatas) => {
        if (updateDatas.ok) {
          updateDatas.json().then(() => {
            console.log('Local user datas Saved ...');
            console.log(updateDatas);

            // Reloading datas
            setRefreshAuthsession((lastValue) => !lastValue);
          });
        } else {
          throw 'Login Error !';
        }
      })
      .catch(() => {
        // display Toast
        toast.error("Ooop's: Echec lors du sauvegarde des Datas", {
          position: 'bottom-right',
          closeButton: false,
        });
      });
  };

  // 2.B. success update Shop datas
  const SuccessUpdateShopHandle = (datas: AxiosResponse) => {
    console.log(datas?.data?.shop);

    toast.success(
      <div className='flex flex-col gap-1'>
        <span className='font-PopBold text-[14px] text-brand-success-600'>
          {NewShopDatas?.designation}
        </span>
        <span>{`Mise à jour effectuée avec succès`}</span>
      </div>,
      {
        position: 'bottom-right',
        closeButton: false,
      }
    );

    fetch(`${process.env.NEXT_PUBLIC_UPDATE_SESSION_API_LINK}`, {
      method: MethodesQuerriesType.PUT,
      body: JSON.stringify({
        shop: {
          _id: datas?.data?.shop?._id,
          cover: datas?.data?.shop?.cover,
          designation: datas?.data?.shop?.designation,
          credentials: datas?.data?.shop?.credentials,
          ownerId: datas?.data?.shop?.ownerId,
        } as ShopDatasType,
      }),
    })
      .then((updateDatas) => {
        if (updateDatas.ok) {
          updateDatas.json().then(() => {
            console.log('Local shop datas Saved ...');
            console.log(updateDatas);

            // Reloading datas
            setRefreshAuthsession((lastValue) => !lastValue);
          });
        } else {
          throw 'Login Error !';
        }
      })
      .catch(() => {
        // display Toast
        toast.error("Ooop's: Echec lors du sauvegarde des Datas", {
          position: 'bottom-right',
          closeButton: false,
        });
      });
  };

  const SuccessUpdateAgentHandle = (datas: AxiosResponse) => {
    console.log(datas?.data);

    toast.success(
      <div className='flex flex-col gap-1'>
        <span className='font-PopBold text-[14px] text-brand-success-600'>
          {NewShopDatas?.designation}
        </span>
        <span>{`Mise à jour effectuée avec succès`}</span>
      </div>,
      {
        position: 'bottom-right',
        closeButton: false,
      }
    );
    // Reloading datas
    setRefreshAuthsession((lastValue) => !lastValue);
  };

  //3. send User datas for update
  const sendUserDatas = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_UPDATE_USER}${NewUserDatas?._id}`,
    methode: MethodesQuerriesType.PUT,
    dataToSending: {
      firstName: NewUserDatas?.firstName,
      lastName: NewUserDatas?.lastName,
      mainAvatar: NewUserDatas?.mainAvatar,
      bio: NewUserDatas?.bio,
    } as userSessionDatas,
    handleSuccess: SuccessUpdateUserHandle,
    handleError: onErrorHandle,
    withoutToken: false,
  });

  //3.A.update user datas
  const updateUserDatas = () => {
    //console.log(NewUserDatas);
    sendUserDatas?.mutate(); // send Shop Datas
  };

  //4. send shop datas for update
  const sendShopDatas = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_UPDATE_DEMO_SHOP}${NewShopDatas?._id}/update`,
    methode: MethodesQuerriesType.PUT,
    dataToSending: {
      designation: NewShopDatas?.designation,
      description: NewShopDatas?.description,
      logo: NewShopDatas?.logo,
      cover: NewShopDatas?.cover,
    } as ShopDatasType,
    handleSuccess: SuccessUpdateShopHandle,
    handleError: onErrorHandle,
    withoutToken: false,
  });

  //4.A.update Shop datas
  const updateShopDatas = () => {
    console?.log(NewShopDatas);
    sendShopDatas?.mutate(); // send Shop Datas
  };

  //5. send Agent datas for update
  const sendAgentDatas = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_GET_DEMO_AGENT}/${NewAgentDatas?._id}/update`,
    methode: MethodesQuerriesType.PUT,
    dataToSending: {
      name: NewAgentDatas?.name,
      maincolor: NewAgentDatas?.maincolor,
      avatar: NewAgentDatas?.avatar,
      personality: NewAgentDatas?.personality,
    } as NewAgentDatasTypes,
    handleSuccess: SuccessUpdateAgentHandle,
    handleError: onErrorHandle,
    withoutToken: false,
  });

  //5.A.update Agent datas
  const updateAgentDatas = () => {
    console.log(NewAgentDatas);
    sendAgentDatas?.mutate(); // send Shop Datas
  };

  // // A. reset All States of Shop, Agent, etc
  const resetAllUpdatesStates = () => {
    setNewShopDatas({} as ShopDatasType); //reset shop datas
    setNewUserDatas({} as userSessionDatas); // reset User datas
    setNewAgentDatas({} as agentDatasTypes); // reset Agenet datas
  };

  // 6. Quit page
  const ExitPage = () => {
    // reset states
    console.log('Reset updates states States')!;
    resetAllUpdatesStates();
  };

  // Functions that Select channel
  // Actions
  const sendDatas = () => {
    switch (ItemSelectedInMenu) {
      case MenuItemsKeys.SETTING_USER: {
        updateUserDatas();
        break;
      }
      case MenuItemsKeys.SETTING_SHOP: {
        updateShopDatas();
        break;
      }
      case MenuItemsKeys.SETTING_AGENT:
        updateAgentDatas();
        break;

      case MenuItemsKeys.SETTING_SUBSCRIPTION:
        break;
    }
  };

  // Disabled
  const disabledButton = () => {
    switch (ItemSelectedInMenu) {
      case MenuItemsKeys.SETTING_USER:
        return !NewUserDatas?.firstName || !NewUserDatas?.lastName;

        break;
      case MenuItemsKeys.SETTING_SHOP:
        return (
          !NewShopDatas?.designation ||
          !NewShopDatas?.description ||
          !NewShopDatas?.credentials?.link
        );

        break;

      case MenuItemsKeys.SETTING_AGENT: {
        return (
          !NewAgentDatas?.name ||
          !NewAgentDatas?.personality?.tone ||
          !NewAgentDatas?.personality?.speakingStyle
        );

        break;
      }

      case MenuItemsKeys.SETTING_SUBSCRIPTION:
        return true;
        break;

      default:
        return false;
    }
  };

  // reset all state after exit page
  useEffect(() => {
    return ExitPage;
  }, []);

  return (
    <div className='min-w-[250px] flex flex-col gap-5 xl:gap-3 xl:mt-5'>
      <div className='w-full overflow-x-auto'>
        <div className='w-fit flex xl:flex-col gap-8 smd:gap-12 xl:gap-2'>
          {ProfileMenuTab.map((item, index) => (
            <ProfileItemMenuCard
              key={`${item.label}_${index}`}
              _idKey={index}
              item={item}
            />
          ))}
        </div>
      </div>
      <div className='flex flex-col gap-3 w-full smd:flex-row xl:flex-col'>
        <CustomButton
          disabled={disabledButton()}
          bgColor='bg-gradient-to-r from-brand-accent-300 dark:from-brand-accent-600 to-brand-primary-400 dark:to-brand-primary-600'
          textColor='text-brand-neutral-50'
          label='Mettre à jour'
          HandleClick={sendDatas}
          loading={
            sendShopDatas?.isPending ||
            sendUserDatas?.isPending ||
            sendAgentDatas?.isPending
          }
        />
      </div>
    </div>
  );
};

export default ProfileMenu;
