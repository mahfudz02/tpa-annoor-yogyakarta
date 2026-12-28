import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeft, LockKeyhole, Mail, ShieldCheck } from 'lucide-react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Brand from '../components/Brand';
import { isSupabaseConfigured } from '../lib/supabase';

export default function LoginPage() {
  const { audience = 'pengelola' } = useParams();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const isGuardian = audience === 'wali';
  const title = isGuardian ? 'Portal Wali Santri' : 'Portal Pengelola';
  const submit = (event: FormEvent) => {
    event.preventDefault();
    // Intentionally no authentication until Supabase Auth and server-side policies are configured.
    alert(isSupabaseConfigured ? 'Supabase sudah dikonfigurasi, tetapi alur autentikasi belum diaktifkan.' : 'Login belum aktif. Ini masih starter frontend tanpa autentikasi.');
  };
  return <div className="login-page"><div className="login-ornament"/><div className="login-card"><Link to="/layanan" className="back-link"><ArrowLeft size={16}/> Kembali ke layanan</Link><Brand/><div className="login-heading"><span className="eyebrow">Akses terbatas</span><h1>{title}</h1><p>Masuk menggunakan akun yang telah diaktifkan oleh pengelola TPA AN-NOOR.</p></div><form onSubmit={submit} className="login-form"><label>Email atau nama pengguna<div className="input-with-icon"><Mail size={17}/><input type="text" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Masukkan akun"/></div></label><label>Kata sandi<div className="input-with-icon"><LockKeyhole size={17}/><input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Masukkan kata sandi"/></div></label><button className="button button--primary button--wide" type="submit">Masuk ke portal</button></form><div className="login-demo"><ShieldCheck size={16}/><span>Mode pengembangan: autentikasi dan database belum terhubung.</span></div><div className="login-divider"><span>Pratinjau tampilan</span></div><button className="button button--soft button--wide" onClick={() => navigate(isGuardian ? '/demo/wali' : '/demo/pengelola')}>Lihat dashboard contoh</button></div></div>;
}
