import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import Reports from './pages/Reports';
import Settings from './pages/Settings';
export default function App() { return <div className="app"><Navbar/><main><Routes><Route path="/" element={<Navigate to="/dashboard" replace/>}/><Route path="/dashboard" element={<Dashboard/>}/><Route path="/users" element={<UserManagement/>}/><Route path="/reports" element={<Reports/>}/><Route path="/settings" element={<Settings/>}/></Routes></main></div>; }
