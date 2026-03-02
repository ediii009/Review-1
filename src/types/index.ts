export interface Loan {
  id: string;
  borrowerName: string;
  amount: number;
  interestRate: number;
  durationMonths: number;
  status: 'active' | 'paid' | 'defaulted' | 'pending';
  startDate: string;
}

export interface User {
  username: string;
  role: 'admin' | 'user';
}
