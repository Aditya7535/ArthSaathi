import { ChatMessage as ChatMessageType } from '@/types';

export default function ChatMessage({ message }: { message: ChatMessageType }) {
  const isAI = message.role === 'ai';
  return (
    <div className={`flex w-full ${isAI ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`max-w-[80%] rounded-2xl p-4 flex gap-3 ${isAI ? 'bg-surface border border-outline-variant rounded-tl-none' : 'bg-primary-container text-on-primary-container rounded-tr-none'}`}>
        {isAI && (
          <div className="w-8 h-8 rounded-full bg-primary-fixed flex-shrink-0 flex items-center justify-center text-on-primary-fixed-variant">
            <span className="material-symbols-outlined text-[18px]">smart_toy</span>
          </div>
        )}
        <div className="flex flex-col gap-1">
          <p className="font-body-md text-body-md">{message.content}</p>
          <span className={`font-label-md text-[10px] ${isAI ? 'text-on-surface-variant' : 'text-on-primary-container/70'} self-end`}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
}
