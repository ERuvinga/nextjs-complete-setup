//types aand components
'use client';

// components
import IconeComponent from '@/components/Icons';
import {
  InputFieldDatas,
  InputFieldKeys,
} from '@/utils/customsTypes/Authentification/Auth.type';
import { useEffect, useState } from 'react';

//icons
import { FiEye, FiEyeOff } from 'react-icons/fi';

//states and Atoms
import { passwordFieldHidden } from '@/states/Authentification';
import { useAtom } from 'jotai';

interface InputDatas {
  item: InputFieldDatas;
  onchange: (value: string) => void;
}

// icone component provider
const InputField = (datas: InputDatas) => {
  //State
  const [showPwd, setshowPwd] = useState(false);
  const [platformInfos, setplatformInfos] = useState('');
  const PasswordFieldState = useAtom(passwordFieldHidden)[0];

  useEffect(() => {
    setplatformInfos(navigator.userAgent);
  }, []);

  return (
    <>
      {(datas?.item?.id != InputFieldKeys.PASSWORD ||
        (datas?.item?.id == InputFieldKeys.PASSWORD &&
          PasswordFieldState.fieldPassWord)) && (
        <div className='w-full flex flex-col space-y-2 AuthFieldAnimation '>
          <div className='w-full flex flex-col gap-1'>
            <span className='text-brand-neutral-600 dark:text-brand-neutral-300 font-PopRegular text-xs'>
              {datas?.item?.label}
            </span>
            <div className='border border-brand-accent-600/50 dark:border-brand-accent-300/60 flex rounded-lg p-[2px]'>
              <div className='bg-brand-accent-500/20 opacity-1 flex items-center justify-center w-[40px] h-[40px] rounded-[5px]'>
                {datas?.item?.icon}
              </div>
              <input
                type={
                  datas?.item?.protected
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
                defaultValue={datas?.item?.defaultValue}
              />
              {datas?.item?.protected && (
                <div
                  onClick={() => setshowPwd((lastValue) => !lastValue)}
                  className='opacity-1 hover:cursor-pointer flex items-center justify-center w-[35px] h-[35px] rounded-lg'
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
            {datas?.item?.ErrorState && (
              <span className='w-[100%] text-xs font-PopRegular text-brand-error-500 dark:text-brand-error-400 AuthFieldAnimation'>
                {datas?.item?.ErrorMessage}
              </span>
            )}
          </>
        </div>
      )}
    </>
  );
};

export default InputField;
