import { toast } from 'react-toastify';
//import 'react-toastify/dist/ReactToastify.css';
import dayjs from 'dayjs';
import Image from 'next/image';

export interface ChatMessage {
  content: string;
  userName: string;
  avatarUrl?: string;
  createdAt?: string;
  chatId?: string; // pour focus le chat si besoin
}

export const showNewMessageToast = (message: ChatMessage) => {
  toast.info(
    <div className='flex gap-3 items-start'>
      {/* Avatar */}
      {message.avatarUrl && (
        <Image
          src={message.avatarUrl}
          alt={message.userName}
          className='w-10 h-10 rounded-full object-cover'
        />
      )}

      {/* Body */}
      <div className='flex flex-col items-start justify-start gap-3'>
        {/* Header avec emoji */}
        <div className='font-PopBold text-brand-accent-800 dark:text-brand-accent-100 text-sm mb-1 flex items-center gap-1'>
          <span>✉️</span> {message.userName}
        </div>

        {/* Content multi-line */}
        <div className='text-sm text-brand-neutral-500 dark:text-brand-neutral-400 font-PopLight line-clamp-4'>
          {message.content}
        </div>

        {/* Timestamp */}
        <div className='text-[13px] font-PopRegular text-gray-400'>
          {dayjs(message.createdAt || new Date()).format('HH:mm')}
        </div>
      </div>
    </div>,
    {
      position: 'top-right',
      autoClose: 7500,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: false,
      onClick: () => {
        //console.log('User clicked toast! Focus chat:', message.chatId);
        // Ici tu peux ouvrir ton chat ou scroller jusqu'au message
      },
    }
  );
};
