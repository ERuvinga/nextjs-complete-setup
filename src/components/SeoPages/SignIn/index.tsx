'use client';
import Image from 'next/image';
//import { useRouter } from 'next/navigation';
import IconeComponent from '@/components/Icons';
import { useState, useEffect } from 'react';

//Components
import { CiLock, CiMail } from 'react-icons/ci';
import InputField from '@/components/SignIn/InputField';
import CustomButton from '@/components/SignIn/CustomButton';
import { toast } from 'react-toastify';

//Custom Hooks
import useCustomQuery from '@/hooks/useFetch';
import useEmail from '@/hooks/useEmail';
import { useRouter } from 'next/navigation';

// Chrono Components
import { motion } from 'motion/react';
import CustomOTPField from '@/components/customOTPField';

//Recoil and States
import { useAtom, useSetAtom } from 'jotai';
import {
  SignIndatas,
  passwordFieldHidden,
  InputFieldsErrors,
} from '@/states/Authentification';
import { ItemInMenuSelected } from '@/states/Global';

//Types
import {
  AuthentificatedUserDatasType,
  ErrorMessagesType,
  InputFieldDatas,
  InputFieldKeys,
  userSessionDatas,
} from '@/utils/customsTypes/Authentification/Auth.type';
import { MenuItemsKeys, MethodesQuerriesType } from '@/utils/constants/Types';
import { AxiosResponse } from 'axios';
import { user_role } from '@/utils/customsTypes/Authentification/Auth.type';
import Link from 'next/link';
import { ShopDatasType } from '@/utils/customsTypes/Shops/shop.type';
import { agentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';

const SignIn = () => {
  //Hooks
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);
  const router = useRouter();

  // States
  const [LoginDatas, setLoginDatas] = useAtom(SignIndatas);
  const setupMenuSelected = useSetAtom(ItemInMenuSelected);
  const [LoadingSession, setLoadingSession] = useState(false);
  const [InputErrors, setInputErrors] = useAtom(InputFieldsErrors);
  const [PasswordFieldState, setPasswordFieldState] =
    useAtom(passwordFieldHidden);

  //Querry Handles
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onErrorHandle = (errorDatas: any) => {
    console.log(errorDatas?.response?.data?.msg);

    if (errorDatas?.response) {
      toast.error(errorDatas?.response?.data?.msg, {
        position: 'bottom-left',
        closeButton: false,
      });
    } else {
      toast.error("Oop's, une erreur s'est produite !", {
        position: 'bottom-left',
        closeButton: false,
      });
    }

    // if Server Error, Delete password Field
    // setPasswordFieldState((lastState) => ({
    //   ...lastState,
    //   fieldPassWord: false,
    // }));
  };

  const getOtpSuccessHandle = () => {
    toast.success(
      <div className='flex flex-col gap-1'>
        <span className='font-PopBold text-[14px] text-brand-success-600'>
          {LoginDatas.email}
        </span>
        <span>{`Verifiez votre boite mail!`}</span>
      </div>,
      {
        position: 'bottom-left',
        closeButton: false,
      }
    );
    // if mail found, Display password Field
    setPasswordFieldState((lastState) => ({
      ...lastState,
      fieldPassWord: true,
    }));

    // and display Counter of Resend code button
    //setdisableResendOtpButton(true);

    // Reste Error State
    setInputErrors((lastValue) => ({
      ...lastValue,
      LoginInvalidEmail: false,
    }));
  };

  const loginSuccessHandle = (succesDatas: AxiosResponse) => {
    // setup session of user
    console.log(succesDatas.data);

    //user information
    const userDemoDatas: {
      user: userSessionDatas;
      id: string;
      email: string;
    } = succesDatas?.data?.user_credentials;

    // shop Informations datas
    const shopDemoDatas: ShopDatasType = succesDatas?.data?.shop;

    //agent Informations datas
    const agentDemoDatas: agentDatasTypes = succesDatas?.data?.agent;

    console.log(userDemoDatas?.user);

    //save session user
    if (userDemoDatas?.user?.role == user_role?.DEMO) {
      setLoadingSession(true);

      fetch(`${process.env.NEXT_PUBLIC_SESSION_API_LINK}`, {
        method: MethodesQuerriesType.POST,
        body: JSON.stringify({
          token: succesDatas?.data?.token,
          user: {
            _id: userDemoDatas?.user?._id,
            email: userDemoDatas?.user?.email,
            bio: userDemoDatas?.user?.bio,
            firstName: userDemoDatas?.user?.firstName,
            lastName: userDemoDatas?.user?.lastName,
            mainAvatar: userDemoDatas?.user?.mainAvatar,
          } as userSessionDatas,
          shop: shopDemoDatas
            ? {
                _id: shopDemoDatas?._id,
                cover: shopDemoDatas?.cover,
                designation: shopDemoDatas?.designation,
                credentials: shopDemoDatas?.credentials,
                ownerId: shopDemoDatas?.ownerId,
              }
            : ({} as ShopDatasType),
          agent: agentDemoDatas
            ? {
                _id: agentDemoDatas?._id,
                name: agentDemoDatas?.name,
                shopId: agentDemoDatas?.shopId,
                ownerId: agentDemoDatas?.ownerId,
              }
            : ({} as agentDatasTypes),
        } as AuthentificatedUserDatasType),
      })
        .then((datas) => {
          setLoadingSession(false);
          if (datas.ok) {
            datas.json().then(() => {
              setLoadingSession(false);
              router.replace(agentDemoDatas ? '/Demo/Home' : '/Demo/Assistant');
            });
          } else {
            throw 'Login Error !';
          }
        })
        .catch(() => {
          setLoadingSession(false);
          // if dont create Session, resetup Login Actions
          // setPasswordFieldState((lastState) => ({
          //   ...lastState,
          //   //fieldPassWord: false, // hidden password field
          // }));
          // display Toast
          toast.error("Ooop's: Authentification Failed!", {
            position: 'bottom-left',
            closeButton: false,
          });
        });
    } else {
      toast.error(
        <div className='flex flex-col gap-1'>
          <span className='font-PopBold text-[13px] text-brand-error-500'>
            {'Utilisateur non autorisé'}
          </span>
          <span>{`Si erreur, contactez l'Assistance !`}</span>
        </div>,
        {
          position: 'bottom-left',
          closeButton: false,
        }
      );
    }
    // reset Datas
    // Hidden Password Field
    setPasswordFieldState((lastState) => ({
      ...lastState,
      fieldPassWord: true,
    }));
  };

  //App Handles
  //1.Checking validate Email
  const CheckingEmail = (email: string) => {
    const UseEmail = useEmail(email); // checking validate email
    return UseEmail.isValid();
  };

  //2. send getOtpCode
  const getOTPCode = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_GET_DEMO_OTPCODE}`,
    methode: MethodesQuerriesType.POST,
    dataToSending: { email: LoginDatas.email },
    handleSuccess: getOtpSuccessHandle,
    handleError: onErrorHandle,
    withoutToken: true,
  });

  //3. Login
  const Login = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_VERIFY_DEMO_OTPCODE}`,
    methode: MethodesQuerriesType.POST,
    dataToSending: { email: LoginDatas.email, otp: LoginDatas.otpCode },
    handleSuccess: loginSuccessHandle,
    handleError: onErrorHandle,
    withoutToken: true,
  });

  // Handle submit button
  const HanldeClickToLoginBtn = () => {
    if (!PasswordFieldState.fieldPassWord) {
      // Checking email value
      if (CheckingEmail(LoginDatas.email)) {
        // get otp code
        getOTPCode.mutate(); // send datas to Api, and receive otp code
        setInputErrors((lastValue) => ({
          // Hidden Error of invalid email user
          ...lastValue,
          LoginInvalidEmail: false,
        }));
      } else {
        // else updating Error of email field
        console.log('Invalid Email');
        setInputErrors((lastValue) => ({
          // display Error of invalid email user
          ...lastValue,
          LoginInvalidEmail: true,
        }));
        return;
      }
    } else {
      // Checking email value
      if (CheckingEmail(LoginDatas.email)) {
        //if email is validate
        setInputErrors((lastValue) => ({
          // reset State of Error
          ...lastValue,
          LoginInvalidEmail: false,
        }));
        // Login
        Login.mutate(); // call a login function
      } else {
        // updating Error of email field
        setInputErrors((lastValue) => ({
          // display Error of invalid email user
          ...lastValue,
          LoginInvalidEmail: true,
        }));
      }
    }
  };

  // constants
  const FieldList = [
    {
      label: 'email',
      placehold: `Entrez l' adresse mail`,
      icon: (
        <IconeComponent
          icone={<CiMail />}
          color='text-brand-neutral-700 dark:text-brand-neutral-200'
          size='15'
        />
      ),
      handleChange: (value: string) => {
        setLoginDatas((lastState) => ({ ...lastState, email: value }));

        //Hidden password field
        if (PasswordFieldState.fieldPassWord) {
          // if email field value changed and password field is visible
          setPasswordFieldState((lastState) => ({
            ...lastState,
            fieldPassWord: false, // hidden password field
          }));
          // reset password Value
          setLoginDatas((lastState) => ({ ...lastState, otpCode: '' }));
        }
      },
      protected: false,
      id: InputFieldKeys.EMAIL,
      ErrorState: InputErrors.LoginInvalidEmail,
      ErrorMessage: ErrorMessagesType.INVALIDEMAIL,
    },
    {
      label: 'Mot de passe',
      placehold: 'Saisissez le code recu',
      icon: (
        <IconeComponent
          icone={<CiLock />}
          color='text-brand-neutral-700 dark:text-brand-neutral-200'
          size='15'
        />
      ),
      handleChange: (value: string) => {
        setLoginDatas((lastState) => ({ ...lastState, otpCode: value }));
      },
      protected: true,
      id: InputFieldKeys.PASSWORD,
      ErrorState: InputErrors.none,
      ErrorMessage: ErrorMessagesType.NONE,
    },
  ] as InputFieldDatas[];

  //Close page function
  const ClosePage = () => {
    // execute when to exit page
    console.log('Exit Login Page');

    // reset States (login datas states for Input)
    // Hidden password Field
    setPasswordFieldState((lastState) => ({
      ...lastState,
      fieldPassWord: false,
    }));

    setLoginDatas({
      email: '',
      otpCode: '',
    }); // reset datas of login

    setInputErrors((lastValue) => ({
      // reset State of Error
      ...lastValue,
      LoginInvalidEmail: false,
    }));
    setLoadingSession(false);
  };

  useEffect(() => {
    setupMenuSelected(MenuItemsKeys?.NONE);

    // Execute function when to close login page
    return ClosePage;
  }, []);

  return (
    <main className='w-full min-h-[100svh] bg-brand-accent-50 dark:bg-brand-neutral-900'>
      <div className='w-full h-[100svh] dark:bg-Brand-blue-800  flex flex-row items-center justify-center '>
        <div className='flex w-full h-full items-center justify-center overflow-hidden relative'>
          <div className=' w-full h-full flex flex-col items-center justify-center gap-2'>
            <section className='flex px-4 h-full flex-col gap-8 items-center justify-center w-full smd:max-w-[450px]'>
              <div className='flex w-full flex-col gap-3 md:gap-5 items-center'>
                <div className='flex w-[220px] h-[45px] md:h-[55px]'>
                  <Image
                    src={'/logo_light.png'}
                    alt='Declicagency logo'
                    width={1000}
                    height={1000}
                    className='rounded w-full h-full object-contain'
                    priority
                  />
                </div>
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 1,
                    delay: 0.1,
                    ease: 'easeInOut',
                    type: 'spring',
                  }}
                  className='font-PopBold w-full max-w-[95%] text-start text-[22px] md:text-[28px] text-brand-accent-800 dark:text-brand-accent-300'
                >
                  {`Connexion a l'espace demo`}
                </motion.span>
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 1,
                    delay: 0.5,
                    ease: 'easeInOut',
                    type: 'spring',
                  }}
                  className='font-PopLight w-full max-w-[96%] text-start text-[13px] md:text-[14px] text-brand-neutral-600 dark:text-brand-neutral-100'
                >
                  {`Heureux de vous revoir, Continuez là où vous vous êtes arrêté.`}
                </motion.span>
              </div>

              <div className='flex flex-col gap-3 md:gap-4 w-full '>
                {FieldList.map((data, index) => (
                  <div key={`${data?.label}_${index}_${data?.id}`}>
                    {data?.id != InputFieldKeys?.PASSWORD ? (
                      <InputField item={data} onchange={data?.handleChange} />
                    ) : (
                      <CustomOTPField
                        item={data}
                        onchange={data?.handleChange}
                      />
                    )}
                  </div>
                ))}

                <>
                  {PasswordFieldState.fieldPassWord && (
                    <div className='w-full h-fit flex flex-col items-start justify-start gap-2'>
                      <motion.span
                        initial={{ scale: 0.8, opacity: 0, x: 100 }}
                        animate={{ scale: 1, x: 0, opacity: 1 }}
                        transition={{
                          duration: 0.8,
                          delay: 0.3,
                          ease: 'easeInOut',
                          type: 'tween',
                        }}
                        className='font-sansLight text-[12px] text-slate-500 dark:text-slate-200'
                      >
                        Un code de vérification de votre compte a été envoyé à
                        l&apos;adresse mail saisie, pas encore reçu ?
                      </motion.span>
                      <motion.div
                        initial={{ scale: 0.6, opacity: 0, x: 100 }}
                        animate={{ scale: 1, x: 0, opacity: 1 }}
                        transition={{
                          duration: 0.8,
                          delay: 0.6,
                          ease: 'easeInOut',
                          type: 'tween',
                        }}
                        className='flex items-center justify-start gap-2'
                      >
                        <>
                          <motion.button
                            initial={{ scale: 0.8, opacity: 0, x: 100 }}
                            animate={{ scale: 1, x: 0, opacity: 1 }}
                            transition={{
                              duration: 0.8,
                              delay: 0.3,
                              ease: 'easeInOut',
                              type: 'tween',
                            }}
                            disabled={getOTPCode?.isPending}
                            onClick={() => getOTPCode.mutate()}
                            className={` ${
                              getOTPCode?.isPending
                                ? 'opacity-60'
                                : 'opacity-100'
                            } font-sansLight text-[14px] text-brand-accent-600 dark:text-brand-accent-400 underline`}
                          >
                            {`Renvoyer le code`}
                          </motion.button>
                        </>
                      </motion.div>
                    </div>
                  )}
                </>
                <CustomButton
                  loading={
                    getOTPCode.isPending || Login.isPending || LoadingSession
                  }
                  label='Suivant'
                  bgColor='bg-gradient-to-r from-brand-accent-300 dark:from-brand-accent-600 to-brand-primary-400 dark:to-brand-primary-600'
                  textColor='text-brand-neutral-50'
                  HandleClick={HanldeClickToLoginBtn}
                  disabled={
                    !PasswordFieldState.fieldPassWord
                      ? !LoginDatas?.email
                      : !LoginDatas?.email || !LoginDatas?.otpCode
                  }
                />
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.1,
                    ease: 'easeInOut',
                    type: 'tween',
                  }}
                  className='font-sansLight text-[12px] text-slate-500 dark:text-slate-200'
                >
                  Vous n&apos;avez pas encore d&apos; espace demo ?{' '}
                  <Link
                    href={'/'}
                    className=' underline font-sansBold text-brand-accent-700 dark:text-brand-accent-300 text-[13px]'
                  >
                    Configurez
                  </Link>
                </motion.div>
              </div>
            </section>
          </div>
          <div className=' hidden w-full h-[100svh] mlg:flex flex-col items-center justify-center gap-2 p-2'>
            <section className='flex relative rounded-[12px] bg-gradient-to-br from-brand-success-500 to-brand-accent-500 dark:from-brand-success-600 dark:to-brand-accent-800 border h-full flex-col gap-8 items-center justify-center w-full'>
              <div className='flex w-full h-full border flex-col md:gap-5 items-center  justify-center gap-20'>
                <div className='flex flex-col gap-2 xl:gap-0 p-10'>
                  <motion.span
                    initial={{ y: 100, scale: 0.8, opacity: 0 }}
                    animate={{ y: 0, scale: 1, opacity: 1 }}
                    transition={{
                      duration: 1,
                      delay: 0,
                      ease: 'easeInOut',
                      type: 'tween',
                    }}
                    className='w-full h-[55px] text-start text-[20px] md:text-[100px] text-brand-neutral-800 dark:text-brand-neutral-200'
                  >
                    {`"`}
                  </motion.span>
                  <motion.span
                    initial={{ y: 100, scale: 0.8, opacity: 0 }}
                    animate={{ y: 0, scale: 1, opacity: 1 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.5,
                      ease: 'easeInOut',
                      type: 'spring',
                    }}
                    className='font-PopBold w-full max-w-[600px] text-start text-[32px] xl:text-[46px] text-brand-neutral-800 dark:text-brand-neutral-200'
                  >
                    {`Declic: l'outil qu’il vous faut pour faire évoluer votre boutique.`}
                  </motion.span>
                </div>
              </div>
              <div className='absolute hidden smd:flex top-32 right-0 sm:top-12 sm:right-[20px] w-[50px] h-[50px] border-2 border-brand-primary-100/50 dark:border-brand-success-100/20  rounded-full z-50' />
              <div className='absolute hidden smd:flex bottom-32 right-10 sm:top-12 sm:right-[20px] w-[150px] h-[150px] border-2 border-brand-primary-100/50 dark:border-brand-success-100/20  rounded-full z-50' />
            </section>
          </div>
        </div>
        <div className=' absolute top-11 -left-11 w-[300px] h-[300px] bg-gradient-to-br from-brand-success-500 to-brand-accent-500 blur-3xl opacity-20 rounded-full pointer-events-none animate-none' />
      </div>
    </main>
  );
};
export default SignIn;
