"use client";
import useAuth from "../store/auth";
import Link from "next/link";
import LoginPage from "./login/page";
import { Button } from "@mui/material";

type AuthStore = {
  isLoggedIn: boolean;
  login: (username: string, password: string) => void;
  // add other properties/methods if needed
};

export default function Home() {
  console.log("Rendering Home component");
  const authStore = useAuth() as any;
  console.log("Auth Store State:", authStore);
  return (
    <>
      {authStore.isLoggedIn ? (
        <main>
          <Button onClick={authStore.logout}>Logout</Button>
          <h1>Next.js + Electron</h1>
          <p>Bu ana sayfa (/)</p>
          <nav>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
        </main>
      ) : (
        <main>
          <LoginPage />
        </main>
      )}
    </>
  );
}
