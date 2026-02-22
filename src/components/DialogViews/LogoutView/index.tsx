// Wrapper for New Reduction
import { toast } from 'react-toastify';
import { useRouter } from 'next/navigation';

// Components and Customs cookies
import CustomButton from '@/components/SignIn/CustomButton';
import useCustomCookies from '@/hooks/useCookies';
import { useState } from 'react';
import { MethodesQuerriesType } from '@/utils/constants/Types';

const LogoutWrapper = () => {
  //States
  const [isLoading, setIsLoding] = useState(false);
  //Hooks
  const Cookies = useCustomCookies();
  const Router = useRouter();

  //Querry Handles
  const onErrorLogout = () => {
    toast.error('Echec lors de la déconnexion', {
      position: 'top-right',
      closeButton: false,
    });
    setIsLoding(false);
  };

  const onSuccessLogout = async () => {
    // delete cookies user datas
    const datas = await Cookies.setRemoveAllCookies();
    console.log(datas);

    setTimeout(
      () => Router.replace('/Auth/SignIn'), // go to Home Page
      1000
    );
  };

  const LogoutUser = async () => {
    setIsLoding(true);
    fetch(
      `${process.env.NEXT_PUBLIC_API_LINK}${process.env?.NEXT_PUBLIC_LOGOUT}`,
      {
        method: MethodesQuerriesType?.POST,
        headers: {
          Accept: 'application/json',
          'Content-type': 'application/json; charset=UTF-8',
          Authorization: `Bearer ${await Cookies.getToken()}`,
        },
      }
    )
      .then((res) => {
        if (res.ok) {
          onSuccessLogout();
        } else {
          onErrorLogout();
        }
      })
      .catch(onErrorLogout);
  };

  return (
    <div className='flex flex-col items-center justify-center gap-4'>
      <label className='font-PopLight text-brand-neutral-500 dark:text-brand-neutral-200  text-[13px]'>
        Vous serez deconnecté de l&apos;application!
      </label>

      <CustomButton
        disabled={isLoading}
        loading={isLoading}
        label='Oui, déconnecter'
        HandleClick={LogoutUser}
        bgColor='bg-gradient-to-r from-brand-accent-300 dark:from-brand-accent-600 to-brand-primary-400 dark:to-brand-primary-600'
        textColor='text-brand-neutral-50'
      />
    </div>
  );
};

export default LogoutWrapper;
