import React from "react";
import { STORE_NAME, STORE_SLOGAN } from "@/lib/contact";

export function Hero() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <h1 className="text-4xl font-display font-semibold">{STORE_NAME}</h1>
        <p className="mt-4 text-lg text-muted-foreground">{STORE_SLOGAN}</p>
      </div>
    </section>
  );
}
