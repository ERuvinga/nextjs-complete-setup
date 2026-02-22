'use client';
// theme card components
import { useTheme } from 'next-themes';
import { Sun, MoonStar } from 'lucide-react';

// dropDown Datas
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export const ThemeSwichComponent = () => {
  //states
  const { setTheme, theme } = useTheme();

  const themesDatas = [
    {
      label: 'Claire',
      value: 'light',
    },
    {
      label: 'Sombre',
      value: 'dark',
    },
  ];

  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger className='outline-none h-fit'>
          <div className='w-fit h-fut flex gap-2 items-center justify-center p-2 rounded-[8px] bg-Brand-neutral-200/20 dark:bg-Brand-blue-600/40'>
            {theme == 'light' ? (
              <Sun className='w-5 h-5 md:w-4 md:min-w-4 md:h-4 md:min-h-4 text-slate-500' />
            ) : (
              <MoonStar className='w-5 h-5 md:w-4 md:min-w-4 md:h-4 md:min-h-4 text-slate-200' />
            )}
          </div>
        </DropdownMenuTrigger>

        <DropdownMenuContent className='bg-Brand-neutral-50 dark:bg-Brand-blue-700 border-none h-fit z-[290]'>
          {themesDatas.map((item, index) => (
            <DropdownMenuItem key={`${item.value}_${index}`} asChild>
              <button
                onClick={() => {
                  setTheme(item.value);
                }}
                className={`flex w-full justify-between items-center hover:bg-Brand-blueM-100/20 dark:hover:bg-Brand-blue-500/30 hover:text-Brand-neutral-600 dark:hover:text-Brand-neutral-50   ${
                  item.value == theme
                    ? 'bg-Brand-neutral-100/30 dark:bg-Brand-blue-500/20 text-Brand-neutral-800 dark:text-Brand-neutral-200'
                    : 'text-Brand-neutral-800 dark:text-Brand-neutral-100'
                }`}
              >
                <span
                  className={`font-sansLight text-[12px]  w-fit max-w-full text-start line-clamp-1`}
                >
                  {item.label}
                </span>
                {item.value == theme && (
                  <div className='w-[10px] h-[10px] rounded-[4px] bg-Brand-blueM-400 shadow-sm' />
                )}
              </button>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
