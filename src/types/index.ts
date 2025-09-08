export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  type: TransactionType;
  date: Date;
}

export interface FormData {
  amount: string;
  description: string;
  category: string;
  type: TransactionType;
}
