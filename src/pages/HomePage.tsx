import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarDays, GraduationCap, HeartHandshake, Landmark, ShieldCheck, Sparkles, Users } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const programs = [
  { name: "Ibtida'", desc: 'Tahap awal pembelajaran Al-Qur\'an dan dasar-dasar keislaman.', icon: <BookOpen /> },
  { name: 'Wustho 1', desc: 'Penguatan bacaan, hafalan, ibadah, dan pemahaman materi.', icon: <GraduationCap /> },
  { name: 'Wustho 2', desc: 'Pendalaman materi dan pembiasaan praktik keislaman.', icon: <BookOpen /> },
  { name: 'Ulya', desc: 'Pengembangan pemahaman keislaman pada tingkat lanjutan.', icon: <Landmark /> },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-pattern" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="hero-kicker"><Sparkles size={15}/> Portal Resmi TPA AN-NOOR</span>
            <h1>Menumbuhkan generasi Qur'ani yang <em>berilmu dan berakhlak.</em></h1>
            <p>Ruang belajar, bertumbuh, dan berkolaborasi antara santri, wali santri, serta para pengajar TPA AN-NOOR.</p>
            <div className="hero-actions">
              <Link className="button button--gold" to="/psb">Daftar Santri Baru <ArrowRight size={17}/></Link>
              <Link className="button button--outline-light" to="/layanan">Masuk Portal</Link>
            </div>
            <div className="hero-trust"><span><ShieldCheck size={16}/> Pendidikan terarah</span><span><HeartHandshake size={16}/> Kolaborasi wali dan pengajar</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-photo-placeholder">
              <div className="hero-emblem"><img src="/assets/logo-konsep.png" alt="Konsep logo TPA AN-NOOR" /></div>
              <span className="photo-caption">Belajar · Berakhlak · Berprestasi</span>
            </div>
            <div className="floating-note floating-note--one"><BookOpen size={17}/><span><strong>Belajar Al-Qur'an</strong><small>Ilmu dan adab berjalan bersama</small></span></div>
            <div className="floating-note floating-note--two"><Users size={17}/><span><strong>Kolaborasi</strong><small>Pengajar dan wali santri</small></span></div>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <SectionHeading eyebrow="Program pendidikan" title="Belajar sesuai tahap perkembangan" description="Program pendidikan disusun berdasarkan tingkatan dan kebutuhan belajar santri." centered />
          <div className="program-grid">
            {programs.map((program, index) => (
              <article className="program-card" key={program.name}>
                <div className={`program-icon program-icon--${index + 1}`}>{program.icon}</div>
                <span className="program-index">PROGRAM 0{index + 1}</span>
                <h3>{program.name}</h3><p>{program.desc}</p>
                <Link to="/program">Pelajari program <ArrowRight size={15}/></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-section">
        <div className="container about-grid">
          <div className="about-art"><div className="about-art__seal"><BookOpen size={54}/><span>AN-NOOR</span></div><div className="about-art__leaf about-art__leaf--one"/><div className="about-art__leaf about-art__leaf--two"/></div>
          <div className="about-copy"><span className="eyebrow">Tentang kami</span><h2>Ruang tumbuh untuk ilmu, adab, dan amal.</h2><p>TPA AN-NOOR berkomitmen mendampingi proses belajar Al-Qur'an dan pendidikan keislaman melalui pembelajaran yang terarah, pembiasaan akhlak, serta komunikasi yang baik dengan wali santri.</p><div className="about-points"><span><ShieldCheck/> Pembelajaran terpantau</span><span><HeartHandshake/> Peran aktif wali santri</span><span><BookOpen/> Target belajar bertahap</span></div><Link className="text-link" to="/profil">Kenali TPA AN-NOOR <ArrowRight size={16}/></Link></div>
        </div>
      </section>

      <section className="section section--cream">
        <div className="container">
          <SectionHeading eyebrow="Kabar AN-NOOR" title="Kegiatan dan informasi terbaru" description="Informasi resmi, agenda pendidikan, dan dokumentasi kegiatan akan ditampilkan di sini." />
          <div className="news-grid">
            <article className="news-card news-card--feature"><div className="news-placeholder news-placeholder--large"><CalendarDays size={40}/><span>Dokumentasi kegiatan</span></div><div className="news-card__body"><span className="news-tag">Kegiatan</span><h3>Dokumentasi kegiatan belajar santri</h3><p>Ruang ini akan menampilkan cerita dan dokumentasi kegiatan TPA setelah dipublikasikan oleh pengelola.</p></div></article>
            <article className="news-card"><div className="news-placeholder"><BookOpen size={32}/></div><div className="news-card__body"><span className="news-tag">Informasi</span><h3>Informasi akademik dan pembelajaran</h3><p>Pengumuman jadwal, agenda, serta informasi pembelajaran.</p></div></article>
            <article className="news-card"><div className="news-placeholder"><Users size={32}/></div><div className="news-card__body"><span className="news-tag">Agenda</span><h3>Agenda kegiatan TPA</h3><p>Jadwal kegiatan, ujian, pertemuan wali santri, dan agenda lainnya.</p></div></article>
          </div>
          <p className="demo-note">Konten berita dan foto di atas merupakan placeholder. Konten publik hanya akan tampil setelah dikelola dan disetujui pengelola TPA.</p>
        </div>
      </section>

      <section className="join-section">
        <div className="container join-section__inner"><div><span className="eyebrow eyebrow--light">Penerimaan santri baru</span><h2>Mari tumbuh bersama TPA AN-NOOR.</h2><p>Informasi pendaftaran dan proses PSB tersedia melalui portal resmi.</p></div><Link className="button button--gold" to="/psb">Lihat Pendaftaran <ArrowRight size={17}/></Link></div>
      </section>
    </>
  );
}
