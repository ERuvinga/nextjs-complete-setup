import {
  MessageSenderType,
  MessageType,
} from '@/utils/customsTypes/Messages/messages.type';
//Hooks
import { useTheme } from 'next-themes';

const MessageBubble = ({
  message,
  mainColor,
}: {
  message: MessageType;
  mainColor: string;
}) => {
  //Hooks
  const { resolvedTheme } = useTheme();
  const isAgent = message?.sender?.senderType === MessageSenderType?.AGENT;

  return (
    <div
      className={`flex px-3 py-2 ${isAgent ? 'justify-start' : 'justify-end'}`}
    >
      <div
        className={`font-PopLight text-brand-neutral-900 dark:text-brand-neutral-50 max-w-[70%] px-4 py-2 text-sm leading-5 rounded-[14px]
          ${isAgent ? 'rounded-tl-sm' : 'rounded-br-sm'}
        `}
        style={{
          backgroundColor: isAgent
            ? `${mainColor}66`
            : `${resolvedTheme == 'light' ? '#e5e7eb' : `${mainColor}10`}`,
        }}
      >
        {message.content}
      </div>
    </div>
  );
};

export default MessageBubble;
