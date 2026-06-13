import { FinancialGoal } from '../types';

export const budgetService = {
  async getGoals(): Promise<FinancialGoal[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: '1',
            title: 'Tractor Purchase',
            targetAmount: 500000,
            currentAmount: 150000,
            icon: 'agriculture'
          },
          {
            id: '2',
            title: 'Child Education',
            targetAmount: 200000,
            currentAmount: 50000,
            icon: 'school'
          }
        ]);
      }, 600);
    });
  }
};
