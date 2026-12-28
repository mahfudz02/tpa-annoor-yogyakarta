import { useState } from 'react';
import type { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, ChevronDown, LogOut, Menu, X, Search } from 'lucide-react';
import Brand from './Brand';

type Item = { label: string; href: string; icon: ReactNode };
type Props = { title: string; roleLabel: string; items: Item[]; children: ReactNode; variant?: 'admin' | 'guardian' };

export default function PortalShell({ title, roleLabel, items, children, variant = 'admin' }: Props) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  return (
    <div className={`portal-shell portal-shell--${variant}`}>
      {open && <button className="sidebar-scrim" aria-label="Tutup navigasi" onClick={() => setOpen(false)} />}
      <aside className={`portal-sidebar ${open ? 'portal-sidebar--open' : ''}`}>
        <div className="portal-sidebar__brand"><Brand /></div>
        <div className="sidebar-caption">MENU UTAMA</div>
        <nav className="sidebar-nav">
          {items.map((item) => (
            <Link key={item.href} to={item.href} className={(() => { const target = new URL(item.href, window.location.origin); return location.pathname === target.pathname && location.search === target.search ? 'active' : ''; })()} onClick={() => setOpen(false)}>
              {item.icon}<span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="sidebar-help">
          <div className="sidebar-help__symbol">?</div>
          <strong>Butuh bantuan?</strong>
          <p>Hubungi administrator Portal AN-NOOR.</p>
          <button className="button button--small button--white" onClick={() => alert('Kontak bantuan akan diatur oleh administrator.')}>Pusat bantuan</button>
        </div>
        <div className="sidebar-version">PORTAL AN-NOOR · DEMO 0.1.0</div>
      </aside>
      <section className="portal-main">
        <header className="portal-topbar">
          <button className="icon-button portal-menu-button" onClick={() => setOpen((v) => !v)} aria-label="Buka navigasi">{open ? <X /> : <Menu />}</button>
          <div className="portal-topbar__title"><span>{roleLabel}</span><h1>{title}</h1></div>
          <div className="portal-topbar__actions">
            <button className="icon-button" aria-label="Pencarian"><Search size={18}/></button>
            <button className="icon-button notification-button" aria-label="Notifikasi"><Bell size={18}/><i /></button>
            <button className="profile-chip" onClick={() => navigate('/layanan')}>
              <span className="avatar avatar--small">AN</span><span className="profile-chip__name">Demo User</span><ChevronDown size={15}/>
            </button>
            <button className="icon-button logout-button" aria-label="Keluar demo" onClick={() => navigate('/layanan')}><LogOut size={17}/></button>
          </div>
        </header>
        <div className="portal-content">{children}</div>
      </section>
    </div>
  );
}
