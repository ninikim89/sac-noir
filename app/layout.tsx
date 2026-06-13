import './globals.css';
import { Cormorant_Garamond, Inter } from 'next/font/google';

// Parisian Title Font Definition
const serifFont = Cormorant_Garamond({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
});

// Editorial Label/Body System
const sansFont = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
});

export const metadata = {
  title: 'Sac Noir | Premium Atelier Portfolio',
  description: 'Quiet luxury concept store frame.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serifFont.variable} ${sansFont.variable}`}>
      <body>{children}</body>
    </html>
  );
}