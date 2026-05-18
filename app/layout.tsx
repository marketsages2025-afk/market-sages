import type {Metadata} from 'next';
import { Inter, Space_Grotesk, Oswald, Manrope } from 'next/font/google';
import SmoothScroll from '@/components/SmoothScroll';
import SpotlightBackground from '@/components/ui/spotlight-background';
import FloatingSocials from '@/components/FloatingSocials';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
});

export const metadata: Metadata = {
  title: 'Market Sages | Digital Marketing Agency',
  description: 'Your Trustworthy Social Media Handler. We craft strategic, results-driven marketing that drives real growth.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${oswald.variable} ${manrope.variable}`}>
      <body className="bg-white text-gray-900 font-sans antialiased selection:bg-[#ff7a45] selection:text-white" suppressHydrationWarning>
        <SpotlightBackground />
        <FloatingSocials />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
