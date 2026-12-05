import { Phone } from 'lucide-react';
import { contacts, socialProfiles } from '@/lib/business';

export function FloatingContact() {
  const phone = contacts.phone?.replace(/[^+\d]/g, '');
  const whatsapp = socialProfiles.find(({ icon }) => icon === 'whatsapp');
  if (!phone && !whatsapp) return null;

  const button = 'pointer-events-auto inline-flex min-h-11 max-sm:min-h-14 max-sm:flex-1 items-center gap-2 justify-center sm:rounded-full px-4 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transform-none';

  return (
    <aside aria-label="Quick contact" className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-30 flex flex-col items-end gap-2 max-sm:inset-x-0 max-sm:bottom-0 max-sm:flex-row max-sm:items-stretch max-sm:gap-0 max-sm:bg-white max-sm:pb-[env(safe-area-inset-bottom)]">
      {whatsapp && (
        <a href={whatsapp.href} target="_blank" rel="noopener noreferrer" className={button + ' bg-green-700 hover:bg-green-800'}>
          <img src="/social/whatsapp.svg" width={20} height={20} alt="" className="brightness-0 invert" /> WhatsApp
        </a>
      )}
      {phone && (
        <a href={'tel:' + phone} className={button + ' bg-ink hover:bg-slate-700'}>
          <Phone size={18} aria-hidden="true" /> Call
        </a>
      )}
    </aside>
  );
}
