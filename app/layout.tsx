import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Smoke Test Site',
  description: 'A simple smoke test site built with Next.js',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
