"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { uploadPicture } from "@/app/actions/admin-blog";
import { cn } from "@/lib/cn";
import { shrink } from "@/lib/shrink-picture";

const action =
  "inline-flex min-h-11 cursor-pointer items-center rounded-full border border-clay-300 bg-white px-5 text-sm text-espresso-900 transition-colors hover:border-clay-700 disabled:cursor-wait disabled:opacity-60";

type Props = {
  value: string;
  onChange: (path: string) => void;
  onBusy: (busy: boolean) => void;
  /** Shown while no photo is chosen. */
  emptyText: string;
  /** Pictures that come with the site and can be chosen instead of uploading. */
  choices?: string[];
  removable?: boolean;
  hint?: string;
};

/** Picks the photo for a product or treatment. The path is posted as `image`. */
export function PhotoField({ value, onChange, onBusy, emptyText, choices = [], removable, hint }: Props) {
  const id = useId();
  const file = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState({ busy: false, error: "" });

  async function pick(chosen: File | undefined) {
    if (!chosen) return;
    setStatus({ busy: true, error: "" });
    onBusy(true);
    let error = "";
    try {
      const data = new FormData();
      data.set("file", new File([await shrink(chosen)], "picture.jpg", { type: "image/jpeg" }));
      const result = await uploadPicture(data);
      if ("error" in result) error = result.error;
      else onChange(result.path);
    } catch {
      error = "That photo could not be uploaded. Please try a JPG or PNG.";
    }
    setStatus({ busy: false, error });
    onBusy(false);
  }

  return (
    <fieldset>
      <legend className="text-xs font-semibold text-espresso-900">Photo</legend>
      <input type="hidden" name="image" value={value} />
      <div className="mt-2 flex flex-wrap items-center gap-4">
        <span className="relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-2xl bg-cream text-center text-xs text-muted">
          {value ? <Image src={value} alt="" fill sizes="6rem" className="object-cover" /> : <span className="px-2">{emptyText}</span>}
        </span>
        <div className="flex flex-wrap gap-2">
          <input
            ref={file}
            id={id}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            hidden
            onChange={(event) => {
              void pick(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
          <button type="button" className={action} disabled={status.busy} onClick={() => file.current?.click()}>
            {status.busy ? "Uploading…" : value ? "Change photo" : "Upload photo"}
          </button>
          {removable && value && (
            <button type="button" className={action} disabled={status.busy} onClick={() => onChange("")}>
              Remove
            </button>
          )}
        </div>
      </div>
      {choices.length > 0 && (
        <details className="mt-2">
          <summary className="min-h-11 cursor-pointer py-3 text-sm text-clay-800">
            Or choose one of the site&apos;s pictures
          </summary>
          <ul className="grid grid-cols-4 gap-2 sm:grid-cols-8">
            {choices.map((path) => (
              <li key={path}>
                <button
                  type="button"
                  aria-pressed={value === path}
                  aria-label={`Use ${path.split("/").pop()}`}
                  onClick={() => onChange(path)}
                  className="relative block aspect-square w-full cursor-pointer overflow-hidden rounded-xl ring-clay-700 ring-offset-2 aria-pressed:ring-2"
                >
                  <Image src={path} alt="" fill sizes="6rem" className="object-cover" />
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
      {hint && <p className="mt-2 text-xs text-muted">{hint}</p>}
      <p role="status" className={cn("mt-2 text-sm empty:hidden", status.error ? "text-red-700" : "sr-only")}>
        {status.busy ? "Uploading the photo" : status.error}
      </p>
    </fieldset>
  );
}
