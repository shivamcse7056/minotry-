"use client";

import { Suspense } from "react";
import { AuthPromptModal } from "@/components/auth/AuthPromptModal";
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
          <Suspense fallback={null}>
            <AuthPromptModal />
          </Suspense>
          <ToastHost />
        </AuthBootstrap>
      </QueryProvider>
    </StoreProvider>
  );
}
