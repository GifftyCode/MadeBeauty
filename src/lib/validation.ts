export type FormState = {
  errors?: Record<string, string>;
  message?: string;
  success?: boolean;
  values?: Record<string, string>;
};

export const PASSWORD_MIN = 8;

export const text = (data: FormData, key: string) =>
  String(data.get(key) ?? "").trim();

export function checkName(name: string) {
  if (name.length < 2 || name.length > 80) return "Enter your full name.";
}

export function checkPhone(phone: string) {
  if (!/^\+?[0-9 ()-]{7,20}$/.test(phone)) return "Enter a valid phone number.";
}

export function checkEmail(email: string) {
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Enter a valid email address.";
  }
}

export function checkPassword(password: string) {
  if (password.length < PASSWORD_MIN || password.length > 128) {
    return `Use at least ${PASSWORD_MIN} characters.`;
  }
}

/** Drops the keys that passed, and returns undefined when nothing failed. */
export function collectErrors(checks: Record<string, string | undefined>) {
  const errors = Object.fromEntries(
    Object.entries(checks).filter((entry): entry is [string, string] =>
      Boolean(entry[1]),
    ),
  );
  return Object.keys(errors).length ? errors : undefined;
}
