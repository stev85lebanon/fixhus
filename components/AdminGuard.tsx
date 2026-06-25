"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminGuard() {
  const router = useRouter();

  useEffect(() => {
    const authenticated = localStorage.getItem("fixhus-admin");

    if (!authenticated) {
      router.push("/admin/login");
    }
  }, [router]);

  return null;
}
