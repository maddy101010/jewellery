import type {Metadata} from 'next';
import { Cormorant_Garamond, Montserrat } from 'next/font/google';
import { CartProvider } from '@/lib/cart-context';
import { AuthProvider } from '@/lib/firebase-auth';
import LoadingScreen from '@/components/LoadingScreen';
import NewsletterPopup from '@/components/NewsletterPopup';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-cormorant',
  weight: ['300', '400', '500', '600', '700'],
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'AMOU | Power in Every Detail',
  description: 'Premium Chains & Bracelets for Modern Men. Luxury masculine accessories crafted for style and exclusivity.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body suppressHydrationWarning className="bg-black text-white selection:bg-gold selection:text-black">
        <LoadingScreen />
        <NewsletterPopup />
        <AuthProvider>
          <CartProvider>
            {children}
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
