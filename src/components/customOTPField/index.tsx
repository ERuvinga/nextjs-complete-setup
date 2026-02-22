import { useState } from 'react';
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '@/components/ui/input-otp';

//Atoms and States
import { passwordFieldHidden } from '@/states/Authentification';
import { useAtomValue } from 'jotai';

// components
import IconeComponent from '@/components/Icons';

//icons
import { FiEye, FiEyeOff } from 'react-icons/fi';

//Types
import {
  InputFieldDatas,
  InputFieldKeys,
} from '@/utils/customsTypes/Authentification/Auth.type';

interface InputDatas {
  item: InputFieldDatas;
  onchange: (value: string) => void;
}

const CustomOTPField = (datas: InputDatas) => {
  //States
  const PasswordFieldState = useAtomValue(passwordFieldHidden);
  const [showPwd, setshowPwd] = useState(false);

  return (
    <>
      {(datas?.item?.id != InputFieldKeys.PASSWORD ||
        (datas?.item?.id == InputFieldKeys.PASSWORD &&
          PasswordFieldState?.fieldPassWord)) && (
        <div className='w-full flex flex-col space-y-2 AuthFieldAnimation '>
          <div className='w-full flex flex-col gap-1'>
            <span className='text-brand-neutral-600 dark:text-brand-neutral-300 font-PopRegular text-xs'>
              {datas?.item?.label}
            </span>
            <div className='flex rounded-lg'>
              <div className='w-full flex gap-2 items-center'>
                <div className='bg-brand-accent-500/20 opacity-1 flex items-center justify-center w-[37px] h-[37px] rounded-[6px]'>
                  {datas.item.icon}
                </div>
                <InputOTP
                  className={`w-full`}
                  maxLength={6}
                  onChange={datas?.onchange}
                >
                  <InputOTPGroup className=''>
                    <InputOTPSlot index={0} isProtected={!showPwd} />
                    <InputOTPSlot index={1} isProtected={!showPwd} />
                    <InputOTPSlot index={2} isProtected={!showPwd} />
                  </InputOTPGroup>
                  <InputOTPSeparator className='' />
                  <InputOTPGroup className=''>
                    <InputOTPSlot index={3} isProtected={!showPwd} />
                    <InputOTPSlot index={4} isProtected={!showPwd} />
                    <InputOTPSlot index={5} isProtected={!showPwd} />
                  </InputOTPGroup>
                </InputOTP>
                {/* <input
                type={
                  datas.item.protected
                    ? showPwd
                      ? 'text'
                      : 'password'
                    : 'text'
                }
                onChange={(event) => datas.onchange(event.target.value)}
                className={`grow ${
                  platformInfos.match(/iPhone/)
                    ? 'font-[sans-light] '
                    : 'font-sansLight text-xs  '
                } text-brand-neutral-700 dark:text-brand-neutral-100 px-2 outline-none bg-transparent`}
                placeholder={datas?.item?.placehold}
              /> */}
              </div>

              {datas.item.protected && (
                <div
                  onClick={() => setshowPwd((lastValue) => !lastValue)}
                  className='opacity-1 hover:cursor-pointer flex items-center justify-center w-[35px] min-w-[35px] h-[35px] rounded-lg'
                >
                  {showPwd ? (
                    <IconeComponent
                      icone={<FiEye />}
                      color='text-brand-neutral-600 dark:text-brand-neutral-50'
                      size='15'
                    />
                  ) : (
                    <IconeComponent
                      icone={<FiEyeOff />}
                      color='text-brand-neutral-600 dark:text-brand-neutral-50'
                      size='15'
                    />
                  )}
                </div>
              )}
            </div>
          </div>
          <>
            {datas.item.ErrorState && (
              <span className='w-[100%] text-xs font-PopRegular text-brand-error-500 dark:text-brand-error-400 AuthFieldAnimation'>
                {datas.item.ErrorMessage}
              </span>
            )}
          </>
        </div>
      )}
    </>
  );
};

export default CustomOTPField;
