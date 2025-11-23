import './globals.css';

export const metadata = {
  title: 'IT Ticketing System',
  description: 'Internal IT Ticketing System',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
