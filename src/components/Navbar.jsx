import { NavLink } from 'react-router-dom';
export default function Navbar() { return <nav className="nav"><span className="brand">Impact Demo</span>{[['/dashboard', 'Dashboard'], ['/users', 'Users'], ['/reports', 'Reports'], ['/settings', 'Settings']].map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}</nav> }
