import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Learning Dashboard — Next-Gen Education Platform',
  description:
    'A futuristic student dashboard featuring live course tracking, progress analytics, and personalized learning insights powered by Next.js and Supabase.',
  keywords: ['education', 'learning', 'dashboard', 'courses', 'progress tracking'],
  authors: [{ name: 'Frontend Intern Challenge' }],
  openGraph: {
    title: 'Next-Gen Learning Dashboard',
    description: 'Your personalized learning command center',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
