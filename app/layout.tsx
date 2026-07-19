import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Atomenos — Building what lasts',
  description: 'Atomenos is a long-term company that researches industries, builds products, and launches enduring ventures.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
