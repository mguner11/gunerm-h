export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <head>
        <title>Modern Kurumsal Site</title>
        <meta name="description" content="Tasarım Stüdyosu" />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
