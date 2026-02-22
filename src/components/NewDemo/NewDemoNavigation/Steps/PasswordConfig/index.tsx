'use client';

import CustomOTPField from '@/components/customOTPField';
import { motion } from 'motion/react';

//Recoil and States
import { useAtom, useAtomValue, useSetAtom } from 'jotai';
import {
  AcceptTermRegister,
  InputFieldsErrors,
  otpNewDemoRegister,
} from '@/states/Authentification';

//Icones
import { CiLock } from 'react-icons/ci';
import IconeComponent from '@/components/Icons';

//Types
import {
  ErrorMessagesType,
  InputFieldDatas,
  InputFieldKeys,
} from '@/utils/customsTypes/Authentification/Auth.type';
import { Square, SquareCheck } from 'lucide-react';
import Link from 'next/link';
import { useEffect } from 'react';

// View for Register New USer
interface RegisterVerificationDatas {
  disabledResendOtp: boolean;
  onResend: () => void;
}

const OTPForm = (otpDatas: RegisterVerificationDatas) => {
  // States
  const InputErrors = useAtomValue(InputFieldsErrors);
  const setRegisterOtp = useSetAtom(otpNewDemoRegister);
  const [AcceptUserTerms, setAcceptUserTerms] = useAtom(AcceptTermRegister);

  // Constants
  const PasswordFieldLists = [
    {
      label: `Code de vérification`,
      placehold: 'Saisissez le code',
      icon: (
        <IconeComponent
          icone={<CiLock />}
          color='text-brand-neutral-700 dark:text-brand-neutral-200'
          size='15'
        />
      ),
      handleChange: (value: string) => {
        setRegisterOtp(value); // save Otp Code
      },
      protected: true,
      id: InputFieldKeys.PASSWORD,
      ErrorState: InputErrors.none,
      ErrorMessage: ErrorMessagesType.NONE,
    },
  ] as InputFieldDatas[];

  useEffect(() => {
    return () => {
      setAcceptUserTerms(false);
    };
  }, []);
  return (
    <>
      {PasswordFieldLists?.map((data, index) => (
        <div className='w-full flex ' key={`${data?.label}_${index}`}>
          <CustomOTPField item={data} onchange={data?.handleChange} />
        </div>
      ))}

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
          Un code de vérification de votre compte a été envoyé à l&apos;adresse
          mail saisie, pas encore reçu ?
        </motion.span>
        <motion.button
          initial={{ scale: 0.8, opacity: 0, x: 100 }}
          animate={{ scale: 1, x: 0, opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.3,
            ease: 'easeInOut',
            type: 'tween',
          }}
          disabled={otpDatas?.disabledResendOtp}
          onClick={otpDatas?.onResend}
          className={` ${
            otpDatas?.disabledResendOtp ? 'opacity-60' : 'opacity-100'
          } font-sansLight text-[14px] text-brand-accent-600 dark:text-brand-accent-400 underline`}
        >
          {`Renvoyer le code`}
        </motion.button>
      </div>

      <div className='w-full flex gap-1 items-start py-1'>
        <div
          onClick={() => setAcceptUserTerms((lastValue) => !lastValue)}
          className={`rounded-[8px] bg-main-400/5 h-[30px] w-[30px] flex items-start justify-center hover:cursor-pointer`}
        >
          {AcceptUserTerms ? (
            <SquareCheck className='w-6 h-6 text-brand-accent-400 dark:text-brand-accent-300' />
          ) : (
            <Square className='w-6 h-6 text-brand-neutral-400/50 dark:text-brand-neutral-200/60' />
          )}
        </div>
        <Link
          className='text-Brand-neutral-400  dark:text-Brand-neutral-200 flex flex-wrap font-sansRegular items-center gap-1 text-[12px]'
          href={'https://declicagency.fr'}
          target='_blank'
        >
          <span className='w-fit min-w-fit'>{`En cochant la case vous acceptez`}</span>
          <span className='text-brand-accent-400 w-fit min-w-fit underline'>
            {` les conditions d'utilisation`}
          </span>
          <span className='w-fit min-w-fit'>{`de dedeclic agency`}</span>
        </Link>
      </div>
    </>
  );
};

export default OTPForm;
