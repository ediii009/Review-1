import React, { useState } from 'react';
import { useLoans } from '../context/LoanContext';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, PlusCircle, CheckCircle, XCircle } from 'lucide-react';
import type { Loan } from '../types';

const Dashboard: React.FC = () => {
  const { loans, user, logout, addLoan, updateLoanStatus } = useLoans();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [newLoan, setNewLoan] = useState<Omit<Loan, 'id' | 'startDate' | 'status'>>({
    borrowerName: '',
    amount: 0,
    interestRate: 0,
    durationMonths: 12,
  });

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleAddLoan = (e: React.FormEvent) => {
    e.preventDefault();
    if (newLoan.borrowerName && newLoan.amount > 0) {
      addLoan(newLoan);
      setShowModal(false);
      setNewLoan({ borrowerName: '', amount: 0, interestRate: 0, durationMonths: 12 });
    }
  };

  const stats = {
    totalLoans: loans.length,
    activeLoans: loans.filter(l => l.status === 'active').length,
    pendingLoans: loans.filter(l => l.status === 'pending').length,
    totalAmount: loans.reduce((acc, curr) => acc + curr.amount, 0),
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Loan Manager</h1>
        <div className="user-profile">
          <User className="icon" />
          <span>{user?.username}</span>
          <button onClick={handleLogout} className="btn-secondary">
            <LogOut className="icon-sm" /> Logout
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Loans</h3>
            <p>{stats.totalLoans}</p>
          </div>
          <div className="stat-card">
            <h3>Active Loans</h3>
            <p>{stats.activeLoans}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Loans</h3>
            <p>{stats.pendingLoans}</p>
          </div>
          <div className="stat-card">
            <h3>Total Amount</h3>
            <p>${stats.totalAmount.toLocaleString()}</p>
          </div>
        </div>

        <div className="loans-section">
          <div className="section-header">
            <h2>Recent Loans</h2>
            <button onClick={() => setShowModal(true)} className="btn-primary">
              <PlusCircle className="icon-sm" /> New Loan
            </button>
          </div>

          <div className="table-responsive">
            <table>
              <thead>
                <tr>
                  <th>Borrower</th>
                  <th>Amount</th>
                  <th>Interest</th>
                  <th>Duration</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loans.map((loan) => (
                  <tr key={loan.id}>
                    <td>{loan.borrowerName}</td>
                    <td>${loan.amount.toLocaleString()}</td>
                    <td>{loan.interestRate}%</td>
                    <td>{loan.durationMonths}mo</td>
                    <td>{loan.startDate}</td>
                    <td>
                      <span className={`status-badge status-${loan.status}`}>
                        {loan.status}
                      </span>
                    </td>
                    <td className="actions-cell">
                      {loan.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => updateLoanStatus(loan.id, 'active')}
                            className="btn-icon btn-approve"
                            title="Approve"
                          >
                            <CheckCircle size={18} />
                          </button>
                          <button 
                            onClick={() => updateLoanStatus(loan.id, 'defaulted')}
                            className="btn-icon btn-reject"
                            title="Reject"
                          >
                            <XCircle size={18} />
                          </button>
                        </>
                      )}
                       {loan.status === 'active' && (
                        <button 
                          onClick={() => updateLoanStatus(loan.id, 'paid')}
                          className="btn-icon btn-complete"
                          title="Mark as Paid"
                        >
                          <CheckCircle size={18} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Create New Loan</h3>
            <form onSubmit={handleAddLoan}>
              <div className="form-group">
                <label>Borrower Name</label>
                <input
                  type="text"
                  required
                  value={newLoan.borrowerName}
                  onChange={(e) => setNewLoan({ ...newLoan, borrowerName: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label>Amount ($)</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={newLoan.amount}
                  onChange={(e) => setNewLoan({ ...newLoan, amount: Number(e.target.value) })}
                />
              </div>
              <div className="form-group">
                <label>Interest Rate (%)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  value={newLoan.interestRate}
                  onChange={(e) => setNewLoan({ ...newLoan, interestRate: Number(e.target.value) })}
                />
              </div>
              <div className="form-group">
                <label>Duration (Months)</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={newLoan.durationMonths}
                  onChange={(e) => setNewLoan({ ...newLoan, durationMonths: Number(e.target.value) })}
                />
              </div>
              <div className="modal-actions">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary">Cancel</button>
                <button type="submit" className="btn-primary">Create Loan</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
