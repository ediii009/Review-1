import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { Loan, User } from '../types';

interface LoanContextType {
  loans: Loan[];
  user: User | null;
  login: (username: string) => void;
  logout: () => void;
  addLoan: (loan: Omit<Loan, 'id' | 'startDate' | 'status'>) => void;
  updateLoanStatus: (id: string, status: Loan['status']) => void;
}

const LoanContext = createContext<LoanContextType | undefined>(undefined);

const initialLoans: Loan[] = [
  {
    id: '1',
    borrowerName: 'John Doe',
    amount: 5000,
    interestRate: 5.5,
    durationMonths: 12,
    status: 'active',
    startDate: '2023-10-15',
  },
  {
    id: '2',
    borrowerName: 'Jane Smith',
    amount: 12000,
    interestRate: 4.2,
    durationMonths: 24,
    status: 'pending',
    startDate: '2023-11-01',
  },
  {
    id: '3',
    borrowerName: 'Alice Johnson',
    amount: 2500,
    interestRate: 6.0,
    durationMonths: 6,
    status: 'paid',
    startDate: '2023-08-20',
  },
];

export const LoanProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [loans, setLoans] = useState<Loan[]>(initialLoans);
  const [user, setUser] = useState<User | null>(null);

  const login = (username: string) => {
    setUser({ username, role: 'admin' });
  };

  const logout = () => {
    setUser(null);
  };

  const addLoan = (loan: Omit<Loan, 'id' | 'startDate' | 'status'>) => {
    const newLoan: Loan = {
      ...loan,
      id: Math.random().toString(36).substr(2, 9),
      startDate: new Date().toISOString().split('T')[0],
      status: 'pending',
    };
    setLoans((prev) => [newLoan, ...prev]);
  };

  const updateLoanStatus = (id: string, status: Loan['status']) => {
    setLoans((prev) =>
      prev.map((loan) => (loan.id === id ? { ...loan, status } : loan))
    );
  };

  return (
    <LoanContext.Provider value={{ loans, user, login, logout, addLoan, updateLoanStatus }}>
      {children}
    </LoanContext.Provider>
  );
};

export const useLoans = () => {
  const context = useContext(LoanContext);
  if (!context) {
    throw new Error('useLoans must be used within a LoanProvider');
  }
  return context;
};
