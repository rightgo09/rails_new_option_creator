import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Rails New Option Creator',
  description: 'Ruby on Rails 8.1 の rails new コマンドオプションをウィザード形式で選択し、コマンドを生成するツール',
  openGraph: {
    title: 'Rails New Option Creator',
    description: 'Ruby on Rails 8.1 の rails new コマンドオプションをウィザード形式で選択',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
