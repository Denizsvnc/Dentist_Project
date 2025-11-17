"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import useAuth from "../store/auth";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isSessionValid = useAuth((s) => s.isSessionValid);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    // Allow login page to be accessed without redirect
    if (!pathname) return;
    if (pathname.startsWith("/login")) return;

    // If session is not valid, redirect to login with next param
    if (!isSessionValid()) {
      const next = encodeURIComponent(pathname || "/");
      router.replace(`/login?next=${next}`);
    }
  }, [pathname, isSessionValid, router, mounted]);

  // If on login page, just render children (login page will handle flow)
  if (pathname && pathname.startsWith("/login")) return <>{children}</>;

  // Wait for mount to avoid hydration mismatch
  if (!mounted) {
    return <>{children}</>;
  }

  // While redirecting, don't render protected content
  if (!isSessionValid()) return null;

  return <>{children}</>;
}
