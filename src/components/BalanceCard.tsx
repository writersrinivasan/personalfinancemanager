import React from 'react';

interface BalanceCardProps {
  income: number;
  expenses: number;
  balance: number;
}

const BalanceCard: React.FC<BalanceCardProps> = ({ income, expenses, balance }) => {
  return (
    <div className="card mb-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Balance Summary</h2>
      <div className="grid grid-cols-3 gap-4">
        <div className="flex flex-col items-center p-3 bg-income-light rounded-lg">
          <span className="text-sm text-gray-600 mb-1">Income</span>
          <span className="text-lg font-semibold text-income-dark">${income.toFixed(2)}</span>
        </div>
        <div className="flex flex-col items-center p-3 bg-expense-light rounded-lg">
          <span className="text-sm text-gray-600 mb-1">Expenses</span>
          <span className="text-lg font-semibold text-expense-dark">${expenses.toFixed(2)}</span>
        </div>
        <div className="flex flex-col items-center p-3 bg-gray-100 rounded-lg">
          <span className="text-sm text-gray-600 mb-1">Balance</span>
          <span className={`text-lg font-semibold ${balance >= 0 ? 'text-income-dark' : 'text-expense-dark'}`}>
            ${balance.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;
