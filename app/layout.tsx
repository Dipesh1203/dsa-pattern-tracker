import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'PatternLab — Interview Prep Tracker',
  description:
    'Track DSA patterns, Java Stream API exercises, Low-Level Design practice, and AI Engineering Mastery.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
