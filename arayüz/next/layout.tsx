import "./app/globals.css";
import AuthInit from "./components/AuthInit";
import AuthGuard from "./components/AuthGuard";

export const metadata = {
  title: "Next + Electron",
  description: "Desktop app with Next.js and Electron",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const isDev = process.env.NODE_ENV === "development";
  const csp = isDev
    ? "default-src 'self' 'unsafe-eval' 'unsafe-inline' data:; script-src 'self' 'unsafe-eval' 'unsafe-inline'" // permissive for dev
    : "default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'"; // stricter for prod

  return (
    <html lang="tr">
      <head>
        <meta httpEquiv="Content-Security-Policy" content={csp} />
      </head>
      <body>
        <AuthInit />
        <AuthGuard>{children}</AuthGuard>
      </body>
    </html>
  );
}
