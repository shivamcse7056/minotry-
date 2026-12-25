"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Mail } from "lucide-react";
import { Alert, Button, Card, Checkbox, Input, PasswordInput } from "@/components/ui";
import { ROUTES, UI_MESSAGES } from "@/constants";
import { useAuth } from "@/hooks/useAuth";
import { useAppDispatch } from "@/store/hooks";
import { clearExpiryReason } from "@/store/slices/auth.slice";
import { loginFormSchema } from "@/validators/auth.validator";
import { extractErrorMessage } from "@/utils/error";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const { login, isLoggingIn, expiryReason } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberDevice, setRememberDevice] = useState(true);
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);

  const handleEmailChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setEmail(event.target.value);
      setFieldErrors((prev) => ({ ...prev, email: undefined }));
      setFormError(null);
    },
    []
  );

  const handlePasswordChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setPassword(event.target.value);
      setFieldErrors((prev) => ({ ...prev, password: undefined }));
      setFormError(null);
    },
    []
  );

  const handleRememberChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      setRememberDevice(event.target.checked);
    },
    []
  );

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setFormError(null);
      if (expiryReason) dispatch(clearExpiryReason());

      const parsed = loginFormSchema.safeParse({ email, password });
      if (!parsed.success) {
        const nextErrors: { email?: string; password?: string } = {};
        for (const issue of parsed.error.issues) {
          const key = issue.path[0] as "email" | "password";
          if (!nextErrors[key]) nextErrors[key] = issue.message;
        }
        setFieldErrors(nextErrors);
        return;
      }

      try {
        await login(parsed.data);
        const nextRoute = searchParams.get("next");
        const safeTarget =
          nextRoute && nextRoute.startsWith("/") ? nextRoute : ROUTES.HOME;
        router.replace(safeTarget);
      } catch (error) {
        setFormError(extractErrorMessage(error));
      }
    },
    [email, password, login, router, searchParams, expiryReason, dispatch]
  );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          {UI_MESSAGES.LOGIN.TITLE}
        </h1>
        <p className="text-sm sm:text-[15px] text-ink/65">
          {UI_MESSAGES.LOGIN.SUBTITLE}
        </p>
      </div>

      {expiryReason && (
        <Alert variant="info" title="Session notice">
          {expiryReason}
        </Alert>
      )}

      {formError && <Alert variant="emphasis">{formError}</Alert>}

      <Card padding="lg" className="shadow-md shadow-ink/[0.04]">
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <Input
            label="Work email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={handleEmailChange}
            error={fieldErrors.email}
            leftIcon={<Mail className="h-4 w-4" />}
          />

          <div className="space-y-1.5">
            <PasswordInput
              label="Password"
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={handlePasswordChange}
              error={fieldErrors.password}
            />
            <div className="flex items-center justify-between pt-1">
              <Checkbox
                label="Keep me signed in (15d)"
                checked={rememberDevice}
                onChange={handleRememberChange}
              />
              <Link
                href={ROUTES.FORGOT_PASSWORD}
                className="text-xs sm:text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                {UI_MESSAGES.LOGIN.FORGOT_LINK}
              </Link>
            </div>
          </div>

          <Button
            type="submit"
            fullWidth
            size="lg"
            isLoading={isLoggingIn}
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            {isLoggingIn ? UI_MESSAGES.LOGIN.SUBMITTING : UI_MESSAGES.LOGIN.SUBMIT}
          </Button>
        </form>
      </Card>

      <p className="text-center text-sm text-ink/65">
        {UI_MESSAGES.LOGIN.NO_ACCOUNT}{" "}
        <Link
          href={ROUTES.REGISTER}
          className="font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          {UI_MESSAGES.LOGIN.REGISTER_LINK}
        </Link>
      </p>
    </div>
  );
}
