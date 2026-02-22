'use client';

//import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

//Components
import CustomButton from '@/components/SignIn/CustomButton';
import { toast } from 'react-toastify';

//Custom Hooks
import useCustomQuery from '@/hooks/useFetch';
import { motion } from 'motion/react';

//Recoil and States
import { useAtom, useAtomValue } from 'jotai';
import { AuthSessionDatas, NewAgentDemo } from '@/states/Authentification';

//Types
import { MethodesQuerriesType } from '@/utils/constants/Types';
import { AxiosResponse } from 'axios';
import DemoAgentDatasView from '@/components/NewDemo/NewDemoNavigation/Steps/Agent';
import { NewAgentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';

const CreateNewDemo = () => {
  //Hooks
  const query = useCustomQuery(`${process.env.NEXT_PUBLIC_API_LINK}`);
  const router = useRouter();

  // States
  const [NewDemoAgentConfigDatas, setNewDemoAgentConfigDatas] =
    useAtom(NewAgentDemo);
  const Authsession = useAtomValue(AuthSessionDatas);

  //Querry Handles
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onErrorHandle = (errorDatas: any) => {
    console.log(errorDatas.response);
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

  // create Agent Datas
  const CreateAgentSuccessHandle = (succesDatas: AxiosResponse) => {
    // setup session of user
    console.log(succesDatas.data);

    // Go to Home demo page
    router.replace('/Demo/Home');
  };

  //  Handles Functions
  //Checking payload for new register
  const CheckingAgentConfigDatas = () => {
    return (
      !NewDemoAgentConfigDatas?.name ||
      !NewDemoAgentConfigDatas?.personality?.tone ||
      !NewDemoAgentConfigDatas?.personality?.speakingStyle ||
      !NewDemoAgentConfigDatas?.maincolor
    );
  };

  //4. Validate demo Register
  const configDemoAssistant = query.customMutation({
    EndPoint: `${process.env.NEXT_PUBLIC_CREATE_DEMO_AGENT}`,
    methode: MethodesQuerriesType.POST,
    dataToSending: {
      ...NewDemoAgentConfigDatas,
      shopId: Authsession?.shop?._id,
    } as NewAgentDatasTypes,
    handleSuccess: CreateAgentSuccessHandle,
    handleError: onErrorHandle,
    withoutToken: false,
  });

  // Handle submit button
  const HanldeClickToRegisterBtn = () => {
    console.log(NewDemoAgentConfigDatas);
    configDemoAssistant?.mutate(); // config new Assistant datas and Create Sessions of Authentification
  };

  //Close page function
  const ClosePage = () => {
    // execute when to exit page
    console.log('Exit config agent Page');

    setNewDemoAgentConfigDatas({} as NewAgentDatasTypes); // reset datas of Agent config
  };

  useEffect(() => {
    // Execute function when to close login page

    console.log(Authsession);
    return ClosePage;
  }, []);

  return (
    <main className='w-full max-h-[100svh] bg-brand-accent-50 dark:bg-brand-neutral-900 overflow-y-auto'>
      <div className='w-full py-6 smd:py-12 flex flex-row items-center justify-center '>
        <div className='flex w-full items-center justify-center'>
          <section className='flex px-4 h-fit flex-col gap-4 items-center justify-center w-full smd:max-w-[700px]'>
            <div className='flex flex-col gap-3 md:gap-4 w-full'>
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
                {`Configurer l'assistant de votre nouvelle boutique`}
              </motion.span>
              <DemoAgentDatasView />
              <CustomButton
                loading={configDemoAssistant?.isPending}
                label={'Confirmer'}
                bgColor='bg-gradient-to-r from-brand-accent-300 dark:from-brand-accent-600 to-brand-primary-400 dark:to-brand-primary-600'
                textColor='text-brand-neutral-50'
                HandleClick={HanldeClickToRegisterBtn}
                disabled={CheckingAgentConfigDatas()}
              />
            </div>
          </section>
        </div>
        <div className=' absolute top-11 -left-11 w-[300px] h-[300px] bg-gradient-to-br from-brand-success-500 to-brand-accent-500 blur-3xl opacity-20 rounded-full pointer-events-none animate-none' />
      </div>
    </main>
  );
};
export default CreateNewDemo;
