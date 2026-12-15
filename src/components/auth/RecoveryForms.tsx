"use client";

import Link from "next/link";
import { useActionState } from "react";
import { requestPasswordReset, resendVerification, resetPassword } from "@/app/actions/recovery";
import { Button } from "@/components/ui/Button";
import { PASSWORD_MIN } from "@/lib/validation";
import { Field } from "./Field";

export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(requestPasswordReset, {});
  return (
    <form action={action} className="space-y-5">
      <Field label="Email" name="email" type="email" autoComplete="email" required defaultValue={state.values?.email} error={state.errors?.email} />
      <p role="status" className="text-sm text-clay-800">{state.message}</p>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Sending" : "Send reset link"}
      </Button>
      <p className="text-sm text-muted">
        <Link href="/login" className="font-semibold text-clay-800">
          Back to sign in
        </Link>
      </p>
    </form>
  );
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, action, pending] = useActionState(resetPassword, {});

  if (state.success) {
    return (
      <div className="space-y-5">
        <p role="status" className="text-espresso-900">{state.message}</p>
        <Link href="/login" className="inline-block font-semibold text-clay-800 underline">
          Go to sign in
        </Link>
      </div>
    );
  }
  return (
    <form action={action} className="space-y-5">
      <input type="hidden" name="token" value={token} />
      <Field label="New password" name="password" type="password" autoComplete="new-password" required minLength={PASSWORD_MIN} hint={`At least ${PASSWORD_MIN} characters.`} error={state.errors?.password} />
      <p role="alert" className="text-sm text-red-700">
        {state.message}{" "}
        {state.message && (
          <Link href="/forgot-password" className="font-semibold underline">
            Ask for a new link
          </Link>
        )}
      </p>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Saving" : "Change password"}
      </Button>
    </form>
  );
}

export function VerifyBanner() {
  const [state, action, pending] = useActionState(resendVerification, {});
  return (
    <form action={action} className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 rounded-3xl border border-clay-300 bg-blush/60 px-6 py-4">
      <p className="grow text-sm text-espresso-900">
        Please confirm your email address. We sent you a link when you joined.
      </p>
      <Button type="submit" variant="outline" disabled={pending}>
        {pending ? "Sending" : "Send it again"}
      </Button>
      <p role="status" className="w-full text-sm text-clay-800 empty:hidden">{state.message}</p>
    </form>
  );
}
