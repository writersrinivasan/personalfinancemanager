import React from 'react';
import { Transaction } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions }) => {
  if (transactions.length === 0) {
    return (
      <div className="card text-center py-10">
        <p className="text-gray-500">No transactions yet. Add your first one!</p>
      </div>
    );
  }

  // Format date to a readable string
  const formatDate = (date: Date): string => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  };

  return (
    <div className="card">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Recent Transactions</h2>
      <div className="divide-y divide-gray-200">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="py-4 animate-slide-up flex items-center"
          >
            <div
              className={`w-2 h-10 rounded-full mr-4 ${
                transaction.type === 'income' ? 'bg-income' : 'bg-expense'
              }`}
            />
            <div className="flex-1">
              <div className="flex justify-between items-start mb-1">
                <h3 className="font-medium text-gray-900">{transaction.description}</h3>
                <span
                  className={`font-semibold ${
                    transaction.type === 'income' ? 'text-income-dark' : 'text-expense-dark'
                  }`}
                >
                  {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {transaction.category}
                </span>
                <span className="text-gray-500">{formatDate(transaction.date)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TransactionList;
