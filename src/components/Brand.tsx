import { Link } from 'react-router-dom';

type BrandProps = { compact?: boolean; inverse?: boolean };

export default function Brand({ compact = false, inverse = false }: BrandProps) {
  return (
    <Link className={`brand ${inverse ? 'brand--inverse' : ''}`} to="/" aria-label="TPA AN-NOOR beranda">
      <img src="/assets/logo-konsep.png" alt="" className="brand__mark" />
      {!compact && (
        <span className="brand__text">
          <strong>TPA AN-NOOR</strong>
          <small>Belajar · Berakhlak · Berprestasi</small>
        </span>
      )}
    </Link>
  );
}
