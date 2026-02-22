// File for manage Authentification State [Login]
import { NewAgentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';
import {
  SessionDatas,
  userSessionDatas,
} from '@/utils/customsTypes/Authentification/Auth.type';
import { atom } from 'jotai';

//Login Datas States
export const SignIndatas = atom({
  email: '',
  otpCode: '',
});

//Register new demo states
export const RegisterNewDemo = atom(
  {} as {
    email: string;
    firstName: string;
    lastName: string;
    shopLink: string;
  }
);

//Config new agent demo
export const NewAgentDemo = atom({} as NewAgentDatasTypes);

//Term State acceptations
export const AcceptTermRegister = atom(false);

// Otp for registration
export const otpNewDemoRegister = atom('');

export const passwordFieldHidden = atom({
  fieldPassWord: false, //display password Field
});

//Errors States
export const InputFieldsErrors = atom({
  LoginInvalidEmail: false,
  RegisterInvalidEmail: false,
  RegisterInvalidPhoneNumber: false,
  none: false,
});

export const AuthSessionDatas = atom({} as SessionDatas); // state Global for saved User Session (Token, userDatas, biilings Informations, etc.)
export const RefreshingAuthSession = atom(false); // Global states For Loading USer Datas

// SESSION DATAS
export const UpdateUserSession = atom({} as userSessionDatas); // state for update User Session
