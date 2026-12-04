"use client";

import { useFormStatus } from "react-dom";
import { signInWithGoogle } from "@/features/auth/actions";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/components/i18n/LanguageProvider";

interface SignInButtonProps {
  next?: string;
  label?: string;
}

export function SignInButton({ next, label }: SignInButtonProps) {
  const { dict } = useLanguage();
  return (
    <form action={() => signInWithGoogle(next)}>
      <SubmitButton label={label ?? dict.nav.signInGoogle} />
    </form>
  );
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  const { locale } = useLanguage();

  return (
    <Button type="submit" disabled={pending}>
      {pending
        ? locale === "id"
          ? "Menghubungkan..."
          : "Connecting..."
        : label}
    </Button>
  );
}