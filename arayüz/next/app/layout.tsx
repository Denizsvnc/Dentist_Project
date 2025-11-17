import "./globals.css";
import ClientWrapper from "../components/ClientWrapper";

export const metadata = {
  title: "Diş Hekimi Yönetim Sistemi",
  description: "Desktop app with Next.js and Electron",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isDev = process.env.NODE_ENV === "development";
  const csp = isDev
    ? "default-src 'self' 'unsafe-eval' 'unsafe-inline' data:; script-src 'self' 'unsafe-eval' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' http://localhost:* https://localhost:*"
    : "default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'; img-src 'self' data: https:; connect-src 'self'";

  return (
    <html lang="tr">
      <head>
        <meta httpEquiv="Content-Security-Policy" content={csp} />
      </head>
      <body>
        <ClientWrapper>{children}</ClientWrapper>
      </body>
    </html>
  );
}
