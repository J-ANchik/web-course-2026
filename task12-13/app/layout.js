import Link from 'next/link';
import ThemeButton from '@/components/ThemeButton';
import './globals.css';

export const metadata = { title: 'Zen-Money' };

export default function RootLayout({ children }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body>
        <header>
          <h1>Zen-Money</h1>
          <nav>
            <Link href="/">Операции</Link>
            <Link href="/add">Добавить</Link>
          </nav>
          <ThemeButton />
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
