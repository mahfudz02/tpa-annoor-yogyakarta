import { BookOpen, CalendarDays, HeartHandshake, Landmark, ShieldCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

type Props = { kind: 'profil' | 'program' | 'kegiatan' };
const content = {
  profil: { eyebrow: 'Tentang AN-NOOR', title: 'Profil TPA AN-NOOR', description: 'Informasi resmi mengenai identitas, visi, misi, dan perjalanan TPA akan dikelola melalui portal pengelola.', icon: <Landmark size={34}/>, points: ['Identitas dan sejarah lembaga', 'Visi, misi, dan nilai pendidikan', 'Struktur pengelola dan pengajar'] },
  program: { eyebrow: 'Program pendidikan', title: 'Belajar secara bertahap dan terarah', description: 'Program pembelajaran dibangun berdasarkan tingkat Ibtida’, Wustho 1, Wustho 2, dan Ulya.', icon: <BookOpen size={34}/>, points: ['Kurikulum per tingkat dan semester', 'Materi dan kompetensi pembelajaran', 'Target serta evaluasi perkembangan'] },
  kegiatan: { eyebrow: 'Kabar AN-NOOR', title: 'Kegiatan dan informasi TPA', description: 'Berita, agenda, dokumentasi, serta pengumuman resmi akan tampil setelah diterbitkan oleh pengelola.', icon: <CalendarDays size={34}/>, points: ['Dokumentasi kegiatan belajar', 'Agenda pendidikan dan pertemuan', 'Pengumuman untuk wali santri'] },
};

export default function InfoPage({ kind }: Props) {
  const item = content[kind];
  return <div className="info-page"><div className="info-hero"><div className="container info-hero__inner"><div className="info-symbol">{item.icon}</div><span className="eyebrow eyebrow--light">{item.eyebrow}</span><h1>{item.title}</h1><p>{item.description}</p></div></div><section className="section section--light"><div className="container narrow-container"><SectionHeading title="Informasi yang akan tersedia" description="Konten berikut disiapkan sebagai bagian dari pengelolaan website publik AN-NOOR."/><div className="info-point-list">{item.points.map((point) => <div className="info-point" key={point}><ShieldCheck size={19}/><strong>{point}</strong></div>)}</div><div className="form-info"><HeartHandshake size={18}/><span>Konten resmi akan dilengkapi oleh Sekretaris/Admin dan dipublikasikan sesuai persetujuan yang berlaku.</span></div></div></section></div>;
}
