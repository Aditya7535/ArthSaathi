import { ChatMessage } from '../types';

export const chatService = {
  async sendMessage(message: string): Promise<ChatMessage> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: Date.now().toString(),
          role: 'ai',
          content: `Yeh ek mock response hai aapke sawal "${message}" ke liye. Main aapki aur kaise madad kar sakta hoon?`,
          timestamp: new Date().toISOString(),
        });
      }, 1000);
    });
  },
  
  async getHistory(): Promise<ChatMessage[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: '1',
            role: 'ai',
            content: 'Namaste! Main ArthSaathi AI hoon. Aaj aap apne paise ko lekar kya jaanna chahte hain?',
            timestamp: new Date().toISOString(),
          }
        ]);
      }, 500);
    });
  }
};
