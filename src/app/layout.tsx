import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'AI Face Swap - Transform Photos with AI',
  description:
    'The most advanced AI-powered face swapping platform. Create, share, and explore with cutting-edge artificial intelligence technology.',
  keywords:
    'AI face swap, face swapping, photo editing, AI tools, image processing',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
