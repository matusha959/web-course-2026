import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Zen-Money Next.js',
  description: 'Лабораторная работа 12-13',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <nav>
          <Link href="/">Главная</Link>
          <Link href="/add">Добавить</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}