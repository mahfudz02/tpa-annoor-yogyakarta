
import { useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

export default function SupabaseTestPage() {
  const [status, setStatus] = useState('Memeriksa koneksi...');

  useEffect(() => {
    async function checkConnection() {
      if (!isSupabaseConfigured || !supabase) {
        setStatus('Konfigurasi Supabase belum lengkap.');
        return;
      }

      const { error } = await supabase
        .from('connection_test')
        .select('*')
        .limit(1);

      if (error) {
        if (error.code === '42P01' || error.code === 'PGRST205') {
          setStatus('Supabase terhubung! Tabel pengujian belum dibuat.');
        } else {
          setStatus(`Supabase merespons, tetapi ada kendala: ${error.message}`);
        }
        return;
      }

      setStatus('Berhasil terhubung ke Supabase!');
    }

    checkConnection();
  }, []);

  return (
    <main style={{ padding: 32, fontFamily: 'Arial, sans-serif' }}>
      <h1>Pengujian Supabase - TPA AN-NOOR</h1>
      <p>{status}</p>
    </main>
  );
}
