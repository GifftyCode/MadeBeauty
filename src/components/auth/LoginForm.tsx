"use client";

import Link from "next/link";
import { useActionState } from "react";
import { login } from "@/app/actions/auth";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { Field } from "./Field";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, {});

  return (
    <form action={action} className="space-y-5">
      <Field
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={state.values?.email}
      />
      <Field
        label="Password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
      />
      <p role="alert" className="text-sm text-red-700">
        {state.message}
      </p>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Signing in" : "Sign in"}
      </Button>
      <p className="text-sm text-muted">
        Forgot your password?{" "}
        <a href={siteConfig.whatsapp} className="font-semibold text-clay-800">
          Message us
        </a>{" "}
        and we will help.
      </p>
      <p className="text-sm text-muted">
        New here?{" "}
        <Link href="/register" className="font-semibold text-clay-800">
          Create an account
        </Link>
      </p>
    </form>
  );
}
