import "./globals.css";

export const metadata = {
  title: "Modern Kurumsal Site",
  description: "Tasarım Stüdyosu",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        {children}
      </body>
    </html>
  );
}
