"use client";

import React, { useCallback, useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";
import { Input, type InputProps } from "./Input";

export interface PasswordInputProps extends Omit<InputProps, "type" | "rightSlot"> {
  showLeadingIcon?: boolean;
}

export const PasswordInput = React.memo(function PasswordInput({
  showLeadingIcon = true,
  onKeyUp,
  hint,
  ...props
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);
  const [capsLockOn, setCapsLockOn] = useState(false);

  const toggleVisibility = useCallback(() => {
    setVisible((prev) => !prev);
  }, []);

  const handleKeyUp = useCallback(
    (event: React.KeyboardEvent<HTMLInputElement>) => {
      if (typeof event.getModifierState === "function") {
        setCapsLockOn(event.getModifierState("CapsLock"));
      }
      onKeyUp?.(event);
    },
    [onKeyUp]
  );

  return (
    <Input
      {...props}
      type={visible ? "text" : "password"}
      onKeyUp={handleKeyUp}
      hint={capsLockOn ? "Caps Lock is currently turned on." : hint}
      leftIcon={showLeadingIcon ? <Lock className="h-4 w-4" /> : undefined}
      rightSlot={
        <button
          type="button"
          onClick={toggleVisibility}
          aria-label={visible ? "Hide password" : "Show password"}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-ink/50 hover:bg-ink/5 hover:text-ink transition-colors cursor-pointer"
        >
          {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      }
    />
  );
});
