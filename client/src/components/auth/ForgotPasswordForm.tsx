"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Send } from "lucide-react";
import { Alert, Button, Card, Input } from "@/components/ui";
import { ROUTES, UI_MESSAGES } from "@/constants";
import { forgotPasswordSchema } from "@/validators/auth.validator";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [submitted, setSubmitted] = useState(false);

  const handleEmailChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(event.target.value);
      setError(undefined);
    },
    []
  );

  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const parsed = forgotPasswordSchema.safeParse({ email });
      if (!parsed.success) {
        setError(parsed.error.issues[0]?.message);
        return;
      }
      setSubmitted(true);
    },
    [email]
  );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          {UI_MESSAGES.FORGOT.TITLE}
        </h1>
        <p className="text-sm sm:text-[15px] text-ink/65">
          {UI_MESSAGES.FORGOT.SUBTITLE}
        </p>
      </div>

      <Card padding="lg" className="shadow-md shadow-ink/[0.04]">
        {submitted ? (
          <div className="space-y-5">
            <Alert variant="primary" title="Check your inbox">
              {UI_MESSAGES.FORGOT.SUCCESS}
            </Alert>
            <Link href={ROUTES.LOGIN} className="block">
              <Button fullWidth variant="outline" leftIcon={<ArrowLeft className="h-4 w-4" />}>
                {UI_MESSAGES.FORGOT.BACK_TO_LOGIN}
              </Button>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <Input
              label="Account email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              value={email}
              onChange={handleEmailChange}
              error={error}
              leftIcon={<Mail className="h-4 w-4" />}
            />

            <Button
              type="submit"
              fullWidth
              size="lg"
              leftIcon={<Send className="h-4 w-4" />}
            >
              {UI_MESSAGES.FORGOT.SUBMIT}
            </Button>

            <div className="text-center">
              <Link
                href={ROUTES.LOGIN}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {UI_MESSAGES.FORGOT.BACK_TO_LOGIN}
              </Link>
            </div>
          </form>
        )}
      </Card>
    </div>
  );
}
