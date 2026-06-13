import { ScamAnalysis } from '../types';

export const scamService = {
  async analyzeMessage(message: string): Promise<ScamAnalysis> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const isSuspicious = message.toLowerCase().includes('otp') || message.toLowerCase().includes('lottery') || message.toLowerCase().includes('urgent');
        resolve({
          id: Date.now().toString(),
          query: message,
          isScam: isSuspicious,
          confidence: isSuspicious ? 0.95 : 0.1,
          reason: isSuspicious ? "The message asks for sensitive information or promises unrealistic rewards." : "The message seems safe.",
          safetyTips: [
            "Never share your OTP with anyone.",
            "Always verify the sender's identity.",
            "Do not click on suspicious links."
          ]
        });
      }, 1500);
    });
  }
};
