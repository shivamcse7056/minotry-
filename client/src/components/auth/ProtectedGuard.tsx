"use client";

import React, { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Skeleton } from "@/components/ui";
import { ROUTES } from "@/constants";
import { useAuth } from "@/hooks/useAuth";

export function ProtectedGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, isBootstrapping } = useAuth();

  useEffect(() => {
    if (!isBootstrapping && !isAuthenticated) {
      const nextParam = encodeURIComponent(pathname);
      router.replace(`${ROUTES.LOGIN}?next=${nextParam}`);
    }
  }, [isBootstrapping, isAuthenticated, pathname, router]);

  if (isBootstrapping || !isAuthenticated) {
    return (
      <div className="min-h-dvh bg-surface p-6 sm:p-10 space-y-6">
        <div className="flex items-center justify-between">
          <Skeleton className="h-9 w-40" />
          <Skeleton className="h-9 w-28" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return <>{children}</>;
}
