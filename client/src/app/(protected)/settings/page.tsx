"use client";

import React, { useCallback, useState } from "react";
import { KeyRound, Save, User as UserIcon } from "lucide-react";
import { PasswordStrengthMeter } from "@/components/auth/PasswordStrengthMeter";
import { Alert, Button, Card, Input, PasswordInput } from "@/components/ui";
import { useAuth } from "@/hooks/useAuth";
import {
  useChangePasswordMutation,
  useUpdateProfileMutation,
} from "@/queries/user.queries";
import {
  changePasswordSchema,
  updateProfileSchema,
} from "@/validators/auth.validator";

export default function SettingsPage() {
  const { user } = useAuth();
  const updateProfileMutation = useUpdateProfileMutation();
  const changePasswordMutation = useChangePasswordMutation();

  const [nameDraft, setNameDraft] = useState<string | null>(null);
  const name = nameDraft ?? user?.name ?? "";
  const [nameError, setNameError] = useState<string | undefined>();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [pwdErrors, setPwdErrors] = useState<
    Partial<Record<"currentPassword" | "newPassword" | "confirmPassword", string>>
  >({});

  const handleProfileSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setNameError(undefined);

      const parsed = updateProfileSchema.safeParse({ name });
      if (!parsed.success) {
        setNameError(parsed.error.issues[0]?.message);
        return;
      }

      try {
        await updateProfileMutation.mutateAsync(parsed.data.name);
        setNameDraft(null);
      } catch {
        // Error surfaced via toast & optimistic rollback
      }
    },
    [name, updateProfileMutation]
  );

  const handlePasswordSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setPwdErrors({});

      const parsed = changePasswordSchema.safeParse({
        currentPassword,
        newPassword,
        confirmPassword,
      });

      if (!parsed.success) {
        const next: typeof pwdErrors = {};
        for (const issue of parsed.error.issues) {
          const key = issue.path[0] as keyof typeof pwdErrors;
          if (!next[key]) next[key] = issue.message;
        }
        setPwdErrors(next);
        return;
      }

      try {
        await changePasswordMutation.mutateAsync({
          currentPassword: parsed.data.currentPassword,
          newPassword: parsed.data.newPassword,
        });
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } catch {
        // Error surfaced via toast
      }
    },
    [currentPassword, newPassword, confirmPassword, changePasswordMutation]
  );

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
          Account Settings
        </h1>
        <p className="text-sm text-ink/65">
          Update your profile details or rotate your account password.
        </p>
      </div>

      <Card className="space-y-5">
        <div className="flex items-center gap-2.5">
          <UserIcon className="h-5 w-5 text-primary" />
          <h2 className="text-base font-bold text-ink">Profile Details</h2>
        </div>

        <form onSubmit={handleProfileSubmit} className="space-y-4" noValidate>
          <Input
            label="Full name"
            value={name}
            onChange={(e) => {
              setNameDraft(e.target.value);
              setNameError(undefined);
            }}
            error={nameError}
          />
          <Input
            label="Email address"
            value={user?.email ?? ""}
            disabled
            hint="Email changes are managed by your workspace admin."
          />
          <Button
            type="submit"
            size="sm"
            isLoading={updateProfileMutation.isPending}
            leftIcon={<Save className="h-4 w-4" />}
          >
            Save profile
          </Button>
        </form>
      </Card>

      <Card className="space-y-5">
        <div className="flex items-center gap-2.5">
          <KeyRound className="h-5 w-5 text-primary" />
          <h2 className="text-base font-bold text-ink">Change Password</h2>
        </div>

        <Alert variant="info">
          Updating your password automatically signs out all other active
          devices.
        </Alert>

        <form onSubmit={handlePasswordSubmit} className="space-y-4" noValidate>
          <PasswordInput
            label="Current password"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(e) => {
              setCurrentPassword(e.target.value);
              setPwdErrors((p) => ({ ...p, currentPassword: undefined }));
            }}
            error={pwdErrors.currentPassword}
          />
          <div>
            <PasswordInput
              label="New password"
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => {
                setNewPassword(e.target.value);
                setPwdErrors((p) => ({ ...p, newPassword: undefined }));
              }}
              error={pwdErrors.newPassword}
            />
            <PasswordStrengthMeter password={newPassword} />
          </div>
          <PasswordInput
            label="Confirm new password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setPwdErrors((p) => ({ ...p, confirmPassword: undefined }));
            }}
            error={pwdErrors.confirmPassword}
          />
          <Button
            type="submit"
            size="sm"
            isLoading={changePasswordMutation.isPending}
          >
            Update password
          </Button>
        </form>
      </Card>
    </div>
  );
}
