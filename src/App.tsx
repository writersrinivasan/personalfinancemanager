import React from 'react';
import { useTransactions } from './hooks/useTransactions';
import BalanceCard from './components/BalanceCard';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Footer from './components/Footer';
import './styles.css';

const App: React.FC = () => {
  const { transactions, addTransaction, getTotals } = useTransactions();
  const totals = getTotals();
  
  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6">
      <div className="max-w-xl mx-auto">
        <header className="text-center mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Personal Finance Manager</h1>
          <p className="text-gray-600">Track your income and expenses with ease</p>
        </header>
        
        <main>
          <BalanceCard
            income={totals.income}
            expenses={totals.expenses}
            balance={totals.balance}
          />
          <TransactionForm onAddTransaction={addTransaction} />
          <TransactionList transactions={transactions} />
        </main>
        
        <Footer />
      </div>
    </div>
  );
};

export default App;
