import { PackageOpen } from 'lucide-react';

export const container = 'mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12';
export const primary = 'inline-flex items-center justify-center gap-2 rounded-sm bg-saffron px-5 py-3 font-extrabold text-black transition duration-200 hover:-translate-y-px hover:bg-[#ff502d] hover:shadow-md active:translate-y-0 disabled:transform-none disabled:opacity-50';
export const secondary = 'inline-flex items-center justify-center gap-2 rounded-sm border border-line bg-white px-4 py-3 font-bold text-ink transition hover:border-ember hover:bg-paper hover:text-ember disabled:opacity-50';
export const field = 'min-w-0 w-full rounded-sm border border-line bg-canvas px-3.5 py-3 text-sm transition-colors hover:border-[#d4a88b] focus:border-ember focus:bg-white';
export const panel = 'store-panel rounded-sm border border-line bg-white p-5 sm:p-7';

export function Banner({ title, children }) {
  return <div className="store-banner border-b border-line py-10 sm:py-14">
    <div className={container}>
      <h1 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
      {children && <p className="mt-3 max-w-xl text-stone-600">{children}</p>}
    </div>
  </div>;
}

export function State({ loading, error, retry, empty, children }) {
  if (loading) return <p className="rounded-sm border border-line bg-paper p-6 text-stone-700" role="status">Loading…</p>;
  if (error) return <div className="rounded-sm border border-orange-200 bg-paper p-5" role="alert">
    <p>{error.message}</p>{retry && <button className={secondary + ' mt-3'} onClick={retry}>Try again</button>}
  </div>;
  if (empty) return <div className="rounded-sm border border-line bg-white p-8 text-center text-stone-600">{empty}</div>;
  return children;
}

export function Photo({ src, alt, className = '' }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={className} />;
  return <div className={className + ' grid place-items-center bg-[#ffead9] text-[#8b644f]'} aria-hidden="true"><PackageOpen size={38} strokeWidth={1.1} /></div>;
}
