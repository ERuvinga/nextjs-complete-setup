//Theme Button Component In Menu
import { useTheme } from 'next-themes';
import IconeComponent from '@/components/Icons';
import { CiLight } from 'react-icons/ci';

//Constants
import { SettingThemeDatas } from '@/utils/constants/Types';
import { useEffect, useState } from 'react';
import { Switch } from '@/components/ui/switch';
interface buttonDatas {
  isdark?: boolean;
  withIcone?: boolean;
}

const ThemeButton = (datas: buttonDatas) => {
  // state
  const { setTheme, resolvedTheme } = useTheme();
  const [ThemeValue, setThemeValue] = useState('');

  useEffect(() => {
    setThemeValue(resolvedTheme ? resolvedTheme : '');
  }, [resolvedTheme]);

  return (
    <div className='w-fit flex items-center gap-[4px]'>
      <>
        {datas.withIcone ? (
          <>
            <IconeComponent
              icone={<CiLight />}
              color='text-brand-accent-400 dark:text-brand-neutral-100'
              size='26'
            />
          </>
        ) : (
          <button
            onClick={() => {
              if (ThemeValue == SettingThemeDatas.DARK) {
                setTheme(SettingThemeDatas.LIGHT);
              } else {
                setTheme(SettingThemeDatas.DARK);
              }
            }}
            className={`${
              datas.isdark
                ? 'text-brand-neutral-100'
                : 'text-brand-neutral-700 dark:text-brand-neutral-100'
            } font-PopMedium text-[13px] rounded-[6px] ease-in-out duration-600  hover:opacity-70 transition-all`}
          >
            Sombre
          </button>
        )}
      </>
      <Switch
        checked={ThemeValue == SettingThemeDatas.DARK ? true : false}
        onCheckedChange={() => {
          if (ThemeValue == SettingThemeDatas.DARK) {
            setTheme(SettingThemeDatas.LIGHT);
          } else {
            setTheme(SettingThemeDatas.DARK);
          }
        }}
      />
    </div>
  );
};

export default ThemeButton;
