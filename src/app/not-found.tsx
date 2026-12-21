import Link from 'next/link';
import { PharmacyCross } from '@/components/illustrations/PharmacyCross';

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-center justify-center py-32 text-center">
      <div className="w-24 drop-shadow-[0_0_22px_rgba(60,240,138,0.5)]">
        <PharmacyCross arm={5} />
      </div>
      <h1 className="display mt-10 text-5xl text-ink">Page introuvable</h1>
      <p className="mt-4 max-w-md text-muted">
        Cette page est en rupture de stock. Le reste du site, lui, est bien disponible.
      </p>
      <Link href="/" className="mt-8 rounded-full bg-ink px-6 py-3.5 font-bold text-ivory hover:bg-forest">
        Retour à l’accueil
      </Link>
    </section>
  );
}
