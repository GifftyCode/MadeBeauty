import type { ComponentProps } from "react";

type FieldProps = ComponentProps<"input"> & {
  label: string;
  name: string;
  error?: string;
  hint?: string;
};

export function Field({ label, name, error, hint, ...props }: FieldProps) {
  const noteId = `${name}-note`;
  const note = error ?? hint;

  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-espresso-900"
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={note ? noteId : undefined}
        className="mt-2 min-h-12 w-full rounded-2xl border border-clay-300 bg-white px-5 text-base text-espresso-900 read-only:bg-cream aria-invalid:border-red-700"
        {...props}
      />
      {note && (
        <p
          id={noteId}
          className={`mt-1.5 text-sm ${error ? "text-red-700" : "text-muted"}`}
        >
          {note}
        </p>
      )}
    </div>
  );
}
