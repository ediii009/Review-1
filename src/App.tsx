import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { LoanProvider } from './context/LoanContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import './App.css'; // Or remove if not used, but let's keep it clean

const App = () => {
  return (
    <LoanProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </LoanProvider>
  );
};

export default App;
