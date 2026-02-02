import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './modules/user/pages/Login';
import Profile from './modules/user/pages/Profile';
import FinanceDashboard from './modules/finance/pages/Dashboard';
import Transactions from './modules/finance/pages/Transactions';
import Accounts from './modules/finance/pages/Accounts';

function App() {
  // Mock auth state
  const isAuthenticated = true;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/" />} />

        <Route element={isAuthenticated ? <Layout /> : <Navigate to="/login" />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<FinanceDashboard />} />

          <Route path="/finance" element={<FinanceDashboard />} />
          <Route path="/finance/transactions" element={<Transactions />} />
          <Route path="/finance/accounts" element={<Accounts />} />

          <Route path="/profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
