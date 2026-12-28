import SupabaseTestPage from '../pages/SupabaseTestPage';
import { Route, Routes } from 'react-router-dom';
import PublicLayout from '../components/PublicLayout';
import HomePage from '../pages/HomePage';
import PSBPage from '../pages/PSBPage';
import ServicesPage from '../pages/ServicesPage';
import LoginPage from '../pages/LoginPage';
import AdminDashboardPage from '../pages/AdminDashboardPage';
import GuardianDashboardPage from '../pages/GuardianDashboardPage';
import InfoPage from '../pages/InfoPage';

function NotFound() {
  return <div className="not-found"><span className="eyebrow">404</span><h1>Halaman tidak ditemukan</h1><p>Alamat yang kamu buka belum tersedia.</p><a className="button button--primary" href="/">Kembali ke beranda</a></div>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/profil" element={<InfoPage kind="profil" />} />
        <Route path="/program" element={<InfoPage kind="program" />} />
        <Route path="/kegiatan" element={<InfoPage kind="kegiatan" />} />
        <Route path="/psb" element={<PSBPage />} />
        <Route path="/layanan" element={<ServicesPage />} />
      </Route>
      <Route path="/login/:audience" element={<LoginPage />} />
      <Route path="/demo/pengelola" element={<AdminDashboardPage />} />
      <Route path="/demo/wali" element={<GuardianDashboardPage />} />
      <Route path="/test-supabase" element={<SupabaseTestPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
