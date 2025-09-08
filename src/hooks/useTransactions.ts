import { useState, useEffect } from 'react';
import { Transaction } from '../types';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('transactions');
    if (saved) {
      try {
        // Parse the JSON string and convert the date strings back to Date objects
        return JSON.parse(saved).map((tx: any) => ({
          ...tx,
          date: new Date(tx.date)
        }));
      } catch (err) {
        console.error('Failed to parse transactions from localStorage:', err);
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    // Save to localStorage whenever transactions change
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [transaction, ...prev]);
  };

  const getTotals = () => {
    return transactions.reduce(
      (acc, transaction) => {
        if (transaction.type === 'income') {
          acc.income += transaction.amount;
        } else {
          acc.expenses += transaction.amount;
        }
        acc.balance = acc.income - acc.expenses;
        return acc;
      },
      { income: 0, expenses: 0, balance: 0 }
    );
  };

  return {
    transactions,
    addTransaction,
    getTotals,
  };
};
