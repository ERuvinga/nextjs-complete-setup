'use client';

//import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

//Components
import CustomButton from '@/components/SignIn/CustomButton';
import { toast } from 'react-toastify';
import Link from 'next/link';

//Custom Hooks
import useCustomQuery from '@/hooks/useFetch';
import useEmail from '@/hooks/useEmail';

// Chrono Components
//import Countdown from 'react-countdown';
import { motion } from 'motion/react';

//Recoil and States
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import {
  passwordFieldHidden,
  InputFieldsErrors,
  RegisterNewDemo,
  AcceptTermRegister,
  otpNewDemoRegister,
} from '@/states/Authentification';
import { NewDemoMenuState } from '@/states/Navbar';

//Types
import { MethodesQuerriesType } from '@/utils/constants/Types';
import { AxiosResponse } from 'axios';
import StepForCreateDemo from '@/components/NewDemo/NewDemoNavigation';
import {
  AuthentificatedUserDatasType,
  user_role,
  userSessionDatas,
} from '@/utils/customsTypes/Authentification/Auth.type';
import { ShopDatasType } from '@/utils/customsTypes/Shops/shop.type';
import { agentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';

const CreateNewDemo = () => {
  //Hooks
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);
  const router = useRouter();

  // States
  const [NewDemoDatas, setNewDemoDatas] = useAtom(RegisterNewDemo);
  const [registerDemoStepUI, setRegisterDemoStepUI] = useAtom(NewDemoMenuState);
  const demoRegisterOtp = useAtomValue(otpNewDemoRegister);
  const [LoadingSession, setLoadingSession] = useState(false);

  //const [disableResendOtpButton, setdisableResendOtpButton] = useState(true); // resend (otp_code) button, default disabled
  const AcceptUserTerms = useAtomValue(AcceptTermRegister);
  const setInputErrors = useSetAtom(InputFieldsErrors);
  const [PasswordFieldState, setPasswordFieldState] =
    useAtom(passwordFieldHidden);

  //Querry Handles
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onErrorHandle = (errorDatas: any) => {
    console.log(errorDatas?.response);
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
  };

  const newRegisterSuccessHandle = () => {
    toast.success(
      <div className='flex flex-col gap-1'>
        <span className='font-PopBold text-[13px] text-brand-success-400'>
          {NewDemoDatas?.email}
        </span>
        <span>{`Vérifiez votre Boite mail`}</span>
      </div>,
      {
        position: 'bottom-left',
        closeButton: false,
      }
    );

    // and display Counter of Resend code button
    //setdisableResendOtpButton(true);

    // Reste Error State
    setInputErrors((lastValue) => ({
      ...lastValue,
      RegisterInvalidEmail: false,
      RegisterInvalidPhoneNumber: false,
    }));

    // if mail found, Display password Field
    setPasswordFieldState((lastState) => ({
      ...lastState,
      fieldPassWord: true,
    }));

    // update Step to UI
    setRegisterDemoStepUI(1);
  };

  const validateSuccessHandle = (succesDatas: AxiosResponse) => {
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
          user: { ...userDemoDatas?.user } as userSessionDatas,
          shop: shopDemoDatas ?? ({} as ShopDatasType),
          agent: agentDemoDatas ?? ({} as agentDatasTypes),
        } as AuthentificatedUserDatasType),
      })
        .then((datas) => {
          setLoadingSession(false);
          if (datas.ok) {
            datas.json().then(() => {
              setLoadingSession(false);
              console.log(datas);
              router.replace('/Demo/Assistant');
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
  };

  //App Handles
  //1.Checking validate datas
  // checking Email datas
  const CheckingEmail = (email: string) => {
    const UseEmail = useEmail(email); // checking validate email
    return UseEmail.isValid();
  };

  //check phone number
  // const CheckingPhonNumber = (phoneNumber: string) => {
  //   //const usePhoneNumber; // checking validate phone number
  //   console.log(phoneNumber);
  //   return true;
  // };

  //Checking payload for new register
  const CheckingNewRegisterPayload = () => {
    if (!PasswordFieldState?.fieldPassWord) {
      return (
        !NewDemoDatas?.email ||
        !NewDemoDatas?.shopLink ||
        !NewDemoDatas?.firstName ||
        !NewDemoDatas?.lastName
      );
    } else {
      return !NewDemoDatas?.email || !AcceptUserTerms;
    }
  };

  //2. Create New demo User
  const registerNewDemo = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_DEMO_REGISTER}`,
    methode: MethodesQuerriesType.POST,
    dataToSending: NewDemoDatas,
    handleSuccess: newRegisterSuccessHandle,
    handleError: onErrorHandle,
    withoutToken: true,
  });

  //3. Validate demo Register
  const validateDemoRegister = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_SAVE_DEMO_REGISTER}`,
    methode: MethodesQuerriesType.POST,
    dataToSending: { email: NewDemoDatas?.email, otp: demoRegisterOtp },
    handleSuccess: validateSuccessHandle,
    handleError: onErrorHandle,
    withoutToken: true,
  });

  // Handle submit button
  const HanldeClickToRegisterBtn = () => {
    console.log(NewDemoDatas);
    //Checking informations datas
    // 1. Email user
    if (!CheckingEmail(NewDemoDatas?.email)) {
      console.log('Invalid Email');
      setInputErrors((lastValue) => ({
        // display Error of invalid email user
        ...lastValue,
        RegisterInvalidEmail: true,
      }));
      return;
    }

    // if not errors

    switch (registerDemoStepUI) {
      case 0:
        registerNewDemo.mutate(); // send user and shop link datas to Api, and receive otp code
        break;

      case 1:
        validateDemoRegister.mutate(); // checking Otpcode and call a function, who save user and shop demo datas in DB
        break;

      // case 2:
      //   configDemoAssistant?.mutate(); // config new Assistant datas and Create Sessions of Authentification
      //   break;
    }
  };

  //Close page function
  const ClosePage = () => {
    // execute when to exit page
    console.log('Exit Register demo Page');

    // reset States (login datas states for Input)
    // Hidden password Field
    setPasswordFieldState((lastState) => ({
      ...lastState,
      fieldPassWord: false,
    }));

    setNewDemoDatas({
      email: '',
      shopLink: '',
      firstName: '',
      lastName: '',
    }); // reset datas of Register demo

    setInputErrors((lastValue) => ({
      // reset State of Error
      ...lastValue,
      RegisterInvalidEmail: false,
    }));

    // Reset Step to UI
    setRegisterDemoStepUI(0);
  };

  useEffect(() => {
    // Execute function when to close login page
    return ClosePage;
  }, []);

  return (
    <main className='w-full min-h-[100svh] bg-brand-accent-50 dark:bg-brand-neutral-900'>
      <div className='w-full h-[100svh] dark:bg-Brand-blue-800  flex flex-row items-center justify-center '>
        <div className='flex w-full h-full items-center justify-center overflow-x-hidden overflow-y-scroll relative'>
          <div className=' hidden w-full h-full min-h-[100svh] mlg:flex flex-col items-center justify-center gap-2 p-2'>
            <section className='flex relative rounded-[12px] bg-gradient-to-br from-brand-success-500 to-brand-accent-500 dark:from-brand-success-600 dark:to-brand-accent-800 border h-full flex-col gap-8 items-center justify-center w-full'>
              <div className='flex w-full h-full flex-col md:gap-5 items-center justify-center gap-20'>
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
                    {`✨ Découvrez la version démo et testez le potentiel de votre futur Agent IA.`}
                  </motion.span>
                </div>
              </div>
              <div className='absolute hidden smd:flex top-32 right-0 sm:top-12 sm:right-[20px] w-[50px] h-[50px] border-2 border-brand-primary-100/50 dark:border-brand-success-100/20  rounded-full z-50' />
              <div className='absolute hidden smd:flex bottom-32 right-10 sm:top-12 sm:right-[20px] w-[150px] h-[150px] border-2 border-brand-primary-100/50 dark:border-brand-success-100/20  rounded-full z-50' />
            </section>
          </div>
          <div className='w-full h-fit flex py-6 mlg:pt-0  flex-col items-center justify-center gap-2'>
            <section className='flex px-4 h-fit flex-col gap-8 items-center justify-center w-full smd:max-w-[450px]'>
              <div className='flex w-full min-h-fit flex-col gap-3  md:gap-5 items-start'>
                {/* <Link
                  href={'/'}
                  className='flex w-[220px] h-[45px] md:h-[55px]'
                >
                  <Image
                    src={'/logo_light.png'}
                    alt='Declicagency logo'
                    width={1000}
                    height={1000}
                    className='rounded w-full h-full object-contain'
                    priority
                  />
                </Link> */}
                <motion.span
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{
                    duration: 1,
                    delay: 0.1,
                    ease: 'easeInOut',
                    type: 'spring',
                  }}
                  className='font-PopBold w-full max-w-[80%] text-start text-[22px] md:text-[28px] text-brand-accent-800 dark:text-brand-accent-300'
                >
                  {`Créez votre espace de demo`}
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
                  className='font-PopLight w-full max-w-[96%] text-start text-[13px] md:text-[15px] text-brand-neutral-600 dark:text-brand-neutral-100'
                >
                  {`Configurez votre espace de démonstration, testez votre assistant et laissez Declicagency simplifier votre quotidien.`}
                </motion.span>
              </div>

              <div className='flex  flex-col gap-3 md:gap-4 w-full pb-4 mlg:pb-0 '>
                <StepForCreateDemo
                  disabledResendOtp={registerNewDemo?.isPending}
                  onResend={() => registerNewDemo.mutate()}
                />
                <CustomButton
                  loading={
                    registerNewDemo?.isPending ||
                    validateDemoRegister?.isPending ||
                    LoadingSession
                  }
                  label={registerDemoStepUI <= 1 ? 'Suivant' : 'Confirmer'}
                  bgColor='bg-gradient-to-r from-brand-accent-300 dark:from-brand-accent-600 to-brand-primary-400 dark:to-brand-primary-600'
                  textColor='text-brand-neutral-50'
                  HandleClick={HanldeClickToRegisterBtn}
                  disabled={CheckingNewRegisterPayload()}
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
                  Avez-vous déjà un compte demo ?{' '}
                  <Link
                    href={'/Auth/SignIn'}
                    className=' underline font-sansBold text-brand-accent-700 dark:text-brand-accent-300 text-[13px]'
                  >
                    Connectez-vous
                  </Link>
                </motion.div>
              </div>
            </section>
          </div>
        </div>
        <div className=' absolute top-11 -left-11 w-[300px] h-[300px] bg-gradient-to-br from-brand-success-500 to-brand-accent-500 blur-3xl opacity-20 rounded-full pointer-events-none animate-none' />
      </div>
    </main>
  );
};
export default CreateNewDemo;
