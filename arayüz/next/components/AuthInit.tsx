"use client";

import { useEffect } from "react";
import useAuth from "../store/auth";

export default function AuthInit() {
  const init = useAuth((s) => s.init);

  useEffect(() => {
    init();
  }, [init]);

  return null;
}
