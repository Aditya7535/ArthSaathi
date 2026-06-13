import { GovernmentScheme } from '../types';

export const schemesService = {
  async getSchemes(): Promise<GovernmentScheme[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: '1',
            title: 'PM Kisan Samman Nidhi',
            description: 'Financial benefit of Rs. 6000 per year is provided to all landholding farmers.',
            eligibility: ['Must be a farmer', 'Must own cultivable land'],
            benefits: ['Rs. 6000 per year in 3 equal installments'],
            link: '#'
          },
          {
            id: '2',
            title: 'Pradhan Mantri Jan Dhan Yojana (PMJDY)',
            description: 'National Mission for Financial Inclusion to ensure access to financial services.',
            eligibility: ['Indian citizen', 'No existing bank account'],
            benefits: ['Zero balance account', 'RuPay debit card', 'Accident insurance cover'],
            link: '#'
          }
        ]);
      }, 800);
    });
  }
};
