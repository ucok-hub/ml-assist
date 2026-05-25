import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link href="/" aria-label="ML Assist — beranda">
          <Logo />
        </Link>
        <nav className="hidden items-center gap-7 text-sm text-ink-soft md:flex">
          <a href="#fitur" className="hover:text-blue-dark">Fitur</a>
          <a href="#cara-kerja" className="hover:text-blue-dark">Cara Kerja</a>
          <a href="#rbac" className="hover:text-blue-dark">Keamanan &amp; Akses</a>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login">
            <Button variant="ghost" size="sm">Masuk</Button>
          </Link>
          <Link href="/login">
            <Button size="sm">Coba Demo</Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
