"use client";

import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  const router = useRouter();

  return (
    <>
      <Navbar />
      <main className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 pt-32 text-center sm:px-6">
        <p className="text-sm font-medium text-(--color-fg-muted)">404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">Page not found</h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-(--color-fg-muted)">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Button size="lg" className="mt-10" onClick={() => router.push("/")}>
          Back to Home
        </Button>
      </main>
      <Footer />
    </>
  );
}
