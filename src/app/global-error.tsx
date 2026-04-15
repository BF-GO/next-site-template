"use client";

import { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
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
    <html lang="en">
      <body className="bg-background text-foreground flex min-h-screen items-center justify-center p-6">
        <div className="max-w-xl space-y-4 text-center">
          <h1 className="text-4xl font-semibold tracking-tight">
            Application error
          </h1>
          <p className="text-muted-foreground">
            A fatal rendering error happened before the page could finish
            loading.
          </p>
          <button
            onClick={() => reset()}
            className="bg-foreground text-background inline-flex h-10 items-center justify-center rounded-full px-5 text-sm font-medium"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
