import './globals.css';
import type { ReactNode } from 'react';

export const metadata = {
  title: 'AutoSocial Creator',
  description: 'Generate platform-ready content packages as JSON',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header className="header">
            <h1>AutoSocial Creator</h1>
            <p>Digital marketing + AI tools content pack generator</p>
          </header>
          {children}
          <footer className="footer">Built for high-output Indian marketers</footer>
        </div>
      </body>
    </html>
  );
}
