import type { Metadata, Viewport } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'MALIK OS — Discipline builds the future', description: 'Personal productivity, study, habits and daily life operating system.' };
export const viewport: Viewport = { themeColor: '#08090d', width: 'device-width', initialScale: 1 };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ar" dir="rtl"><body>{children}</body></html>; }
