import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, ArrowUpRight, MapPin, Phone, Mail } from 'lucide-react';
import Brand from './Brand';

const links = [
  { label: 'Beranda', to: '/' },
  { label: 'Profil TPA', to: '/profil' },
  { label: 'Program', to: '/program' },
  { label: 'Kegiatan', to: '/kegiatan' },
  { label: 'Informasi PSB', to: '/psb' },
];

export default function PublicLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="public-shell">
      <div className="top-strip">
        <div className="container top-strip__inner">
          <span>Selamat datang di Portal Resmi TPA AN-NOOR</span>
          <span className="top-strip__motto">Belajar · Berakhlak · Berprestasi</span>
        </div>
      </div>
      <header className="public-header">
        <div className="container public-header__inner">
          <Brand />
          <button className="icon-button mobile-menu-button" aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} onClick={() => setMenuOpen((v) => !v)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav className={`public-nav ${menuOpen ? 'public-nav--open' : ''}`} aria-label="Navigasi utama">
            {links.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} onClick={() => setMenuOpen(false)}>
                {item.label}
              </NavLink>
            ))}
            <Link className="button button--small button--primary nav-service" to="/layanan" onClick={() => setMenuOpen(false)}>
              Layanan Portal <ArrowUpRight size={15} />
            </Link>
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="public-footer">
        <div className="container footer-grid">
          <div>
            <Brand inverse />
            <p className="footer-description">Ruang belajar Al-Qur'an dan pendidikan keislaman untuk tumbuh bersama dalam ilmu, adab, dan amal.</p>
          </div>
          <div>
            <h3>Jelajahi</h3>
            <Link to="/profil">Profil TPA</Link>
            <Link to="/program">Program pendidikan</Link>
            <Link to="/kegiatan">Kegiatan dan berita</Link>
            <Link to="/psb">Penerimaan santri baru</Link>
          </div>
          <div>
            <h3>Hubungi Kami</h3>
            <span><MapPin size={15} /> Alamat TPA akan dilengkapi</span>
            <span><Phone size={15} /> Nomor WhatsApp resmi akan dilengkapi</span>
            <span><Mail size={15} /> Email resmi akan dilengkapi</span>
          </div>
        </div>
        <div className="container footer-bottom">© {new Date().getFullYear()} TPA AN-NOOR. Seluruh hak cipta dilindungi.</div>
      </footer>
    </div>
  );
}
