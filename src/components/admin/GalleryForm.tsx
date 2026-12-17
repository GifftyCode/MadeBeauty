"use client";

import { startTransition, useActionState, useRef, useState, type FormEvent } from "react";
import { addGalleryItem } from "@/app/actions/gallery";
import { Button } from "@/components/ui/Button";
import { shrink } from "@/lib/shrink-picture";
import type { FormState } from "@/lib/validation";

const input =
  "mt-2 min-h-11 w-full rounded-xl border border-clay-300 bg-white px-4 text-base font-normal text-espresso-900";
const label = "block text-sm font-semibold text-espresso-900";
const file =
  "mt-2 block w-full text-sm font-normal file:mr-4 file:min-h-11 file:cursor-pointer file:rounded-full file:border file:border-clay-300 file:bg-white file:px-5";

export function GalleryForm() {
  const form = useRef<HTMLFormElement>(null);
  const [problem, setProblem] = useState("");
  const [preparing, setPreparing] = useState(false);
  const [state, action, pending] = useActionState(async (previous: FormState, data: FormData) => {
    const result = await addGalleryItem(previous, data);
    if (result.success) form.current?.reset();
    return result;
  }, {});

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setProblem("");
    setPreparing(true);
    try {
      // Both photos travel in one request, so each gets about half the room.
      for (const side of ["before", "after"]) {
        const chosen = data.get(side);
        if (chosen instanceof File && chosen.size) {
          data.set(side, new File([await shrink(chosen, 470 * 1024)], `${side}.jpg`, { type: "image/jpeg" }));
        }
      }
    } catch {
      setPreparing(false);
      return setProblem("One of those photos could not be read. Please try a JPG or PNG.");
    }
    setPreparing(false);
    startTransition(() => action(data));
  }

  const busy = preparing || pending;
  return (
    <form ref={form} onSubmit={submit} className="space-y-5">
      <label className={label}>
        Treatment
        <input name="treatment" required maxLength={80} placeholder="For example: Acne treatment" className={input} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={label}>
          Before photo
          <input name="before" type="file" required accept="image/jpeg,image/png,image/webp" className={file} />
        </label>
        <label className={label}>
          After photo
          <input name="after" type="file" required accept="image/jpeg,image/png,image/webp" className={file} />
        </label>
      </div>
      <p className="text-xs text-muted">
        Upright photos taken from the same angle and distance compare best.
      </p>
      <label className="flex gap-3 text-sm leading-6 text-espresso-700">
        <input type="checkbox" name="consent" required className="mt-1 size-4 shrink-0 accent-clay-700" />
        <span>
          This client has agreed in writing to these photos being shown on the
          website. Agreeing to the treatment is not the same as agreeing to this.
        </span>
      </label>
      <p role="status" className={`text-sm empty:hidden ${!problem && state.success ? "text-clay-800" : "text-red-700"}`}>
        {busy ? "" : problem || state.message}
      </p>
      <Button type="submit" disabled={busy}>
        {busy ? "Uploading" : "Add photos"}
      </Button>
    </form>
  );
}
