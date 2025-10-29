import './globals.css';
import Header from './components/Header';

export const metadata = {
  title: 'White Swan Live',
  description: 'Houston live music venue',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-white font-sans min-h-screen overflow-x-hidden">
        <Header />
        <main className="w-full p-4 sm:p-8">{children}</main>
      </body>
    </html>
  );
}
