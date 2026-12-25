"use client";

import React, { useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Heart, LogIn, UserPlus } from "lucide-react";
import { Button, Modal } from "@/components/ui";
import { ROUTES, STORE_CONSTANTS } from "@/constants";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { closeModal } from "@/store/slices/ui.slice";
import { selectActiveModal } from "@/store/selectors/ui.selectors";

export function AuthPromptModal() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeModal = useAppSelector(selectActiveModal);

  const open = activeModal === STORE_CONSTANTS.MODAL_IDS.AUTH_REQUIRED;

  const handleClose = useCallback(() => {
    dispatch(closeModal());
  }, [dispatch]);

  const buildNextQuery = useCallback(() => {
    const qs = searchParams.toString();
    const currentPath = qs ? `${pathname}?${qs}` : pathname || "/";
    return `?next=${encodeURIComponent(currentPath)}`;
  }, [pathname, searchParams]);

  const handleSignIn = useCallback(() => {
    const nextQuery = buildNextQuery();
    dispatch(closeModal());
    router.push(`${ROUTES.LOGIN}${nextQuery}`);
  }, [buildNextQuery, dispatch, router]);

  const handleRegister = useCallback(() => {
    const nextQuery = buildNextQuery();
    dispatch(closeModal());
    router.push(`${ROUTES.REGISTER}${nextQuery}`);
  }, [buildNextQuery, dispatch, router]);

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Sign in to save items"
      description="Create a free account or sign in to add products to your wishlist and access them on any device."
      footer={
        <>
          <Button
            variant="outline"
            onClick={handleRegister}
            leftIcon={<UserPlus className="h-4 w-4" />}
          >
            Create account
          </Button>
          <Button
            variant="primary"
            onClick={handleSignIn}
            leftIcon={<LogIn className="h-4 w-4" />}
          >
            Sign in
          </Button>
        </>
      }
    >
      <div className="flex items-center gap-3 rounded-2xl border border-primary/20 bg-primary/[0.06] p-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Heart className="h-5 w-5 fill-primary/25" />
        </span>
        <p className="text-sm text-ink/80 leading-relaxed">
          Your wishlist stays synced securely with your Mintory account.
        </p>
      </div>
    </Modal>
  );
}
