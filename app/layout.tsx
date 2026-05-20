import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'YOPI Tracker | National Youth Policy Implementation Tracker',
  description: 'Real-time monitoring and impact tracking system for the National Youth Policy (NYP) - Federal Ministry of Youth Development, Nigeria.',
  keywords: ['YOPI', 'Youth Policy', 'Nigeria Youth', 'Y-DAAT', 'UREP', 'NYEDA', 'Youth Development'],
  authors: [{ name: 'Federal Ministry of Youth Development' }],
  openGraph: {
    title: 'YOPI Tracker - Transforming Youth Development in Nigeria',
    description: 'Digital governance innovation for real-time youth policy monitoring and impact tracking.',
    images: [{ url: '/og-image.jpg' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="font-sans antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}