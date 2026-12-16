import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../../assets/images/logo.png';
import Button from '../ui/Button';
import { handleJoin } from '../../utils/membership';

const links = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/a-propos', label: 'À propos' },
  { to: '/membres', label: 'Membres' },
  { to: '/certificats', label: 'Certificate' },
  { to: '/galerie', label: 'Gallerie' },
  { to: '/admin', label: 'Admin' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]); // close the mobile menu after navigating

  return (
    <header className="site-header">
      <Link className="brand" to="/"><img src={logo} alt="Logo CCDI" />CCDI</Link>
      <button className="menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>
      {/* On desktop the panel is invisible (display: contents); on mobile it is the drop-down menu */}
      <div className={`panel ${open ? 'open' : ''}`}>
        <nav className="nav">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'active' : '')}>{l.label}</NavLink>
          ))}
        </nav>
        <Button onClick={handleJoin}>Devenir membre</Button>
      </div>
    </header>
  );
}
