'use client';
import InputField from '@/components/SignIn/InputField';

//Recoil and States
import { useAtomValue, useSetAtom } from 'jotai';
import { InputFieldsErrors, RegisterNewDemo } from '@/states/Authentification';

//Icones
import { CiMail, CiUser } from 'react-icons/ci';
import { FaUserGroup } from 'react-icons/fa6';
import IconeComponent from '@/components/Icons';
import { GiShoppingBag } from 'react-icons/gi';

//Types
import {
  ErrorMessagesType,
  InputFieldDatas,
  InputFieldKeys,
} from '@/utils/customsTypes/Authentification/Auth.type';

const UserInformationsForm = () => {
  // States
  const InputErrors = useAtomValue(InputFieldsErrors);
  const setNewDemoDatas = useSetAtom(RegisterNewDemo);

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
        setNewDemoDatas((lastState) => ({ ...lastState, email: value }));

        //Hidden password field
        // if (PasswordFieldState.fieldPassWord) {
        //   // if email field value changed and password field is visible
        //   setPasswordFieldState((lastState) => ({
        //     ...lastState,
        //     fieldPassWord: false, // hidden password field
        //   }));
        //   // reset password Value
        //   setValidateRegisterOtp('');
        // }
      },
      protected: false,
      id: InputFieldKeys.EMAIL,
      ErrorState: InputErrors.RegisterInvalidEmail,
      ErrorMessage: ErrorMessagesType.INVALIDEMAIL,
    },
    {
      label: 'Nom',
      placehold: 'Nom',
      icon: (
        <IconeComponent
          icone={<CiUser />}
          color='text-brand-neutral-700 dark:text-brand-neutral-200'
          size='15'
        />
      ),
      handleChange: (value: string) => {
        setNewDemoDatas((lastState) => ({ ...lastState, firstName: value }));
        //Hidden password field
        // if (PasswordFieldState.fieldPassWord) {
        //   // if name field value changed and password field is visible
        //   setPasswordFieldState((lastState) => ({
        //     ...lastState,
        //     fieldPassWord: false, // hidden password field
        //   }));
        //   // reset password Value
        //   setValidateRegisterOtp('');
        // }
      },
      protected: false,
      id: InputFieldKeys.NAME,
      ErrorState: InputErrors.none,
      ErrorMessage: ErrorMessagesType.NONE,
    },
    {
      label: 'Prenom',
      placehold: `Prenom`,
      icon: (
        <IconeComponent
          icone={<FaUserGroup />}
          color='text-brand-neutral-500 dark:text-brand-neutral-400'
          size='15'
        />
      ),
      handleChange: (value: string) => {
        setNewDemoDatas((lastState) => ({ ...lastState, lastName: value }));
        //Hidden password field
        // if (PasswordFieldState.fieldPassWord) {
        //   // if lastName field value changed and password field is visible
        //   setPasswordFieldState((lastState) => ({
        //     ...lastState,
        //     fieldPassWord: false, // hidden password field
        //   }));
        //   // reset password Value
        //   setValidateRegisterOtp('');
        // }
      },
      protected: false,
      id: InputFieldKeys.NAME,
      ErrorState: InputErrors.none,
      ErrorMessage: ErrorMessagesType.NONE,
    },
    {
      label: 'Lien de votre boutique',
      placehold: 'Entrez le lien de la boutique',
      icon: (
        <IconeComponent
          icone={<GiShoppingBag />}
          color='text-brand-neutral-500 dark:text-brand-neutral-400'
          size='15'
        />
      ),
      handleChange: (value: string) => {
        setNewDemoDatas((lastState) => ({
          ...lastState,
          shopLink: value,
        }));
        //Hidden password field
        // if (PasswordFieldState.fieldPassWord) {
        //   // if phone number field value changed and password field is visible
        //   setPasswordFieldState((lastState) => ({
        //     ...lastState,
        //     fieldPassWord: false, // hidden password field
        //   }));
        //   // reset password Value
        //   setValidateRegisterOtp('');
        // }
      },
      protected: false,
      id: InputFieldKeys?.TEL,
      ErrorState: InputErrors.none,
      ErrorMessage: ErrorMessagesType.NONE,
    },
  ] as InputFieldDatas[];

  return (
    <>
      {FieldList?.map((data, index) => (
        <div
          className='w-full flex '
          key={`${data?.label}_${index}_${data?.id}`}
        >
          <InputField item={data} onchange={data?.handleChange} />
        </div>
      ))}
    </>
  );
};

export default UserInformationsForm;
