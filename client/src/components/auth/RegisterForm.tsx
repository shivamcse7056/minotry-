"use client";

import React, { useCallback, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, Mail, User as UserIcon } from "lucide-react";
import { Alert, Button, Card, Input, PasswordInput } from "@/components/ui";
import { ROUTES, UI_MESSAGES } from "@/constants";
import { useAuth } from "@/hooks/useAuth";
import { registerFormSchema } from "@/validators/auth.validator";
import { extractErrorMessage } from "@/utils/error";
import { PasswordStrengthMeter } from "./PasswordStrengthMeter";

type FieldErrors = Partial<Record<"name" | "email" | "password" | "confirmPassword", string>>;

export function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register, isRegistering } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const handleChange = useCallback(
    (field: keyof FieldErrors) =>
      (event: React.ChangeEvent<HTMLInputElement>) => {
        const value = event.target.value;
        if (field === "name") setName(value);
        if (field === "email") setEmail(value);
        if (field === "password") setPassword(value);
        if (field === "confirmPassword") setConfirmPassword(value);
        setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
        setFormError(null);
      },
    []
  );

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setFormError(null);

      const parsed = registerFormSchema.safeParse({
        name,
        email,
        password,
        confirmPassword,
      });

      if (!parsed.success) {
        const nextErrors: FieldErrors = {};
        for (const issue of parsed.error.issues) {
          const key = issue.path[0] as keyof FieldErrors;
          if (!nextErrors[key]) nextErrors[key] = issue.message;
        }
        setFieldErrors(nextErrors);
        return;
      }

      try {
        await register({
          name: parsed.data.name,
          email: parsed.data.email,
          password: parsed.data.password,
        });
        const nextRoute = searchParams.get("next");
        const safeTarget =
          nextRoute && nextRoute.startsWith("/") ? nextRoute : ROUTES.HOME;
        router.replace(safeTarget);
      } catch (error) {
        setFormError(extractErrorMessage(error));
      }
    },
    [name, email, password, confirmPassword, register, router, searchParams]
  );

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          {UI_MESSAGES.REGISTER.TITLE}
        </h1>
        <p className="text-sm sm:text-[15px] text-ink/65">
          {UI_MESSAGES.REGISTER.SUBTITLE}
        </p>
      </div>

      {formError && <Alert variant="emphasis">{formError}</Alert>}

      <Card padding="lg" className="shadow-md shadow-ink/[0.04]">
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <Input
            label="Full name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Alex Morgan"
            value={name}
            onChange={handleChange("name")}
            error={fieldErrors.name}
            leftIcon={<UserIcon className="h-4 w-4" />}
          />

          <Input
            label="Work email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={handleChange("email")}
            error={fieldErrors.email}
            leftIcon={<Mail className="h-4 w-4" />}
          />

          <div className="space-y-1">
            <PasswordInput
              label="Password"
              name="password"
              autoComplete="new-password"
              placeholder="Create a strong password"
              value={password}
              onChange={handleChange("password")}
              error={fieldErrors.password}
            />
            <PasswordStrengthMeter password={password} />
          </div>

          <PasswordInput
            label="Confirm password"
            name="confirmPassword"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={handleChange("confirmPassword")}
            error={fieldErrors.confirmPassword}
          />

          <Button
            type="submit"
            fullWidth
            size="lg"
            isLoading={isRegistering}
            className="mt-2"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            {isRegistering
              ? UI_MESSAGES.REGISTER.SUBMITTING
              : UI_MESSAGES.REGISTER.SUBMIT}
          </Button>
        </form>

        <p className="mt-4 text-center text-xs text-ink/50">
          {UI_MESSAGES.REGISTER.FIRST_USER_HINT}
        </p>
      </Card>

      <p className="text-center text-sm text-ink/65">
        {UI_MESSAGES.REGISTER.HAVE_ACCOUNT}{" "}
        <Link
          href={ROUTES.LOGIN}
          className="font-semibold text-primary hover:text-primary/80 transition-colors"
        >
          {UI_MESSAGES.REGISTER.LOGIN_LINK}
        </Link>
      </p>
    </div>
  );
}
