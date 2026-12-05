import '@fontsource-variable/manrope';
import '@fontsource-variable/outfit';
import './globals.css';
import { StoreProvider } from '@/components/store-provider';
import { Header, Footer } from '@/components/chrome';
import { FloatingContact } from '@/components/floating-contact';

export const metadata = {
  title: { default: '2 Brother Kitchen Solution | Commercial Kitchen Equipment', template: '%s | 2 Brother Kitchen Solution' },
  description: 'Shop commercial kitchen equipment for restaurants, cafés and food-service businesses.'
};

export default function RootLayout({ children }) {
  return <html lang="en-IN"><body>
    <StoreProvider>
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <Header />
      <main id="content" className="min-h-[58vh]">{children}</main>
      <Footer />
      <FloatingContact />
    </StoreProvider>
  </body></html>;
}
