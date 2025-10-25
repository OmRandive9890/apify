"use client"
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function RedirectToDashboard() {
  const router = useRouter();

  useEffect(() => {
    // push to dashboard after sign in
    router.push("/dashboard");
  }, [router]);

  return null;
}
