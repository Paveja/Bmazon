import type { Metadata } from 'next';
import { DM_Serif_Display, Source_Sans_3 } from 'next/font/google';
import './globals.css';

const displayFont = DM_Serif_Display({
  weight: '400',
  variable: '--font-display',
  subsets: ['latin'],
});

const bodyFont = Source_Sans_3({
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Your product | [Main benefit]',
  description: 'Describe [product name] for [target audience] in one clear sentence.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
