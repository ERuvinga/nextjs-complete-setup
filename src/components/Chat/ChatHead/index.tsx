import Image from 'next/image';

//component
import IconeComponent from '@/components/Icons';

// Type datas
import { agentDatasTypes } from '@/utils/customsTypes/Agents/agent.type';
import { PiUserThin } from 'react-icons/pi';

const CustomAgentHeader = ({ agent }: { agent: agentDatasTypes }) => {
  return (
    <div
      className='border flex items-center gap-3 px-4 py-3 '
      style={{
        borderColor: `${agent?.maincolor}33`,
        backgroundColor: `${agent.maincolor}0f`,
      }}
    >
      <div className='relative'>
        <div className='w-12 h-12 bg-brand-neutral-200/20 dark:border-brand-neutral-300/20  dark:bg-brand-neutral-700/50 border border-brand-accent-300/40 rounded-[30px] flex items-center justify-center'>
          {agent.avatar?.secureCloudUrl ? (
            <div className='w-full h-full'>
              <Image
                className='w-full h-full rounded-[20px]'
                width={500}
                height={500}
                alt='Avatar Agent Image'
                src={agent?.avatar?.secureCloudUrl}
              />
            </div>
          ) : (
            <IconeComponent
              icone={<PiUserThin />}
              color=' text-brand-neutral-800 dark:text-brand-neutral-50'
              size='12'
            />
          )}
        </div>
        <span
          className={`absolute bg-green-500 bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white
         `}
        />
      </div>

      <div>
        <p className='font-PopBold text-brand-neutral-800 dark:text-brand-neutral-200 text-sm'>
          {agent.name}
        </p>
        <p className='text-xs text-brand-neutral-500'>{'En ligne'}</p>
      </div>
    </div>
  );
};

export default CustomAgentHeader;
