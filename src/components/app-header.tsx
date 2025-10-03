import { ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 max-w-screen-2xl items-center px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold">
          <ShieldCheck className="h-6 w-6 text-primary" />
          <span>VeriReport</span>
        </Link>
        <nav className="ml-auto flex items-center gap-4 sm:gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Home
          </Link>
          <Link
            href="/verify"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Verify
          </Link>
          <Button asChild>
            <Link href="/login">Portal Login</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
