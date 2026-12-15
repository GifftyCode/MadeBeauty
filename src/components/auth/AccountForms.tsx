"use client";

import { useActionState } from "react";
import { changePassword, updateProfile } from "@/app/actions/account";
import { Button } from "@/components/ui/Button";
import { PASSWORD_MIN, type FormState } from "@/lib/validation";
import { Field } from "./Field";

function Status({ state }: { state: FormState }) {
  return (
    <p role="status" className="min-h-5 text-sm text-clay-800">
      {state.message}
    </p>
  );
}

type Profile = {
  name: string;
  email: string;
  phone: string;
  marketingConsent: boolean;
};

export function ProfileForm({ user }: { user: Profile }) {
  const [state, action, pending] = useActionState(updateProfile, {});
  const marketing = state.values
    ? state.values.marketing === "on"
    : user.marketingConsent;

  return (
    <form action={action} className="space-y-5">
      <Field
        label="Full name"
        name="name"
        autoComplete="name"
        required
        defaultValue={state.values?.name ?? user.name}
        error={state.errors?.name}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        readOnly
        defaultValue={user.email}
        hint="To change your email, please contact us."
      />
      <Field
        label="Phone number"
        name="phone"
        type="tel"
        autoComplete="tel"
        required
        defaultValue={state.values?.phone ?? user.phone}
        error={state.errors?.phone}
      />
      <label className="flex gap-3 text-sm text-espresso-700">
        <input
          key={String(marketing)}
          type="checkbox"
          name="marketing"
          defaultChecked={marketing}
          className="mt-0.5 size-4 accent-clay-700"
        />
        Send me offers and skincare tips
      </label>
      <Status state={state} />
      <Button type="submit" disabled={pending}>
        {pending ? "Saving" : "Save details"}
      </Button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, {});

  return (
    <form action={action} className="space-y-5">
      <Field
        label="Current password"
        name="current"
        type="password"
        autoComplete="current-password"
        required
        error={state.errors?.current}
      />
      <Field
        label="New password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        minLength={PASSWORD_MIN}
        hint={`At least ${PASSWORD_MIN} characters.`}
        error={state.errors?.password}
      />
      <Status state={state} />
      <Button type="submit" variant="outline" disabled={pending}>
        {pending ? "Changing" : "Change password"}
      </Button>
    </form>
  );
}
