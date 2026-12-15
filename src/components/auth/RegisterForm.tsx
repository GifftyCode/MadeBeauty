"use client";

import Link from "next/link";
import { useActionState } from "react";
import { register } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";
import { PASSWORD_MIN } from "@/lib/validation";
import { Field } from "./Field";

const check = "mt-1 size-4 shrink-0 accent-clay-700";

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, {});

  return (
    <form action={action} className="space-y-5">
      <Field
        label="Full name"
        name="name"
        autoComplete="name"
        required
        defaultValue={state.values?.name}
        error={state.errors?.name}
      />
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
        error={state.errors?.email}
      />
      <Field
        label="Phone number"
        name="phone"
        type="tel"
        autoComplete="tel"
        required
        defaultValue={state.values?.phone}
        error={state.errors?.phone}
      />
      <Field
        label="Password"
        name="password"
        type="password"
        autoComplete="new-password"
        required
        minLength={PASSWORD_MIN}
        hint={`At least ${PASSWORD_MIN} characters.`}
        error={state.errors?.password}
      />

      <div className="space-y-3 text-sm leading-6 text-espresso-700">
        <label className="flex gap-3">
          <input type="checkbox" name="terms" required className={check} />
          <span>
            I accept the{" "}
            <Link href="/terms" className="font-semibold text-clay-800">
              terms
            </Link>{" "}
            and have read the{" "}
            <Link href="/privacy" className="font-semibold text-clay-800">
              privacy policy
            </Link>
            .
          </span>
        </label>
        <label className="flex gap-3">
          <input
            type="checkbox"
            name="marketing"
            defaultChecked={state.values?.marketing === "on"}
            className={check}
          />
          <span>Send me offers and skincare tips. (Optional)</span>
        </label>
      </div>

      <p role="alert" className="text-sm text-red-700">
        {state.errors?.terms ?? state.message}
      </p>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Creating account" : "Create account"}
      </Button>
      <p className="text-sm text-muted">
        Already registered?{" "}
        <Link href="/login" className="font-semibold text-clay-800">
          Sign in
        </Link>
      </p>
    </form>
  );
}
