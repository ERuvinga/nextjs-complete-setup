//Theme Button Component In Menu
import { useTheme } from 'next-themes';

//Components
import IconeComponent from '@/components/Icons';

//Icones
import { PiMoon } from 'react-icons/pi';
import { MdLightMode } from 'react-icons/md';

//Constants
import { SettingThemeDatas } from '@/utils/constants/Types';

interface buttonDatasType {
  label: string;
  type: SettingThemeDatas;
  setupAnimation: number;
}
const TabletMenuThemeButton = (datas: buttonDatasType) => {
  // state
  const { setTheme, resolvedTheme } = useTheme();

  // handles
  const getIcone = (themeMode: SettingThemeDatas, IconeColor: string) => {
    switch (themeMode) {
      case SettingThemeDatas.LIGHT: {
        return (
          <IconeComponent
            icone={
              <MdLightMode
                className={`${
                  themeMode != resolvedTheme ? 'opacity-20' : 'opacity-100'
                } `}
              />
            }
            color={IconeColor}
            size='15'
          />
        );
      }
      case SettingThemeDatas.DARK: {
        return (
          <IconeComponent
            icone={
              <PiMoon
                className={`${
                  themeMode != resolvedTheme ? 'opacity-20' : 'opacity-100'
                } `}
              />
            }
            color={IconeColor}
            size='15'
          />
        );
      }
    }
  };
  return (
    <button
      onClick={() => setTheme(datas.type)}
      className={`${
        datas.type == resolvedTheme
          ? `bg-Brand-neutral-700 border-none text-Brand-neutral-50 border-Brand-neutral-500`
          : 'bg-transparent border border-transparent'
      } p-[6px] rounded-[20px] gap-2 border-none w-full flex items-center  ease-in-out duration-800  hover:opacity-80 transition-all duration-100`}
    >
      <>
        {getIcone(
          datas.type,
          datas.type == resolvedTheme
            ? 'text-Brand-neutral-100'
            : 'text-Brand-neutral-300'
        )}
      </>
    </button>
  );
};

export default TabletMenuThemeButton;
