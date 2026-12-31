import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PatternLab — Interview Prep Tracker',
  description: 'Track DSA patterns, Java Stream API exercises, and Low-Level Design practice.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
