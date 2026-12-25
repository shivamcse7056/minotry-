"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import { ArrowRight, Boxes, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui";
import { ROUTES, STOREFRONT_CONSTANTS, UI_MESSAGES } from "@/constants";
import { useNewsletterMutation } from "@/queries/storefront.queries";
import { useAppSelector } from "@/store/hooks";
import { selectNewsletterEmail } from "@/store/selectors/cart.selectors";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const subscribedEmail = useAppSelector(selectNewsletterEmail);
  const newsletterMutation = useNewsletterMutation();

  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const trimmed = email.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        setError("Enter a valid email address.");
        return;
      }
      setError(null);
      newsletterMutation.mutate(trimmed);
      setEmail("");
    },
    [email, newsletterMutation]
  );

  return (
    <footer className="w-full bg-ink text-surface mt-auto">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Brand + Newsletter */}
          <div className="lg:col-span-4 space-y-5">
            <Link href={ROUTES.HOME} className="inline-flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-surface">
                <Boxes className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xl font-bold tracking-tight leading-none">
                  {UI_MESSAGES.APP_NAME}
                </p>
                <p className="text-[11px] text-surface/60 mt-1">
                  {UI_MESSAGES.APP_TAGLINE}
                </p>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-surface/70 max-w-sm">
              Inventory-first shopping experience. Every new arrival, unit
              count, and shipment is synced in real time with secure rotating
              sessions.
            </p>

            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-surface/55">
                Get Early Offer Drops
              </p>
              {subscribedEmail ? (
                <p className="text-sm font-medium text-surface rounded-xl border border-primary/40 bg-primary/20 px-4 py-2.5">
                  Subscribed with{" "}
                  <span className="font-mono">{subscribedEmail}</span>
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="flex gap-2" noValidate>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError(null);
                    }}
                    placeholder="you@company.com"
                    aria-label="Email for newsletter"
                    className="h-11 flex-1 min-w-0 rounded-xl border border-surface/15 bg-surface/[0.07] px-3.5 text-sm text-surface placeholder:text-surface/45 focus:border-primary focus:bg-surface/10"
                  />
                  <Button
                    type="submit"
                    size="sm"
                    className="h-11 shrink-0"
                    isLoading={newsletterMutation.isPending}
                    rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                  >
                    Join
                  </Button>
                </form>
              )}
              {error && <p className="text-xs text-surface/80">{error}</p>}
            </div>
          </div>

          {/* 4 Structured Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {STOREFRONT_CONSTANTS.FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-surface/55">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-surface/75 hover:text-surface transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-surface/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-xs text-surface/55">
            <span>
              © {new Date().getFullYear()} {UI_MESSAGES.APP_NAME}. All rights reserved.
            </span>
            <span className="hidden sm:inline text-surface/25">·</span>
            <span className="inline-flex items-center gap-1.5 text-surface/70">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              Secured with 15m/15d JWT Rotation
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {["UPI", "VISA", "MASTERCARD", "COD"].map((method) => (
              <span
                key={method}
                className="rounded-md border border-surface/15 bg-surface/[0.05] px-2.5 py-1 font-mono text-[10px] font-medium text-surface/70"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
