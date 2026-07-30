"use client";

import { useEffect } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <>
      <Navbar />
      <main className="relative flex min-h-[70vh] flex-col items-center justify-center px-4 pt-32 text-center sm:px-6">
        <p className="text-sm font-medium text-(--color-fg-muted)">Error</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">Something went wrong</h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-(--color-fg-muted)">
          We hit an unexpected error. Please try again, or head back to the homepage.
        </p>
        <Button size="lg" className="mt-10" onClick={() => reset()}>
          Try Again
        </Button>
      </main>
      <Footer />
    </>
  );
}
