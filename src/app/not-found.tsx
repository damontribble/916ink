import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h1 className="text-6xl font-bold tracking-tight">404</h1>
      <p className="mt-4 text-xl text-muted-foreground">
        This page doesn&apos;t exist yet.
      </p>
      <p className="mt-2 text-sm text-muted-foreground">
        If you&apos;re building a new project, this is normal — you just haven&apos;t created this page yet.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Go Home</Link>
      </Button>
    </div>
  );
}
