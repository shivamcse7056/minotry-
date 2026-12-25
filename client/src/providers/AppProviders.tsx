"use client";

import { ToastHost } from "@/components/ui";
import { AuthBootstrap } from "./AuthBootstrap";
import { QueryProvider } from "./QueryProvider";
import { StoreProvider } from "./StoreProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <QueryProvider>
        <AuthBootstrap>
          {children}
          <ToastHost />
        </AuthBootstrap>
      </QueryProvider>
    </StoreProvider>
  );
}
