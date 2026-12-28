import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Activity, ArrowUpRight, BookOpen, CalendarCheck, CalendarDays, ChevronRight, CircleDollarSign, FileText, GraduationCap, Users, Wallet } from 'lucide-react';
import PortalShell from '../components/PortalShell';
import type { ReactNode } from 'react';

const navItems = [
  { label: 'Dashboard', href: '/demo/pengelola', icon: <Activity size={18}/> },
  { label: 'Data Santri', href: '/demo/pengelola?menu=santri', icon: <Users size={18}/> },
  { label: 'Data Kelas', href: '/demo/pengelola?menu=kelas', icon: <GraduationCap size={18}/> },
  { label: 'Akademik', href: '/demo/pengelola?menu=akademik', icon: <BookOpen size={18}/> },
  { label: 'Absensi & Log Book', href: '/demo/pengelola?menu=logbook', icon: <CalendarCheck size={18}/> },
  { label: 'Keuangan & SPP', href: '/demo/pengelola?menu=keuangan', icon: <Wallet size={18}/> },
  { label: 'PSB', href: '/demo/pengelola?menu=psb', icon: <FileText size={18}/> },
  { label: 'Laporan', href: '/demo/pengelola?menu=laporan', icon: <CircleDollarSign size={18}/> },
];

function StatCard({ label, value, change, icon, tone }: { label: string; value: string; change: string; icon: ReactNode; tone: string }) {
  return <article className="stat-card"><div className={`stat-card__icon ${tone}`}>{icon}</div><span>{label}</span><strong>{value}</strong><small><ArrowUpRight size={13}/> {change}</small></article>;
}

export default function AdminDashboardPage() {
  const [searchParams] = useSearchParams();
  const menuKey = searchParams.get('menu') || 'dashboard';
  const menuLabels: Record<string, string> = { dashboard: 'Dashboard', santri: 'Data Santri', kelas: 'Data Kelas', akademik: 'Akademik', logbook: 'Absensi & Log Book', keuangan: 'Keuangan & SPP', psb: 'PSB', laporan: 'Laporan' };
  const activeMenu = menuLabels[menuKey] || 'Dashboard';
  return <PortalShell title={activeMenu} roleLabel="Portal Pengelola" items={navItems}>
    <div className="demo-banner"><span>MODE DEMO</span> Data pada dashboard ini merupakan contoh dan belum terhubung ke database.</div>
    {menuKey === 'dashboard' ? <><div className="dashboard-welcome"><div><span className="eyebrow">Ringkasan pengelolaan</span><h2>Assalamu'alaikum, Pengelola AN-NOOR</h2><p>Berikut ringkasan aktivitas pendidikan dan administrasi TPA.</p></div><button className="button button--primary"><CalendarDays size={16}/> Lihat agenda</button></div>
    <div className="stats-grid"><StatCard label="Santri aktif" value="86" change="Data simulasi" icon={<Users/>} tone="stat-icon--green"/><StatCard label="Pengajar" value="12" change="Data simulasi" icon={<GraduationCap/>} tone="stat-icon--gold"/><StatCard label="Kelas aktif" value="4" change="Ibtida' – Ulya" icon={<BookOpen/>} tone="stat-icon--blue"/><StatCard label="Pembayaran terverifikasi" value="72" change="Contoh bulan berjalan" icon={<Wallet/>} tone="stat-icon--purple"/></div>
    <div className="dashboard-grid"><section className="panel panel--wide"><div className="panel-heading"><div><span className="eyebrow">Aktivitas terbaru</span><h3>Ringkasan kegiatan</h3></div><button className="text-button">Lihat semua <ChevronRight size={15}/></button></div><div className="activity-list"><ActivityRow icon={<BookOpen/>} title="Log book pembelajaran" detail="Ibtida' · Materi membaca Al-Qur'an" time="Hari ini, 09.30"/><ActivityRow icon={<FileText/>} title="Pendaftaran santri baru" detail="1 formulir menunggu pemeriksaan" time="Hari ini, 08.45"/><ActivityRow icon={<Wallet/>} title="Pembayaran SPP" detail="2 transaksi menunggu verifikasi" time="Kemarin"/></div></section><section className="panel"><div className="panel-heading"><div><span className="eyebrow">Agenda</span><h3>Kegiatan mendatang</h3></div></div><div className="agenda-card"><span className="agenda-date">JAN<strong>04</strong></span><div><strong>Awal kegiatan semester</strong><small>Seluruh kelas · 07.30</small></div></div><div className="agenda-card"><span className="agenda-date">JAN<strong>10</strong></span><div><strong>Rapat koordinasi pengajar</strong><small>Ruang TPA · 13.00</small></div></div></section></div>
    <section className="panel quick-actions"><div className="panel-heading"><div><span className="eyebrow">Akses cepat</span><h3>Menu pengelolaan</h3></div></div><div className="quick-action-grid"><QuickAction icon={<Users/>} label="Tambah santri"/><QuickAction icon={<CalendarCheck/>} label="Input absensi"/><QuickAction icon={<BookOpen/>} label="Isi log book"/><QuickAction icon={<Wallet/>} label="Verifikasi SPP"/></div></section></> : <section className="panel module-placeholder"><div className="module-placeholder__icon"><BookOpen size={28}/></div><span className="eyebrow">Kerangka modul</span><h2>{activeMenu}</h2><p>Menu ini sudah disiapkan pada navigasi. Fitur, tabel, dan alur pengelolaannya akan dibangun setelah database dan hak akses final diimplementasikan.</p><div className="demo-banner">MODE DEMO · Belum ada operasi data nyata pada modul ini.</div></section>}
  </PortalShell>;
}

function ActivityRow({ icon, title, detail, time }: { icon: ReactNode; title: string; detail: string; time: string }) {
  return <div className="activity-row"><div className="activity-row__icon">{icon}</div><div className="activity-row__copy"><strong>{title}</strong><span>{detail}</span></div><small>{time}</small></div>;
}
function QuickAction({ icon, label }: { icon: ReactNode; label: string }) {
  const [done, setDone] = useState(false);
  return <button className={`quick-action ${done ? 'quick-action--selected' : ''}`} onClick={() => setDone((v) => !v)}><span>{icon}</span><strong>{label}</strong><small>{done ? 'Dipilih (demo)' : 'Buka menu'}</small></button>;
}
