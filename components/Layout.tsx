import type { ReactNode } from "react";
import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <div className="px-4 pb-12 pt-8 md:px-8">
        <div className="mx-auto max-w-4xl">
          {/* Top Bar */}
          <div className="mb-4 grid grid-cols-2 items-center">
            {/* Left: Logo */}
            <div className="flex h-17 w-17 items-center justify-center overflow-hidden">
              <Image
                src="/Subhash.png"
                alt="Logo"
                width={320}
                height={320}
                priority
                className="block h-17 w-17 object-cover object-[center_55%]"
              />
            </div>


            {/* Right: Theme toggle */}
            <div className="flex justify-end">
              <ThemeToggle />
            </div>
          </div>

          {/* Main Card */}
          <div className="rounded-2xl border border-border/20 bg-panel shadow-soft">
            <div className="px-4 py-5 md:px-6 md:py-7">{children}</div>
          </div>

          <footer className="mx-auto mt-6 max-w-3xl px-2 text-xs text-muted/80">
            
          </footer>
        </div>
      </div>
    </div>
  );
}