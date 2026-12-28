import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, CalendarCheck, ChevronDown, FileText, Heart, Wallet, TrendingUp, Clock3, Bell } from 'lucide-react';
import PortalShell from '../components/PortalShell';

const navItems = [
  { label: 'Ringkasan', href: '/demo/wali', icon: <Heart size={18}/> },
  { label: 'Profil Anak', href: '/demo/wali?menu=profil', icon: <BookOpen size={18}/> },
  { label: 'Perkembangan', href: '/demo/wali?menu=perkembangan', icon: <TrendingUp size={18}/> },
  { label: 'Log Book Kelas', href: '/demo/wali?menu=logbook', icon: <CalendarCheck size={18}/> },
  { label: 'E-Raport', href: '/demo/wali?menu=raport', icon: <FileText size={18}/> },
  { label: 'Pembayaran SPP', href: '/demo/wali?menu=spp', icon: <Wallet size={18}/> },
];

export default function GuardianDashboardPage() {
  const [child, setChild] = useState('Ahmad');
  const [searchParams] = useSearchParams();
  const menuKey = searchParams.get('menu') || 'ringkasan';
  const menuLabels: Record<string, string> = { ringkasan: 'Ringkasan Perkembangan', profil: 'Profil Anak', perkembangan: 'Perkembangan', logbook: 'Log Book Kelas', raport: 'E-Raport', spp: 'Pembayaran SPP' };
  const activeMenu = menuLabels[menuKey] || 'Ringkasan Perkembangan';
  return <PortalShell title={activeMenu} roleLabel="Portal Wali Santri" items={navItems} variant="guardian">
    {menuKey !== 'ringkasan' && <section className="panel module-placeholder"><div className="module-placeholder__icon"><BookOpen size={28}/></div><span className="eyebrow">Kerangka modul wali santri</span><h2>{activeMenu}</h2><p>Halaman ini akan menampilkan informasi yang terkait dengan anak yang dipilih setelah autentikasi, relasi wali-santri, database, dan kebijakan akses diaktifkan.</p><div className="demo-banner">MODE DEMO · Tidak ada data anak asli yang ditampilkan.</div></section>}
    {menuKey === 'ringkasan' && <>
    <div className="demo-banner"><span>MODE DEMO</span> Contoh informasi anak. Akun wali dan hubungan data belum diaktifkan.</div>
    <div className="guardian-greeting"><div><span className="eyebrow">Portal keluarga AN-NOOR</span><h2>Assalamu'alaikum, Bapak/Ibu</h2><p>Pantau perjalanan belajar ananda melalui satu portal.</p></div><div className="guardian-child-select"><label htmlFor="child">Pilih anak</label><select id="child" value={child} onChange={(e) => setChild(e.target.value)}><option>Ahmad</option><option>Aisyah</option></select><ChevronDown size={15}/></div></div>
    <section className="child-profile"><div className="child-avatar">{child === 'Ahmad' ? 'A' : 'AI'}</div><div className="child-profile__info"><strong>{child}</strong><span>Kelas Ibtida' · Tahun Ajaran 2026/2027</span><small>Status: Santri aktif (simulasi)</small></div><div className="child-profile__badge">Santri aktif</div></section>
    <div className="stats-grid guardian-stats"><article className="stat-card"><div className="stat-card__icon stat-icon--green"><BookOpen/></div><span>Rata-rata nilai</span><strong>85</strong><small>Contoh data akademik</small></article><article className="stat-card"><div className="stat-card__icon stat-icon--blue"><CalendarCheck/></div><span>Kehadiran</span><strong>95%</strong><small>Contoh semester berjalan</small></article><article className="stat-card"><div className="stat-card__icon stat-icon--gold"><Wallet/></div><span>Status SPP</span><strong className="stat-word">Lunas</strong><small>Contoh bulan berjalan</small></article></div>
    <div className="dashboard-grid"><section className="panel panel--wide"><div className="panel-heading"><div><span className="eyebrow">Catatan pengajar</span><h3>Perkembangan terbaru</h3></div><button className="text-button">Lihat riwayat</button></div><div className="progress-note"><div className="progress-note__icon"><TrendingUp/></div><div><strong>Kelancaran membaca Al-Qur'an</strong><p>Ananda menunjukkan perkembangan dalam mengenali huruf dan melafalkan bacaan. Terus dampingi latihan di rumah.</p><small><Clock3 size={13}/> Contoh catatan · 20 Desember 2026</small></div></div><div className="activity-row"><div className="activity-row__icon"><Bell/></div><div className="activity-row__copy"><strong>Log book pembelajaran</strong><span>Kegiatan membaca dan memperbaiki makharijul huruf.</span></div><small>Hari ini</small></div></section><section className="panel"><div className="panel-heading"><div><span className="eyebrow">Dokumen</span><h3>E-Raport</h3></div></div><div className="report-preview"><div className="report-preview__icon"><FileText size={30}/></div><strong>Raport Semester Ganjil</strong><span>2026/2027 · Contoh</span><button className="button button--primary button--small" onClick={() => alert('Unduh raport akan aktif setelah modul raport dan penyimpanan terhubung.')}>Lihat raport</button></div></section></div>
    <p className="demo-note">Nama, nilai, persentase, status pembayaran, dan catatan pada halaman ini adalah data contoh. Data asli hanya akan tampil setelah login dan kebijakan akses diterapkan.</p>
    </>}
  </PortalShell>;
}
