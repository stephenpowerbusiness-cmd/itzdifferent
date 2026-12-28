import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Itz Different | Brisbane Web & App Studio — $0 Upfront Staging MVPs',
  description:
    'We build fast Next.js websites, AI tools, and media platforms in days. Inspect your live staging MVP before you pay.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-50 text-slate-900">{children}</body>
    </html>
  );
}
