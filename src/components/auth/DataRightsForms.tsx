"use client";

import { useActionState } from "react";
import { deleteAccount } from "@/app/actions/delete-account";
import { Button } from "@/components/ui/Button";
import { Field } from "./Field";

export function DeleteAccountForm() {
  const [state, action, pending] = useActionState(deleteAccount, {});

  return (
    <form action={action} className="space-y-5">
      <Field label="Your password" name="password" type="password" autoComplete="current-password" required error={state.errors?.password} />
      <label className="flex gap-3 text-sm leading-6 text-espresso-700">
        <input type="checkbox" name="confirm" required className="mt-1 size-4 shrink-0 accent-clay-700" />
        <span>I understand this cannot be undone.</span>
      </label>
      <p role="alert" className="min-h-5 text-sm text-red-700">{state.message}</p>
      <Button type="submit" variant="dark" disabled={pending}>
        {pending ? "Deleting" : "Delete my account"}
      </Button>
    </form>
  );
}
