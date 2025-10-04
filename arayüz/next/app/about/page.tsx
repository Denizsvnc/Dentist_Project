import Link from "next/link";

export default function About() {
  return (
    <main>
      <h1>Hakkında Sayfası</h1>
      <p>Burada uygulama hakkında bilgi olacak.</p>
      <p><Link href="/">← Ana sayfa</Link></p>
    </main>
  );
}
